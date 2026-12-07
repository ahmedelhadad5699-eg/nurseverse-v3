// Phase 13 enrichment — level 4 gaps (docs/audit-phase13/gaps-level-04.json).
// Study material awaiting human clinical review; no question/answer touched.
import type { EnrichmentMap } from './types';

export const LEVEL_04_ENRICHMENT: EnrichmentMap = {
"micro-01": {
 caseStudy: {
  patient: "Mrs Hala, 68, day 3 after bowel surgery, now febrile with a red, tender wound edge and a urinary catheter still in place.",
  patientAr: "السيدة هالة، ٦٨ سنة، في اليوم الثالث بعد جراحة بالأمعاء، أصبحت محمومة مع احمرار وألم بحافة الجرح وقسطرة بولية ما زالت موجودة.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"38.6 °C"},{label:"Pulse",labelAr:"النبض",value:"104/min"},{label:"Respiratory rate",labelAr:"معدل التنفس",value:"20/min"},{label:"Blood pressure",labelAr:"ضغط الدم",value:"118/72 mmHg"}],
  reasoningEn: "Trace the chain: bacteria from skin or bowel flora are the agent, the wound and catheter are portals of entry, and her age, surgery and possible disturbed normal flora make her a susceptible host. Breaking any one link — hands, device care, early catheter review — stops the next infection.",
  reasoningAr: "تتبّع السلسلة: بكتيريا الجلد أو الأمعاء هي العامل، والجرح والقسطرة منافذ دخول، وسنّها والجراحة واحتمال اضطراب الفلورا الطبيعية يجعلونها مضيفاً قابلاً للعدوى. كسر أي حلقة واحدة — اليدان، العناية بالأجهزة، مراجعة القسطرة مبكراً — يوقف العدوى التالية.",
  steps: [
   {en:"1. Assess the wound, catheter, chest and urine output, and compare temperature and pulse with her baseline.",ar:"١. قيّم الجرح والقسطرة والصدر وكمية البول، وقارن الحرارة والنبض بخط الأساس لها."},
   {en:"2. Perform hand hygiene before and after every contact and use aseptic technique for wound and catheter care.",ar:"٢. نظّف يديك قبل كل تماس وبعده واستخدم الأسلوب المعقم للعناية بالجرح والقسطرة."},
   {en:"3. Ask whether the catheter is still needed today; unnecessary devices are an open portal of entry.",ar:"٣. اسأل هل القسطرة ما زالت لازمة اليوم؛ الأجهزة غير الضرورية منفذ دخول مفتوح."},
   {en:"4. Report the fever and wound change promptly, take prescribed specimens correctly, and document what you found.",ar:"٤. أبلغ عن الحمى وتغيّر الجرح بسرعة، وخذ العينات الموصوفة بطريقة صحيحة، ووثّق ما وجدته."}],
  mistakes: [
   {en:"Treating gloves as a substitute for hand hygiene between tasks.",ar:"اعتبار القفازات بديلاً عن نظافة اليدين بين المهام."},
   {en:"Assuming every fever is viral and needs no wound or device review.",ar:"افتراض أن كل حمى فيروسية ولا تحتاج مراجعة للجرح أو الأجهزة."},
   {en:"Leaving a catheter in because removal was not on today’s task list.",ar:"ترك القسطرة لأن إزالتها لم تكن في قائمة مهام اليوم."}],
  escalate: [
   {en:"Spreading redness, pus, wound opening or a foul smell.",ar:"احمرار منتشر أو صديد أو فتح الجرح أو رائحة كريهة."},
   {en:"Rising pulse and breathing rate, confusion, or falling urine output.",ar:"ارتفاع النبض والتنفس أو تشوش أو نقص كمية البول."},
   {en:"Shivering attacks, severe pain, or blood pressure falling from baseline.",ar:"نوبات رعشة أو ألم شديد أو هبوط ضغط الدم عن خط الأساس."}],
  selfCheck: [
   {q:"Which single action breaks the transmission link most powerfully?",qAr:"ما الإجراء الواحد الذي يكسر حلقة الانتقال بأقوى صورة؟",a:"Hand hygiene, before and after patient contact and before aseptic tasks.",aAr:"نظافة اليدين، قبل تماس المريض وبعده وقبل المهام المعقمة."},
   {q:"Why can normal flora become a problem after antibiotics?",qAr:"لماذا قد تصبح الفلورا الطبيعية مشكلة بعد المضادات الحيوية؟",a:"Antibiotics disturb protective flora, letting resistant or opportunistic organisms multiply.",aAr:"المضادات تزعج الفلورا الواقية، فتتكاثر الكائنات المقاومة أو الانتهازية."}]},
 learningObjectives: ["Name the main groups of microorganisms and how bacteria differ from viruses","List the six links in the chain of infection in order","Identify patients at higher risk of healthcare-associated infection","Apply chain-breaking actions, led by hand hygiene, in everyday care"],
 summary: "Bacteria live independently while viruses need a host cell, and fungi and parasites complete the main groups nurses meet. Infection needs all six links — agent, reservoir, exit, transmission, entry and susceptible host — so breaking any single link, above all by hand hygiene, prevents it.",
 references: ["Medical Microbiology (Murray, Rosenthal & Pfaller)","WHO Guidelines on Hand Hygiene in Health Care","Fundamentals of Nursing (Potter & Perry)"],
 extraSection: {
  title: "Reading one patient through the chain", titleAr: "قراءة مريض واحد عبر السلسلة",
  bodyEn: "When a patient develops a new fever, do not start with a drug name; start with the chain. Ask where the organism most likely lives, how it could leave that reservoir, what carried it, where it entered, and why this patient could not resist it. A catheterised older adult after surgery gives you several answers at once: bowel and skin flora as reservoir, hands and shared equipment as transmission, the catheter and wound as entry, and age, surgery and disturbed flora weakening the host. Each answer points to a nursing action you control today — hand hygiene at the right moments, aseptic device care, reviewing whether each device is still needed, cleaning shared equipment between patients, and escalating early change rather than waiting for dramatic signs. That is why the chain is a bedside tool, not a diagram to memorise: it turns a vague worry about infection into a short list of links you can break on this shift, and it explains why one missed moment of hand hygiene can complete a chain that every other precaution was trying to interrupt.",
  bodyAr: "عندما تظهر حمى جديدة على مريض، لا تبدأ باسم دواء؛ ابدأ بالسلسلة. اسأل أين يعيش الكائن غالباً، وكيف خرج من مستودعه، وما الذي حمله، وأين دخل، ولماذا لم يستطع هذا المريض مقاومته. مريض مسنّ بقسطرة بعد جراحة يعطيك إجابات عدة معاً: فلورا الأمعاء والجلد مستودعاً، واليدين والمعدات المشتركة انتقالاً، والقسطرة والجرح دخولاً، والسن والجراحة واضطراب الفلورا تُضعف المضيف. كل إجابة تشير إلى إجراء تمريضي تتحكم فيه اليوم — نظافة اليدين في لحظاتها، والعناية المعقمة بالأجهزة، ومراجعة لزوم كل جهاز، وتنظيف المعدات المشتركة بين المرضى، والتصعيد المبكر بدل انتظار علامات صارخة. لذلك السلسلة أداة بجانب السرير لا رسم للحفظ: تحوّل قلقاً غامضاً من العدوى إلى قائمة قصيرة من الحلقات التي تستطيع كسرها في هذه الوردية.",
  keyPoints: ["Start a fever review with the chain, not a drug name","Each link you identify points to a nursing action you control","Device review and hand hygiene break links on every shift"],
  keyPointsAr: ["ابدأ مراجعة الحمى بالسلسلة لا باسم دواء","كل حلقة تحددها تشير إلى إجراء تمريضي تتحكم فيه","مراجعة الأجهزة ونظافة اليدين تكسران حلقات في كل وردية"]}},
"micro-02": {
 caseStudy: {
  patient: "Nurse Karim is about to empty Mr Adel’s urinary bag, then dress the wound of the next patient who has no known infection.",
  patientAr: "الممرض كريم على وشك تفريغ كيس بول السيد عادل، ثم تضميد جرح المريض التالي الذي لا عدوى معروفة لديه.",
  vitals: [{label:"Mr Adel temperature",labelAr:"حرارة السيد عادل",value:"37.4 °C"},{label:"Next patient temperature",labelAr:"حرارة المريض التالي",value:"36.9 °C"},{label:"Task sequence",labelAr:"تسلسل المهام",value:"Body-fluid task, then aseptic task"}],
  reasoningEn: "Standard precautions apply to every patient, every time, because infection status is often unknown. The five moments place hand hygiene before touching a patient, before an aseptic task, after body-fluid risk, after touching a patient, and after touching surroundings — so two separate hand-hygiene moments protect the second patient here.",
  reasoningAr: "الاحتياطات القياسية تنطبق على كل مريض في كل مرة، لأن حالة العدوى غالباً غير معروفة. اللحظات الخمس تضع نظافة اليدين قبل لمس المريض، وقبل مهمة معقمة، وبعد خطر سوائل الجسم، وبعد لمس المريض، وبعد لمس المحيط — فلحظتان منفصلتان تحميان المريض الثاني هنا.",
  steps: [
   {en:"1. Clean hands before touching Mr Adel, wear gloves for the urine task, and treat the fluid as potentially infectious.",ar:"١. نظّف يديك قبل لمس السيد عادل، والبس قفازات لمهمة البول، وعامل السائل كمعدٍ محتمل."},
   {en:"2. Remove gloves safely, then clean hands again after the body-fluid exposure risk.",ar:"٢. اخلع القفازات بأمان، ثم نظّف يديك مجدداً بعد خطر التعرض لسوائل الجسم."},
   {en:"3. Clean hands again immediately before the aseptic wound dressing, even though the patient looks well.",ar:"٣. نظّف يديك مجدداً مباشرة قبل تضميد الجرح المعقم، حتى لو بدا المريض سليماً."},
   {en:"4. Handle sharps without recapping by hand and dispose of them at the point of use.",ar:"٤. تعامل مع الأدوات الحادة دون إعادة غطائها باليد وتخلّص منها عند نقطة الاستخدام."}],
  mistakes: [
   {en:"Wearing the same gloves from the urine task to the wound dressing.",ar:"لبس القفازات نفسها من مهمة البول إلى تضميد الجرح."},
   {en:"Skipping precautions because a patient has no infection label.",ar:"تخطي الاحتياطات لأن المريض بلا تشخيص عدوى."},
   {en:"Using alcohol rub on visibly soiled hands instead of soap and water.",ar:"استخدام الكحول على يدين متسختين ظاهرياً بدل الماء والصابون."}],
  escalate: [
   {en:"A needlestick or splash to eyes or broken skin — wash, report and follow local policy at once.",ar:"وخزة إبرة أو رذاذ في العينين أو جلد مجروح — اغسل وأبلغ واتبع السياسة المحلية فوراً."},
   {en:"A patient develops cough, diarrhoea or rash suggesting added contact, droplet or airborne precautions.",ar:"ظهور سعال أو إسهال أو طفح يوحي باحتياطات تماس أو رذاذ أو هواء إضافية."},
   {en:"Missing PPE, sharps containers or hand-hygiene supplies at the point of care.",ar:"غياب معدات الوقاية أو حاويات الأدوات الحادة أو مستلزمات نظافة اليدين عند نقطة الرعاية."}],
  selfCheck: [
   {q:"When is soap and water required instead of alcohol rub?",qAr:"متى يلزم الماء والصابون بدل الكحول؟",a:"When hands are visibly soiled (and after spore-forming organisms).",aAr:"عندما تكون اليدان متسختين ظاهرياً (وبعد الكائنات المكوّنة للأبواغ)."},
   {q:"Do standard precautions depend on a known diagnosis?",qAr:"هل تعتمد الاحتياطات القياسية على تشخيص معروف؟",a:"No — they apply to every patient, every time; transmission-based precautions are added when indicated.",aAr:"لا — تنطبق على كل مريض في كل مرة؛ وتُضاف احتياطات الانتقال عند الحاجة."}]},
 learningObjectives: ["State what standard precautions include and when they apply","Recite and apply the five moments for hand hygiene","Choose alcohol rub or soap and water correctly","Use PPE and sharps safety without replacing hand hygiene"],
 summary: "Standard precautions treat all blood and body fluids as potentially infectious and apply to every patient, every time, with contact, droplet or airborne precautions added when indicated. Hand hygiene at the five moments is the single most effective infection-control measure, and gloves never replace it.",
 references: ["WHO Guidelines on Hand Hygiene in Health Care","CDC Guideline for Isolation Precautions","Fundamentals of Nursing (Potter & Perry)"],
 extraSection: {
  title: "The five moments in one busy hour", titleAr: "اللحظات الخمس في ساعة مزدحمة واحدة",
  bodyEn: "The five moments become real when you map them onto an ordinary hour. You arrive at a bedside and clean your hands before touching the patient — moment one protects the patient from organisms your hands picked up elsewhere. You prepare to change a dressing or access a line, and you clean your hands again immediately before that aseptic task — moment two protects a sterile site that has no skin barrier. Emptying a urine bag or handling secretions creates a body-fluid risk, so you remove gloves and clean your hands — moment three protects you and the environment. Finishing bedside care and leaving the patient is moment four, and touching the bed rail, chart or curtain without touching the patient at all is moment five, the one most often missed. Alcohol rub suits hands that are not visibly soiled and works quickly enough to fit a busy ward; soap and water is required when hands are visibly soiled. Gloves are chosen for the task and changed between tasks, because a gloved hand that touches everything spreads organisms exactly like a bare one. Auditing your own hour against these five points is the fastest honest check of your practice.",
  bodyAr: "تصبح اللحظات الخمس حقيقية عندما ترسمها على ساعة عادية. تصل إلى السرير وتنظّف يديك قبل لمس المريض — اللحظة الأولى تحمي المريض من كائنات التقطتها يداك في مكان آخر. تستعد لتغيير ضمادة أو الوصول إلى خط وريدي فتنظّف يديك مجدداً مباشرة قبل المهمة المعقمة — اللحظة الثانية تحمي موقعاً معقماً بلا حاجز جلدي. تفريغ كيس البول أو التعامل مع الإفرازات يخلق خطر سوائل جسم، فتخلع القفازات وتنظّف يديك — اللحظة الثالثة تحميك وتحمي البيئة. إنهاء الرعاية ومغادرة المريض هي اللحظة الرابعة، ولمس حاجز السرير أو الملف أو الستارة دون لمس المريض أصلاً هي اللحظة الخامسة، وهي الأكثر فواتاً. الكحول يناسب اليدين غير المتسختين ظاهرياً ويعمل بسرعة تناسب عنبراً مزدحماً؛ والماء والصابون يلزمان عند الاتساخ الظاهر. القفازات تُختار للمهمة وتُغيَّر بين المهام، لأن يداً بقفاز تلمس كل شيء تنشر الكائنات تماماً كيد عارية.",
  keyPoints: ["Moment five — after surroundings — is the most often missed","Alcohol rub for hands not visibly soiled; soap and water when soiled","Gloves are changed between tasks and never replace hand hygiene"],
  keyPointsAr: ["اللحظة الخامسة — بعد لمس المحيط — هي الأكثر فواتاً","الكحول لليدين غير المتسختين ظاهرياً؛ والماء والصابون عند الاتساخ","القفازات تُغيَّر بين المهام ولا تحل محل نظافة اليدين أبداً"]}},
"NV-L03-001": { caseStudy: {
  patient: "Sara, 24, has three days of sore throat, fever and tender neck glands; a colleague asks whether an antibiotic will 'kill the virus faster'.",
  patientAr: "سارة، ٢٤ سنة، لديها التهاب حلق وحمى وغدد رقبة مؤلمة منذ ثلاثة أيام؛ تسأل زميلة هل المضاد الحيوي سيقضي على الفيروس أسرع.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"38.2 °C"},{label:"Pulse",labelAr:"النبض",value:"96/min"},{label:"Respiratory rate",labelAr:"معدل التنفس",value:"18/min"}],
  reasoningEn: "First classify the microbe. Bacteria are prokaryotes with their own ribosomes and can grow on artificial media; viruses are acellular, replicate only inside a host cell, and cannot be treated with antibiotics. Gram stain answers in minutes, culture in 18 to 48 hours, and PCR detects genetic material in hours when speed matters.",
  reasoningAr: "صنّف الميكروب أولاً. البكتيريا بدائيات نواة لها ريبوسوماتها وتنمو على أوساط صناعية؛ والفيروسات لا خلوية تتكاثر داخل خلية مضيفة فقط ولا تعالجها المضادات. صبغة غرام تجيب في دقائق، والمزرعة في ١٨ إلى ٤٨ ساعة، وPCR يكشف المادة الوراثية في ساعات عندما تهم السرعة.",
  steps: [
   {en:"1. Assess airway, swallowing, hydration and fever pattern before discussing any drug.",ar:"١. قيّم مجرى الهواء والبلع والترطيب ونمط الحمى قبل مناقشة أي دواء."},
   {en:"2. Take prescribed throat or other specimens correctly so the laboratory can classify the organism.",ar:"٢. خذ عينات الحلق أو غيرها الموصوفة بطريقة صحيحة لتصنيف الكائن في المختبر."},
   {en:"3. Explain plainly that antibiotics target bacteria, not viruses, and what supportive care does instead.",ar:"٣. اشرح بوضوح أن المضادات تستهدف البكتيريا لا الفيروسات، وما تفعله الرعاية الداعمة بدلاً منها."},
   {en:"4. Teach hand and respiratory hygiene because fungi, protozoa and helminths are not the issue here — transmission is.",ar:"٤. علّم نظافة اليدين والتنفس لأن القضية هنا الانتقال لا الفطريات أو الطفيليات."}],
  mistakes: [
   {en:"Promising an antibiotic for a viral illness to satisfy the patient.",ar:"الوعد بمضاد حيوي لمرض فيروسي إرضاءً للمريض."},
   {en:"Taking a specimen after antibiotics have started, then trusting a negative culture.",ar:"أخذ عينة بعد بدء المضادات ثم الوثوق بمزرعة سلبية."},
   {en:"Treating a fast Gram stain as a final identification and sensitivity result.",ar:"اعتبار صبغة غرام السريعة تحديداً نهائياً ونتيجة حساسية."}],
  escalate: [
   {en:"Drooling, stridor, or inability to swallow fluids.",ar:"سيلان لعاب أو صرير أو عجز عن بلع السوائل."},
   {en:"Spreading rash, severe headache, neck stiffness or confusion.",ar:"طفح منتشر أو صداع شديد أو تيبّس رقبة أو تشوش."},
   {en:"Fever persisting or worsening despite supportive care, or dehydration signs.",ar:"حمى مستمرة أو متفاقمة رغم الرعاية الداعمة، أو علامات جفاف."}],
  selfCheck: [
   {q:"Why can bacteria grow on artificial media but viruses cannot?",qAr:"لماذا تنمو البكتيريا على أوساط صناعية ولا تستطيع الفيروسات؟",a:"Bacteria have their own ribosomes and metabolism; viruses are acellular and need a host cell.",aAr:"للبكتيريا ريبوسوماتها وأيضها؛ والفيروسات لا خلوية وتحتاج خلية مضيفة."},
   {q:"Which test gives the fastest early clue, and which allows sensitivity testing?",qAr:"أي اختبار يعطي أسرع دليل مبكر، وأيها يسمح باختبار الحساسية؟",a:"Gram stain in minutes; culture over 18 to 48 hours allows identification plus sensitivity.",aAr:"صبغة غرام في دقائق؛ والمزرعة خلال ١٨ إلى ٤٨ ساعة تسمح بالتحديد والحساسية."}]}},
"NV-L03-002": { caseStudy: {
  patient: "Mr Omar, 59, with diabetes, has a hot, swollen leg wound; the Gram stain shows gram-positive cocci in clusters before culture returns.",
  patientAr: "السيد عمر، ٥٩ سنة، مصاب بالسكري، لديه جرح ساق ساخن متورم؛ أظهرت صبغة غرام مكورات موجبة الغرام في عناقيد قبل عودة المزرعة.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"38.8 °C"},{label:"Pulse",labelAr:"النبض",value:"108/min"},{label:"Blood glucose",labelAr:"سكر الدم",value:"Recorded as high on chart"}],
  reasoningEn: "Structure explains behaviour: gram-positive organisms keep the purple stain through a thick peptidoglycan wall, a capsule can block phagocytosis, and bacterial 70S ribosomes are the target many antibiotics exploit safely. A gram-negative result would instead warn of endotoxin in the outer membrane driving fever and shock.",
  reasoningAr: "البنية تفسّر السلوك: موجبة الغرام تحتفظ بالصبغة البنفسجية بجدار ببتيدوغليكان سميك، والكبسولة قد تمنع البلعمة، وريبوسومات البكتيريا 70S هدف تستغله مضادات كثيرة بأمان. أما سالبة الغرام فتنذر بسم داخلي في الغشاء الخارجي يقود الحمى والصدمة.",
  steps: [
   {en:"1. Mark and measure the redness edge, assess pain, pus and circulation in the leg.",ar:"١. حدّد وقِس حافة الاحمرار وقيّم الألم والصديد والدورة الدموية في الساق."},
   {en:"2. Confirm specimens were taken before antibiotics and chase the culture and sensitivity report.",ar:"٢. تأكد أن العينات أُخذت قبل المضادات وتابع تقرير المزرعة والحساسية."},
   {en:"3. Give prescribed antibiotics on time; the Gram result narrows choice before culture returns.",ar:"٣. أعطِ المضادات الموصوفة في وقتها؛ نتيجة غرام تضيّق الاختيار قبل عودة المزرعة."},
   {en:"4. Remember spores survive heat, drying and disinfectants — clean and disinfect the environment properly.",ar:"٤. تذكّر أن الأبواغ تنجو من الحرارة والجفاف والمطهرات — نظّف البيئة وطهّرها جيداً."}],
  mistakes: [
   {en:"Reading 'gram-positive clusters' as a complete diagnosis and stopping assessment.",ar:"قراءة «عناقيد موجبة الغرام» كتشخيص كامل وإيقاف التقييم."},
   {en:"Assuming a dry-looking wound means spore-forming organisms are gone.",ar:"افتراض أن جرحاً يبدو جافاً يعني زوال الكائنات المكوّنة للأبواغ."},
   {en:"Delaying prescribed doses while waiting for the full culture report.",ar:"تأخير الجرعات الموصوفة بانتظار تقرير المزرعة الكامل."}],
  escalate: [
   {en:"Redness spreading past your mark, blistering, or severe increasing pain.",ar:"احمرار يتجاوز علامتك أو فقاعات أو ألم شديد متزايد."},
   {en:"Shivering, confusion, rapid breathing or falling blood pressure.",ar:"رعشة أو تشوش أو تنفس سريع أو هبوط ضغط الدم."},
   {en:"A cold, pale or pulseless foot below the wound.",ar:"قدم باردة شاحبة أو بلا نبض أسفل الجرح."}],
  selfCheck: [
   {q:"Why do gram-positive bacteria stay purple?",qAr:"لماذا تبقى موجبة الغرام بنفسجية؟",a:"Their thick peptidoglycan wall retains the crystal violet stain.",aAr:"جدارها السميك من الببتيدوغليكان يحتفظ بصبغة البنفسج البلوري."},
   {q:"What makes the capsule a virulence factor?",qAr:"ما الذي يجعل الكبسولة عامل ضراوة؟",a:"It blocks phagocytosis, hiding the bacterium from immune cells.",aAr:"تمنع البلعمة، فتخفي البكتيريا عن خلايا المناعة."}]}},
"NV-L03-003": { caseStudy: {
  patient: "Layla, 31, with a urinary catheter after delivery, is comfortable at noon but shivering with flank pain by evening.",
  patientAr: "ليلى، ٣١ سنة، بقسطرة بولية بعد الولادة، مرتاحة ظهراً لكنها ترتجف مع ألم بالخاصرة مساءً.",
  vitals: [{label:"Temperature noon",labelAr:"حرارة الظهر",value:"37.1 °C"},{label:"Temperature evening",labelAr:"حرارة المساء",value:"39.0 °C"},{label:"Pulse",labelAr:"النبض",value:"118/min"}],
  reasoningEn: "Growth is exponential: with generation times from about 20 minutes in E. coli to 18 to 24 hours in tuberculosis, a small population becomes a large one quickly, so infection can look stable then deteriorate fast. Biofilms on her catheter resist antibiotics and disinfectants far better than free cells, and body temperature suits most human pathogens.",
  reasoningAr: "النمو أسي: بزمن جيل من نحو ٢٠ دقيقة في الإشريكية القولونية إلى ١٨–٢٤ ساعة في السل، تصبح مجموعة صغيرة كبيرة بسرعة، فتبدو العدوى مستقرة ثم تتدهور سريعاً. الأغشية الحيوية على قسطرتها تقاوم المضادات والمطهرات أكثر بكثير من الخلايا الحرة، وحرارة الجسم تناسب معظم ممرضات الإنسان.",
  steps: [
   {en:"1. Reassess fully — temperature trend, pulse, breathing, urine output and catheter drainage.",ar:"١. أعد التقييم كاملاً — اتجاه الحرارة والنبض والتنفس وكمية البول وتصريف القسطرة."},
   {en:"2. Take prescribed specimens before antibiotics; early treatment faces a smaller population and mutant burden.",ar:"٢. خذ العينات الموصوفة قبل المضادات؛ العلاج المبكر يواجه مجموعة وعبء طفرات أصغر."},
   {en:"3. Ask for urgent review of catheter need and prescribed antimicrobial therapy.",ar:"٣. اطلب مراجعة عاجلة للزوم القسطرة والعلاج المضاد للميكروبات الموصوف."},
   {en:"4. Keep the drainage system closed and below bladder level, and document intake and output.",ar:"٤. أبقِ نظام التصريف مغلقاً وأسفل مستوى المثانة، ووثّق الداخل والخارج."}],
  mistakes: [
   {en:"Reassuring yourself with the noon temperature while the trend is rising.",ar:"طمأنة نفسك بحرارة الظهر بينما الاتجاه صاعد."},
   {en:"Assuming refrigeration or a cool room sterilises contaminated items — it only slows growth.",ar:"افتراض أن التبريد أو غرفة باردة يعقّم الأشياء الملوثة — هو يبطئ النمو فقط."},
   {en:"Flushing a blocked catheter repeatedly instead of escalating device review.",ar:"غسل قسطرة مسدودة مراراً بدل تصعيد مراجعة الجهاز."}],
  escalate: [
   {en:"Rigors, vomiting, flank pain or confusion.",ar:"رعشة شديدة أو قيء أو ألم خاصرة أو تشوش."},
   {en:"Urine output falling or the bag stops draining.",ar:"نقص كمية البول أو توقف الكيس عن التصريف."},
   {en:"Rapid breathing, severe weakness or falling blood pressure.",ar:"تنفس سريع أو ضعف شديد أو هبوط ضغط الدم."}],
  selfCheck: [
   {q:"Why does exponential growth make early antibiotics more effective?",qAr:"لماذا يجعل النمو الأسي المضادات المبكرة أكثر فعالية؟",a:"The bacterial population and mutant burden are still smaller.",aAr:"مجموعة البكتيريا وعبء الطفرات ما زالا أصغر."},
   {q:"Why are catheter biofilms hard to clear?",qAr:"لماذا يصعب القضاء على الأغشية الحيوية على القسطرة؟",a:"Biofilm cells resist antibiotics and disinfectants far better than free cells.",aAr:"خلايا الغشاء الحيوي تقاوم المضادات والمطهرات أكثر بكثير من الخلايا الحرة."}]}},
"NV-L03-004": { caseStudy: {
  patient: "Two patients on one bay develop painful boils within days; both had dressings changed by staff moving between beds.",
  patientAr: "مريضان في عنبر واحد ظهرت عليهما دمامل مؤلمة خلال أيام؛ وكلاهما غُيّرت ضماداتهما بواسطة طاقم يتنقل بين الأسرّة.",
  vitals: [{label:"Patient A temperature",labelAr:"حرارة المريض أ",value:"37.8 °C"},{label:"Patient B temperature",labelAr:"حرارة المريض ب",value:"37.6 °C"},{label:"Lesions",labelAr:"الآفات",value:"Tender, localised, walled-off"}],
  reasoningEn: "Pathogenicity is the ability to cause disease; virulence is the degree of damage. Adhesins on pili bind specific host receptors and decide which tissue is infected, coagulase walls staphylococci off in fibrin hiding them from immune cells, and a low infectious dose makes hand transmission easy. Virulence genes can travel on plasmids between bacteria.",
  reasoningAr: "القدرة المرضية هي إحداث المرض؛ والضراوة درجة الضرر. الالتصاقات على الشعيرات ترتبط بمستقبلات مضيف محددة وتقرر النسيج المصاب، والكواغيولاز يحيط بالمكورات العنقودية بالفيبرين مخفياً إياها عن المناعة، والجرعة المعدية المنخفضة تسهّل الانتقال باليدين. وجينات الضراوة قد تنتقل على بلازميدات بين البكتيريا.",
  steps: [
   {en:"1. Assess both lesions, ask about pain, fever and contacts, and inform infection prevention.",ar:"١. قيّم الآفتين واسأل عن الألم والحمى والمخالطين وأبلغ مكافحة العدوى."},
   {en:"2. Reinforce hand hygiene and aseptic dressing technique between every patient.",ar:"٢. عزّز نظافة اليدين وأسلوب التضميد المعقم بين كل مريض وآخر."},
   {en:"3. Dedicate or clean shared equipment and avoid sharing towels and dressings.",ar:"٣. خصّص المعدات المشتركة أو نظّفها وتجنّب مشاركة المناشف والضمادات."},
   {en:"4. Take prescribed swabs correctly and document lesion size and spread.",ar:"٤. خذ المسحات الموصوفة بطريقة صحيحة ووثّق حجم الآفة وانتشارها."}],
  mistakes: [
   {en:"Squeezing a walled-off boil to 'let the pus out' without a plan.",ar:"عصر دمل محاط بجدار «لإخراج الصديد» دون خطة."},
   {en:"Treating two linked cases as coincidence and not reporting the cluster.",ar:"اعتبار حالتين مرتبطتين صدفة وعدم الإبلاغ عن التجمع."},
   {en:"Changing both dressings with one glove change because the lesions look small.",ar:"تغيير الضمادتين بتغيير قفاز واحد لأن الآفات تبدو صغيرة."}],
  escalate: [
   {en:"Rapidly spreading redness — hyaluronidase and collagenase open tissue planes and speed spread.",ar:"احمرار سريع الانتشار — الهيالورونيداز والكولاجيناز يفتحان مستويات الأنسجة ويسرّعان الانتشار."},
   {en:"Fever, red streaking, or a boil on the face with eye swelling.",ar:"حمى أو خطوط حمراء أو دمل بالوجه مع تورم العين."},
   {en:"More patients or staff developing similar lesions.",ar:"ظهور آفات مشابهة على مرضى أو طاقم آخرين."}],
  selfCheck: [
   {q:"What is the difference between pathogenicity and virulence?",qAr:"ما الفرق بين القدرة المرضية والضراوة؟",a:"Pathogenicity is causing disease at all; virulence is how much damage is done.",aAr:"القدرة المرضية إحداث المرض أصلاً؛ والضراوة مقدار الضرر."},
   {q:"How does coagulase help staphylococci?",qAr:"كيف يساعد الكواغيولاز المكورات العنقودية؟",a:"It walls them off in fibrin, hiding them from immune cells.",aAr:"يحيط بها بالفيبرين، مخفياً إياها عن خلايا المناعة."}]}},
"NV-L03-005": { caseStudy: {
  patient: "Mr Adel, 74, has painful blisters in a stripe on one side of his chest, years after childhood chickenpox.",
  patientAr: "السيد عادل، ٧٤ سنة، لديه فقاعات مؤلمة في شريط على جانب واحد من صدره، بعد سنوات من جدري الماء في الطفولة.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"37.5 °C"},{label:"Pain score",labelAr:"درجة الألم",value:"7/10"},{label:"Lesions",labelAr:"الآفات",value:"Vesicles, one dermatome"}],
  reasoningEn: "Herpes viruses stay latent in nerve ganglia and reactivate under stress or falling immunity, which fits a one-sided stripe. A virus has no ribosomes or metabolism and must use a host cell; antivirals are classified by which replication step they block. Enveloped viruses are destroyed by soap and alcohol, while non-enveloped ones survive on surfaces.",
  reasoningAr: "فيروسات الهربس تبقى كامنة في العقد العصبية وتنشط مع الضغط أو ضعف المناعة، وهذا يناسب شريطاً في جانب واحد. الفيروس بلا ريبوسومات أو أيض ويجب أن يستخدم خلية مضيفة؛ ومضادات الفيروسات تُصنّف بحسب خطوة التكاثر التي تمنعها. الفيروسات المغلفة يدمرها الصابون والكحول، وغير المغلفة تنجو على الأسطح.",
  steps: [
   {en:"1. Assess pain, lesion spread, eye involvement and immune status, including medicines.",ar:"١. قيّم الألم وانتشار الآفات وإصابة العين وحالة المناعة بما فيها الأدوية."},
   {en:"2. Keep lesions covered, practise hand hygiene, and protect pregnant or immunocompromised contacts.",ar:"٢. أبقِ الآفات مغطاة ومارس نظافة اليدين واحمِ المخالطين الحوامل أو ضعيفي المناعة."},
   {en:"3. Give prescribed antivirals and pain relief on schedule and reassess pain.",ar:"٣. أعطِ مضادات الفيروسات ومسكنات الألم الموصوفة في مواعيدها وأعد تقييم الألم."},
   {en:"4. Explain latency honestly: this is reactivation, and segmented-genome reassortment is a different viral trick.",ar:"٤. اشرح الكمون بصدق: هذا إعادة تنشيط، وإعادة ترتيب الجينوم المجزأ حيلة فيروسية مختلفة."}],
  mistakes: [
   {en:"Offering an antibiotic for uncomplicated viral blisters.",ar:"تقديم مضاد حيوي لفقاعات فيروسية غير معقدة."},
   {en:"Letting an immunocompromised visitor change the dressing.",ar:"ترك زائر ضعيف المناعة يغيّر الضمادة."},
   {en:"Assuming alcohol rub alone settles every virus, including non-enveloped ones on surfaces.",ar:"افتراض أن الكحول وحده يكفي لكل فيروس، بما فيه غير المغلف على الأسطح."}],
  escalate: [
   {en:"Blisters on the nose tip, eye pain, redness or vision change.",ar:"فقاعات على طرف الأنف أو ألم عين أو احمرار أو تغيّر رؤية."},
   {en:"Lesions spreading widely, pus, or fever rising.",ar:"آفات منتشرة على نطاق واسع أو صديد أو حمى صاعدة."},
   {en:"Severe uncontrolled pain or new weakness.",ar:"ألم شديد غير مسيطر عليه أو ضعف جديد."}],
  selfCheck: [
   {q:"Why does shingles follow one stripe of skin?",qAr:"لماذا يتبع الحزام الناري شريطاً واحداً من الجلد؟",a:"Latent virus reactivates in one nerve ganglion and travels down that nerve.",aAr:"الفيروس الكامن ينشط في عقدة عصبية واحدة ويسافر عبر ذلك العصب."},
   {q:"Why does HIV infect helper T cells specifically?",qAr:"لماذا يصيب فيروس نقص المناعة خلايا T المساعدة تحديداً؟",a:"It binds CD4, the marker on helper T cells.",aAr:"يرتبط بـCD4، العلامة على خلايا T المساعدة."}]}},
"NV-L03-006": { caseStudy: {
  patient: "Mrs Rania, 63, using an inhaled steroid for asthma and recently on broad antibiotics, has white plaques on her tongue and a sore mouth.",
  patientAr: "السيدة رانيا، ٦٣ سنة، تستخدم كورتيزوناً مستنشقاً للربو وأخذت مؤخراً مضادات واسعة، لديها لويحات بيضاء على لسانها وفم مؤلم.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"36.8 °C"},{label:"Blood glucose",labelAr:"سكر الدم",value:"Recorded as high on chart"},{label:"Mouth",labelAr:"الفم",value:"White plaques, sore"}],
  reasoningEn: "Oral thrush follows inhaled steroids, broad antibiotics, diabetes and immunosuppression — she has several. Fungal membranes contain ergosterol, the target of azole and polyene drugs, but fungi are eukaryotes so antifungals are less selective and more toxic than antibiotics. Correcting moisture, glucose and unnecessary antibiotics is part of treatment.",
  reasoningAr: "قلاع الفم يتبع الكورتيزون المستنشق والمضادات الواسعة والسكري وضعف المناعة — ولديها عدة منها. أغشية الفطريات تحتوي الإرغوستيرول، هدف أدوية الآزول والبوليين، لكن الفطريات حقيقيات نواة فمضاداتها أقل انتقائية وأكثر سمية من المضادات الحيوية. تصحيح الرطوبة والسكر والمضادات غير الضرورية جزء من العلاج.",
  steps: [
   {en:"1. Inspect the mouth, ask about swallowing pain, dentures, inhaler technique and glucose control.",ar:"١. افحص الفم واسأل عن ألم البلع وأطقم الأسنان وأسلوب البخاخ وضبط السكر."},
   {en:"2. Teach rinsing the mouth after inhaled steroid and using a spacer if prescribed.",ar:"٢. علّم شطف الفم بعد الكورتيزون المستنشق واستخدام المباعد إن وُصف."},
   {en:"3. Give prescribed antifungal treatment correctly and watch for adverse effects.",ar:"٣. أعطِ العلاج المضاد للفطريات الموصوف بطريقة صحيحة وراقب الآثار الجانبية."},
   {en:"4. Review whether antibiotics are still needed and support nutrition and oral hygiene.",ar:"٤. راجع هل المضادات ما زالت لازمة وادعم التغذية ونظافة الفم."}],
  mistakes: [
   {en:"Scraping plaques off aggressively and causing bleeding.",ar:"كشط اللويحات بقوة والتسبب في نزيف."},
   {en:"Treating the mouth but ignoring inhaler technique and glucose.",ar:"علاج الفم مع تجاهل أسلوب البخاخ والسكر."},
   {en:"Sharing towels and assuming dermatophyte skin infection spreads the same way as thrush.",ar:"مشاركة المناشف وافتراض أن عدوى الجلد الفطرية تنتشر كالقلاع."}],
  escalate: [
   {en:"Painful swallowing, chest pain, or inability to eat and drink.",ar:"بلع مؤلم أو ألم صدر أو عجز عن الأكل والشرب."},
   {en:"Fever, breathlessness, or plaques spreading despite treatment.",ar:"حمى أو ضيق نفس أو لويحات منتشرة رغم العلاج."},
   {en:"Signs of invasive fungal disease in an immunocompromised patient.",ar:"علامات مرض فطري غازٍ عند مريض ضعيف المناعة."}],
  selfCheck: [
   {q:"What membrane component do azole and polyene antifungals target?",qAr:"ما مكوّن الغشاء الذي تستهدفه مضادات الآزول والبوليين؟",a:"Ergosterol in the fungal cell membrane.",aAr:"الإرغوستيرول في غشاء الخلية الفطرية."},
   {q:"How do moulds and yeasts differ in growth?",qAr:"كيف تختلف الأعفان عن الخمائر في النمو؟",a:"Moulds grow as hyphae and release airborne spores; yeasts reproduce by budding.",aAr:"الأعفان تنمو خيوطاً وتطلق أبواغاً هوائية؛ والخمائر تتكاثر بالتبرعم."}]}},
"NV-L03-007": { caseStudy: {
  patient: "Youssef, 9, has intense itching around the anus at night; his younger sister now reports the same, and they share bedding.",
  patientAr: "يوسف، ٩ سنوات، لديه حكة شديدة حول الشرج ليلاً؛ وأخته الصغرى تشكو الآن الشيء نفسه، ويتشاركان الفراش.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"36.7 °C"},{label:"Sleep",labelAr:"النوم",value:"Disturbed by itching"},{label:"Household",labelAr:"الأسرة",value:"Two children affected"}],
  reasoningEn: "Pinworm eggs on hands and bedding cause nocturnal perianal itching, so the household, not just one child, is the unit of care. Other parasites behave differently: malaria bursts red cells in synchrony causing cyclical fever, Giardia cysts survive in water, and hookworm larvae penetrate bare skin causing iron deficiency.",
  reasoningAr: "بيض الديدان الدبوسية على اليدين والفراش يسبب حكة شرجية ليلية، فالأسرة كلها وحدة الرعاية لا طفل واحد. طفيليات أخرى تتصرف بشكل مختلف: الملاريا تفجّر كريات الدم بتزامن مسببة حمى دورية، وأكياس الجيارديا تنجو في الماء، ويرقات الدودة الخطافية تخترق الجلد العاري مسببة نقص الحديد.",
  steps: [
   {en:"1. Ask about night itching, sleep, appetite, travel, water sources and who else is affected.",ar:"١. اسأل عن حكة الليل والنوم والشهية والسفر ومصادر الماء ومن تأثر أيضاً."},
   {en:"2. Teach morning washing, short nails, hand hygiene and not scratching.",ar:"٢. علّم الغسل صباحاً وقص الأظافر ونظافة اليدين وعدم الحك."},
   {en:"3. Advise washing bedding and night clothes and treating household contacts as prescribed.",ar:"٣. انصح بغسل الفراش وملابس النوم وعلاج مخالطي الأسرة كما وُصف."},
   {en:"4. Give prescribed antiparasitic treatment to the right people at the right time and document it.",ar:"٤. أعطِ العلاج المضاد للطفيليات الموصوف للأشخاص الصحيحين في الوقت الصحيح ووثّقه."}],
  mistakes: [
   {en:"Treating only the itchy child and ignoring eggs on hands and bedding.",ar:"علاج الطفل الحاك فقط وتجاهل البيض على اليدين والفراش."},
   {en:"Assuming all diarrhoea after travel is bacterial when Giardia causes greasy malabsorption.",ar:"افتراض أن كل إسهال بعد سفر بكتيري بينما الجيارديا تسبب سوء امتصاص دهنياً."},
   {en:"Forgetting pregnancy and advanced HIV make toxoplasmosis dangerous.",ar:"نسيان أن الحمل وفيروس نقص المناعة المتقدم يجعلان داء المقوسات خطيراً."}],
  escalate: [
   {en:"Blood in urine or stool, severe abdominal pain, or vomiting.",ar:"دم في البول أو البراز أو ألم بطن شديد أو قيء."},
   {en:"Cyclical fever after travel to a malaria area — urgent assessment.",ar:"حمى دورية بعد سفر لمنطقة ملاريا — تقييم عاجل."},
   {en:"Pallor, breathlessness or poor growth suggesting anaemia.",ar:"شحوب أو ضيق نفس أو ضعف نمو يوحي بفقر دم."}],
  selfCheck: [
   {q:"Why must the whole household be considered in pinworm?",qAr:"لماذا يجب اعتبار الأسرة كلها في الديدان الدبوسية؟",a:"Eggs spread on hands and bedding, so contacts are commonly infected too.",aAr:"البيض ينتشر على اليدين والفراش، فالمخالطون مصابون غالباً أيضاً."},
   {q:"How do schistosomes enter the body?",qAr:"كيف تدخل البلهارسيا الجسم؟",a:"They penetrate skin in fresh water and cause bladder or bowel disease.",aAr:"تخترق الجلد في الماء العذب وتسبب مرض المثانة أو الأمعاء."}]}},
"NV-L03-008": { caseStudy: {
  patient: "Mr Samy, 70, on broad antibiotics for pneumonia, now has watery diarrhoea and a sore, red perineal area.",
  patientAr: "السيد سامي، ٧٠ سنة، على مضادات واسعة لالتهاب رئوي، لديه الآن إسهال مائي ومنطقة عجان حمراء مؤلمة.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"37.9 °C"},{label:"Pulse",labelAr:"النبض",value:"102/min"},{label:"Stool",labelAr:"البراز",value:"Watery, frequent"}],
  reasoningEn: "The colon holds the densest flora, mostly obligate anaerobes, and colonisation resistance works because residents occupy receptors and nutrients. Antibiotics disturb that community, letting opportunists multiply; the same species is normal in its own site and a pathogen elsewhere. Gut bacteria also make short chain fatty acids, vitamin K and some B vitamins.",
  reasoningAr: "القولون يحمل أكثف فلورا، معظمها لاهوائية إجبارية، ومقاومة الاستعمار تعمل لأن المقيمين يشغلون المستقبلات والمغذيات. المضادات تزعج هذا المجتمع فتتكاثر الانتهازية؛ والنوع نفسه طبيعي في موقعه وممرض في غيره. بكتيريا الأمعاء تصنع أيضاً أحماضاً دهنية قصيرة وفيتامين K وبعض فيتامينات B.",
  steps: [
   {en:"1. Assess hydration, stool frequency, abdominal pain and skin integrity; start a stool chart.",ar:"١. قيّم الترطيب وتكرار البراز وألم البطن وسلامة الجلد؛ وابدأ جدول براز."},
   {en:"2. Use contact precautions and soap-and-water hand hygiene as local policy directs for diarrhoea.",ar:"٢. استخدم احتياطات التماس ونظافة اليدين بالماء والصابون كما توجه السياسة المحلية للإسهال."},
   {en:"3. Send prescribed stool specimens correctly and review antibiotic need with the team.",ar:"٣. أرسل عينات البراز الموصوفة بطريقة صحيحة وراجع لزوم المضادات مع الفريق."},
   {en:"4. Protect skin, support fluids and nutrition, and explain why flora normally protects him.",ar:"٤. احمِ الجلد وادعم السوائل والتغذية واشرح لماذا تحميه الفلورا عادة."}],
  mistakes: [
   {en:"Calling every loose stool 'just the antibiotic' without specimen or precautions.",ar:"اعتبار كل براز رخو «من المضاد فقط» دون عينة أو احتياطات."},
   {en:"Using alcohol rub alone when soap and water is directed.",ar:"استخدام الكحول وحده عندما يُوجَّه الماء والصابون."},
   {en:"Stopping prescribed antibiotics independently instead of escalating review.",ar:"إيقاف المضادات الموصوفة مستقلاً بدل تصعيد المراجعة."}],
  escalate: [
   {en:"Blood in stool, severe abdominal pain or distension.",ar:"دم في البراز أو ألم بطن شديد أو انتفاخ."},
   {en:"Dizziness, dry mouth, falling urine output or confusion.",ar:"دوخة أو جفاف فم أو نقص بول أو تشوش."},
   {en:"Fever rising or diarrhoea spreading to other patients.",ar:"حمى صاعدة أو إسهال ينتشر لمرضى آخرين."}],
  selfCheck: [
   {q:"How does colonisation resistance protect us?",qAr:"كيف تحمينا مقاومة الاستعمار؟",a:"Resident organisms occupy receptors and nutrients, leaving little room for newcomers.",aAr:"الكائنات المقيمة تشغل المستقبلات والمغذيات، فتترك مكاناً قليلاً للقادمين."},
   {q:"Why do lactobacilli matter in the vagina?",qAr:"لماذا تهم العصيات اللبنية في المهبل؟",a:"They keep the vagina acidic in reproductive-age women, suppressing pathogens.",aAr:"تُبقي المهبل حمضياً عند نساء سن الإنجاب، فتكبح الممرضات."}]}},
"NV-L03-009": { caseStudy: {
  patient: "Mrs Nadia, 55, admitted for elective surgery, has a positive MRSA surveillance swab but no wound, fever or symptoms.",
  patientAr: "السيدة نادية، ٥٥ سنة، دخلت لجراحة اختيارية، مسحة مراقبة MRSA إيجابية لديها لكن بلا جرح أو حمى أو أعراض.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"36.6 °C"},{label:"Pulse",labelAr:"النبض",value:"78/min"},{label:"Skin",labelAr:"الجلد",value:"Intact, no lesions"}],
  reasoningEn: "Colonisation is adherence and multiplication without tissue damage, so a positive surveillance swab does not by itself need treatment — but a colonised patient is still a transmission reservoir. Invasion means crossing a barrier or overwhelming local defences, and incubation periods from hours to years set contact-tracing windows.",
  reasoningAr: "الاستعمار التصاق وتكاثر دون ضرر نسيجي، فمسحة مراقبة إيجابية لا تحتاج علاجاً بذاتها — لكن المريض المستعمَر يبقى مستودع انتقال. الغزو عبور حاجز أو التغلب على الدفاعات المحلية، وفترات الحضانة من ساعات إلى سنوات تحدد نوافذ تتبع المخالطين.",
  steps: [
   {en:"1. Explain colonisation versus infection in plain language and check her understanding.",ar:"١. اشرح الاستعمار مقابل العدوى بلغة بسيطة وتأكد من فهمها."},
   {en:"2. Apply contact precautions and decolonisation only as local policy prescribes.",ar:"٢. طبّق احتياطات التماس وإزالة الاستعمار فقط كما تصف السياسة المحلية."},
   {en:"3. Protect skin integrity and any future wound or line site — entry points invite invasion.",ar:"٣. احمِ سلامة الجلد وأي موقع جرح أو خط مستقبلي — منافذ الدخول تدعو الغزو."},
   {en:"4. Document the result and precautions so every shift and department knows.",ar:"٤. وثّق النتيجة والاحتياطات لتعرف كل وردية وقسم."}],
  mistakes: [
   {en:"Starting antibiotics for a surveillance swab alone.",ar:"بدء مضادات لمسحة مراقبة وحدها."},
   {en:"Dropping precautions because she 'is not really infected'.",ar:"إسقاط الاحتياطات لأنها «ليست مصابة فعلاً»."},
   {en:"Telling her she is dirty or to blame for carrying MRSA.",ar:"إخبارها أنها متسخة أو مذنبة لحملها MRSA."}],
  escalate: [
   {en:"New wound redness, pus, fever or pain suggesting invasion.",ar:"احمرار جرح جديد أو صديد أو حمى أو ألم يوحي بالغزو."},
   {en:"A planned invasive procedure without the team knowing her status.",ar:"إجراء غازٍ مخطط دون معرفة الفريق بحالتها."},
   {en:"Similar positive results appearing in neighbouring patients.",ar:"ظهور نتائج إيجابية مشابهة عند مرضى مجاورين."}],
  selfCheck: [
   {q:"Does colonisation always need antibiotic treatment?",qAr:"هل يحتاج الاستعمار دائماً علاجاً بالمضادات؟",a:"No — a positive MRSA surveillance swab alone does not by itself need treatment.",aAr:"لا — مسحة مراقبة MRSA إيجابية وحدها لا تحتاج علاجاً بذاتها."},
   {q:"Why does the incubation period matter to nurses?",qAr:"لماذا تهم فترة الحضانة الممرضين؟",a:"It sets the window for contact tracing and prophylaxis.",aAr:"تحدد نافذة تتبع المخالطين والوقاية."}]}},
"NV-L03-010": { caseStudy: {
  patient: "Mr Fathy, 66, with a gram-negative urinary infection, shakes and feels worse shortly after his first prescribed antibiotic dose.",
  patientAr: "السيد فتحي، ٦٦ سنة، بعدوى بولية سالبة الغرام، يرتجف ويشعر بسوء بعد وقت قصير من أول جرعة مضاد موصوفة.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"39.2 °C"},{label:"Pulse",labelAr:"النبض",value:"122/min"},{label:"Blood pressure",labelAr:"ضغط الدم",value:"96/58 mmHg"}],
  reasoningEn: "Endotoxin is released when gram-negative cells die, so killing them can transiently worsen the patient; lipid A triggers fever, capillary leak and clotting through toll-like receptor 4. Exotoxins differ: A-B toxins deliver a damaging subunit, tetanus blocks inhibitory transmitters, botulinum blocks acetylcholine, and superantigens cause massive cytokine release.",
  reasoningAr: "السم الداخلي يُطلق عندما تموت خلايا سالبة الغرام، فقتلها قد يسوء المريض مؤقتاً؛ والليبيد A يثير الحمى وتسرب الشعيرات والتجلط عبر مستقبل TLR4. السموم الخارجية مختلفة: سموم A-B توصل وحدة ضارة، والتيتانوس يمنع الناقلات المثبطة، والبوتولينوم يمنع الأستيل كولين، والمستضدات الفائقة تسبب إطلاق سيتوكينات هائلاً.",
  steps: [
   {en:"1. Reassess airway, breathing, circulation, temperature trend and urine output immediately.",ar:"١. أعد تقييم مجرى الهواء والتنفس والدورة واتجاه الحرارة وكمية البول فوراً."},
   {en:"2. Escalate the change urgently and give prescribed fluids and monitoring as ordered.",ar:"٢. صعّد التغيّر عاجلاً وأعطِ السوائل والمراقبة الموصوفة كما أُمر."},
   {en:"3. Do not stop prescribed therapy on your own; report timing of dose and deterioration.",ar:"٣. لا توقف العلاج الموصوف وحدك؛ أبلغ عن توقيت الجرعة والتدهور."},
   {en:"4. Watch for rash, bleeding, mottled skin or confusion suggesting clotting and leak.",ar:"٤. راقب الطفح أو النزيف أو الجلد المرقش أو التشوش الموحي بالتجلط والتسرب."}],
  mistakes: [
   {en:"Assuming worsening after a dose always means allergy and missing endotoxin effects.",ar:"افتراض أن السوء بعد جرعة يعني حساسية دائماً وفوات آثار السم الداخلي."},
   {en:"Trusting that sterilised equipment cannot carry heat-stable endotoxin.",ar:"الوثوق أن معدات معقمة لا تحمل سماً داخلياً ثابتاً للحرارة."},
   {en:"Waiting for the next routine observation round in a deteriorating patient.",ar:"انتظار جولة الملاحظة الروتينية التالية عند مريض متدهور."}],
  escalate: [
   {en:"Falling blood pressure, rapid breathing, confusion or oliguria.",ar:"هبوط ضغط الدم أو تنفس سريع أو تشوش أو قلة بول."},
   {en:"Purple rash, bleeding, or cold mottled limbs.",ar:"طفح بنفسجي أو نزيف أو أطراف باردة مرقشة."},
   {en:"Muscle rigidity, spasms, drooping eyelids or weak swallow suggesting neurotoxin disease.",ar:"تيبّس عضلي أو تشنجات أو تدلي جفون أو ضعف بلع يوحي بمرض سم عصبي."}],
  selfCheck: [
   {q:"Why can a patient worsen as gram-negative bacteria are killed?",qAr:"لماذا قد يسوء مريض عند قتل بكتيريا سالبة الغرام؟",a:"Dying cells release endotoxin, whose lipid A drives fever, leak and clotting.",aAr:"الخلايا الميتة تطلق سماً داخلياً يقود ليبيد A فيه الحمى والتسرب والتجلط."},
   {q:"How do tetanus and botulinum toxins differ?",qAr:"كيف يختلف سما التيتانوس والبوتولينوم؟",a:"Tetanus blocks inhibitory transmitters causing spasm; botulinum blocks acetylcholine causing flaccid weakness.",aAr:"التيتانوس يمنع الناقلات المثبطة مسبباً تشنجاً؛ والبوتولينوم يمنع الأستيل كولين مسبباً ضعفاً رخواً."}]}},
"NV-L03-011": { caseStudy: {
  patient: "Mrs Mona, 58, with endocarditis risk and a bloodstream infection, has prescribed antibiotics scheduled around the clock; a dose is about to be delayed for a scan.",
  patientAr: "السيدة منى، ٥٨ سنة، مع خطر التهاب شغاف وعدوى مجرى دم، مضاداتها الموصوفة مجدولة على مدار الساعة؛ وجرعة على وشك التأخير بسبب أشعة.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"38.4 °C"},{label:"Pulse",labelAr:"النبض",value:"104/min"},{label:"Dose due",labelAr:"موعد الجرعة",value:"Now"}],
  reasoningEn: "Targets explain choices: beta-lactams and vancomycin attack cell-wall synthesis, while aminoglycosides, macrolides, tetracyclines and clindamycin bind the 70S ribosome; a peptidoglycan drug cannot work without a wall. Bactericidal therapy is preferred where host defences cannot reach, beta-lactams depend on time above the minimum inhibitory concentration, and aminoglycosides on a high peak.",
  reasoningAr: "الأهداف تفسّر الاختيارات: البيتا لاكتام والفانكومايسين يهاجمان بناء جدار الخلية، بينما الأمينوغليكوزيدات والماكروليدات والتتراسيكلينات والكليندامايسين ترتبط بريبوسوم 70S؛ ودواء الببتيدوغليكان لا يعمل بلا جدار. العلاج القاتل للبكتيريا مفضل حيث لا تصل دفاعات المضيف، والبيتا لاكتام يعتمد على زمن فوق التركيز المثبط الأدنى، والأمينوغليكوزيدات على ذروة عالية.",
  steps: [
   {en:"1. Protect dose timing: coordinate the scan around the dose or escalate the clash early.",ar:"١. احمِ توقيت الجرعة: نسّق الأشعة حولها أو صعّد التعارض مبكراً."},
   {en:"2. Check allergy history, prescribed route and infusion instructions before giving.",ar:"٢. تحقق من تاريخ الحساسية والطريق الموصوف وتعليمات التسريب قبل الإعطاء."},
   {en:"3. Monitor temperature trend, line site, rash and urine output after doses.",ar:"٣. راقب اتجاه الحرارة وموقع الخط والطفح وكمية البول بعد الجرعات."},
   {en:"4. Document exact administration times so time-above-MIC reasoning stays honest.",ar:"٤. وثّق أوقات الإعطاء الدقيقة ليبقى منطق الزمن فوق التركيز المثبط صادقاً."}],
  mistakes: [
   {en:"Letting doses drift hours late because the patient 'looks better'.",ar:"ترك الجرعات تتأخر ساعات لأن المريضة «تبدو أفضل»."},
   {en:"Expecting a cell-wall drug to treat an organism without a wall.",ar:"توقع أن يعالج دواء جدار الخلية كائناً بلا جدار."},
   {en:"Skipping allergy checks when a drug class is familiar.",ar:"تخطي فحص الحساسية عندما تكون فئة الدواء مألوفة."}],
  escalate: [
   {en:"Rash, swelling, wheeze or collapse after a dose.",ar:"طفح أو تورم أو صفير أو انهيار بعد جرعة."},
   {en:"Persistent fever, new murmur symptoms, breathlessness or chest pain.",ar:"حمى مستمرة أو أعراض نفخة جديدة أو ضيق نفس أو ألم صدر."},
   {en:"Falling urine output or hearing/balance change on relevant therapy.",ar:"نقص بول أو تغيّر سمع/توازن مع علاج ذي صلة."}],
  selfCheck: [
   {q:"Which antibiotics bind the 70S ribosome?",qAr:"أي مضادات ترتبط بريبوسوم 70S؟",a:"Aminoglycosides, macrolides, tetracyclines and clindamycin.",aAr:"الأمينوغليكوزيدات والماكروليدات والتتراسيكلينات والكليندامايسين."},
   {q:"Why is bactericidal therapy preferred in endocarditis?",qAr:"لماذا يُفضل العلاج القاتل في التهاب الشغاف؟",a:"Host defences cannot reach organisms in vegetations well, so killing matters.",aAr:"دفاعات المضيف لا تصل جيداً للكائنات في النبتات، فالقتل مهم."}]}},
"NV-L03-012": { caseStudy: {
  patient: "A busy nurse is asked for blood cultures, urine and sputum from Mr Ibrahim, 71, who is febrile and about to start antibiotics.",
  patientAr: "طُلب من ممرضة مشغولة مزارع دم وبول وبلغم من السيد إبراهيم، ٧١ سنة، المحموم وعلى وشك بدء المضادات.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"38.9 °C"},{label:"Pulse",labelAr:"النبض",value:"112/min"},{label:"Respiratory rate",labelAr:"معدل التنفس",value:"24/min"}],
  reasoningEn: "The specimen decides the answer: sample the site of infection, collect before antibiotics whenever possible, and get adequate volume at the right time. Blood cultures need two or more sets from separate sites, urine comes from midstream clean catch or the catheter port never the bag, and sputum must be deep and purulent, not saliva.",
  reasoningAr: "العينة تقرر الإجابة: خذ من موقع العدوى، واجمع قبل المضادات كلما أمكن، واحصل على حجم كافٍ في الوقت الصحيح. مزارع الدم تحتاج مجموعتين أو أكثر من مواقع منفصلة، والبول من منتصف التيار النظيف أو منفذ القسطرة لا الكيس أبداً، والبلغم يجب أن يكون عميقاً قيحياً لا لعاباً.",
  steps: [
   {en:"1. Collect specimens before the first antibiotic dose whenever possible, without delaying urgent therapy.",ar:"١. اجمع العينات قبل أول جرعة مضاد كلما أمكن، دون تأخير علاج عاجل."},
   {en:"2. Take two or more blood-culture sets from separate sites with adequate volume and skin antisepsis.",ar:"٢. خذ مجموعتين أو أكثر لمزرعة الدم من مواقع منفصلة بحجم كافٍ وتطهير جلد."},
   {en:"3. Obtain urine by clean-catch midstream or catheter sampling port, never from the bag.",ar:"٣. احصل على البول من منتصف التيار النظيف أو منفذ أخذ عينة القسطرة، لا من الكيس أبداً."},
   {en:"4. Coach a deep cough for purulent sputum, label accurately, and transport promptly and safely.",ar:"٤. درّب على سعال عميق لبلغم قيحي، وسمِّ بدقة، وانقل بسرعة وأمان."}],
  mistakes: [
   {en:"Sending urine from the drainage bag and trusting the result.",ar:"إرسال بول من كيس التصريف والوثوق بالنتيجة."},
   {en:"Sending saliva labelled as sputum.",ar:"إرسال لعاب مسمى بلغماً."},
   {en:"One underfilled blood-culture bottle from one site.",ar:"زجاجة مزرعة دم واحدة ناقصة الحجم من موقع واحد."}],
  escalate: [
   {en:"He deteriorates while specimens are being collected — call for help and treat first.",ar:"يتدهور أثناء جمع العينات — اطلب مساعدة وعالج أولاً."},
   {en:"Specimens rejected, unlabelled, or delayed in transport.",ar:"عينات مرفوضة أو غير مسماة أو متأخرة في النقل."},
   {en:"No urine output or inability to produce sputum despite coaching.",ar:"لا بول أو عجز عن إنتاج بلغم رغم التدريب."}],
  selfCheck: [
   {q:"Why two or more blood-culture sets from separate sites?",qAr:"لماذا مجموعتان أو أكثر لمزرعة الدم من مواقع منفصلة؟",a:"Adequate volume and separate sites improve detection and help judge contamination.",aAr:"الحجم الكافي والمواقع المنفصلة يحسّنان الكشف ويساعدان على الحكم على التلوث."},
   {q:"What makes a sputum specimen useless?",qAr:"ما الذي يجعل عينة البلغم عديمة الفائدة؟",a:"Saliva instead of deep, purulent sputum from the lower airway.",aAr:"اللعاب بدل بلغم عميق قيحي من مجرى الهواء السفلي."}]}},
"NV-L03-013": { caseStudy: {
  patient: "Mrs Salwa, 64, day 4 with a central line, develops fever and redness at the insertion site.",
  patientAr: "السيدة سلوى، ٦٤ سنة، في اليوم الرابع بخط مركزي، ظهرت عليها حمى واحمرار عند موقع الإدخال.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"38.7 °C"},{label:"Pulse",labelAr:"النبض",value:"110/min"},{label:"Line site",labelAr:"موقع الخط",value:"Red, tender"}],
  reasoningEn: "Read her chain: skin organisms are the agent and reservoir, hands and hubs transmit, the line is the portal of entry, and illness weakens the host. Tracing one device points to interventions that matter — hand hygiene and cleaning break transmission, aseptic device care protects entry, and vaccination and glucose control strengthen the host.",
  reasoningAr: "اقرأ سلسلتها: كائنات الجلد العامل والمستودع، واليدان ووصلات الخط تنقل، والخط منفذ الدخول، والمرض يُضعف المضيف. تتبع جهاز واحد يشير لتدخلات مهمة — نظافة اليدين والتنظيف يكسران الانتقال، والعناية المعقمة بالجهاز تحمي الدخول، والتطعيم وضبط السكر يقويان المضيف.",
  steps: [
   {en:"1. Assess the site, dressing integrity, fever trend and whether the line is still needed.",ar:"١. قيّم الموقع وسلامة الضمادة واتجاه الحمى وهل الخط ما زال لازماً."},
   {en:"2. Use hand hygiene and aseptic non-touch technique for every hub access.",ar:"٢. استخدم نظافة اليدين وأسلوب عدم اللمس المعقم لكل وصول لوصلات الخط."},
   {en:"3. Escalate fever with a line in place and take prescribed cultures correctly.",ar:"٣. صعّد الحمى مع وجود خط وخذ المزارع الموصوفة بطريقة صحيحة."},
   {en:"4. Document site appearance and daily line-need review.",ar:"٤. وثّق مظهر الموقع ومراجعة لزوم الخط يومياً."}],
  mistakes: [
   {en:"Accessing the hub without cleaning it because the infusion is urgent.",ar:"الوصول لوصلة الخط دون تنظيفها لأن التسريب عاجل."},
   {en:"Keeping a line 'just in case' after its indication ends.",ar:"إبقاء خط «احتياطاً» بعد انتهاء داعيه."},
   {en:"Covering a red site with a fresh dressing and not reporting it.",ar:"تغطية موقع أحمر بضمادة جديدة دون الإبلاغ عنه."}],
  escalate: [
   {en:"Pus, spreading redness, line leaking or swelling of the limb.",ar:"صديد أو احمرار منتشر أو تسرب خط أو تورم الطرف."},
   {en:"Rigors during infusion, confusion or falling blood pressure.",ar:"رعشة أثناء التسريب أو تشوش أو هبوط ضغط الدم."},
   {en:"Chest pain or breathlessness with a central line in place.",ar:"ألم صدر أو ضيق نفس مع وجود خط مركزي."}],
  selfCheck: [
   {q:"Name the six links in order.",qAr:"سمِّ الحلقات الست بالترتيب.",a:"Agent, reservoir, exit, transmission, entry, susceptible host.",aAr:"العامل، المستودع، الخروج، الانتقال، الدخول، المضيف القابل."},
   {q:"Which links do hand hygiene and aseptic technique break?",qAr:"أي حلقات تكسرها نظافة اليدين والأسلوب المعقم؟",a:"Hand hygiene breaks transmission; aseptic device care protects the portal of entry.",aAr:"نظافة اليدين تكسر الانتقال؛ والعناية المعقمة بالجهاز تحمي منفذ الدخول."}]}},
"NV-L03-014": { caseStudy: {
  patient: "Mr George, 69, has profuse diarrhoea after antibiotics; the shared toilet and bed rails are in constant use by the bay.",
  patientAr: "السيد جورج، ٦٩ سنة، لديه إسهال غزير بعد المضادات؛ والمرحاض المشترك وحواجز الأسرّة في استخدام مستمر بالعنبر.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"37.8 °C"},{label:"Pulse",labelAr:"النبض",value:"100/min"},{label:"Stool",labelAr:"البراز",value:"Profuse, watery"}],
  reasoningEn: "Indirect contact through hands and shared equipment is the commonest hospital route, and MRSA and VRE spread mainly by contact. C. difficile spores survive on surfaces and need soap and water plus sporicidal cleaning. Droplets fall within about one to two metres and are stopped by a surgical mask, without negative pressure.",
  reasoningAr: "التماس غير المباشر عبر اليدين والمعدات المشتركة أشيع طريق بالمستشفى، وMRSA وVRE ينتشران بالتماس أساساً. أبواغ المطثية العسيرة تنجو على الأسطح وتحتاج ماء وصابوناً وتنظيفاً قاتلاً للأبواغ. القطرات تسقط خلال متر إلى مترين تقريباً ويوقفها قناع جراحي، دون ضغط سلبي.",
  steps: [
   {en:"1. Isolate or cohort as policy directs, with a dedicated toilet where possible.",ar:"١. اعزل أو جمّع كما توجه السياسة، مع مرحاض مخصص إن أمكن."},
   {en:"2. Use gloves and gown for contact and soap-and-water hand hygiene after care.",ar:"٢. استخدم قفازات وثوباً للتماس ونظافة يدين بالماء والصابون بعد الرعاية."},
   {en:"3. Ensure sporicidal cleaning of rails, toilet and shared equipment.",ar:"٣. تأكد من تنظيف قاتل للأبواغ للحواجز والمرحاض والمعدات المشتركة."},
   {en:"4. Send prescribed stool specimen and monitor hydration and output.",ar:"٤. أرسل عينة البراز الموصوفة وراقب الترطيب والخارج."}],
  mistakes: [
   {en:"Relying on alcohol rub alone after spore-forming diarrhoea care.",ar:"الاعتماد على الكحول وحده بعد رعاية إسهال مكوّن للأبواغ."},
   {en:"Sharing a commode between bays without cleaning.",ar:"مشاركة كرسي مرحاض بين العنابر دون تنظيف."},
   {en:"Putting a droplet patient in negative pressure while a contact patient shares equipment.",ar:"وضع مريض قطرات في ضغط سلبي بينما مريض تماس يشارك المعدات."}],
  escalate: [
   {en:"Blood in stool, severe pain, distension or dehydration.",ar:"دم في البراز أو ألم شديد أو انتفاخ أو جفاف."},
   {en:"Other patients in the bay developing diarrhoea.",ar:"ظهور إسهال عند مرضى آخرين بالعنبر."},
   {en:"Fever, confusion or falling urine output.",ar:"حمى أو تشوش أو نقص بول."}],
  selfCheck: [
   {q:"What is the commonest hospital transmission route?",qAr:"ما أشيع طريق انتقال بالمستشفى؟",a:"Indirect contact through hands and shared equipment.",aAr:"التماس غير المباشر عبر اليدين والمعدات المشتركة."},
   {q:"Which diseases spread by droplets, and what stops them?",qAr:"أي أمراض تنتشر بالقطرات، وما يوقفها؟",a:"Influenza, pertussis and meningococcal disease; a surgical mask and separation.",aAr:"الإنفلونزا والسعال الديكي ومرض المكورات السحائية؛ وقناع جراحي وفصل."}]}},
"NV-L03-015": { caseStudy: {
  patient: "A new nurse asks why she needs gloves and eye protection to suction a patient with no infection diagnosis who is coughing secretions.",
  patientAr: "تسأل ممرضة جديدة لماذا تحتاج قفازات وحماية عين لشفط مريض بلا تشخيص عدوى يسعل إفرازات.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"37.6 °C"},{label:"Oxygen saturation",labelAr:"تشبع الأكسجين",value:"94% on air"},{label:"Secretions",labelAr:"الإفرازات",value:"Copious, coughing"}],
  reasoningEn: "Standard precautions apply to every patient because anyone may be infectious, and they protect both directions. Choose protection by the task and splash risk, not the diagnosis: hand hygiene, gloves, gown, mask and eye protection as indicated. One pair of gloves for many tasks contaminates everything touched.",
  reasoningAr: "الاحتياطات القياسية تنطبق على كل مريض لأن أي شخص قد يكون معدياً، وتحمي في الاتجاهين. اختر الحماية بحسب المهمة وخطر الرذاذ لا التشخيص: نظافة يدين وقفازات وثوب وقناع وحماية عين حسب الحاجة. زوج قفازات واحد لمهام كثيرة يلوث كل ما يُلمس.",
  steps: [
   {en:"1. Assess splash risk, clean hands, and put on gloves, mask and eye protection for suctioning.",ar:"١. قيّم خطر الرذاذ ونظّف يديك والبس قفازات وقناعاً وحماية عين للشفط."},
   {en:"2. Use sterile technique for the airway catheter as policy requires and monitor saturation.",ar:"٢. استخدم أسلوباً معقماً لقسطرة مجرى الهواء كما تتطلب السياسة وراقب التشبع."},
   {en:"3. Remove PPE safely, dispose of waste correctly, and clean hands again.",ar:"٣. اخلع معدات الوقاية بأمان وتخلّص من النفايات بطريقة صحيحة ونظّف يديك مجدداً."},
   {en:"4. Handle sharps and spills by policy, never recapping by hand.",ar:"٤. تعامل مع الأدوات الحادة والانسكابات بالسياسة، دون إعادة غطاء باليد أبداً."}],
  mistakes: [
   {en:"Choosing PPE by diagnosis label instead of task splash risk.",ar:"اختيار معدات الوقاية بتشخيص بدل خطر رذاذ المهمة."},
   {en:"Wearing one pair of gloves through suctioning, charting and door handles.",ar:"لبس زوج قفازات واحد عبر الشفط والتوثيق ومقابض الأبواب."},
   {en:"Skipping eye protection because the conjunctiva 'is not a real entry point'.",ar:"تخطي حماية العين لأن الملتحمة «ليست منفذ دخول حقيقياً»."}],
  escalate: [
   {en:"Saturation falling, distress, or inability to clear secretions.",ar:"تشبع هابط أو ضائقة أو عجز عن إزالة الإفرازات."},
   {en:"Splash to eyes or broken skin, or a sharps injury.",ar:"رذاذ في العينين أو جلد مجروح أو إصابة أداة حادة."},
   {en:"Blood-stained secretions or new fever after the procedure.",ar:"إفرازات مدممة أو حمى جديدة بعد الإجراء."}],
  selfCheck: [
   {q:"What decides PPE choice under standard precautions?",qAr:"ما الذي يقرر اختيار معدات الوقاية في الاحتياطات القياسية؟",a:"The task and splash risk, not the diagnosis.",aAr:"المهمة وخطر الرذاذ، لا التشخيص."},
   {q:"Do gloves replace hand hygiene?",qAr:"هل تحل القفازات محل نظافة اليدين؟",a:"Never — hands are cleaned before donning and after removal.",aAr:"أبداً — تُنظَّف اليدان قبل اللبس وبعد الخلع."}]}},
"NV-L03-016": { caseStudy: {
  patient: "Three admissions arrive together: one with MRSA in a wound, one coughing with suspected influenza, and one with suspected tuberculosis.",
  patientAr: "تصل ثلاث حالات معاً: واحدة بـMRSA في جرح، وواحدة تسعل باشتباه إنفلونزا، وواحدة باشتباه سل.",
  vitals: [{label:"MRSA patient",labelAr:"مريض MRSA",value:"Wound draining"},{label:"Influenza suspect",labelAr:"مشتبه الإنفلونزا",value:"Coughing, febrile"},{label:"TB suspect",labelAr:"مشتبه السل",value:"Chronic cough, weight loss"}],
  reasoningEn: "Match precautions to route: contact needs gloves and gown for every contact with patient and immediate environment plus dedicated equipment; droplet needs a surgical mask and at least one metre separation; airborne needs negative pressure and a fitted respirator. For spore formers, soap and water replaces alcohol rub.",
  reasoningAr: "طابق الاحتياطات مع الطريق: التماس يحتاج قفازات وثوباً لكل تماس مع المريض ومحيطه المباشر ومعدات مخصصة؛ والقطرات قناعاً جراحياً وفصلاً متراً على الأقل؛ والهواء ضغطاً سلبياً وجهاز تنفس محكماً. وللمكوّنة للأبواغ يحل الماء والصابون محل الكحول.",
  steps: [
   {en:"1. Place each patient by route, put clear signs up, and stock PPE at each door.",ar:"١. ضع كل مريض بحسب الطريق وضع لافتات واضحة وجهّز معدات الوقاية عند كل باب."},
   {en:"2. Dedicate equipment to the contact room and clean shared items between patients.",ar:"٢. خصّص معدات لغرفة التماس ونظّف المشتركة بين المرضى."},
   {en:"3. Mask the droplet patient for transport and warn the receiving department in advance.",ar:"٣. ضع قناعاً لمريض القطرات للنقل وحذّر القسم المستقبِل مسبقاً."},
   {en:"4. Keep the airborne room door closed and fit-check the respirator every entry.",ar:"٤. أبقِ باب غرفة الهواء مغلقاً وتحقق من إحكام جهاز التنفس عند كل دخول."}],
  mistakes: [
   {en:"Using a surgical mask as airborne protection.",ar:"استخدام قناع جراحي حمايةً من الهواء."},
   {en:"Removing droplet precautions before 24 hours of effective treatment where that rule applies.",ar:"رفع احتياطات القطرات قبل ٢٤ ساعة علاج فعال حيث تنطبق القاعدة."},
   {en:"Sharing a thermometer between isolation rooms without cleaning.",ar:"مشاركة ترمومتر بين غرف عزل دون تنظيف."}],
  escalate: [
   {en:"No negative-pressure room available for an airborne suspect.",ar:"لا غرفة ضغط سلبي متاحة لمشتبه هواء."},
   {en:"A patient deteriorates and needs urgent transfer — warn receivers first.",ar:"مريض يتدهور ويحتاج نقلاً عاجلاً — حذّر المستقبِلين أولاً."},
   {en:"Staff or contacts developing matching symptoms.",ar:"ظهور أعراض مطابقة على طاقم أو مخالطين."}],
  selfCheck: [
   {q:"What are the core droplet measures?",qAr:"ما إجراءات القطرات الأساسية؟",a:"A surgical mask and at least one metre of separation; patient masked in transport.",aAr:"قناع جراحي وفصل متر على الأقل؛ والمريض مقنّع في النقل."},
   {q:"When does soap and water replace alcohol rub in contact precautions?",qAr:"متى يحل الماء والصابون محل الكحول في احتياطات التماس؟",a:"For spore-forming organisms.",aAr:"للكائنات المكوّنة للأبواغ."}]}},
"NV-L03-017": { caseStudy: {
  patient: "An audit shows Nurse Dina cleans hands before touching patients but rarely after touching bed rails and curtains, then starts a dressing.",
  patientAr: "يُظهر تدقيق أن الممرضة دينا تنظّف يديها قبل لمس المرضى لكن نادراً بعد لمس حواجز الأسرّة والستائر، ثم تبدأ تضميداً.",
  vitals: [{label:"Observed moments",labelAr:"اللحظات الملاحظة",value:"1 and 4 done; 2 and 5 missed"},{label:"Next task",labelAr:"المهمة التالية",value:"Aseptic dressing"}],
  reasoningEn: "Hands are the main vehicle for cross transmission. The five moments are before patient contact, before aseptic procedure, after fluid exposure risk, after patient contact, and after touching surroundings. Missing moment two contaminates a procedure site; missing moment five transmits organisms from the bed area without touching the patient.",
  reasoningAr: "اليدان المركبة الرئيسية للانتقال المتبادل. اللحظات الخمس: قبل تماس المريض، قبل إجراء معقم، بعد خطر التعرض للسوائل، بعد تماس المريض، وبعد لمس المحيط. فوات اللحظة الثانية يلوث موقع إجراء؛ وفوات الخامسة ينقل كائنات من منطقة السرير دون لمس المريض.",
  steps: [
   {en:"1. Stop before the dressing and clean hands — moment two — with full technique coverage.",ar:"١. توقف قبل التضميد ونظّف يديك — اللحظة الثانية — بتغطية أسلوب كاملة."},
   {en:"2. Use alcohol rub for hands not visibly soiled; soap and water when soiled or after spore formers.",ar:"٢. استخدم الكحول ليدين غير متسختين ظاهرياً؛ والماء والصابون عند الاتساخ أو بعد المكوّنة للأبواغ."},
   {en:"3. Clean hands after surroundings — rails, curtains, charts — even without patient contact.",ar:"٣. نظّف يديك بعد المحيط — الحواجز والستائر والملفات — حتى دون تماس مريض."},
   {en:"4. Keep nails short, remove hand jewellery per policy, and report sore skin.",ar:"٤. أبقِ الأظافر قصيرة واخلع مجوهرات اليد بالسياسة وأبلغ عن جلد مؤلم."}],
  mistakes: [
   {en:"Counting a quick splash of rub without covering thumbs and fingertips.",ar:"اعتبار رشة كحول سريعة دون تغطية الإبهامين وأطراف الأصابع."},
   {en:"Cleaning hands, then touching the curtain, then starting the aseptic task.",ar:"تنظيف اليدين ثم لمس الستارة ثم بدء المهمة المعقمة."},
   {en:"Wearing rings and long nails that shelter organisms.",ar:"لبس خواتم وأظافر طويلة تأوي الكائنات."}],
  escalate: [
   {en:"No rub, soap or towels at the point of care.",ar:"لا كحول أو صابون أو مناشف عند نقطة الرعاية."},
   {en:"Dermatitis that stops effective hand hygiene — occupational health review.",ar:"التهاب جلد يمنع نظافة يدين فعالة — مراجعة صحة مهنية."},
   {en:"Repeated missed moments in a team during an outbreak.",ar:"لحظات فائتة متكررة في فريق أثناء تفشٍّ."}],
  selfCheck: [
   {q:"Which moment protects an aseptic site?",qAr:"أي لحظة تحمي موقعاً معقماً؟",a:"Moment two — immediately before an aseptic procedure.",aAr:"اللحظة الثانية — مباشرة قبل إجراء معقم."},
   {q:"How fast does alcohol rub work on most vegetative organisms?",qAr:"كم سرعة عمل الكحول على معظم الكائنات الخضرية؟",a:"It kills most within seconds when technique and coverage are correct.",aAr:"يقتل معظمها خلال ثوانٍ عندما يكون الأسلوب والتغطية صحيحين."}]}},
"NV-L03-018": { caseStudy: {
  patient: "Nurse Tarek must enter an airborne isolation room, then later removes his PPE while chatting and touches his face with a gloved hand.",
  patientAr: "يجب أن يدخل الممرض طارق غرفة عزل هواء، ثم يخلع معدات الوقاية لاحقاً وهو يتحدث ويلمس وجهه بيد بقفاز.",
  vitals: [{label:"Room",labelAr:"الغرفة",value:"Airborne isolation"},{label:"PPE",labelAr:"معدات الوقاية",value:"Gown, respirator, eye protection, gloves"}],
  reasoningEn: "Each item has a job: gloves protect hands, gowns clothing and skin, a surgical mask stops droplets while a fitted respirator filters airborne particles, and eye protection guards the conjunctiva as a portal of entry. Donning order is hand hygiene, gown, mask or respirator, eye protection, gloves over gown cuffs — all before entering.",
  reasoningAr: "لكل عنصر وظيفة: القفازات تحمي اليدين، والثوب الملابس والجلد، والقناع الجراحي يوقف القطرات بينما جهاز التنفس المحكم يرشّح جسيمات الهواء، وحماية العين تحرس الملتحمة منفذ دخول. ترتيب اللبس: نظافة يدين، ثوب، قناع أو جهاز تنفس، حماية عين، قفازات فوق أكمام الثوب — كل ذلك قبل الدخول.",
  steps: [
   {en:"1. Clean hands, don gown, fit-check respirator, add eye protection, then gloves over cuffs.",ar:"١. نظّف يديك والبس الثوب وتحقق من إحكام جهاز التنفس وأضف حماية العين ثم قفازات فوق الأكمام."},
   {en:"2. Enter only when fully dressed; gather supplies first to avoid extra entries.",ar:"٢. ادخل فقط عندما تكتمل ملابسك؛ واجمع المستلزمات أولاً لتجنب دخول إضافي."},
   {en:"3. Doff slowly in the correct area, treating outer surfaces as contaminated, hands away from face.",ar:"٣. اخلَع ببطء في المنطقة الصحيحة، معاملاً الأسطح الخارجية كملوثة، ويديك بعيداً عن الوجه."},
   {en:"4. Clean hands after removal and explain PPE to the patient to reduce fear.",ar:"٤. نظّف يديك بعد الخلع واشرح معدات الوقاية للمريض لتقليل الخوف."}],
  mistakes: [
   {en:"Touching the face with a gloved hand during doffing.",ar:"لمس الوجه بيد بقفاز أثناء الخلع."},
   {en:"Wearing gloves under gown cuffs leaving wrist skin exposed.",ar:"لبس القفازات تحت أكمام الثوب تاركاً جلد الرسغ مكشوفاً."},
   {en:"Reusing single-use PPE because stock is low, without escalating supply.",ar:"إعادة استخدام معدات أحادية لأن المخزون منخفض، دون تصعيد الإمداد."}],
  escalate: [
   {en:"Respirator seal fails or the correct size is unavailable.",ar:"فشل إحكام جهاز التنفس أو عدم توفر المقاس الصحيح."},
   {en:"PPE tear, splash to face, or skin exposure during care.",ar:"تمزق معدات أو رذاذ على الوجه أو تعرض جلد أثناء الرعاية."},
   {en:"Patient distress or communication failure caused by PPE.",ar:"ضائقة مريض أو فشل تواصل بسبب معدات الوقاية."}],
  selfCheck: [
   {q:"State the donning order.",qAr:"اذكر ترتيب اللبس.",a:"Hand hygiene, gown, mask or respirator, eye protection, gloves.",aAr:"نظافة اليدين، الثوب، القناع أو جهاز التنفس، حماية العين، القفازات."},
   {q:"Why eye protection?",qAr:"لماذا حماية العين؟",a:"The conjunctiva is a portal of entry for organisms.",aAr:"الملتحمة منفذ دخول للكائنات."}]}},
"NV-L03-019": { caseStudy: {
  patient: "A student sets up a sterile field for catheterisation, then reaches across it for tape and answers a phone held to her ear.",
  patientAr: "تجهّز طالبة مجالاً معقماً لقسطرة، ثم تمد يدها عبره لشريط لاصق وترد على هاتف على أذنها.",
  vitals: [{label:"Procedure",labelAr:"الإجراء",value:"Urinary catheterisation"},{label:"Field",labelAr:"المجال",value:"Opened, then reached across"}],
  reasoningEn: "Medical asepsis reduces organisms for routine care; surgical asepsis eliminates all organisms including spores, and any break in a body barrier or entry into a sterile cavity needs sterile technique. Build the field on a clean dry surface at waist height, keep it in view, open by outer edges, and drop items on without touching it.",
  reasoningAr: "التعقيم الطبي يقلل الكائنات للرعاية الروتينية؛ والجراحي يقضي على كل الكائنات بما فيها الأبواغ، وأي كسر لحاجز جسم أو دخول تجويف معقم يحتاج أسلوباً معقماً. ابنِ المجال على سطح نظيف جاف بارتفاع الخصر، وأبقِه في نظرك، وافتح بالحواف الخارجية، وأسقط الأشياء دون لمسه.",
  steps: [
   {en:"1. Stop, declare the field broken, and rebuild it — reaching across and distraction break sterility.",ar:"١. توقف وأعلن كسر المجال وأعد بناءه — المد عبره والتشتيت يكسران التعقيم."},
   {en:"2. Prepare at waist height on a clean dry surface and keep the field in view at all times.",ar:"٢. جهّز بارتفاع الخصر على سطح نظيف جاف وأبقِ المجال في نظرك دائماً."},
   {en:"3. Open packaging by outer edges and drop items onto the field without touching it.",ar:"٣. افتح التغليف بالحواف الخارجية وأسقط الأشياء على المجال دون لمسه."},
   {en:"4. Pour solutions with the bottle lip away from the field, never over it; explain each step to the patient.",ar:"٤. اسكب المحاليل وشفة الزجاجة بعيداً عن المجال لا فوقه أبداً؛ واشرح كل خطوة للمريض."}],
  mistakes: [
   {en:"Turning your back on an open sterile field.",ar:"إدارة ظهرك لمجال معقم مفتوح."},
   {en:"Using a wet or torn wrapper because the inner item 'looks fine'.",ar:"استخدام غلاف مبلل أو ممزق لأن الداخل «يبدو سليماً»."},
   {en:"Reaching across the field instead of walking around.",ar:"المد عبر المجال بدل الدوران حوله."}],
  escalate: [
   {en:"Sterility broken mid-procedure with no replacement kit available.",ar:"كسر التعقيم أثناء إجراء دون طقم بديل متاح."},
   {en:"Patient moves, coughs over the field, or cannot tolerate positioning.",ar:"المريض يتحرك أو يسعل فوق المجال أو لا يتحمل الوضعية."},
   {en:"Repeated breaks suggesting training or staffing problems.",ar:"كسور متكررة توحي بمشكلات تدريب أو طاقم."}],
  selfCheck: [
   {q:"When is surgical asepsis required?",qAr:"متى يلزم التعقيم الجراحي؟",a:"Any break in a body barrier or entry into a sterile cavity.",aAr:"أي كسر لحاجز جسم أو دخول تجويف معقم."},
   {q:"How are solutions poured safely?",qAr:"كيف تُسكب المحاليل بأمان؟",a:"Bottle lip away from the field, never over it.",aAr:"شفة الزجاجة بعيداً عن المجال، لا فوقه أبداً."}]}},
"NV-L03-020": { caseStudy: {
  patient: "Mrs Huda, 72, needs a surgical wound dressing changed; the old dressing is soaked and the wound edges are pink.",
  patientAr: "السيدة هدى، ٧٢ سنة، تحتاج تغيير ضمادة جرح جراحي؛ الضمادة القديمة مشبعة وحواف الجرح وردية.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"37.4 °C"},{label:"Pain score",labelAr:"درجة الألم",value:"4/10"},{label:"Wound",labelAr:"الجرح",value:"Pink edges, moderate exudate"}],
  reasoningEn: "Prepare the environment and gather everything before starting; only the gloved nurse touches the sterile field while a helper opens packaging. Remove the old dressing with clean gloves, switch to sterile gloves, work clean to dirty, never return a used swab, and use a new swab for each stroke from least to most contaminated.",
  reasoningAr: "جهّز البيئة واجمع كل شيء قبل البدء؛ الممرضة بالقفازات فقط تلمس المجال المعقم بينما مساعد يفتح التغليف. أزل الضمادة القديمة بقفازات نظيفة، وبدّل لقفازات معقمة، واعمل من النظيف للمتسخ، ولا تُعد مسحة مستخدمة أبداً، واستخدم مسحة جديدة لكل ضربة من الأقل للأكثر تلوثاً.",
  steps: [
   {en:"1. Give prescribed pain relief in time, position comfortably, and gather all equipment first.",ar:"١. أعطِ مسكن الألم الموصوف في وقته وضعها براحة واجمع كل المعدات أولاً."},
   {en:"2. Remove the old dressing with clean gloves, assess the wound, then change to sterile gloves.",ar:"٢. أزل الضمادة القديمة بقفازات نظيفة وقيّم الجرح ثم بدّل لقفازات معقمة."},
   {en:"3. Clean least to most contaminated, new swab each stroke, never returning a used swab to the field.",ar:"٣. نظّف من الأقل للأكثر تلوثاً، مسحة جديدة لكل ضربة، دون إعادة مسحة مستخدمة للمجال أبداً."},
   {en:"4. Pack dead space loosely if prescribed, dress, measure and document the wound.",ar:"٤. احشُ الفراغ الميت برخو إن وُصف وضمّد وقِس ووثّق الجرح."}],
  mistakes: [
   {en:"Starting, then leaving the open wound to fetch forgotten tape.",ar:"البدء ثم ترك الجرح المفتوح لجلب شريط منسي."},
   {en:"Cleaning from the dirty edge inward with one swab.",ar:"التنظيف من الحافة المتسخة للداخل بمسحة واحدة."},
   {en:"Packing dead space tightly and causing pain and poor drainage.",ar:"حشو الفراغ الميت بإحكام مسبباً ألماً وتصريفاً ضعيفاً."}],
  escalate: [
   {en:"Pus, spreading redness, wound opening, or foul smell.",ar:"صديد أو احمرار منتشر أو فتح جرح أو رائحة كريهة."},
   {en:"Bleeding that soaks dressings quickly.",ar:"نزيف يشبع الضمادات بسرعة."},
   {en:"Fever, rising pain, or the patient feels generally worse.",ar:"حمى أو ألم صاعد أو شعور المريضة بسوء عام."}],
  selfCheck: [
   {q:"Which gloves remove the old dressing, and which dress the wound?",qAr:"أي قفازات تزيل الضمادة القديمة، وأيها تضمّد الجرح؟",a:"Clean gloves for removal, then sterile gloves for the wound.",aAr:"قفازات نظيفة للإزالة، ثم معقمة للجرح."},
   {q:"What direction do you clean, and how are swabs used?",qAr:"بأي اتجاه تنظّف، وكيف تُستخدم المسحات؟",a:"Least to most contaminated, a new swab for each stroke.",aAr:"من الأقل للأكثر تلوثاً، مسحة جديدة لكل ضربة."}]}},
"NV-L03-021": { caseStudy: {
  patient: "After a bedpan spill and a used endoscope tray arrive together, a helper wants to disinfect everything the same way, quickly.",
  patientAr: "بعد وصول انسكاب مبولة وصينية منظار مستخدمة معاً، يريد مساعد تطهير كل شيء بالطريقة نفسها بسرعة.",
  vitals: [{label:"Items",labelAr:"الأشياء",value:"Bedpan; endoscope accessories"},{label:"Soil",labelAr:"الاتساخ",value:"Visible organic matter"}],
  reasoningEn: "Cleaning removes soil and always comes before disinfection or sterilisation. Disinfection kills most pathogens but not necessarily spores; sterilisation is required for anything entering sterile tissue or the bloodstream. Critical items need sterilisation, semi-critical high-level disinfection, and concentration plus contact time matter as much as the chemical.",
  reasoningAr: "التنظيف يزيل الاتساخ ويأتي دائماً قبل التطهير أو التعقيم. التطهير يقتل معظم الممرضات لا الأبواغ بالضرورة؛ والتعقيم لازم لأي شيء يدخل نسيجاً معقماً أو مجرى الدم. الأشياء الحرجة تحتاج تعقيماً، وشبه الحرجة تطهيراً عالي المستوى، والتركيز وزمن التماس يهمان كالمادة الكيميائية.",
  steps: [
   {en:"1. Wear PPE, clean visible soil first, and separate items by criticality.",ar:"١. البس معدات وقاية ونظّف الاتساخ الظاهر أولاً وافصل الأشياء بحسب حرجيتها."},
   {en:"2. Send critical items for sterilisation and semi-critical items for high-level disinfection per policy.",ar:"٢. أرسل الأشياء الحرجة للتعقيم وشبه الحرجة لتطهير عالي المستوى بالسياسة."},
   {en:"3. Prepare diluted chlorine fresh, at correct concentration, and respect contact time.",ar:"٣. جهّز الكلور المخفف طازجاً بالتركيز الصحيح واحترم زمن التماس."},
   {en:"4. Label, track and store reprocessed items so sterile packs stay intact and dry.",ar:"٤. سمِّ وتتبّع وخزّن الأشياء المعالجة لتبقى العبوات المعقمة سليمة وجافة."}],
  mistakes: [
   {en:"Disinfecting over visible soil and calling it clean.",ar:"التطهير فوق اتساخ ظاهر وتسميته نظيفاً."},
   {en:"Using old diluted chlorine that has lost strength.",ar:"استخدام كلور مخفف قديم فقد قوته."},
   {en:"Shortening contact time because the next patient is waiting.",ar:"تقصير زمن التماس لأن المريض التالي ينتظر."}],
  escalate: [
   {en:"Sterilisation indicator failure or a wet/torn sterile pack.",ar:"فشل مؤشر تعقيم أو عبوة معقمة مبللة/ممزقة."},
   {en:"Chemical splash to eyes or skin, or missing safety data.",ar:"رذاذ كيميائي في العينين أو الجلد أو غياب بيانات سلامة."},
   {en:"A critical item needed urgently with no sterile replacement.",ar:"شيء حرج لازم عاجلاً دون بديل معقم."}],
  selfCheck: [
   {q:"What always comes before disinfection or sterilisation?",qAr:"ما الذي يأتي دائماً قبل التطهير أو التعقيم؟",a:"Cleaning to remove soil.",aAr:"التنظيف لإزالة الاتساخ."},
   {q:"Which items need sterilisation?",qAr:"أي أشياء تحتاج تعقيماً؟",a:"Critical items entering sterile tissue or the bloodstream.",aAr:"الأشياء الحرجة الداخلة نسيجاً معقماً أو مجرى الدم."}]}},
"NV-L03-022": { caseStudy: {
  patient: "Mr Karim, 80, admitted with a hip fracture, develops fever and cloudy urine on day 5 with a catheter and a surgical wound.",
  patientAr: "السيد كريم، ٨٠ سنة، دخل بكسر ورك، ظهرت عليه حمى وبول عكر في اليوم الخامس مع قسطرة وجرح جراحي.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"38.5 °C"},{label:"Pulse",labelAr:"النبض",value:"106/min"},{label:"Devices",labelAr:"الأجهزة",value:"Urinary catheter; wound drain removed"}],
  reasoningEn: "An HAI was not present or incubating at admission, and the four device-related infections are the main tracked targets. Illness, surgery, age and immunosuppression weaken defences, devices bypass first barriers, and antibiotics alter flora letting resistant organisms multiply — all present here.",
  reasoningAr: "عدوى المستشفى لم تكن موجودة أو حاضنة عند الدخول، والعداوى الأربع المرتبطة بالأجهزة أهداف التتبع الرئيسية. المرض والجراحة والسن وضعف المناعة تُضعف الدفاعات، والأجهزة تتجاوز الحواجز الأولى، والمضادات تغيّر الفلورا فتتكاثر المقاومة — وكلها موجودة هنا.",
  steps: [
   {en:"1. Assess wound, chest, urine, lines and hydration; compare with admission findings.",ar:"١. قيّم الجرح والصدر والبول والخطوط والترطيب؛ وقارن بنتائج الدخول."},
   {en:"2. Review every device daily and remove what is no longer needed.",ar:"٢. راجع كل جهاز يومياً وأزل ما لم يعد لازماً."},
   {en:"3. Take prescribed specimens correctly, escalate fever, and document device days.",ar:"٣. خذ العينات الموصوفة بطريقة صحيحة وصعّد الحمى ووثّق أيام الأجهزة."},
   {en:"4. Support mobilisation, oral hygiene, nutrition and hand hygiene for patient and visitors.",ar:"٤. ادعم الحركة ونظافة الفم والتغذية ونظافة اليدين للمريض والزوار."}],
  mistakes: [
   {en:"Counting a community-acquired infection as hospital-acquired, or the reverse.",ar:"عدّ عدوى مجتمع كعدوى مستشفى أو العكس."},
   {en:"Leaving devices in because surveillance paperwork is someone else’s job.",ar:"ترك الأجهزة لأن أوراق المراقبة عمل شخص آخر."},
   {en:"Hiding a possible HAI instead of reporting it for surveillance and learning.",ar:"إخفاء عدوى مستشفى محتملة بدل الإبلاغ للمراقبة والتعلم."}],
  escalate: [
   {en:"Rigors, confusion, rapid breathing or falling urine output.",ar:"رعشة أو تشوش أو تنفس سريع أو نقص بول."},
   {en:"Wound pus, opening, or spreading redness.",ar:"صديد جرح أو فتحه أو احمرار منتشر."},
   {en:"Several similar infections suggesting an outbreak.",ar:"عداوى مشابهة عدة توحي بتفشٍّ."}],
  selfCheck: [
   {q:"What defines a healthcare-associated infection?",qAr:"ما الذي يعرّف عدوى مرتبطة بالرعاية الصحية؟",a:"It was not present or incubating at admission.",aAr:"لم تكن موجودة أو حاضنة عند الدخول."},
   {q:"Why do devices raise infection risk?",qAr:"لماذا ترفع الأجهزة خطر العدوى؟",a:"They bypass the body’s first barriers.",aAr:"تتجاوز حواجز الجسم الأولى."}]}},
"NV-L03-023": { caseStudy: {
  patient: "Mrs Amal, 47, demands antibiotics for a cold and says she will stop her prescribed course early 'once she feels better' next time.",
  patientAr: "السيدة أمل، ٤٧ سنة، تطالب بمضادات لنزلة برد وتقول إنها ستوقف دورتها الموصوفة مبكراً «عندما تشعر بتحسن» في المرة القادمة.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"37.2 °C"},{label:"Symptoms",labelAr:"الأعراض",value:"Runny nose, cough, sore throat"}],
  reasoningEn: "Bacteria resist by destroying drugs, changing targets, or pumping them out, and resistance genes pass on plasmids. Unnecessary, low-dose and incomplete courses select for resistance. Nursing stewardship: cultures before the first dose, doses on time, daily indication review, and honest patient conversation.",
  reasoningAr: "البكتيريا تقاوم بتدمير الأدوية أو تغيير الأهداف أو ضخها للخارج، وجينات المقاومة تنتقل على بلازميدات. الدورات غير الضرورية ومنخفضة الجرعة وغير المكتملة تنتقي المقاومة. إشراف التمريض: مزارع قبل أول جرعة، جرعات في وقتها، مراجعة داعٍ يومياً، وحديث صادق مع المريض.",
  steps: [
   {en:"1. Assess symptoms and red flags, and explain why a cold does not benefit from antibiotics.",ar:"١. قيّم الأعراض والعلامات الحمراء واشرح لماذا لا تستفيد نزلة البرد من المضادات."},
   {en:"2. For prescribed courses, teach timing, completion as directed, and reporting adverse effects.",ar:"٢. للدورات الموصوفة علّم التوقيت والإكمال كما وُجّه والإبلاغ عن الآثار الجانبية."},
   {en:"3. Take cultures before the first dose and give every dose on time.",ar:"٣. خذ المزارع قبل أول جرعة وأعطِ كل جرعة في وقتها."},
   {en:"4. Ask daily whether each antibiotic is still indicated and document the review.",ar:"٤. اسأل يومياً هل كل مضاد ما زال موصوفاً بداعٍ ووثّق المراجعة."}],
  mistakes: [
   {en:"Sharing leftover antibiotics with family members.",ar:"مشاركة مضادات متبقية مع أفراد الأسرة."},
   {en:"Letting dose gaps happen; regrowth selects resistance.",ar:"ترك فجوات جرعات؛ إعادة النمو تنتقي المقاومة."},
   {en:"Promising antibiotics to end a difficult conversation.",ar:"الوعد بمضادات لإنهاء حديث صعب."}],
  escalate: [
   {en:"Breathlessness, chest pain, confusion, or fever worsening.",ar:"ضيق نفس أو ألم صدر أو تشوش أو حمى متفاقمة."},
   {en:"Rash, swelling, severe diarrhoea or other adverse drug effects.",ar:"طفح أو تورم أو إسهال شديد أو آثار دوائية أخرى."},
   {en:"A resistant organism result needing isolation review.",ar:"نتيجة كائن مقاوم تحتاج مراجعة عزل."}],
  selfCheck: [
   {q:"Name three resistance mechanisms.",qAr:"سمِّ ثلاث آليات مقاومة.",a:"Destroying the drug, changing the target, pumping the drug out.",aAr:"تدمير الدواء، تغيير الهدف، ضخ الدواء للخارج."},
   {q:"What are two nursing stewardship actions?",qAr:"ما إجراءان تمريضيان للإشراف؟",a:"Cultures before the first dose and doses given on time, with daily indication review.",aAr:"مزارع قبل أول جرعة وجرعات في وقتها، مع مراجعة داعٍ يومياً."}]}},
"NV-L03-024": { caseStudy: {
  patient: "Two patients with the same contact-spread organism need beds, while a neutropenic patient nearby needs protection from everyone else.",
  patientAr: "مريضان بالكائن نفسه المنتشر بالتماس يحتاجان أسرّة، بينما مريض نقص عدلات قريب يحتاج حماية من الجميع.",
  vitals: [{label:"Contact patients",labelAr:"مريضا التماس",value:"Same organism confirmed"},{label:"Neutropenic patient",labelAr:"مريض نقص العدلات",value:"Immunocompromised"}],
  reasoningEn: "Contact suits touch spread, droplet large droplets within about a metre, airborne needs negative pressure and a fitted respirator, and protective isolation protects an immunocompromised patient. Cohorting groups the same organism together when single rooms run out, with clear signs, stocked carts and dedicated equipment.",
  reasoningAr: "التماس يناسب انتشار اللمس، والقطرات قطرات كبيرة خلال متر تقريباً، والهواء يحتاج ضغطاً سلبياً وجهاز تنفس محكماً، والعزل الواقي يحمي مريضاً ضعيف المناعة. التجميع يجمع الكائن نفسه معاً عند نفاد الغرف المفردة، مع لافتات واضحة وعربات مجهزة ومعدات مخصصة.",
  steps: [
   {en:"1. Cohort the two contact patients together away from the neutropenic patient, per infection prevention advice.",ar:"١. جمّع مريضي التماس معاً بعيداً عن مريض نقص العدلات، بنصيحة مكافحة العدوى."},
   {en:"2. Put door signs and a stocked cart outside so required precautions are obvious.",ar:"٢. ضع لافتات باب وعربة مجهزة بالخارج لتكون الاحتياطات المطلوبة واضحة."},
   {en:"3. Gather supplies before entry, dedicate equipment inside, and plan care to limit entries.",ar:"٣. اجمع المستلزمات قبل الدخول وخصّص معدات بالداخل وخطط الرعاية لتقليل الدخول."},
   {en:"4. Review precautions daily, stop them when criteria are met, and watch mood and orientation in isolation.",ar:"٤. راجع الاحتياطات يومياً وأوقفها عند تحقق المعايير وراقب المزاج والتوجه في العزل."}],
  mistakes: [
   {en:"Cohorting different organisms together because both are 'in isolation'.",ar:"تجميع كائنات مختلفة معاً لأن كليهما «في عزل»."},
   {en:"Forgetting isolation’s cost: loneliness, delirium and fewer observations.",ar:"نسيان كلفة العزل: وحدة وهذيان وملاحظات أقل."},
   {en:"Leaving precautions running for days after criteria are met.",ar:"ترك الاحتياطات أياماً بعد تحقق المعايير."}],
  escalate: [
   {en:"No safe bed configuration without mixing protective and infectious patients.",ar:"لا ترتيب أسرّة آمن دون خلط مرضى واقين ومعدين."},
   {en:"Isolated patient deteriorating, falling, or becoming acutely confused.",ar:"مريض معزول يتدهور أو يسقط أو يتشوش حاداً."},
   {en:"New symptoms in cohort contacts suggesting cross-infection.",ar:"أعراض جديدة عند مخالطي التجميع توحي بعدوى متبادلة."}],
  selfCheck: [
   {q:"What does protective isolation protect, and from what?",qAr:"ماذا يحمي العزل الواقي، وممّ؟",a:"An immunocompromised patient, from organisms carried by others and the environment.",aAr:"مريضاً ضعيف المناعة، من كائنات يحملها الآخرون والبيئة."},
   {q:"When is cohorting appropriate?",qAr:"متى يكون التجميع مناسباً؟",a:"Patients with the same confirmed organism when single rooms are unavailable.",aAr:"مرضى بالكائن المؤكد نفسه عند عدم توفر غرف مفردة."}]}},
"NV-L03-025": { caseStudy: {
  patient: "Mr Hassan, 75, with a leg ulcer and poor appetite, has a low-grade fever; his skin barrier is broken and nutrition is poor.",
  patientAr: "السيد حسن، ٧٥ سنة، بقرحة ساق وشهية ضعيفة، لديه حمى منخفضة؛ حاجز جلده مكسور وتغذيته ضعيفة.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"37.9 °C"},{label:"Pulse",labelAr:"النبض",value:"98/min"},{label:"Ulcer",labelAr:"القرحة",value:"Exudate, odour"}],
  reasoningEn: "First line is skin, mucous membranes, secretions, acid and normal flora; second line is innate immunity acting within minutes without prior exposure, recognising shared microbial and damage patterns. Breaking the first line gives organisms direct access, and damaged tissue alone can trigger sterile inflammation.",
  reasoningAr: "الخط الأول الجلد والأغشية المخاطية والإفرازات والحمض والفلورا الطبيعية؛ والثاني المناعة الفطرية العاملة خلال دقائق دون تعرض سابق، متعرفة على أنماط ميكروبية وضرر مشتركة. كسر الخط الأول يعطي الكائنات وصولاً مباشراً، والنسيج المتضرر وحده قد يثير التهاباً معقماً.",
  steps: [
   {en:"1. Assess the ulcer, surrounding skin, circulation, nutrition and fever trend.",ar:"١. قيّم القرحة والجلد المحيط والدورة والتغذية واتجاه الحمى."},
   {en:"2. Protect the barrier: aseptic dressing, skin care, pressure relief and oral hygiene.",ar:"٢. احمِ الحاجز: تضميد معقم وعناية جلد وتخفيف ضغط ونظافة فم."},
   {en:"3. Support fluids, protein intake as advised, and prescribed wound care.",ar:"٣. ادعم السوائل وتناول البروتين كما نُصح والعناية الموصوفة بالجرح."},
   {en:"4. Escalate spreading signs and take prescribed specimens correctly.",ar:"٤. صعّد علامات الانتشار وخذ العينات الموصوفة بطريقة صحيحة."}],
  mistakes: [
   {en:"Assuming fever always proves infection, ignoring sterile inflammation from damage.",ar:"افتراض أن الحمى تثبت العدوى دائماً، متجاهلاً التهاباً معقماً من الضرر."},
   {en:"Treating the ulcer while ignoring nutrition that weakens defences.",ar:"علاج القرحة مع تجاهل تغذية تُضعف الدفاعات."},
   {en:"Suppressing every fever without assessing its cause and trend.",ar:"كبح كل حمى دون تقييم سببها واتجاهها."}],
  escalate: [
   {en:"Spreading redness, pus, severe pain or foul odour increasing.",ar:"احمرار منتشر أو صديد أو ألم شديد أو رائحة كريهة متزايدة."},
   {en:"Confusion, rapid breathing, or falling urine output.",ar:"تشوش أو تنفس سريع أو نقص بول."},
   {en:"Fever rising despite wound care and prescribed therapy.",ar:"حمى صاعدة رغم عناية الجرح والعلاج الموصوف."}],
  selfCheck: [
   {q:"What forms the first line of defence?",qAr:"ما الذي يشكل خط الدفاع الأول؟",a:"Skin, mucous membranes, secretions, acid and normal flora.",aAr:"الجلد والأغشية المخاطية والإفرازات والحمض والفلورا الطبيعية."},
   {q:"How does innate immunity recognise danger?",qAr:"كيف تتعرف المناعة الفطرية على الخطر؟",a:"It recognises shared microbial and damage patterns, not one specific organism.",aAr:"تتعرف على أنماط ميكروبية وضرر مشتركة، لا كائناً محدداً واحداً."}]}},
"NV-L03-026": { caseStudy: {
  patient: "On day 2 after surgery Mrs Dina’s wound is red, warm and swollen; on day 4 the redness is spreading and pain is worse.",
  patientAr: "في اليوم الثاني بعد الجراحة جرح السيدة دينا أحمر ساخن متورم؛ وفي اليوم الرابع الاحمرار ينتشر والألم أسوأ.",
  vitals: [{label:"Temperature day 4",labelAr:"حرارة اليوم الرابع",value:"38.3 °C"},{label:"Pain",labelAr:"الألم",value:"Increasing"},{label:"Wound",labelAr:"الجرح",value:"Spreading redness"}],
  reasoningEn: "Redness and heat come from vasodilation, swelling from capillary leak, pain from mediators and pressure, and loss of function protects the area. Signs spreading or worsening after day three are concerning. Neutrophils arrive first, macrophages follow, coordinated by histamine, prostaglandins and cytokines.",
  reasoningAr: "الاحمرار والحرارة من توسع الأوعية، والتورم من تسرب الشعيرات، والألم من الوسطاء والضغط، وفقدان الوظيفة يحمي المنطقة. علامات منتشرة أو متفاقمة بعد اليوم الثالث مقلقة. العدلات تصل أولاً والبلاعم تتبع، بتنسيق الهيستامين والبروستاغلاندينات والسيتوكينات.",
  steps: [
   {en:"1. Compare with yesterday: mark redness edge, assess exudate type, pain and temperature trend.",ar:"١. قارن بالأمس: حدّد حافة الاحمرار وقيّم نوع الإفراز والألم واتجاه الحرارة."},
   {en:"2. Escalate day-4 worsening promptly rather than calling it normal healing.",ar:"٢. صعّد تفاقم اليوم الرابع بسرعة بدل تسميته شفاءً طبيعياً."},
   {en:"3. Take prescribed specimens, give prescribed therapy on time, and reassess pain.",ar:"٣. خذ العينات الموصوفة وأعطِ العلاج الموصوف في وقته وأعد تقييم الألم."},
   {en:"4. Support rest, elevation as advised, nutrition and fluids for resolution and repair.",ar:"٤. ادعم الراحة والرفع كما نُصح والتغذية والسوائل للانحلال والإصلاح."}],
  mistakes: [
   {en:"Calling spreading day-4 signs 'just inflammation' without escalation.",ar:"تسمية علامات يوم رابع منتشرة «مجرد التهاب» دون تصعيد."},
   {en:"Judging exudate by amount only, ignoring type and smell.",ar:"الحكم على الإفراز بالكمية فقط، متجاهلاً النوع والرائحة."},
   {en:"Forcing movement through severe pain and loss of function.",ar:"فرض حركة عبر ألم شديد وفقدان وظيفة."}],
  escalate: [
   {en:"Pus, wound opening, red streaking or foul smell.",ar:"صديد أو فتح جرح أو خطوط حمراء أو رائحة كريهة."},
   {en:"Fever rising, shivering, confusion or rapid breathing.",ar:"حمى صاعدة أو رعشة أو تشوش أو تنفس سريع."},
   {en:"Pain out of proportion or dusky, blistered skin.",ar:"ألم غير متناسب أو جلد داكن متقرح."}],
  selfCheck: [
   {q:"Match redness, swelling and pain to mechanisms.",qAr:"طابق الاحمرار والتورم والألم مع آلياتها.",a:"Vasodilation, capillary leak, and mediators plus pressure respectively.",aAr:"توسع الأوعية، تسرب الشعيرات، والوسطاء مع الضغط على الترتيب."},
   {q:"Which cells arrive first in acute inflammation?",qAr:"أي خلايا تصل أولاً في الالتهاب الحاد؟",a:"Neutrophils first; macrophages follow.",aAr:"العدلات أولاً؛ والبلاعم تتبع."}]}},
"NV-L03-027": { caseStudy: {
  patient: "Mr Wael, 52, on chemotherapy, has a sore mouth and fever; his blood count shows very few neutrophils.",
  patientAr: "السيد وائل، ٥٢ سنة، على علاج كيميائي، لديه فم مؤلم وحمى؛ وعدّ دمه يُظهر عدلات قليلة جداً.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"38.6 °C"},{label:"Pulse",labelAr:"النبض",value:"110/min"},{label:"Neutrophils",labelAr:"العدلات",value:"Reported very low"}],
  reasoningEn: "Phagocytosis runs chemotaxis, adherence, opsonisation, ingestion, digestion; neutrophils are fast and short-lived and pus is their remains, while macrophages live in tissues and present antigen. Natural killer cells kill cells that lost their self marker, and complement assists opsonisation and lysis — all weakened when counts fall.",
  reasoningAr: "البلعمة تسير انجذاباً كيميائياً والتصاقاً وطهواً وابتلاعاً وهضماً؛ العدلات سريعة قصيرة العمر والصديد بقاياها، بينما البلاعم تعيش في الأنسجة وتقدم المستضد. الخلايا القاتلة الطبيعية تقتل خلايا فقدت علامة الذات، والمتممة تساعد الطهو والتحلل — وكلها تضعف عند هبوط العدّ.",
  steps: [
   {en:"1. Escalate fever in a neutropenic patient urgently and assess mouth, lines, chest and urine.",ar:"١. صعّد الحمى عند مريض نقص عدلات عاجلاً وقيّم الفم والخطوط والصدر والبول."},
   {en:"2. Apply protective precautions, hand hygiene and oral care; avoid rectal procedures as policy directs.",ar:"٢. طبّق احتياطات واقية ونظافة يدين وعناية فم؛ وتجنّب إجراءات شرجية كما توجه السياسة."},
   {en:"3. Take prescribed cultures before antibiotics and give prescribed therapy without delay.",ar:"٣. خذ المزارع الموصوفة قبل المضادات وأعطِ العلاج الموصوف دون تأخير."},
   {en:"4. Read the blood count with the patient: low neutrophils mean little pus even in serious infection.",ar:"٤. اقرأ عدّ الدم مع المريض: عدلات منخفضة تعني صديداً قليلاً حتى في عدوى خطيرة."}],
  mistakes: [
   {en:"Waiting for pus to confirm infection in a neutropenic patient.",ar:"انتظار الصديد لتأكيد عدوى عند مريض نقص عدلات."},
   {en:"Letting visitors with colds sit close because he 'needs company'.",ar:"ترك زوار بنزلات برد يجلسون قريباً لأنه «يحتاج صحبة»."},
   {en:"Treating a single temperature without trend and count context.",ar:"علاج حرارة واحدة دون سياق اتجاه وعدّ."}],
  escalate: [
   {en:"Any fever, shivering, confusion or breathlessness in neutropenia.",ar:"أي حمى أو رعشة أو تشوش أو ضيق نفس مع نقص عدلات."},
   {en:"Mouth ulcers preventing drinking, or line-site pain and redness.",ar:"قرح فم تمنع الشرب أو ألم واحمرار موقع خط."},
   {en:"Bleeding, bruising or severe pallor alongside low counts.",ar:"نزيف أو كدمات أو شحوب شديد مع عدّ منخفض."}],
  selfCheck: [
   {q:"List the phagocytosis sequence.",qAr:"اذكر تسلسل البلعمة.",a:"Chemotaxis, adherence, opsonisation, ingestion, digestion.",aAr:"انجذاب كيميائي، التصاق، طهو، ابتلاع، هضم."},
   {q:"How do natural killer cells choose targets?",qAr:"كيف تختار الخلايا القاتلة الطبيعية أهدافها؟",a:"They kill cells that have lost their self marker, such as infected or tumour cells.",aAr:"تقتل خلايا فقدت علامة الذات، كالمصابة أو الورمية."}]}},
"NV-L03-028": { caseStudy: {
  patient: "A child who had chickenpox years ago is exposed again at school and stays well; her unvaccinated cousin becomes ill.",
  patientAr: "طفلة أصيبت بجدري الماء قبل سنوات تعرضت مجدداً بالمدرسة وبقيت سليمة؛ وابن عمها غير المطعّم مرض.",
  vitals: [{label:"Exposed child",labelAr:"الطفلة المعرضة",value:"Well, no rash"},{label:"Cousin temperature",labelAr:"حرارة ابن العم",value:"38.1 °C"}],
  reasoningEn: "Humoral immunity uses B cells and antibodies against extracellular organisms and toxins; cell-mediated immunity uses T cells against infected cells, and helper T cells are required for most strong antibody responses. Each lymphocyte recognises one antigen, clones on contact, and memory makes the second response faster and stronger — vaccination builds that memory safely.",
  reasoningAr: "المناعة الخلطية تستخدم خلايا B والأجسام المضادة ضد كائنات وسموم خارج الخلية؛ والخلوية تستخدم خلايا T ضد خلايا مصابة، وخلايا T المساعدة لازمة لمعظم استجابات الأجسام القوية. كل لمفاوية تتعرف على مستضد واحد وتستنسخ عند التماس، والذاكرة تجعل الاستجابة الثانية أسرع وأقوى — والتطعيم يبني تلك الذاكرة بأمان.",
  steps: [
   {en:"1. Assess the ill cousin: rash, fever, hydration, breathing and vulnerable contacts.",ar:"١. قيّم ابن العم المريض: طفح وحمى وترطيب وتنفس ومخالطين ضعفاء."},
   {en:"2. Protect pregnant and immunocompromised contacts and advise isolation per policy.",ar:"٢. احمِ المخالطين الحوامل وضعيفي المناعة وانصح بالعزل بالسياسة."},
   {en:"3. Check immunisation records for the household and arrange catch-up advice.",ar:"٣. تحقق من سجلات تطعيم الأسرة ورتّب نصيحة استدراك."},
   {en:"4. Explain memory plainly: first contact teaches, second contact responds fast.",ar:"٤. اشرح الذاكرة بوضوح: التماس الأول يعلّم والثاني يستجيب بسرعة."}],
  mistakes: [
   {en:"Saying antibodies alone handle infected cells, ignoring T cells.",ar:"القول إن الأجسام المضادة وحدها تعالج خلايا مصابة، متجاهلاً خلايا T."},
   {en:"Assuming prior illness protects everyone equally regardless of immune status.",ar:"افتراض أن مرضاً سابقاً يحمي الجميع بالتساوي بغض النظر عن المناعة."},
   {en:"Sending the ill child to visit a newborn relative.",ar:"إرسال الطفل المريض لزيارة قريب مولود."}],
  escalate: [
   {en:"Breathlessness, dehydration, infected blisters or confusion.",ar:"ضيق نفس أو جفاف أو فقاعات مصابة أو تشوش."},
   {en:"Exposure of a pregnant or immunocompromised contact.",ar:"تعرض مخالط حامل أو ضعيف مناعة."},
   {en:"Rash with severe headache, vomiting or drowsiness.",ar:"طفح مع صداع شديد أو قيء أو نعاس."}],
  selfCheck: [
   {q:"Which arm handles extracellular toxins, and which infected cells?",qAr:"أي ذراع يعالج سموماً خارج الخلية، وأيها خلايا مصابة؟",a:"B-cell humoral immunity for toxins; T-cell mediated immunity for infected cells.",aAr:"مناعة B الخلطية للسموم؛ ومناعة T الخلوية للخلايا المصابة."},
   {q:"Why is the second response faster and stronger?",qAr:"لماذا الاستجابة الثانية أسرع وأقوى؟",a:"Memory cells from the first contact respond immediately and in larger numbers.",aAr:"خلايا ذاكرة من التماس الأول تستجيب فوراً وبأعداد أكبر."}]}},
"NV-L03-029": { caseStudy: {
  patient: "A newborn is protected in her first months by her mother’s antibodies, while a teenager with hay fever sneezes every spring.",
  patientAr: "مولودة محمية في أشهرها الأولى بأجسام أمها المضادة، بينما مراهق بحمى قش يعطس كل ربيع.",
  vitals: [{label:"Newborn",labelAr:"المولودة",value:"Well, feeding"},{label:"Teenager",labelAr:"المراهق",value:"Sneezing, itchy eyes"}],
  reasoningEn: "An antigen is recognised at its epitope; variable regions give antibody specificity and the constant region sets class. IgM appears first and signals recent infection, IgG dominates memory and crosses the placenta protecting the newborn, IgA guards mucosa, IgE drives the teenager’s allergy, and IgD is a B-cell receptor.",
  reasoningAr: "المستضد يُتعرف عليه عند حاتمته؛ المناطق المتغيرة تعطي خصوصية الجسم المضاد والثابتة تحدد الفئة. IgM يظهر أولاً ويشير لعدوى حديثة، وIgG يهيمن على الذاكرة ويعبر المشيمة حامياً المولودة، وIgA يحرس المخاطية، وIgE يقود حساسية المراهق، وIgD مستقبل خلية B.",
  steps: [
   {en:"1. Support newborn feeding and routine immunisation timing as advised.",ar:"١. ادعم تغذية المولودة وتوقيت التطعيم الروتيني كما نُصح."},
   {en:"2. Ask the teenager about triggers, asthma symptoms and prescribed allergy treatment use.",ar:"٢. اسأل المراهق عن المحفزات وأعراض الربو واستخدام علاج الحساسية الموصوف."},
   {en:"3. Explain antibody classes with the two patients as living examples.",ar:"٣. اشرح فئات الأجسام المضادة بالمريضين مثالين حيين."},
   {en:"4. Document allergies precisely, including reaction, not just the substance name.",ar:"٤. وثّق الحساسيات بدقة بما فيها التفاعل لا اسم المادة فقط."}],
  mistakes: [
   {en:"Reading a positive IgM as old immunity instead of recent infection.",ar:"قراءة IgM إيجابي كمناعة قديمة بدل عدوى حديثة."},
   {en:"Assuming antigenicity equals pathogenicity — haptens need a body protein first.",ar:"افتراض أن الاستضداد يساوي القدرة المرضية — الناشبات تحتاج بروتين جسم أولاً."},
   {en:"Telling the mother her antibodies protect the baby indefinitely.",ar:"إخبار الأم أن أجسامها تحمي الطفلة إلى الأبد."}],
  escalate: [
   {en:"Newborn fever, poor feeding, lethargy or breathing difficulty.",ar:"حمى مولودة أو تغذية ضعيفة أو خمول أو صعوبة تنفس."},
   {en:"Teenager wheeze, lip swelling, or symptoms beyond nose and eyes.",ar:"صفير مراهق أو تورم شفاه أو أعراض تتجاوز الأنف والعينين."},
   {en:"Any reaction involving more than one body system.",ar:"أي تفاعل يشمل أكثر من جهاز جسم واحد."}],
  selfCheck: [
   {q:"Which antibody crosses the placenta, and which guards mucosa?",qAr:"أي جسم مضاد يعبر المشيمة، وأيها يحرس المخاطية؟",a:"IgG crosses the placenta; IgA guards mucosal surfaces.",aAr:"IgG يعبر المشيمة؛ وIgA يحرس الأسطح المخاطية."},
   {q:"What do variable and constant regions each decide?",qAr:"ما الذي تقرره المنطقتان المتغيرة والثابتة؟",a:"Variable regions give specificity; the constant region sets class and function.",aAr:"المتغيرة تعطي الخصوصية؛ والثابتة تحدد الفئة والوظيفة."}]}},
"NV-L03-030": { caseStudy: {
  patient: "Mr Adel, 60, after a kidney transplant on immunosuppressants, develops shingles and a persistent viral infection.",
  patientAr: "السيد عادل، ٦٠ سنة، بعد زرع كلى على مثبطات مناعة، ظهر عليه حزام ناري وعدوى فيروسية مستمرة.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"37.8 °C"},{label:"Pain score",labelAr:"درجة الألم",value:"6/10"},{label:"Graft",labelAr:"الطعم",value:"Urine output maintained"}],
  reasoningEn: "T cells read antigen fragments on MHC: class I shows what is inside a cell to CD8 killers, class II shows what was taken in to CD4 helpers. Cytotoxic cells kill with perforin and granzymes, stopping viral replication; viruses hiding class I are caught by natural killer cells. Suppressing T cells protects the graft but weakens this defence.",
  reasoningAr: "خلايا T تقرأ شظايا مستضد على MHC: الفئة الأولى تُظهر ما داخل خلية لقاتلات CD8، والثانية ما أُخذ من الخارج لمساعدات CD4. الخلايا السامة تقتل بالبيرفورين والغرانزيمات موقفة تكاثر الفيروس؛ والفيروسات المخفية للفئة الأولى تمسكها الخلايا القاتلة الطبيعية. كبح خلايا T يحمي الطعم لكنه يُضعف هذا الدفاع.",
  steps: [
   {en:"1. Assess lesions, eye involvement, fever, graft function and medicine adherence.",ar:"١. قيّم الآفات وإصابة العين والحمى ووظيفة الطعم والالتزام بالأدوية."},
   {en:"2. Protect from infectious contacts and apply precautions for lesions.",ar:"٢. احمِ من مخالطين معدين وطبّق احتياطات للآفات."},
   {en:"3. Give prescribed antivirals and immunosuppressants exactly as directed; never adjust alone.",ar:"٣. أعطِ مضادات الفيروسات ومثبطات المناعة الموصوفة كما وُجّه تماماً؛ لا تعدّل وحدك أبداً."},
   {en:"4. Teach reporting fever, rash, reduced urine or graft pain immediately.",ar:"٤. علّم الإبلاغ عن حمى أو طفح أو نقص بول أو ألم طعم فوراً."}],
  mistakes: [
   {en:"Stopping immunosuppressants because of infection, without transplant team advice.",ar:"إيقاف مثبطات المناعة بسبب عدوى دون نصيحة فريق الزرع."},
   {en:"Mixing up CD4 help (class II) with CD8 killing (class I).",ar:"خلط مساعدة CD4 (فئة ثانية) بقتل CD8 (فئة أولى)."},
   {en:"Exposing him to a child with chickenpox in the waiting room.",ar:"تعريضه لطفل بجدري ماء في غرفة الانتظار."}],
  escalate: [
   {en:"Eye pain or blisters near the eye, spreading lesions, or fever rising.",ar:"ألم عين أو فقاعات قرب العين أو آفات منتشرة أو حمى صاعدة."},
   {en:"Falling urine output, graft tenderness, swelling or breathlessness.",ar:"نقص بول أو ألم طعم أو تورم أو ضيق نفس."},
   {en:"Confusion, severe headache or weakness.",ar:"تشوش أو صداع شديد أو ضعف."}],
  selfCheck: [
   {q:"Which MHC class do CD8 and CD4 cells read?",qAr:"أي فئة MHC تقرأها خلايا CD8 وCD4؟",a:"CD8 reads class I and kills; CD4 reads class II and helps.",aAr:"CD8 تقرأ الفئة الأولى وتقتل؛ وCD4 الثانية وتساعد."},
   {q:"How do cytotoxic T cells kill, and why does it help in viral infection?",qAr:"كيف تقتل خلايا T السامة، ولماذا يساعد في عدوى فيروسية؟",a:"Perforin and granzymes kill the infected cell, stopping viral replication.",aAr:"البيرفورين والغرانزيمات تقتل الخلية المصابة موقفة تكاثر الفيروس."}]}},
"NV-L03-031": { caseStudy: {
  patient: "A mother brings her 14-month-old, two vaccine doses behind schedule, and asks whether to restart the whole series.",
  patientAr: "أم تحضر طفلها بعمر ١٤ شهراً، متأخراً جرعتين عن الجدول، وتسأل هل تعيد السلسلة كلها.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"36.8 °C"},{label:"Child",labelAr:"الطفل",value:"Well, playful"},{label:"Record",labelAr:"السجل",value:"Two doses overdue"}],
  reasoningEn: "Resume a missed dose; never restart the series. Live attenuated vaccines replicate and give long-lasting immunity but are avoided in pregnancy and immunosuppression; inactivated, subunit and toxoid vaccines need multiple doses and boosters; conjugate vaccines link polysaccharide to protein to work in infants.",
  reasoningAr: "استأنف جرعة فائتة؛ لا تُعد السلسلة أبداً. اللقاحات الحية الموهنة تتكاثر وتعطي مناعة طويلة لكنها تُتجنب في الحمل وضعف المناعة؛ والمعطلة والوحدوية والسمية تحتاج جرعات متعددة ومعززات؛ والمقترنة تربط عديد سكاريد ببروتين لتعمل عند الرضع.",
  steps: [
   {en:"1. Check the record, allergies, current illness and immune status before vaccinating.",ar:"١. تحقق من السجل والحساسيات والمرض الحالي وحالة المناعة قبل التطعيم."},
   {en:"2. Give due doses as the schedule directs and explain herd immunity protecting vulnerable neighbours.",ar:"٢. أعطِ الجرعات المستحقة كما يوجه الجدول واشرح مناعة القطيع الحامية للجيران الضعفاء."},
   {en:"3. Observe after vaccination per policy and document batch, site and advice given.",ar:"٣. راقب بعد التطعيم بالسياسة ووثّق الدفعة والموقع والنصيحة المعطاة."},
   {en:"4. Book the next visit and answer hesitancy with evidence, not pressure.",ar:"٤. احجز الزيارة التالية وأجب التردد بالأدلة لا الضغط."}],
  mistakes: [
   {en:"Restarting a series because doses were late.",ar:"إعادة سلسلة لأن الجرعات تأخرت."},
   {en:"Giving a live vaccine in pregnancy or significant immunosuppression.",ar:"إعطاء لقاح حي في حمل أو ضعف مناعة كبير."},
   {en:"Ignoring maternal antibody timing that blunts some early responses.",ar:"تجاهل توقيت أجسام الأم الذي يضعف بعض الاستجابات المبكرة."}],
  escalate: [
   {en:"Collapse, breathing difficulty, swelling or widespread rash after vaccination.",ar:"انهيار أو صعوبة تنفس أو تورم أو طفح واسع بعد التطعيم."},
   {en:"Fever with lethargy, poor feeding or seizure in the infant.",ar:"حمى مع خمول أو تغذية ضعيفة أو نوبة عند الرضيع."},
   {en:"Discovery that a live vaccine was given to an immunocompromised child.",ar:"اكتشاف إعطاء لقاح حي لطفل ضعيف مناعة."}],
  selfCheck: [
   {q:"A child is two doses behind. Restart or resume?",qAr:"طفل متأخر جرعتين. إعادة أم استئناف؟",a:"Resume where the series left off; never restart.",aAr:"استأنف من حيث توقفت السلسلة؛ لا تُعد أبداً."},
   {q:"Why do conjugate vaccines work in infants?",qAr:"لماذا تعمل اللقاحات المقترنة عند الرضع؟",a:"Linking polysaccharide to protein recruits T-cell help infants can use.",aAr:"ربط عديد السكاريد ببروتين يجند مساعدة خلايا T يستطيعها الرضع."}]}},
"NV-L03-032": { caseStudy: {
  patient: "The vaccine fridge thermometer reads outside range this morning, and a clinic of infants is already waiting.",
  patientAr: "ترمومتر ثلاجة اللقاحات يقرأ خارج النطاق هذا الصباح، وعيادة رضع تنتظر بالفعل.",
  vitals: [{label:"Fridge",labelAr:"الثلاجة",value:"Temperature excursion recorded"},{label:"Clinic",labelAr:"العيادة",value:"Infants waiting"}],
  reasoningEn: "Most vaccines need two to eight degrees Celsius and freezing can destroy them. Read and record fridge temperature at least twice daily and quarantine vaccines after any excursion — do not use or discard them until expert advice. Safe administration checks five rights plus expiry, vial appearance and use window.",
  reasoningAr: "معظم اللقاحات تحتاج درجتين إلى ثماني درجات مئوية والتجميد قد يدمرها. اقرأ وسجّل حرارة الثلاجة مرتين يومياً على الأقل واعزل اللقاحات بعد أي انحراف — لا تستخدمها أو ترمها حتى نصيحة خبير. الإعطاء الآمن يتحقق من الحقوق الخمسة زائد الانتهاء ومظهر القارورة ونافذة الاستخدام.",
  steps: [
   {en:"1. Quarantine affected vaccines labelled 'do not use', record temperatures, and seek expert advice.",ar:"١. اعزل اللقاحات المتأثرة موسومة «لا تستخدم» وسجّل الحرارات واطلب نصيحة خبير."},
   {en:"2. Explain delay honestly to parents and rebook or use unaffected stock as advised.",ar:"٢. اشرح التأخير بصدق للأهل وأعد الحجز أو استخدم مخزوناً غير متأثر كما نُصح."},
   {en:"3. For each dose check rights, expiry, vial appearance and site: thigh in infants, deltoid later.",ar:"٣. لكل جرعة تحقق من الحقوق والانتهاء ومظهر القارورة والموقع: فخذ للرضع وعضلة دالية لاحقاً."},
   {en:"4. Observe for reactions with an anaphylaxis plan ready, counsel parents, and document fully.",ar:"٤. راقب التفاعلات مع خطة حساسية مفرطة جاهزة وانصح الأهل ووثّق كاملاً."}],
  mistakes: [
   {en:"Using excursion-exposed vaccines because they 'look fine'.",ar:"استخدام لقاحات تعرضت لانحراف لأنها «تبدو سليمة»."},
   {en:"Discarding quarantined stock before expert advice, wasting usable vaccine.",ar:"رمي مخزون معزول قبل نصيحة خبير، مهدراً لقاحاً قابلاً للاستخدام."},
   {en:"Giving two injections in the same limb at one visit.",ar:"إعطاء حقنتين في الطرف نفسه في زيارة واحدة."}],
  escalate: [
   {en:"Any sign of anaphylaxis after vaccination — act immediately per protocol.",ar:"أي علامة حساسية مفرطة بعد التطعيم — تصرف فوراً بالبروتوكول."},
   {en:"Fridge failure with no backup storage available.",ar:"عطل ثلاجة دون تخزين احتياطي متاح."},
   {en:"A child already vaccinated from excursion-exposed stock.",ar:"طفل طُعّم بالفعل من مخزون تعرض لانحراف."}],
  selfCheck: [
   {q:"What storage range do most vaccines need, and what destroys them?",qAr:"ما نطاق تخزين معظم اللقاحات، وما يدمرها؟",a:"Two to eight degrees Celsius; freezing can destroy them.",aAr:"درجتان إلى ثماني درجات مئوية؛ والتجميد قد يدمرها."},
   {q:"Which site for infants, and which for older children and adults?",qAr:"أي موقع للرضع، وأيها للأطفال الأكبر والبالغين؟",a:"Thigh in infants; deltoid in older children and adults.",aAr:"الفخذ للرضع؛ والعضلة الدالية للأطفال الأكبر والبالغين."}]}},
"NV-L03-033": { caseStudy: {
  patient: "Minutes after a prescribed antibiotic, Mrs Laila develops lip swelling, wheeze, widespread hives and dizziness.",
  patientAr: "بعد دقائق من مضاد موصوف، ظهر على السيدة ليلى تورم شفاه وصفير وشرى واسع ودوخة.",
  vitals: [{label:"Blood pressure",labelAr:"ضغط الدم",value:"88/54 mmHg"},{label:"Pulse",labelAr:"النبض",value:"124/min"},{label:"Breathing",labelAr:"التنفس",value:"Wheezy, laboured"}],
  reasoningEn: "This is type one hypersensitivity: IgE on mast cells with immediate mediator release, symptoms depending on where mediators act — skin, airway, gut or circulation. A reaction in more than one system is potentially serious. Type two is antibody against a fixed antigen, as in transfusion reaction; types three and four are immune-complex and T-cell mediated.",
  reasoningAr: "هذه فرط حساسية نوع أول: IgE على خلايا بدينة مع إطلاق وسطاء فوري، والأعراض بحسب مكان عمل الوسطاء — جلد أو مجرى هواء أو أمعاء أو دورة. تفاعل في أكثر من جهاز خطير محتمل. النوع الثاني جسم مضاد ضد مستضد ثابت كتفاعل نقل الدم؛ والثالث والرابع بمعقدات مناعية وخلايا T.",
  steps: [
   {en:"1. Stop the trigger, call for emergency help, and assess airway, breathing and circulation.",ar:"١. أوقف المحفز واطلب مساعدة طارئة وقيّم مجرى الهواء والتنفس والدورة."},
   {en:"2. Give intramuscular adrenaline immediately as protocol directs — do not delay for antihistamine.",ar:"٢. أعطِ أدرينالين عضلياً فوراً كما يوجه البروتوكول — لا تؤخر لمضاد هيستامين."},
   {en:"3. Position appropriately, give oxygen as prescribed, and monitor continuously.",ar:"٣. ضعها بوضعية مناسبة وأعطِ أكسجيناً كما وُصف وراقب باستمرار."},
   {en:"4. Document trigger, timing, symptoms, treatment and response; update allergy records.",ar:"٤. وثّق المحفز والتوقيت والأعراض والعلاج والاستجابة؛ وحدّث سجلات الحساسية."}],
  mistakes: [
   {en:"Giving antihistamine first and watching while airway swelling progresses.",ar:"إعطاء مضاد هيستامين أولاً والمراقبة بينما تورم مجرى الهواء يتقدم."},
   {en:"Standing the patient up or walking her to another room.",ar:"إيقاف المريضة أو مشيها لغرفة أخرى."},
   {en:"Recording 'allergy' without the drug and reaction details.",ar:"تسجيل «حساسية» دون تفاصيل الدواء والتفاعل."}],
  escalate: [
   {en:"Stridor, tongue swelling, worsening wheeze or falling saturation.",ar:"صرير أو تورم لسان أو صفير متفاقم أو تشبع هابط."},
   {en:"Blood pressure not recovering or consciousness falling.",ar:"ضغط دم لا يتعافى أو وعي هابط."},
   {en:"Symptoms returning after initial improvement.",ar:"عودة أعراض بعد تحسن أولي."}],
  selfCheck: [
   {q:"Name the four hypersensitivity mechanisms.",qAr:"سمِّ آليات فرط الحساسية الأربع.",a:"IgE, antibody to cell surface, immune complex, and T cell.",aAr:"IgE، جسم مضاد لسطح خلية، معقد مناعي، وخلية T."},
   {q:"What is the first drug in anaphylaxis?",qAr:"ما الدواء الأول في الحساسية المفرطة؟",a:"Intramuscular adrenaline, immediately.",aAr:"أدرينالين عضلي، فوراً."}]}},
"NV-L03-034": { caseStudy: {
  patient: "Mr Nabil, 68, malnourished with diabetes and a past splenectomy, keeps returning with chest and skin infections.",
  patientAr: "السيد نبيل، ٦٨ سنة، سيئ التغذية مع سكري واستئصال طحال سابق، يعود مراراً بعداوى صدر وجلد.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"38.0 °C"},{label:"Nutrition",labelAr:"التغذية",value:"Weight loss reported"},{label:"History",labelAr:"التاريخ",value:"Splenectomy, diabetes"}],
  reasoningEn: "Malnutrition is the commonest cause of secondary immunodeficiency worldwide; drugs, cancer, diabetes, burns and splenectomy also suppress immunity, and correcting the cause often restores it. Primary immunodeficiency is inherited with repeated or unusual infections early, where live vaccines can cause disease.",
  reasoningAr: "سوء التغذية أشيع سبب نقص مناعة ثانوي عالمياً؛ والأدوية والسرطان والسكري والحروق واستئصال الطحال تكبح المناعة أيضاً، وتصحيح السبب يعيدها غالباً. نقص المناعة الأولي موروث بعداوى متكررة أو غير عادية مبكراً، حيث قد تسبب لقاحات حية مرضاً.",
  steps: [
   {en:"1. Assess infection sites, nutrition, glucose, medicines and vaccination history.",ar:"١. قيّم مواقع العدوى والتغذية والسكر والأدوية وتاريخ التطعيم."},
   {en:"2. Support nutrition, glucose control, skin and oral care as nursing targets.",ar:"٢. ادعم التغذية وضبط السكر وعناية الجلد والفم كأهداف تمريضية."},
   {en:"3. Check post-splenectomy vaccination and prophylaxis advice with the team.",ar:"٣. تحقق من تطعيم ما بعد استئصال الطحال ونصيحة الوقاية مع الفريق."},
   {en:"4. Teach early reporting of fever and protect him from infectious contacts.",ar:"٤. علّم الإبلاغ المبكر عن الحمى واحمِه من مخالطين معدين."}],
  mistakes: [
   {en:"Treating each infection without asking why they keep happening.",ar:"علاج كل عدوى دون سؤال لماذا تتكرر."},
   {en:"Giving live vaccines before immunodeficiency is excluded in a suspect child.",ar:"إعطاء لقاحات حية قبل استبعاد نقص مناعة عند طفل مشتبه."},
   {en:"Ignoring autoimmune disease as tolerance failure needing its own plan.",ar:"تجاهل مرض مناعة ذاتية كفشل تحمل يحتاج خطته."}],
  escalate: [
   {en:"Fever with rigors, confusion or breathlessness — asplenic sepsis can be rapid.",ar:"حمى مع رعشة أو تشوش أو ضيق نفس — إنتان بلا طحال قد يكون سريعاً."},
   {en:"Unusual or opportunistic infection suggesting deeper immunodeficiency.",ar:"عدوى غير عادية أو انتهازية توحي بنقص مناعة أعمق."},
   {en:"Continued weight loss or uncontrolled glucose.",ar:"فقدان وزن مستمر أو سكر غير مسيطر عليه."}],
  selfCheck: [
   {q:"What is the commonest cause of secondary immunodeficiency worldwide?",qAr:"ما أشيع سبب نقص مناعة ثانوي عالمياً؟",a:"Malnutrition.",aAr:"سوء التغذية."},
   {q:"Why must diagnosis precede live immunisation in primary immunodeficiency?",qAr:"لماذا يجب أن يسبق التشخيص التطعيم الحي في نقص المناعة الأولي؟",a:"Live vaccines can cause disease in these patients.",aAr:"اللقاحات الحية قد تسبب مرضاً عند هؤلاء المرضى."}]}},
"NV-L03-035": { caseStudy: {
  patient: "Mrs Fatma, 66, diabetic, day 5 after abdominal surgery: wound red and indurated with purulent discharge and fever; two neighbours have similar wounds.",
  patientAr: "السيدة فاطمة، ٦٦ سنة، مصابة بالسكري، اليوم الخامس بعد جراحة بطن: جرح أحمر متصلب بإفراز قيحي وحمى؛ وجارتان بجراح مشابهة.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"38.4 °C"},{label:"Pulse",labelAr:"النبض",value:"104/min"},{label:"Wound",labelAr:"الجرح",value:"Purulent discharge"}],
  reasoningEn: "Use the framework: organism, host defences, transmission route, and what is missing. Diabetes and surgery reduce host defences at the wound; a cluster suggests a shared transmission route. Nursing assessment supplies host and environment details microbiology cannot, and the same organism creates different problems in different hosts.",
  reasoningAr: "استخدم الإطار: الكائن، دفاعات المضيف، طريق الانتقال، وما ينقص. السكري والجراحة يقللان دفاعات المضيف عند الجرح؛ وتجمع يوحي بطريق انتقال مشترك. تقييم التمريض يقدم تفاصيل مضيف وبيئة لا يستطيعها علم الأحياء الدقيقة، والكائن نفسه يخلق مشكلات مختلفة في مضيفين مختلفين.",
  steps: [
   {en:"1. Assess wound, fever trend, glucose, devices and contacts; report the cluster to infection prevention.",ar:"١. قيّم الجرح واتجاه الحمى والسكر والأجهزة والمخالطين؛ وأبلغ مكافحة العدوى عن التجمع."},
   {en:"2. Culture correctly before prescribed antibiotics; do not start antibiotics independently.",ar:"٢. ازرع بطريقة صحيحة قبل المضادات الموصوفة؛ لا تبدأ مضادات مستقلاً."},
   {en:"3. Reinforce hand hygiene, aseptic dressing and dedicated equipment across the bay.",ar:"٣. عزّز نظافة اليدين والتضميد المعقم والمعدات المخصصة عبر العنبر."},
   {en:"4. Document findings, escalate, and support glucose control and nutrition.",ar:"٤. وثّق النتائج وصعّد وادعم ضبط السكر والتغذية."}],
  mistakes: [
   {en:"Treating three linked wounds as three separate coincidences.",ar:"علاج ثلاثة جراح مرتبطة كثلاث صدف منفصلة."},
   {en:"Starting antibiotics independently without assessment or culture.",ar:"بدء مضادات مستقلاً دون تقييم أو مزرعة."},
   {en:"Forgetting device fever as an alternative source in the framework.",ar:"نسيان حمى الأجهزة مصدراً بديلاً في الإطار."}],
  escalate: [
   {en:"Spreading redness, wound opening, severe pain or foul discharge.",ar:"احمرار منتشر أو فتح جرح أو ألم شديد أو إفراز كريه."},
   {en:"Confusion, rapid breathing, falling urine output or blood pressure.",ar:"تشوش أو تنفس سريع أو نقص بول أو ضغط دم."},
   {en:"More cases in the bay suggesting an outbreak.",ar:"حالات أكثر بالعنبر توحي بتفشٍّ."}],
  selfCheck: [
   {q:"What four questions frame any infection case?",qAr:"ما الأسئلة الأربعة التي تؤطر أي حالة عدوى؟",a:"Organism, host defences, transmission route, and what is missing.",aAr:"الكائن، دفاعات المضيف، طريق الانتقال، وما ينقص."},
   {q:"What does nursing assessment add that microbiology cannot?",qAr:"ما الذي يضيفه تقييم التمريض ولا يستطيعه علم الأحياء الدقيقة؟",a:"Host and environment details around the patient.",aAr:"تفاصيل المضيف والبيئة حول المريض."}]}},
"NV-L03-036": { caseStudy: {
  patient: "In an OSCE, a student faces a febrile patient with a line, a rash after a new drug, and a question about which organism group fits.",
  patientAr: "في امتحان عملي، تواجه طالبة مريضاً محموماً بخط وطفح بعد دواء جديد وسؤالاً عن مجموعة الكائن المناسبة.",
  vitals: [{label:"Temperature",labelAr:"الحرارة",value:"38.5 °C"},{label:"Pulse",labelAr:"النبض",value:"108/min"},{label:"Rash",labelAr:"الطفح",value:"New, after drug"}],
  reasoningEn: "Classify before you recall: identify the organism group first, then its vulnerable target — cell-wall drugs cannot act on viruses, ergosterol drugs target fungi. Recall IgM first and recent, IgG memory and placenta, IgA mucosa, IgE allergy; CD4 reads class two and helps, CD8 class one and kills.",
  reasoningAr: "صنّف قبل أن تتذكر: حدد مجموعة الكائن أولاً ثم هدفه الضعيف — أدوية جدار الخلية لا تعمل على فيروسات، وأدوية الإرغوستيرول تستهدف الفطريات. تذكّر IgM أول وحديث، IgG ذاكرة ومشيمة، IgA مخاطية، IgE حساسية؛ CD4 يقرأ الفئة الثانية ويساعد، CD8 الأولى ويقتل.",
  steps: [
   {en:"1. Assess ABCs, rash spread, airway symptoms and line site before answering theory.",ar:"١. قيّم مجرى الهواء والتنفس والدورة وانتشار الطفح وأعراض مجرى الهواء وموقع الخط قبل إجابة النظرية."},
   {en:"2. Classify the likely organism group, then state the drug target that follows.",ar:"٢. صنّف مجموعة الكائن المحتملة ثم اذكر هدف الدواء التابع."},
   {en:"3. Escalate possible drug reaction and line infection together; take prescribed cultures.",ar:"٣. صعّد تفاعل دواء محتمل وعدوى خط معاً؛ وخذ المزارع الموصوفة."},
   {en:"4. State clearly: anaphylaxis needs intramuscular adrenaline, not antihistamine.",ar:"٤. اذكر بوضوح: الحساسية المفرطة تحتاج أدرينالين عضلياً لا مضاد هيستامين."}],
  mistakes: [
   {en:"Memorising drug names without classifying the organism group.",ar:"حفظ أسماء أدوية دون تصنيف مجموعة الكائن."},
   {en:"Reversing CD4/CD8 or IgM/IgG under exam pressure.",ar:"عكس CD4/CD8 أو IgM/IgG تحت ضغط الامتحان."},
   {en:"Treating anaphylaxis with antihistamine and observation.",ar:"علاج الحساسية المفرطة بمضاد هيستامين ومراقبة."}],
  escalate: [
   {en:"Lip or tongue swelling, wheeze, stridor or falling blood pressure.",ar:"تورم شفاه أو لسان أو صفير أو صرير أو هبوط ضغط دم."},
   {en:"Line-site pus, rigors, confusion or rapid breathing.",ar:"صديد موقع خط أو رعشة أو تشوش أو تنفس سريع."},
   {en:"Rash blistering, mouth sores, or eye involvement.",ar:"طفح متقرح أو قرح فم أو إصابة عين."}],
  selfCheck: [
   {q:"Recite the antibody classes in one line.",qAr:"اذكر فئات الأجسام المضادة في سطر واحد.",a:"IgM first and recent; IgG memory and placenta; IgA mucosa; IgE allergy.",aAr:"IgM أول وحديث؛ IgG ذاكرة ومشيمة؛ IgA مخاطية؛ IgE حساسية."},
   {q:"Why does classification remove exam distractors?",qAr:"لماذا يزيل التصنيف مشتتات الامتحان؟",a:"Knowing the group tells you its vulnerable target, ruling out drugs that cannot act.",aAr:"معرفة المجموعة تخبرك بهدفها الضعيف، مستبعدة أدوية لا تستطيع العمل."}]}},
};
