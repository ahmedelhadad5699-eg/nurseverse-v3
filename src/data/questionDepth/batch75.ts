/**
 * Phase 75 question depth, batch 75 — quiz-NV-L08-044 (Adult Health I
 * Review, Exam Preparation and Safety Synthesis), quiz-NV-L09-001 (Peptic
 * Ulcer Disease: Assessment and Nursing Care), quiz-NV-L09-002 (Upper
 * Gastrointestinal Bleeding: Recognition and Emergency Care),
 * quiz-NV-L09-003 (Lower Gastrointestinal Bleeding: Assessment and Nursing
 * Care), quiz-NV-L09-004 (Gastroesophageal Reflux Disease and Gastritis)
 * and quiz-NV-L09-005 (Inflammatory Bowel Disease: Crohn Disease
 * Assessment and Care).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH75_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L08-044 — Adult Health I Review, Exam Preparation and Safety Synthesis
  'q-L08-044-01': { vignette: { en: 'An exam stem asks for the priority action among correct options.', ar: 'جذع امتحان يسأل عن فعل أولوية بين خيارات صحيحة.' }, optionRationales: [
    { en: 'Correct — priority means which action comes first or matters most for safety.', ar: 'صحيح — أولوية تعني أي فعل يأتي أولاً أو يهم أكثر لسلامة.' },
    { en: 'Several actions may be correct; priority ranks them by urgency and risk.', ar: 'أفعال عدة قد تكون صحيحة؛ أولوية ترتبها بإلحاح وخطر.' },
    { en: 'Least urgent is the opposite of what priority questions are asking.', ar: 'أقل إلحاحاً عكس ما تسأله أسئلة أولوية.' },
    { en: 'Documentation matters after acting, rarely the first priority in deterioration.', ar: 'توثيق يهم بعد فعل، نادراً أولوية أولى في تدهور.' } ] },
  'q-L08-044-02': { vignette: { en: 'Competing needs must be ranked quickly at the bedside today.', ar: 'احتياجات متنافسة يجب ترتيبها بسرعة بجانب سرير اليوم.' }, optionRationales: [
    { en: 'ABO describes blood groups for transfusion, not ranking nursing action urgency.', ar: 'ABO يصف فصائل دم لنقل، لا ترتيب إلحاح فعل تمريضي.' },
    { en: 'Correct — ABC ranks airway, breathing and circulation threats before lesser needs.', ar: 'صحيح — ABC يرتب تهديدات مجرى هواء وتنفس ودورة قبل احتياجات أقل.' },
    { en: 'BMI measures body mass relative to height, not clinical urgency ordering.', ar: 'BMI يقيس كتلة جسم نسبة لطول، لا ترتيب إلحاح سريري.' },
    { en: 'SBP is one blood pressure component, not a prioritisation framework itself.', ar: 'SBP مكون ضغط دم واحد، لا إطار ترتيب أولويات بذاته.' } ] },
  'q-L08-044-03': { vignette: { en: 'A second nurse is called to verify a medicine before administration.', ar: 'ممرضة ثانية تُستدعى للتحقق من دواء قبل إعطاء.' }, optionRationales: [
    { en: 'Vitamins carry low immediate harm compared with high-alert medicines needing double checks.', ar: 'فيتامينات تحمل ضرراً فورياً منخفضاً مقارنة بأدوية عالية تنبيه محتاجة فحصاً مزدوجاً.' },
    { en: 'Antacids alone do not demand the extra verification high-alert drugs require.', ar: 'مضادات حموضة وحدها لا تطالب تحققاً إضافياً تتطلبه أدوية عالية تنبيه.' },
    { en: 'Correct — insulin and anticoagulants are high-alert medicines needing extra checks before giving.', ar: 'صحيح — إنسولين ومضادات تخثر أدوية عالية تنبيه محتاجة فحوصاً إضافية قبل إعطاء.' },
    { en: 'Water is not a high-alert medicine requiring independent double-check procedures.', ar: 'ماء ليس دواء عالي تنبيه يتطلب إجراءات فحص مزدوج مستقل.' } ] },
  'q-L08-044-04': { vignette: { en: 'A wrong tablet is caught seconds before reaching the patient.', ar: 'قرص خاطئ يُلتقط ثوانٍ قبل وصوله لمريض.' }, optionRationales: [
    { en: 'Hiding a near miss leaves the system flaw ready to harm next time.', ar: 'إخفاء حدث وشيك يترك عيب نظام جاهزاً لإيذاء مرة قادمة.' },
    { en: 'Ignoring it wastes the safest possible lesson, learned without patient harm.', ar: 'تجاهله يهدر أسلم درس ممكن، متعلم دون ضرر مريض.' },
    { en: 'Blaming others blocks honest analysis of how the error nearly happened.', ar: 'لوم آخرين يمنع تحليلاً صادقاً كيف كاد خطأ يحدث.' },
    { en: 'Correct — report near misses so the organisation learns and prevents recurrence.', ar: 'صحيح — أبلغ أحداثاً وشيكة لتتعلم منظمة وتمنع تكراراً.' } ] },
  'q-L08-044-05': { vignette: { en: 'Four plausible options sit under a tricky prioritisation exam question.', ar: 'أربعة خيارات معقولة تجلس تحت سؤال امتحان ترتيب أولويات صعب.' }, optionRationales: [
    { en: 'Correct — eliminate unsafe options and avoid assuming facts the stem never gave.', ar: 'صحيح — استبعد خيارات غير آمنة وتجنب افتراض حقائق لم يعطها جذع أبداً.' },
    { en: 'Longest option length has no reliable relationship with clinical correctness here.', ar: 'طول خيار أطول لا علاقة موثوقة له بصحة سريرية هنا.' },
    { en: 'Guessing quickly abandons reasoning the question is designed to test fairly.', ar: 'تخمين بسرعة يتخلى عن استدلال صُمم سؤال لاختباره بعدل.' },
    { en: 'Unfamiliar options are usually distractors, not hidden correct answers awaiting discovery.', ar: 'خيارات غير مألوفة عادة مشتتات، لا إجابات صحيحة مخفية تنتظر اكتشافاً.' } ] },
  'q-L08-044-06': { vignette: { en: 'Breathing worsens rapidly and the nurse must sequence actions correctly.', ar: 'تنفس يسوء بسرعة ويجب ممرضة تسلسل أفعالاً بشكل صحيح.' }, optionRationales: [
    { en: 'Documenting and waiting while calling delays rescue for a deteriorating patient.', ar: 'توثيق وانتظار أثناء اتصال يؤخر إنقاذاً لمريض متدهور.' },
    { en: 'Correct — assess ABC, act on findings, then escalate with structured SBAR communication.', ar: 'صحيح — قيم ABC، تصرف على نتائج، ثم صعد بتواصل SBAR منظم.' },
    { en: 'Waiting for rounds abandons a patient deteriorating between scheduled medical reviews.', ar: 'انتظار جولات يتخلى عن مريض يتدهور بين مراجعات طبية مجدولة.' },
    { en: 'Calling family only brings support, not the clinical help needed now.', ar: 'اتصال عائلة فقط يجلب دعماً، لا مساعدة سريرية لازمة الآن.' } ] },
  'q-L08-044-07': { vignette: { en: 'Quiz results return with explanations for every single option listed.', ar: 'نتائج اختبار تعود بشروح لكل خيار واحد مدرج.' }, optionRationales: [
    { en: 'Reading only correct answers leaves distractor traps ready to catch you again.', ar: 'قراءة إجابات صحيحة فقط تترك فخاخ مشتتات جاهزة للإمساك بك مجدداً.' },
    { en: 'Skipping explanations throws away the reasoning that builds clinical judgement steadily.', ar: 'تخطي شروح يرمي استدلالاً يبني حكماً سريرياً بثبات.' },
    { en: 'Correct — reviewing correct and incorrect options teaches why each distractor fails.', ar: 'صحيح — مراجعة خيارات صحيحة وخاطئة تعلم لماذا يفشل كل مشتت.' },
    { en: 'Memorising letters collapses when option order changes in the real exam.', ar: 'حفظ حروف ينهار عندما يتغير ترتيب خيارات في امتحان حقيقي.' } ] },
  'q-L08-044-08': { vignette: { en: 'Drowsiness blunts cough and swallow reflexes after a head injury.', ar: 'نعاس يبلد منعكسات سعال وبلع بعد إصابة رأس.' }, optionRationales: [
    { en: 'Oral fluids risk entering lungs when swallow reflexes are impaired badly.', ar: 'سوائل فموية تخاطر بدخول رئتين عندما منعكسات بلع ضعيفة بشدة.' },
    { en: 'Supine feeding maximises aspiration risk in reduced consciousness patients dangerously.', ar: 'إطعام مستلقياً يعظم خطر شفط في مرضى وعي منخفض بخطورة.' },
    { en: 'Sedation further depresses airway reflexes already failing to protect lungs.', ar: 'تهدئة تكتئب أكثر منعكسات مجرى هواء فاشلة أصلاً في حماية رئتين.' },
    { en: 'Correct — aspiration precautions protect airways when consciousness and swallow are reduced.', ar: 'صحيح — احتياطات شفط تحمي مجاري هواء عندما وعي وبلع منخفضان.' } ] },
  'q-L08-044-09': { vignette: { en: 'Sweating and tremor announce hypoglycaemia in a conscious diabetic patient.', ar: 'تعرق ورعشة يعلنان هبوط سكر في مريض سكري واعٍ.' }, optionRationales: [
    { en: 'Correct — the rule of fifteen guides fast carbohydrate treatment and rechecking glucose.', ar: 'صحيح — قاعدة خمسة عشر توجه علاج كربوهيدرات سريع وإعادة فحص سكر.' },
    { en: 'Fluid restriction belongs to SIADH care, not treating low blood glucose.', ar: 'تقييد سوائل ينتمي لرعاية SIADH، لا علاج سكر دم منخفض.' },
    { en: 'Dialysis replaces kidney function and cannot rescue acute hypoglycaemia quickly.', ar: 'غسيل كلى يستبدل وظيفة كلى ولا ينقذ هبوط سكر حاداً بسرعة.' },
    { en: 'Oxygen titration treats hypoxia, not the glucose-starved brain causing symptoms.', ar: 'معايرة أكسجين تعالج نقص أكسجين، لا دماغاً جائع سكر مسبب أعراض.' } ] },
  'q-L08-044-10': { vignette: { en: 'A busy ward tempts skipping the insulin double check today.', ar: 'جناح مشغول يغري بتخطي فحص إنسولين مزدوج اليوم.' }, optionRationales: [
    { en: 'Skipping removes the safeguard catching wrong dose or wrong patient errors.', ar: 'تخطي يزيل ضمانة تلتقط أخطاء جرعة خاطئة أو مريض خاطئ.' },
    { en: 'Correct — perform the double check as policy requires, however busy ward feels.', ar: 'صحيح — نفذ فحصاً مزدوجاً كما تتطلب سياسة، مهما بدا جناح مشغولاً.' },
    { en: 'Delegating verification to the patient abdicates professional accountability for high-alert medicines.', ar: 'تفويض تحقق لمريض يتخلى عن مساءلة مهنية لأدوية عالية تنبيه.' },
    { en: 'Halving the amount invents an unprescribed dose and still skips checking.', ar: 'تنصيف كمية يخترع جرعة غير موصوفة وما زال يتخطى فحصاً.' } ] },
  'q-L08-044-11': { vignette: { en: 'Endocrine scores lag behind every other topic this study week.', ar: 'درجات غدد تتأخر خلف كل موضوع آخر أسبوع دراسة هذا.' }, optionRationales: [
    { en: 'Stopping study guarantees the weak area stays weak into the exam.', ar: 'إيقاف دراسة يضمن بقاء منطقة ضعيفة ضعيفة حتى امتحان.' },
    { en: 'Memorising answers without concepts fails when questions rephrase the same physiology.', ar: 'حفظ إجابات دون مفاهيم يفشل عندما تعيد أسئلة صياغة فيزيولوجيا نفسها.' },
    { en: 'Correct — revisit endocrine lessons and practise targeted questions to close gaps.', ar: 'صحيح — أعد زيارة دروس غدد ومارس أسئلة مستهدفة لسد فجوات.' },
    { en: 'Avoiding endocrine topics leaves predictable exam marks unclaimed and unsafe knowledge.', ar: 'تجنب مواضيع غدد يترك علامات امتحان متوقعة غير مطالبة ومعرفة غير آمنة.' } ] },
  'q-L08-044-12': { vignette: { en: 'A worrying finding sits outside what the nurse may change alone.', ar: 'نتيجة مقلقة تجلس خارج ما قد تغيره ممرضة وحدها.' }, optionRationales: [
    { en: 'Changing dose independently exceeds nursing scope and endangers the patient legally.', ar: 'تغيير جرعة مستقلاً يتجاوز نطاق تمريض ويعرض مريضاً لخطر قانونياً.' },
    { en: 'Ignoring the order abandons both patient safety and professional accountability duties.', ar: 'تجاهل أمر يتخلى عن سلامة مريض وواجبات مساءلة مهنية معاً.' },
    { en: 'Stopping the drug unilaterally substitutes personal judgement for prescriber review process.', ar: 'إيقاف دواء من طرف واحد يستبدل حكماً شخصياً بعملية مراجعة واصف.' },
    { en: 'Correct — escalating the finding to the doctor shows safe scope-of-practice awareness.', ar: 'صحيح — تصعيد نتيجة لطبيب يظهر وعياً آمناً بنطاق ممارسة.' } ] },
  // quiz-NV-L09-001 — Peptic Ulcer Disease: Assessment and Nursing Care
  'q-L09-001-01': { vignette: { en: 'Burning epigastric pain leads to testing for a stomach bacterium.', ar: 'ألم شرسوفي حارق يقود لفحص بكتيريا معدة.' }, optionRationales: [
    { en: 'Escherichia coli mainly causes urinary and intestinal infection, not peptic ulcers.', ar: 'إشريكية قولونية تسبب أساساً عدوى بولية ومعوية، لا قرح هضمية.' },
    { en: 'Correct — Helicobacter pylori damages mucosal barrier and drives most peptic ulceration.', ar: 'صحيح — ملوية بوابية تتلف حاجزاً مخاطياً وتقود معظم تقرح هضمي.' },
    { en: 'Candida causes thrush in immunosuppression, not classic peptic ulcer disease.', ar: 'مبيضة تسبب سلاقاً في كبت مناعة، لا مرض قرحة هضمية كلاسيكي.' },
    { en: 'Salmonella causes foodborne diarrhoeal illness rather than chronic ulcer formation.', ar: 'سالمونيلا تسبب مرض إسهال منقول غذاء لا تشكل قرحة مزمنة.' } ] },
  'q-L09-001-02': { vignette: { en: 'Acid suppression is prescribed while the ulcer lining heals slowly.', ar: 'كبت حمض يوصف بينما بطانة قرحة تلتئم ببطء.' }, optionRationales: [
    { en: 'Diuretics remove fluid via kidneys and do nothing for gastric acid.', ar: 'مدرات بول تزيل سوائل عبر كلى ولا تفعل شيئاً لحمض معدة.' },
    { en: 'Beta blockers slow heart rate and blood pressure, not acid secretion.', ar: 'حاصرات بيتا تبطئ معدل قلب وضغط دم، لا إفراز حمض.' },
    { en: 'Correct — proton pump inhibitors suppress acid secretion so ulcers can heal.', ar: 'صحيح — مثبطات مضخة بروتون تكبت إفراز حمض فتلتئم قرح.' },
    { en: 'Statins lower cholesterol for cardiovascular protection, unrelated to ulcer acid control.', ar: 'ستاتينات تخفض كوليسترول لحماية قلبية وعائية، لا علاقة لها بضبط حمض قرحة.' } ] },
  'q-L09-001-03': { vignette: { en: 'Stool colour changes alarm a patient with known gastric ulcer.', ar: 'تغيرات لون براز تقلق مريضاً بقرحة معدية معروفة.' }, optionRationales: [
    { en: 'Green stool usually reflects bile transit or foods, not digested blood.', ar: 'براز أخضر يعكس عادة عبور صفراء أو أطعمة، لا دماً مهضوماً.' },
    { en: 'Pale stool suggests bile duct obstruction rather than upper gastrointestinal bleeding.', ar: 'براز شاحب يقترح انسداد قناة صفراوية لا نزيفاً هضمياً علوياً.' },
    { en: 'Hard stool indicates constipation and slow transit, not blood loss signs.', ar: 'براز صلب يشير لإمساك وعبور بطيء، لا علامات فقد دم.' },
    { en: 'Correct — black tarry stool is melaena, blood digested from upper tract.', ar: 'صحيح — براز أسود قطراني تغوط دموي، دم مهضوم من جهاز علوي.' } ] },
  'q-L09-001-04': { vignette: { en: 'Lifestyle teaching targets habits delaying ulcer healing at home daily.', ar: 'تعليم نمط حياة يستهدف عادات تؤخر شفاء قرحة في منزل يومياً.' }, optionRationales: [
    { en: 'Correct — smoking and NSAIDs impair mucosal healing and raise ulcer risk.', ar: 'صحيح — تدخين ومضادات التهاب غير ستيرويدية تضعف شفاء مخاطي وترفع خطر قرحة.' },
    { en: 'Regular meals buffer acid and support healing rather than harming mucosa.', ar: 'وجبات منتظمة تعادل حمضاً وتدعم شفاء لا تؤذي مخاطية.' },
    { en: 'Taking the PPI as prescribed is treatment, never a habit to avoid.', ar: 'تناول مثبط مضخة بروتون كما وصف علاج، لا عادة لتجنب أبداً.' },
    { en: 'Resting does not injure gastric mucosa or provoke ulcer bleeding episodes.', ar: 'راحة لا تصيب مخاطية معدية أو تثير نوبات نزيف قرحة.' } ] },
  'q-L09-001-05': { vignette: { en: 'Sudden severe pain leaves the abdomen rigid as a board.', ar: 'ألم شديد مفاجئ يترك بطناً صلباً كلوح.' }, optionRationales: [
    { en: 'Constipation causes gradual discomfort, not sudden rigidity and severe pain.', ar: 'إمساك يسبب انزعاجاً تدريجياً، لا صلابة مفاجئة وألماً شديداً.' },
    { en: 'Correct — perforation spills contents causing peritonitis, a surgical emergency needing escalation.', ar: 'صحيح — انثقاب يسكب محتويات مسبباً التهاب صفاق، طارئ جراحي محتاج تصعيد.' },
    { en: 'Gas produces bloating and cramps without a rigid peritonitic abdomen.', ar: 'غاز ينتج انتفاخاً وتقلصات دون بطن صفاقي صلب.' },
    { en: 'Gastritis burns and nauseates but rarely causes board-like abdominal rigidity.', ar: 'التهاب معدة يحرق ويغثي لكن نادراً يسبب صلابة بطنية كلوح.' } ] },
  'q-L09-001-06': { vignette: { en: 'A breath test appointment includes instructions to pause acid suppression.', ar: 'موعد فحص نفس يشمل تعليمات إيقاف كبت حمض مؤقتاً.' }, optionRationales: [
    { en: 'Diarrhoea is not the reason PPIs pause before breath testing protocols.', ar: 'إسهال ليس سبب إيقاف مثبطات مضخة بروتون قبل بروتوكولات فحص نفس.' },
    { en: 'Fever does not follow PPI use in a way affecting breath tests.', ar: 'حمى لا تتبع استخدام مثبط مضخة بروتون بشكل يؤثر فحوص نفس.' },
    { en: 'Correct — PPIs reduce bacterial load and can cause false negative breath results.', ar: 'صحيح — مثبطات مضخة بروتون تقلل حملاً بكتيرياً ويمكن تسبب نتائج نفس سلبية كاذبة.' },
    { en: 'Breath staining is invented; the issue is hidden infection detection failure.', ar: 'تلوين نفس مخترع؛ قضية فشل كشف عدوى مخفية.' } ] },
  'q-L09-001-07': { vignette: { en: 'Night pain wakes the patient until a snack settles it.', ar: 'ألم ليلي يوقظ مريضاً حتى وجبة خفيفة تهدئه.' }, optionRationales: [
    { en: 'Pain worsening immediately with food fits gastric ulcer more than duodenal.', ar: 'ألم يسوء فوراً مع طعام يناسب قرحة معدية أكثر من اثني عشرية.' },
    { en: 'Waking-only pain misses the characteristic nocturnal and hunger pattern described.', ar: 'ألم استيقاظ فقط يفوت نمطاً ليلياً وجوعياً مميزاً موصوفاً.' },
    { en: 'Duodenal pain classically follows a recognisable food and night pattern reliably.', ar: 'ألم اثني عشري كلاسيكياً يتبع نمط طعام وليل معروفاً بموثوقية.' },
    { en: 'Correct — duodenal ulcer pain occurs at night and eases with food buffering acid.', ar: 'صحيح — ألم قرحة اثني عشرية يحدث ليلاً ويخف مع طعام يعادل حمضاً.' } ] },
  'q-L09-001-08': { vignette: { en: 'Undigested food returns hours after meals, with early fullness daily.', ar: 'طعام غير مهضوم يعود ساعات بعد وجبات، بامتلاء مبكر يومياً.' }, optionRationales: [
    { en: 'Correct — gastric outlet obstruction from pyloric scarring blocks stomach emptying progressively.', ar: 'صحيح — انسداد مخرج معدة من تندب بوابي يمنع إفراغ معدة تدريجياً.' },
    { en: 'Appendicitis causes right iliac pain and fever, not delayed food vomiting.', ar: 'التهاب زائدة يسبب ألماً حرقفياً أيمن وحمى، لا قيء طعام متأخر.' },
    { en: 'Hepatitis brings jaundice and malaise rather than mechanical gastric emptying failure.', ar: 'التهاب كبد يجلب يرقاناً وتوعكاً لا فشل إفراغ معدي ميكانيكي.' },
    { en: 'Cystitis irritates the bladder with dysuria, unrelated to vomiting undigested food.', ar: 'التهاب مثانة يهيج مثانة بعسر بول، لا علاقة له بقيء طعام غير مهضوم.' } ] },
  'q-L09-001-09': { vignette: { en: 'Antacid timing is reviewed beside a full medicine organiser box.', ar: 'توقيت مضاد حموضة يُراجع بجانب صندوق منظم أدوية ممتلئ.' }, optionRationales: [
    { en: 'Taking antacids with all medicines binds them and reduces absorption badly.', ar: 'تناول مضادات حموضة مع كل أدوية يربطها ويقلل امتصاصاً بشدة.' },
    { en: 'Correct — separate antacids from other medicines to protect their absorption properly.', ar: 'صحيح — افصل مضادات حموضة عن أدوية أخرى لحماية امتصاصها سليماً.' },
    { en: 'Antibiotics especially need spacing from antacids, not deliberate co-administration together.', ar: 'مضادات حيوية خاصة تحتاج تباعداً عن مضادات حموضة، لا إعطاء مشترك متعمد.' },
    { en: 'Avoiding antacids always is unnecessary when timing separation solves interaction risk.', ar: 'تجنب مضادات حموضة دائماً غير ضروري عندما فصل توقيت يحل خطر تفاعل.' } ] },
  'q-L09-001-10': { vignette: { en: 'Black stools and dizziness follow ibuprofen use for arthritic knees.', ar: 'براز أسود ودوخة يتبعان استخدام إيبوبروفين لركب ملتهبة مفاصل.' }, optionRationales: [
    { en: 'More ibuprofen deepens mucosal injury and accelerates ulcer bleeding further dangerously.', ar: 'إيبوبروفين أكثر يعمق إصابة مخاطية ويسرع نزيف قرحة أكثر بخطورة.' },
    { en: 'Antacid and waiting ignore dizziness suggesting significant blood volume loss.', ar: 'مضاد حموضة وانتظار يتجاهلان دوخة تقترح فقد حجم دم كبيراً.' },
    { en: 'Correct — assess vital signs and report possible bleeding urgently for resuscitation.', ar: 'صحيح — قيم علامات حيوية وأبلغ نزيفاً محتملاً عاجلاً لإنعاش.' },
    { en: 'Encouraging fluids only cannot replace lost blood or stop bleeding source.', ar: 'تشجيع سوائل فقط لا يعوض دماً مفقوداً أو يوقف مصدر نزيف.' } ] },
  'q-L09-001-11': { vignette: { en: 'Dark stool appears during bismuth-containing triple therapy for ulcer infection.', ar: 'براز داكن يظهر أثناء علاج ثلاثي محتوي بزموت لعدوى قرحة.' }, optionRationales: [
    { en: 'Ignoring it could miss genuine melaena hiding behind expected bismuth darkening.', ar: 'تجاهله يمكن يفوت تغوطاً دموياً حقيقياً مختبئاً خلف اسوداد بزموت متوقع.' },
    { en: 'Doubling the amount adds toxicity without answering whether bleeding exists.', ar: 'مضاعفة كمية تضيف سمية دون إجابة إن وجد نزيف.' },
    { en: 'Stopping all fluids risks dehydration and does not assess stool cause.', ar: 'إيقاف كل سوائل يخاطر بجفاف ولا يقيم سبب براز.' },
    { en: 'Correct — assess whether dark stool is bismuth effect or bleeding before deciding.', ar: 'صحيح — قيم إن كان براز داكن أثر بزموت أو نزيفاً قبل قرار.' } ] },
  'q-L09-001-12': { vignette: { en: 'Follow-up review asks whether the gastric ulcer is truly healing.', ar: 'مراجعة متابعة تسأل إن كانت قرحة معدية تلتئم حقاً.' }, optionRationales: [
    { en: 'Correct — persistent weight loss and vomiting may indicate malignancy or obstruction needing review.', ar: 'صحيح — فقد وزن وقيء مستمران قد يشيران لخباثة أو انسداد محتاج مراجعة.' },
    { en: 'Reduced pain suggests healing progressing as acid suppression takes effect.', ar: 'ألم منخفض يقترح شفاء يتقدم مع أخذ كبت حمض مفعولاً.' },
    { en: 'Improved appetite is a reassuring recovery sign, not a review trigger.', ar: 'شهية محسنة علامة تعافٍ مطمئنة، لا محفز مراجعة.' },
    { en: 'Regular meals tolerated comfortably indicate gastric function returning toward normal.', ar: 'وجبات منتظمة محتملة براحة تشير لوظيفة معدية تعود نحو طبيعي.' } ] },
  // quiz-NV-L09-002 — Upper Gastrointestinal Bleeding: Recognition and Emergency Care
  'q-L09-002-01': { vignette: { en: 'Fresh blood vomits onto the bed as alarms sound nearby.', ar: 'دم طازج يُتقيأ على سرير بينما إنذارات تدوي قريباً.' }, optionRationales: [
    { en: 'Diet history can wait until airway and circulation are secured first.', ar: 'تاريخ غذاء يمكن ينتظر حتى تأمين مجرى هواء ودورة أولاً.' },
    { en: 'Discharge planning is absurd while active haematemesis threatens life immediately now.', ar: 'تخطيط خروج عبثي بينما قيء دموي نشط يهدد حياة فوراً الآن.' },
    { en: 'Correct — airway, breathing and circulation come first in vomiting blood emergencies.', ar: 'صحيح — مجرى هواء وتنفس ودورة تأتي أولاً في طوارئ قيء دم.' },
    { en: 'Weight measurement does not protect airway or replace lost blood volume.', ar: 'قياس وزن لا يحمي مجرى هواء أو يعوض حجم دم مفقود.' } ] },
  'q-L09-002-02': { vignette: { en: 'Dark granular vomit resembles coffee grounds in the kidney dish.', ar: 'قيء حبيبي داكن يشبه تفل قهوة في وعاء كلوي.' }, optionRationales: [
    { en: 'Bile vomit is green-yellow, not dark granular coffee-ground material described.', ar: 'قيء صفراء أخضر مصفر، لا مادة حبيبية داكنة كتفل قهوة موصوفة.' },
    { en: 'Undigested food retains recognisable pieces, unlike altered blood granules here.', ar: 'طعام غير مهضوم يحتفظ بقطع معروفة، بخلاف حبيبات دم متغير هنا.' },
    { en: 'Water vomit is clear and cannot explain dark coffee-ground appearance.', ar: 'قيء ماء صافٍ ولا يفسر مظهر تفل قهوة داكن.' },
    { en: 'Correct — stomach acid partly digests blood into coffee-ground vomit appearance.', ar: 'صحيح — حمض معدة يهضم دماً جزئياً لمظهر قيء تفل قهوة.' } ] },
  'q-L09-002-03': { vignette: { en: 'Major bleeding drops blood pressure while blood products are requested.', ar: 'نزيف كبير يخفض ضغط دم بينما منتجات دم تُطلب.' }, optionRationales: [
    { en: 'Correct — two large-bore cannulae allow rapid fluid and blood replacement during haemorrhage.', ar: 'صحيح — قنيتان واسعتا قطر تسمحان تعويض سوائل ودم سريعاً أثناء نزيف.' },
    { en: 'One small cannula cannot deliver resuscitation fluids fast enough in shock.', ar: 'قنية صغيرة واحدة لا تستطيع إيصال سوائل إنعاش بسرعة كافية في صدمة.' },
    { en: 'Oral fluids risk aspiration and cannot restore circulating volume in haemorrhage.', ar: 'سوائل فموية تخاطر بشفط ولا تستعيد حجم دورة في نزيف.' },
    { en: 'Nasogastric feeding during active bleeding endangers airway and obscures endoscopy view.', ar: 'تغذية أنفية معدية أثناء نزيف نشط تعرض مجرى هواء لخطر وتحجب رؤية منظار.' } ] },
  'q-L09-002-04': { vignette: { en: 'Endoscopy is being arranged for a patient actively bleeding now.', ar: 'منظار يُرتب لمريض ينزف نشطاً الآن.' }, optionRationales: [
    { en: 'Eating normally fills stomach, worsening aspiration and endoscopy visibility problems greatly.', ar: 'أكل طبيعي يملأ معدة، مفاقماً مشاكل شفط ورؤية منظار بشدة.' },
    { en: 'Correct — nil by mouth prepares for urgent endoscopy or surgery safely.', ar: 'صحيح — لا شيء بالفم يحضر لمنظار أو جراحة عاجلة بأمان.' },
    { en: 'Tea is still oral intake and breaks nil-by-mouth preparation rules completely.', ar: 'شاي ما زال تناولاً فموياً ويكسر قواعد تحضير لا شيء بالفم كلياً.' },
    { en: 'Walking risks collapse from hypovolaemia while bleeding remains uncontrolled currently.', ar: 'مشي يخاطر بانهيار من نقص حجم بينما نزيف يبقى غير مضبوط حالياً.' } ] },
  'q-L09-002-05': { vignette: { en: 'Variceal bleeding floods from known cirrhosis and portal hypertension disease.', ar: 'نزيف دوالي يفيض من تليف معروف ومرض ارتفاع ضغط بوابي.' }, optionRationales: [
    { en: 'Furosemide removes fluid but does not constrict splanchnic vessels or portal pressure.', ar: 'فوروسيميد يزيل سوائل لكن لا يقبض أوعية حشوية أو ضغطاً بوابياً.' },
    { en: 'Digoxin supports certain heart rhythms, irrelevant to variceal haemorrhage control here.', ar: 'ديجوكسين يدعم نظم قلب معينة، غير ذي صلة بضبط نزيف دوالي هنا.' },
    { en: 'Correct — terlipressin constricts splanchnic vessels and reduces portal pressure in variceal bleeding.', ar: 'صحيح — تيرليبريسين يقبض أوعية حشوية ويقلل ضغطاً بوابياً في نزيف دوالي.' },
    { en: 'Warfarin anticoagulates and would worsen variceal bleeding catastrophically if given now.', ar: 'وارفارين يمنع تخثراً وسيفاقم نزيف دوالي كارثياً إن أُعطي الآن.' } ] },
  'q-L09-002-06': { vignette: { en: 'Observation trends shift ominously hours after initial bleeding seemed settled.', ar: 'اتجاهات ملاحظة تتحول منذرة ساعات بعد بدا نزيف أولي مستقراً.' }, optionRationales: [
    { en: 'Falling pulse suggests stabilisation, not renewed blood loss demanding escalation.', ar: 'نبض هابط يقترح استقراراً، لا فقد دم متجدداً مطالباً تصعيداً.' },
    { en: 'Rising blood pressure reassures that circulating volume is recovering, not falling.', ar: 'ضغط دم صاعد يطمئن أن حجم دورة يتعافى، لا يهبط.' },
    { en: 'Stable observations argue against rebleeding rather than suggesting it occurring.', ar: 'ملاحظات مستقرة تجادل ضد إعادة نزيف لا تقترح حدوثه.' },
    { en: 'Correct — rising pulse with falling blood pressure signals rebleeding and hypovolaemic compensation failing.', ar: 'صحيح — نبض صاعد بضغط دم هابط يشير لإعادة نزيف وفشل تعويض نقص حجم.' } ] },
  'q-L09-002-07': { vignette: { en: 'Antibiotics join variceal bleeding treatment in a cirrhotic patient today.', ar: 'مضادات حيوية تنضم لعلاج نزيف دوالي في مريض متليف اليوم.' }, optionRationales: [
    { en: 'Correct — prophylactic antibiotics reduce infection and mortality in cirrhotic variceal bleeding.', ar: 'صحيح — مضادات حيوية وقائية تقلل عدوى ووفيات في نزيف دوالي متليف.' },
    { en: 'Pain reduction is not why antibiotics accompany variceal bleeding protocols routinely.', ar: 'تقليل ألم ليس لماذا ترافق مضادات حيوية بروتوكولات نزيف دوالي روتينياً.' },
    { en: 'Fever lowering alone misses prevention of lethal bacterial infection in cirrhosis.', ar: 'خفض حمى وحده يفوت منع عدوى بكتيرية قاتلة في تليف.' },
    { en: 'Appetite stimulation plays no part in antibiotic prophylaxis during variceal haemorrhage.', ar: 'تحفيز شهية لا يلعب دوراً في وقاية مضاد حيوي أثناء نزيف دوالي.' } ] },
  'q-L09-002-08': { vignette: { en: 'Transfusion thresholds are discussed carefully during controlled gastrointestinal bleeding resuscitation.', ar: 'عتبات نقل تُناقش بعناية أثناء إنعاش نزيف هضمي مضبوط.' }, optionRationales: [
    { en: 'Waiting for extremely low haemoglobin endangers organs long before transfusion begins.', ar: 'انتظار هيموجلوبين منخفض للغاية يعرض أعضاء لخطر قبل بدء نقل بكثير.' },
    { en: 'Correct — restrictive transfusion targets a modest haemoglobin range, avoiding over-transfusion harm.', ar: 'صحيح — نقل مقيد يستهدف نطاق هيموجلوبين متواضعاً، متجنباً ضرر نقل زائد.' },
    { en: 'Transfusing to near-normal levels raises portal pressure and rebleeding risk unnecessarily.', ar: 'نقل لمستويات قريبة طبيعية يرفع ضغطاً بوابياً وخطر إعادة نزيف دون ضرورة.' },
    { en: 'Chasing high haemoglobin wastes blood and worsens variceal pressure dynamics dangerously.', ar: 'مطاردة هيموجلوبين مرتفع تهدر دماً وتفاقم ديناميكيات ضغط دوالي بخطورة.' } ] },
  'q-L09-002-09': { vignette: { en: 'Drowsiness and vomiting combine in a bleeding patient lying flat.', ar: 'نعاس وقيء يجتمعان في مريض نازف مستلقٍ مسطحاً.' }, optionRationales: [
    { en: 'Oral water invites aspiration when consciousness and swallow protection are impaired.', ar: 'ماء فموي يدعو شفطاً عندما وعي وحماية بلع ضعيفان.' },
    { en: 'Lying flat on the back lets vomit pool toward the airway.', ar: 'استلقاء مسطح على ظهر يترك قيئاً يتجمع نحو مجرى هواء.' },
    { en: 'Correct — airway protection and careful positioning prevent aspiration during vomiting with drowsiness.', ar: 'صحيح — حماية مجرى هواء وتموضع حذر يمنعان شفطاً أثناء قيء بنعاس.' },
    { en: 'Sedation further suppresses protective reflexes guarding lungs from aspirated blood.', ar: 'تهدئة تكبت أكثر منعكسات وقائية تحرس رئتين من دم مشفوط.' } ] },
  'q-L09-002-10': { vignette: { en: 'Haematemesis erupts while anticoagulation runs far above therapeutic range today.', ar: 'قيء دموي يندلع بينما منع تخثر يجري فوق نطاق علاجي بكثير اليوم.' }, optionRationales: [
    { en: 'Continuing warfarin perpetuates uncontrolled bleeding from an already anticoagulated patient dangerously.', ar: 'استمرار وارفارين يديم نزيفاً غير مضبوط من مريض ممنوع تخثر أصلاً بخطورة.' },
    { en: 'Aspirin adds platelet inhibition atop anticoagulation, worsening haemorrhage risk further still.', ar: 'أسبرين يضيف تثبيط صفائح فوق منع تخثر، مفاقماً خطر نزيف أكثر بعد.' },
    { en: 'Waiting lets blood loss and shock deepen while reversal is delayed.', ar: 'انتظار يترك فقد دم وصدمة تعمق بينما عكس يتأخر.' },
    { en: 'Correct — reverse anticoagulation as prescribed while resuscitating the bleeding patient urgently.', ar: 'صحيح — اعكس منع تخثر كما وصف أثناء إنعاش مريض نازف عاجلاً.' } ] },
  'q-L09-002-11': { vignette: { en: 'Fresh blood vomits again shortly after endoscopic ulcer treatment finished.', ar: 'دم طازج يُتقيأ مجدداً بعد انتهاء علاج قرحة منظاري بقليل.' }, optionRationales: [
    { en: 'Correct — call urgently, restart resuscitation and prepare for repeat intervention immediately.', ar: 'صحيح — اتصل عاجلاً، أعد إنعاشاً وحضر لتدخل متكرر فوراً.' },
    { en: 'Oral fluids risk aspiration and delay recognition of dangerous rebleeding episode.', ar: 'سوائل فموية تخاطر بشفط وتؤخر تعرف نوبة إعادة نزيف خطيرة.' },
    { en: 'Quiet observation watches tachycardic rebleeding progress toward shock without intervention.', ar: 'ملاحظة هادئة تراقب إعادة نزيف مسرعة قلب تتقدم نحو صدمة دون تدخل.' },
    { en: 'Discharge after fresh haematemesis would be reckless and potentially fatal today.', ar: 'خروج بعد قيء دموي طازج سيكون متهوراً وقاتلاً محتملاً اليوم.' } ] },
  'q-L09-002-12': { vignette: { en: 'Risk stratification compares four gastrointestinal bleeding patients awaiting endoscopy slots.', ar: 'تصنيف خطر يقارن أربعة مرضى نزيف هضمي ينتظرون مواعيد منظار.' }, optionRationales: [
    { en: 'Young healthy patients tolerate blood loss far better than comorbid elders.', ar: 'مرضى شباب أصحاء يتحملون فقد دم أفضل بكثير من مسنين مرافقين مرض.' },
    { en: 'Correct — elderly cirrhosis with shock carries highest gastrointestinal bleeding death risk.', ar: 'صحيح — تليف مسن بصدمة يحمل أعلى خطر موت نزيف هضمي.' },
    { en: 'Stable mild bleeding lacks shock and comorbidity driving mortality risk upward.', ar: 'نزيف خفيف مستقر يفتقر صدمة ومراضة مرافقة تقود خطر وفيات لأعلى.' },
    { en: 'Hunger is a comfort issue, not a predictor of bleeding death.', ar: 'جوع قضية راحة، لا متنبئ بموت نزيف.' } ] },
  // quiz-NV-L09-003 — Lower Gastrointestinal Bleeding: Assessment and Nursing Care
  'q-L09-003-01': { vignette: { en: 'Bright red blood coats stool in the bedpan this morning.', ar: 'دم أحمر ساطع يغطي برازاً في مبولة هذا الصباح.' }, optionRationales: [
    { en: 'Gastric ulcer blood usually digests black unless bleeding is extremely brisk.', ar: 'دم قرحة معدية عادة يهضم أسود إلا نزيف سريع للغاية.' },
    { en: 'Oesophagitis rarely produces bright red rectal blood as its presenting sign.', ar: 'التهاب مريء نادراً ينتج دماً مستقيمياً أحمر ساطعاً كعلامة عرض.' },
    { en: 'Hepatitis inflames liver tissue without directly bleeding into rectum typically.', ar: 'التهاب كبد يلتهب نسيج كبد دون نزيف مباشر لمستقيم نموذجياً.' },
    { en: 'Correct — bright red rectal blood usually comes from a lower gastrointestinal source.', ar: 'صحيح — دم مستقيمي أحمر ساطع عادة يأتي من مصدر هضمي سفلي.' } ] },
  'q-L09-003-02': { vignette: { en: 'Painless large-volume rectal bleeding frightens an older adult at home.', ar: 'نزيف مستقيمي كبير حجم غير مؤلم يخيف بالغاً مسناً في منزل.' }, optionRationales: [
    { en: 'Correct — diverticular vessels in older adults erode and bleed heavily without pain.', ar: 'صحيح — أوعية رتوج في بالغين مسنين تتآكل وتنزف بشدة دون ألم.' },
    { en: 'Appendicitis presents with pain and fever, not painless major rectal bleeding.', ar: 'التهاب زائدة يعرض بألم وحمى، لا نزيف مستقيمي كبير غير مؤلم.' },
    { en: 'Hepatitis does not erode colonic vessels into painless rectal haemorrhage episodes.', ar: 'التهاب كبد لا يآكل أوعية قولونية لنوبات نزيف مستقيمي غير مؤلم.' },
    { en: 'Pneumonia affects lungs and cannot explain blood pouring per rectum.', ar: 'التهاب رئة يؤثر رئتين ولا يفسر دماً يصب عبر مستقيم.' } ] },
  'q-L09-003-03': { vignette: { en: 'Straining at stool aggravates haemorrhoid bleeding every single morning routine.', ar: 'إجهاد عند براز يفاقم نزيف بواسير كل روتين صباحي واحد.' }, optionRationales: [
    { en: 'Low fibre hardens stool and increases straining against swollen haemorrhoids daily.', ar: 'ألياف منخفضة تصلب برازاً وتزيد إجهاداً ضد بواسير متورمة يومياً.' },
    { en: 'Correct — high fibre and fluids soften stool and prevent haemorrhoid straining.', ar: 'صحيح — ألياف عالية وسوائل تلين برازاً وتمنع إجهاد بواسير.' },
    { en: 'Dehydration concentrates and hardens stool, worsening haemorrhoid trauma during defecation.', ar: 'جفاف يركز ويصلب برازاً، مفاقماً رضح بواسير أثناء تبرز.' },
    { en: 'Constipation is the problem to relieve, never advice that helps haemorrhoids.', ar: 'إمساك مشكلة لتخفيف، لا نصيحة تساعد بواسير أبداً.' } ] },
  'q-L09-003-04': { vignette: { en: 'Significant rectal bleeding soaks pads while the patient looks pale.', ar: 'نزيف مستقيمي كبير يبلل فوطاً بينما مريض يبدو شاحباً.' }, optionRationales: [
    { en: 'Height never reveals whether bleeding has destabilised circulation right now.', ar: 'طول لا يكشف أبداً إن زعزع نزيف دورة الآن.' },
    { en: 'Hair colour is irrelevant beside haemodynamic stability in major bleeding.', ar: 'لون شعر غير ذي صلة بجانب استقرار ديناميكي دموي في نزيف كبير.' },
    { en: 'Correct — pulse and blood pressure reveal haemodynamic stability and bleeding severity immediately.', ar: 'صحيح — نبض وضغط دم يكشفان استقراراً ديناميكياً دموياً وشدة نزيف فوراً.' },
    { en: 'Diet history waits until circulation is assessed and resuscitation begun.', ar: 'تاريخ غذاء ينتظر حتى تقييم دورة وبدء إنعاش.' } ] },
  'q-L09-003-05': { vignette: { en: 'Direct colon visualisation is planned after lower gastrointestinal bleeding stabilises.', ar: 'تصوير قولون مباشر مخطط بعد استقرار نزيف هضمي سفلي.' }, optionRationales: [
    { en: 'Chest X-ray images thorax, never the inside of the colon lining.', ar: 'أشعة صدر تصور صدراً، لا داخل بطانة قولون أبداً.' },
    { en: 'ECG records cardiac electricity and cannot locate colonic bleeding lesions.', ar: 'تخطيط قلب يسجل كهرباء قلبية ولا يحدد آفات نزيف قولونية.' },
    { en: 'Spirometry measures lung airflow, unrelated to visualising colon mucosa directly.', ar: 'قياس تنفس يقيس تدفق هواء رئة، لا علاقة له بتصوير مخاطية قولون مباشرة.' },
    { en: 'Correct — colonoscopy visualises colon directly and can treat bleeding lesions found.', ar: 'صحيح — منظار قولون يصور قولوناً مباشرة ويمكن يعالج آفات نازفة موجودة.' } ] },
  'q-L09-003-06': { vignette: { en: 'Massive fresh rectal bleeding arrives with falling blood pressure rapidly.', ar: 'نزيف مستقيمي طازج ضخم يصل بضغط دم هابط بسرعة.' }, optionRationales: [
    { en: 'Correct — brisk upper gastrointestinal bleeding transits fast and can look red rectally.', ar: 'صحيح — نزيف هضمي علوي سريع يعبر بسرعة ويمكن يبدو أحمر مستقيمياً.' },
    { en: 'Haemorrhoids rarely cause massive bleeding with hypotension of this magnitude alone.', ar: 'بواسير نادراً تسبب نزيفاً ضخماً بانخفاض ضغط بهذا حجم وحدها.' },
    { en: 'An anal fissure causes painful small-volume bleeding, not hypotensive haemorrhage.', ar: 'شق شرجي يسبب نزيفاً مؤلماً صغير حجم، لا نزيفاً منخفض ضغط.' },
    { en: 'A skin tag does not bleed massively or drop blood pressure.', ar: 'زائدة جلدية لا تنزف ضخماً أو تخفض ضغط دم.' } ] },
  'q-L09-003-07': { vignette: { en: 'Medicine review begins while lower gastrointestinal bleeding continues on ward.', ar: 'مراجعة أدوية تبدأ بينما نزيف هضمي سفلي يستمر على جناح.' }, optionRationales: [
    { en: 'Vitamins do not drive ongoing rectal bleeding or need urgent review.', ar: 'فيتامينات لا تقود نزيفاً مستقيمياً جارياً أو تحتاج مراجعة عاجلة.' },
    { en: 'Correct — anticoagulants worsen bleeding and must be reviewed immediately during haemorrhage.', ar: 'صحيح — مضادات تخثر تفاقم نزيفاً ويجب مراجعتها فوراً أثناء نزيف.' },
    { en: 'Antacids neutralise stomach acid without affecting lower gastrointestinal bleeding risk.', ar: 'مضادات حموضة تعادل حمض معدة دون تأثير خطر نزيف هضمي سفلي.' },
    { en: 'Laxative review matters less than drugs actively preventing clot formation.', ar: 'مراجعة ملين تهم أقل من أدوية تمنع تشكل جلطة نشطاً.' } ] },
  'q-L09-003-08': { vignette: { en: 'Colonoscopy preparation instructions are explained the day before the procedure.', ar: 'تعليمات تحضير منظار قولون تُشرح يوماً قبل إجراء.' }, optionRationales: [
    { en: 'A big meal fills colon with residue obscuring the camera view.', ar: 'وجبة كبيرة تملأ قولوناً ببقايا تحجب رؤية كاميرا.' },
    { en: 'Iron darkens stool and constipates, hindering rather than helping preparation quality.', ar: 'حديد يسود برازاً ويمسك، معيقاً لا مساعداً جودة تحضير.' },
    { en: 'Correct — bowel preparation and fluids clean colon for optimal colonoscopy visualisation.', ar: 'صحيح — تحضير أمعاء وسوائل ينظفان قولوناً لتصوير منظار مثالي.' },
    { en: 'No instructions guarantees poor preparation and a possibly abandoned procedure.', ar: 'لا تعليمات يضمن تحضيراً سيئاً وإجراءً مهجوراً محتملاً.' } ] },
  'q-L09-003-09': { vignette: { en: 'Bowel habit changes persist alongside unintentional weight loss for months.', ar: 'تغيرات عادة أمعاء تستمر بجانب فقد وزن غير مقصود لأشهر.' }, optionRationales: [
    { en: 'Mild cough points respiratory, not toward colorectal cancer red flags.', ar: 'سعال خفيف يشير تنفسياً، لا نحو علامات خطر سرطان قولوني مستقيمي.' },
    { en: 'Headache alone does not form the colorectal cancer warning pattern.', ar: 'صداع وحده لا يشكل نمط تحذير سرطان قولوني مستقيمي.' },
    { en: 'Rash lacks the bowel change and systemic weight loss combination.', ar: 'طفح يفتقر مزيج تغير أمعاء وفقد وزن جهازي.' },
    { en: 'Correct — changed bowel habit with weight loss is a colorectal cancer red flag.', ar: 'صحيح — عادة أمعاء متغيرة بفقد وزن علامة خطر سرطان قولوني مستقيمي.' } ] },
  'q-L09-003-10': { vignette: { en: 'Standing brings dizziness and racing pulse after rectal bleeding episodes.', ar: 'وقوف يجلب دوخة ونبضاً متسارعاً بعد نوبات نزيف مستقيمي.' }, optionRationales: [
    { en: 'Correct — lie him down, check vitals and escalate for significant volume loss.', ar: 'صحيح — أرقدْه، افحص علامات حيوية وصعد لفقد حجم كبير.' },
    { en: 'Encouraging walking risks fainting and injury in postural hypotension states.', ar: 'تشجيع مشي يخاطر بإغماء وإصابة في حالات انخفاض ضغط وضعي.' },
    { en: 'A laxative adds fluid loss and does nothing for bleeding volume.', ar: 'ملين يضيف فقد سوائل ولا يفعل شيئاً لحجم نزيف.' },
    { en: 'Waiting ignores tachycardia and dizziness signalling substantial blood loss already.', ar: 'انتظار يتجاهل تسارع قلب ودوخة يشيران لفقد دم كبير أصلاً.' } ] },
  'q-L09-003-11': { vignette: { en: 'Discharge teaching follows diverticular bleeding that has now settled completely.', ar: 'تعليم خروج يتبع نزيف رتوج استقر الآن كلياً.' }, optionRationales: [
    { en: 'Free NSAID use raises rebleeding risk after diverticular haemorrhage episodes significantly.', ar: 'استخدام حر لمضادات التهاب غير ستيرويدية يرفع خطر إعادة نزيف بعد نوبات نزيف رتوج كبيراً.' },
    { en: 'Correct — reporting dizziness or large bleeding ensures prompt help if rebleeding occurs.', ar: 'صحيح — إبلاغ دوخة أو نزيف كبير يضمن مساعدة فورية إن حدثت إعادة نزيف.' },
    { en: 'Avoiding fluids hardens stool and strains diverticular colon segments unnecessarily.', ar: 'تجنب سوائل يصلب برازاً ويجهد قطاعات قولون رتوجية دون ضرورة.' },
    { en: 'Straining raises colonic pressure against fragile diverticular vessels and mucosa.', ar: 'إجهاد يرفع ضغطاً قولونياً ضد أوعية ومخاطية رتوجية هشة.' } ] },
  'q-L09-003-12': { vignette: { en: 'Maroon stool accompanies aspirin use in an older confused patient.', ar: 'براز كستنائي يرافق استخدام أسبرين في مريض مسن مشوش.' }, optionRationales: [
    { en: 'Normal appetite reassures nothing about circulation during active gastrointestinal bleeding.', ar: 'شهية طبيعية لا تطمئن شيئاً عن دورة أثناء نزيف هضمي نشط.' },
    { en: 'Mild itch is trivial beside hypotension and confusion signalling shock.', ar: 'حكة خفيفة تافهة بجانب انخفاض ضغط وتشوش يشيران لصدمة.' },
    { en: 'Correct — hypotension with confusion indicates hypovolaemic shock needing urgent resuscitation immediately.', ar: 'صحيح — انخفاض ضغط بتشوش يشير لصدمة نقص حجم محتاجة إنعاشاً عاجلاً فوراً.' },
    { en: 'Occasional cough does not compete with shock signs for urgency here.', ar: 'سعال عرضي لا ينافس علامات صدمة على إلحاح هنا.' } ] },
  // quiz-NV-L09-004 — Gastroesophageal Reflux Disease and Gastritis
  'q-L09-004-01': { vignette: { en: 'Night heartburn wakes a patient who eats late every evening.', ar: 'حرقة ليلية توقظ مريضاً يأكل متأخراً كل مساء.' }, optionRationales: [
    { en: 'Correct — raising the head of the bed uses gravity against acid reflux.', ar: 'صحيح — رفع رأس سرير يستخدم جاذبية ضد ارتجاع حمض.' },
    { en: 'Lying flat after meals lets acid wash into the oesophagus freely.', ar: 'استلقاء مسطح بعد وجبات يترك حمضاً يغسل لمريء بحرية.' },
    { en: 'Large late meals distend stomach and provoke reflux through the night.', ar: 'وجبات متأخرة كبيرة تمدد معدة وتثير ارتجاعاً عبر ليل.' },
    { en: 'Alcohol relaxes the sphincter and irritates mucosa, worsening reflux symptoms.', ar: 'كحول يرخي مصرة ويهيج مخاطية، مفاقماً أعراض ارتجاع.' } ] },
  'q-L09-004-02': { vignette: { en: 'Burning rises behind the sternum after spicy evening meals regularly.', ar: 'حرقان يصعد خلف قص بعد وجبات مسائية حارة بانتظام.' }, optionRationales: [
    { en: 'Rash belongs to skin or allergy assessment, not classic reflux presentation.', ar: 'طفح ينتمي لتقييم جلد أو حساسية، لا عرض ارتجاع كلاسيكي.' },
    { en: 'Correct — heartburn occurs when acid irritates the lower oesophageal lining.', ar: 'صحيح — حرقة تحدث عندما حمض يهيج بطانة مريء سفلية.' },
    { en: 'Joint pain suggests musculoskeletal or inflammatory disease, not acid reflux.', ar: 'ألم مفصل يقترح مرضاً عضلياً هيكلياً أو التهابياً، لا ارتجاع حمض.' },
    { en: 'Polyuria points toward diabetes or diuretics, unrelated to oesophageal acid exposure.', ar: 'بوال يشير نحو سكري أو مدرات، لا علاقة له بتعرض حمض مريئي.' } ] },
  'q-L09-004-03': { vignette: { en: 'Acid secretion must fall so inflamed gastric mucosa can recover.', ar: 'إفراز حمض يجب يهبط فتتعافى مخاطية معدية ملتهبة.' }, optionRationales: [
    { en: 'Furosemide diureses fluid from kidneys without touching gastric proton pumps.', ar: 'فوروسيميد يدر سوائل من كلى دون لمس مضخات بروتون معدية.' },
    { en: 'Warfarin prevents clots and may worsen bleeding from inflamed mucosa.', ar: 'وارفارين يمنع جلطات ويمكن يفاقم نزيفاً من مخاطية ملتهبة.' },
    { en: 'Correct — omeprazole blocks parietal cell proton pumps and reduces gastric acid secretion.', ar: 'صحيح — أوميبرازول يحصر مضخات بروتون خلية جدارية ويقلل إفراز حمض معدي.' },
    { en: 'Insulin regulates glucose and has no gastric acid suppressing action.', ar: 'إنسولين ينظم سكراً وليس له فعل كبت حمض معدي.' } ] },
  'q-L09-004-04': { vignette: { en: 'Daily painkillers for back pain precede burning epigastric discomfort episodes.', ar: 'مسكنات يومية لألم ظهر تسبق نوبات انزعاج شرسوفي حارق.' }, optionRationales: [
    { en: 'Paracetamol is comparatively gentle on gastric mucosa at prescribed use.', ar: 'باراسيتامول لطيف نسبياً على مخاطية معدية عند استخدام موصوف.' },
    { en: 'Levothyroxine replaces thyroid hormone without stripping gastric mucosal protection.', ar: 'ليفوثيروكسين يعوض هرموناً درقياً دون نزع حماية مخاطية معدية.' },
    { en: 'Amoxicillin can upset stomach, but classic mucosal injury comes from NSAIDs.', ar: 'أموكسيسيلين يمكن يزعج معدة، لكن إصابة مخاطية كلاسيكية تأتي من مضادات التهاب غير ستيرويدية.' },
    { en: 'Correct — ibuprofen inhibits protective prostaglandins, irritating gastric mucosa and raising ulcer risk.', ar: 'صحيح — إيبوبروفين يثبط بروستاجلاندينات وقائية، مهيجاً مخاطية معدية ورافعاً خطر قرحة.' } ] },
  'q-L09-004-05': { vignette: { en: 'Food sticks mid-chest while weight falls without any dieting effort.', ar: 'طعام يعلق منتصف صدر بينما وزن يهبط دون أي جهد حمية.' }, optionRationales: [
    { en: 'Correct — difficulty swallowing with weight loss may indicate stricture or oesophageal cancer.', ar: 'صحيح — صعوبة بلع بفقد وزن قد تشير لتضيق أو سرطان مريئي.' },
    { en: 'Mild heartburn alone is common reflux without alarm features requiring investigation.', ar: 'حرقة خفيفة وحدها ارتجاع شائع دون سمات إنذار محتاجة فحصاً.' },
    { en: 'Burping is a benign gas symptom lacking alarm significance in isolation.', ar: 'تجشؤ عرض غاز حميد يفتقر أهمية إنذار منفرداً.' },
    { en: 'Bloating after pizza reflects meal size, not an alarm feature pattern.', ar: 'انتفاخ بعد بيتزا يعكس حجم وجبة، لا نمط سمة إنذار.' } ] },
  'q-L09-004-06': { vignette: { en: 'Chronic reflux changes the lower oesophageal lining on biopsy results.', ar: 'ارتجاع مزمن يغير بطانة مريء سفلية على نتائج خزعة.' }, optionRationales: [
    { en: 'Peptic ulcer is a mucosal break, not the metaplastic lining change described.', ar: 'قرحة هضمية كسر مخاطي، لا تغير بطانة حؤولي موصوف.' },
    { en: 'Correct — Barrett oesophagus is lining change raising oesophageal cancer risk over time.', ar: 'صحيح — مريء باريت تغير بطانة يرفع خطر سرطان مريئي عبر زمن.' },
    { en: 'Hernia describes tissue protrusion, not squamous to columnar epithelial transformation.', ar: 'فتق يصف بروز نسيج، لا تحول ظهارة حرشفية لعمودية.' },
    { en: 'Infection does not explain chronic acid-driven metaplasia of oesophageal lining.', ar: 'عدوى لا تفسر حؤولاً مزمناً مدفوع حمض لبطانة مريئية.' } ] },
  'q-L09-004-07': { vignette: { en: 'Breakfast timing is rearranged around a proton pump inhibitor tablet.', ar: 'توقيت فطور يعاد ترتيبه حول قرص مثبط مضخة بروتون.' }, optionRationales: [
    { en: 'After vomiting only misses daily pump blockade needed for reflux control.', ar: 'بعد قيء فقط يفوت حصر مضخة يومي لازم لضبط ارتجاع.' },
    { en: 'Random timing wastes peak effect when pumps are not food-activated.', ar: 'توقيت عشوائي يهدر أثر ذروة عندما مضخات غير منشطة طعام.' },
    { en: 'Correct — PPIs work best before meals on pumps stimulated by food.', ar: 'صحيح — مثبطات مضخة بروتون تعمل أفضل قبل وجبات على مضخات محفزة طعام.' },
    { en: 'Milk does not activate proton pumps or improve PPI timing efficacy.', ar: 'حليب لا ينشط مضخات بروتون أو يحسن فعالية توقيت مثبط مضخة.' } ] },
  'q-L09-004-08': { vignette: { en: 'Chest pain strikes a man who also has known reflux disease.', ar: 'ألم صدر يضرب رجلاً لديه أيضاً مرض ارتجاع معروف.' }, optionRationales: [
    { en: 'Assuming reflux risks missing myocardial infarction mimicking heartburn pain exactly.', ar: 'افتراض ارتجاع يخاطر بتفويت احتشاء عضلة قلب يحاكي ألم حرقة بالضبط.' },
    { en: 'Ignoring chest pain could leave a heart attack untreated and fatal.', ar: 'تجاهل ألم صدر يمكن يترك نوبة قلب غير معالجة وقاتلة.' },
    { en: 'Antacid only treats acid while cardiac ischaemia may progress silently.', ar: 'مضاد حموضة فقط يعالج حمضاً بينما إقفار قلبي قد يتقدم بصمت.' },
    { en: 'Correct — assess chest pain for cardiac cause before attributing it to reflux.', ar: 'صحيح — قيم ألم صدر لسبب قلبي قبل نسبته لارتجاع.' } ] },
  'q-L09-004-09': { vignette: { en: 'Reflux worsens after a blood pressure medicine change last month.', ar: 'ارتجاع يسوء بعد تغيير دواء ضغط دم شهر ماضٍ.' }, optionRationales: [
    { en: 'Correct — calcium channel blockers relax lower oesophageal sphincter, easing acid reflux upward.', ar: 'صحيح — حاصرات قناة كالسيوم ترخي مصرة مريئية سفلية، مسهلة ارتجاع حمض لأعلى.' },
    { en: 'Antacids neutralise acid and relieve reflux rather than worsening it.', ar: 'مضادات حموضة تعادل حمضاً وتخفف ارتجاعاً لا تفاقمه.' },
    { en: 'PPIs suppress acid production, improving reflux symptoms over days of therapy.', ar: 'مثبطات مضخة بروتون تكبت إنتاج حمض، محسنة أعراض ارتجاع عبر أيام علاج.' },
    { en: 'Alginates form a raft barrier protecting oesophagus from acid splash.', ar: 'ألجينات تشكل حاجز طوف يحمي مريئاً من رشاش حمض.' } ] },
  'q-L09-004-10': { vignette: { en: 'Persistent heartburn now travels with anaemia and falling body weight.', ar: 'حرقة مستمرة تسافر الآن بفقر دم ووزن جسم هابط.' }, optionRationales: [
    { en: 'Reassurance ignores alarm features that may hide oesophageal or gastric cancer.', ar: 'طمأنة تتجاهل سمات إنذار قد تخفي سرطاناً مريئياً أو معدياً.' },
    { en: 'Correct — report for urgent endoscopy when alarm features accompany persistent heartburn.', ar: 'صحيح — أبلغ لمنظار عاجل عندما سمات إنذار ترافق حرقة مستمرة.' },
    { en: 'More antacids mask symptoms while underlying malignancy or ulcer progresses undetected.', ar: 'مضادات حموضة أكثر تخفي أعراضاً بينما خباثة أو قرحة كامنة تتقدم غير مكتشفة.' },
    { en: 'Avoiding the patient abandons alarm symptoms needing prompt investigation and referral.', ar: 'تجنب مريض يتخلى عن أعراض إنذار محتاجة فحصاً وإحالة فوريين.' } ] },
  'q-L09-004-11': { vignette: { en: 'Omeprazole after dinner precedes lying flat in bed each night.', ar: 'أوميبرازول بعد عشاء يسبق استلقاء مسطحاً في سرير كل ليل.' }, optionRationales: [
    { en: 'Bedtime-only dosing misses food-activated pumps and invites night reflux symptoms.', ar: 'جرعة وقت نوم فقط تفوت مضخات منشطة طعام وتدعو أعراض ارتجاع ليلية.' },
    { en: 'Lying flat lets acid pool against the lower oesophageal sphincter.', ar: 'استلقاء مسطح يترك حمضاً يتجمع ضد مصرة مريئية سفلية.' },
    { en: 'Correct — take before meals and stay upright after eating to reduce reflux.', ar: 'صحيح — تناول قبل وجبات وابقَ منتصباً بعد أكل لتقليل ارتجاع.' },
    { en: 'Doubling amount without prescriber review does not fix wrong timing habits.', ar: 'مضاعفة كمية دون مراجعة واصف لا تصلح عادات توقيت خاطئة.' } ] },
  'q-L09-004-12': { vignette: { en: 'Risk review compares four lifestyles for gastric mucosal injury likelihood.', ar: 'مراجعة خطر تقارن أربعة أنماط حياة لاحتمال إصابة مخاطية معدية.' }, optionRationales: [
    { en: 'A healthy teenager lacks the drug and alcohol exposures injuring mucosa.', ar: 'مراهق صحي يفتقر تعرضات دواء وكحول تصيب مخاطية.' },
    { en: 'Light sleeping does not strip gastric prostaglandin protection or inflame mucosa.', ar: 'نوم خفيف لا ينزع حماية بروستاجلاندين معدية أو يلتهب مخاطية.' },
    { en: 'Vegetarian eating does not damage gastric lining like NSAIDs with alcohol.', ar: 'أكل نباتي لا يتلف بطانة معدية كمضادات التهاب غير ستيرويدية بكحول.' },
    { en: 'Correct — daily NSAID and alcohol use synergistically damages gastric mucosa causing gastritis.', ar: 'صحيح — استخدام يومي لمضاد التهاب غير ستيرويدي وكحول يتلف تآزرياً مخاطية معدية مسبباً التهاب معدة.' } ] },
  // quiz-NV-L09-005 — Inflammatory Bowel Disease: Crohn Disease Assessment and Care
  'q-L09-005-01': { vignette: { en: 'Right lower abdominal pain and diarrhoea suggest terminal ileal inflammation.', ar: 'ألم بطني سفلي أيمن وإسهال يقترحان التهاب لفائفي طرفي.' }, optionRationales: [
    { en: 'Stomach-only disease is uncommon; Crohn can affect any gut segment though.', ar: 'مرض معدة فقط غير شائع؛ كرون يمكن يؤثر أي قطاع أمعاء رغم ذلك.' },
    { en: 'Correct — terminal ileum is the commonest Crohn disease site overall clinically.', ar: 'صحيح — لفائفي طرفي أشيع موقع مرض كرون عموماً سريرياً.' },
    { en: 'Rectum-only continuous disease describes ulcerative colitis more than Crohn pattern.', ar: 'مرض مستقيم فقط مستمر يصف التهاب قولون تقرحي أكثر من نمط كرون.' },
    { en: 'Oesophagus-only Crohn involvement is rare compared with ileocaecal disease frequency.', ar: 'إصابة كرون مريء فقط نادرة مقارنة بتكرار مرض لفائفي أعوري.' } ] },
  'q-L09-005-02': { vignette: { en: 'Relapses keep returning despite maintenance treatment adherence at home daily.', ar: 'انتكاسات تستمر عودة رغم التزام علاج صيانة في منزل يومياً.' }, optionRationales: [
    { en: 'Walking supports general health and does not worsen Crohn inflammation.', ar: 'مشي يدعم صحة عامة ولا يفاقم التهاب كرون.' },
    { en: 'Sleep aids recovery; deprivation harms wellbeing but smoking drives Crohn specifically.', ar: 'نوم يساعد تعافياً؛ حرمان يؤذي عافية لكن تدخيناً يقود كرون تحديداً.' },
    { en: 'Correct — smoking worsens Crohn severity, relapse rates and surgical intervention need.', ar: 'صحيح — تدخين يفاقم شدة كرون ومعدلات انتكاس وحاجة تدخل جراحي.' },
    { en: 'Fluids maintain hydration during diarrhoea and protect against kidney injury.', ar: 'سوائل تحافظ ترطيباً أثناء إسهال وتحمي ضد إصابة كلى.' } ] },
  'q-L09-005-03': { vignette: { en: 'Endoscopy maps inflamed patches separated by completely normal bowel segments.', ar: 'منظار يرسم بقعاً ملتهبة منفصلة بقطاعات أمعاء طبيعية كلياً.' }, optionRationales: [
    { en: 'Continuous rectal disease is ulcerative colitis pattern, not Crohn skip lesions.', ar: 'مرض مستقيمي مستمر نمط التهاب قولون تقرحي، لا آفات كرون قافزة.' },
    { en: 'Polyps are mucosal growths, not patches of transmural Crohn inflammation.', ar: 'سلائل نموات مخاطية، لا بقع التهاب كرون عبر جدار.' },
    { en: 'Infection can inflame bowel but skip lesions describe Crohn distribution specifically.', ar: 'عدوى يمكن تلتهب أمعاء لكن آفات قافزة تصف توزيع كرون تحديداً.' },
    { en: 'Correct — skip lesions are patchy inflammation with normal areas between diseased segments.', ar: 'صحيح — آفات قافزة التهاب رقعي بمناطق طبيعية بين قطاعات مريضة.' } ] },
  'q-L09-005-04': { vignette: { en: 'Stool testing distinguishes inflammatory flare from irritable bowel symptoms today.', ar: 'فحص براز يميز نوبة التهابية من أعراض أمعاء متهيجة اليوم.' }, optionRationales: [
    { en: 'Correct — faecal calprotectin from neutrophils shows intestinal inflammation in stool samples.', ar: 'صحيح — كالبروتكتين برازي من عدلات يظهر التهاباً معوياً في عينات براز.' },
    { en: 'Urine dipstick screens urine infection or blood, not bowel wall inflammation.', ar: 'شريط بول يفحص عدوى بول أو دماً، لا التهاب جدار أمعاء.' },
    { en: 'Stool culture hunts pathogens, missing non-infectious Crohn inflammatory activity measurement.', ar: 'مزرعة براز تصطاد ممرضات، مفوتة قياس نشاط كرون التهابي غير معدٍ.' },
    { en: 'Occult blood detects bleeding only, not neutrophil-driven intestinal inflammation levels.', ar: 'دم خفي يكشف نزيفاً فقط، لا مستويات التهاب معوي مدفوع عدلات.' } ] },
  'q-L09-005-05': { vignette: { en: 'A draining tract connects bowel to skin near the anus.', ar: 'مجرى نازح يصل أمعاء بجلد قرب شرج.' }, optionRationales: [
    { en: 'Toxic megacolon is classically ulcerative colitis complication rather than Crohn signature.', ar: 'تضخم قولون سمي مضاعفة التهاب قولون تقرحي كلاسيكياً لا بصمة كرون.' },
    { en: 'Correct — fistulae form when transmural Crohn inflammation tunnels through bowel wall.', ar: 'صحيح — نواسير تتشكل عندما التهاب كرون عبر جدار ينفق عبر جدار أمعاء.' },
    { en: 'Rectal bleeding dominates ulcerative colitis more than fistulating Crohn disease pattern.', ar: 'نزيف مستقيمي يهيمن التهاب قولون تقرحي أكثر من نمط كرون ناسوري.' },
    { en: 'Pseudopolyps follow ulcerative colitis mucosal healing, not transmural Crohn tunnelling behaviour.', ar: 'سلائل كاذبة تتبع شفاء مخاطية التهاب قولون تقرحي، لا سلوك تنفيق كرون عبر جدار.' } ] },
  'q-L09-005-06': { vignette: { en: 'Macrocytic anaemia develops with long-standing terminal ileal Crohn disease inflammation.', ar: 'فقر دم كبير خلايا يتطور بالتهاب مرض كرون لفائفي طرفي طويل أمد.' }, optionRationales: [
    { en: 'Vitamin C absorbs proximally and deficiency causes scurvy, not ileal pattern.', ar: 'فيتامين C يُمتص قريباً ونقصه يسبب إسقربوطاً، لا نمطاً لفائفياً.' },
    { en: 'Vitamin K relates to clotting and fat absorption, not terminal ileum specifically.', ar: 'فيتامين K يتعلق بتخثر وامتصاص دهون، لا لفائفي طرفي تحديداً.' },
    { en: 'Correct — terminal ileum exclusively absorbs vitamin B12, so disease causes deficiency.', ar: 'صحيح — لفائفي طرفي يمتص حصرياً فيتامين B12، فمرض يسبب نقصاً.' },
    { en: 'Vitamin A deficiency affects vision and fat absorption pathways more broadly.', ar: 'نقص فيتامين A يؤثر بصراً ومسارات امتصاص دهون بشكل أوسع.' } ] },
  'q-L09-005-07': { vignette: { en: 'Biologic infusion therapy begins for refractory Crohn disease inflammation control.', ar: 'علاج تسريب بيولوجي يبدأ لضبط التهاب مرض كرون مقاوم.' }, optionRationales: [
    { en: 'Paracetamol eases pain and fever without modifying Crohn inflammatory pathways.', ar: 'باراسيتامول يخفف ألماً وحمى دون تعديل مسارات كرون التهابية.' },
    { en: 'Omeprazole suppresses gastric acid, irrelevant to intestinal TNF-driven inflammation control.', ar: 'أوميبرازول يكبت حمض معدة، غير ذي صلة بضبط التهاب معوي مدفوع TNF.' },
    { en: 'Loperamide slows diarrhoea symptomatically and can endanger obstructed or inflamed bowel.', ar: 'لوبيراميد يبطئ إسهالاً عرضياً ويمكن يعرض أمعاء مسدودة أو ملتهبة لخطر.' },
    { en: 'Correct — infliximab blocks TNF-alpha, a key inflammatory cytokine in Crohn disease.', ar: 'صحيح — إنفليكسيماب يحصر TNF-alpha، سيتوكين التهابي رئيسي في مرض كرون.' } ] },
  'q-L09-005-08': { vignette: { en: 'Vaccination review happens before starting immunosuppressive Crohn therapy next week.', ar: 'مراجعة تطعيم تحدث قبل بدء علاج كرون كابت مناعة أسبوع قادم.' }, optionRationales: [
    { en: 'Correct — vaccinating beforehand reduces infection risk once immunosuppression makes live vaccines unsafe.', ar: 'صحيح — تطعيم مسبق يقلل خطر عدوى عندما كبت مناعة يجعل لقاحات حية غير آمنة.' },
    { en: 'Lowering fever is not the purpose of pre-immunosuppression vaccination planning.', ar: 'خفض حمى ليس غرض تخطيط تطعيم قبل كبت مناعة.' },
    { en: 'Increasing appetite has nothing to do with vaccine timing before immunosuppression.', ar: 'زيادة شهية لا علاقة لها بتوقيت لقاح قبل كبت مناعة.' },
    { en: 'Clearing stool is unrelated to protecting an immunosuppressed patient from infections.', ar: 'تنظيف براز لا علاقة له بحماية مريض مكبوت مناعة من عدوى.' } ] },
  'q-L09-005-09': { vignette: { en: 'A tight bowel stricture narrows passage during an inflammatory flare.', ar: 'تضيق أمعاء محكم يضيق مروراً أثناء نوبة التهابية.' }, optionRationales: [
    { en: 'High fibre seeds can lodge at strictures and precipitate painful obstruction.', ar: 'بذور ألياف عالية يمكن تعلق عند تضيقات وتعجل انسداداً مؤلماً.' },
    { en: 'Correct — low residue, high energy diet minimises bulk and obstruction risk during stricture flare.', ar: 'صحيح — حمية منخفضة بقايا عالية طاقة تقلل كتلة وخطر انسداد أثناء نوبة تضيق.' },
    { en: 'Raw vegetables add indigestible bulk against an already narrowed bowel segment.', ar: 'خضروات نيئة تضيف كتلة غير مهضومة ضد قطاع أمعاء مضيق أصلاً.' },
    { en: 'Nuts are high-residue and risky where strictured bowel may obstruct easily.', ar: 'مكسرات عالية بقايا وخطيرة حيث أمعاء مضيقة قد تنسد بسهولة.' } ] },
  'q-L09-005-10': { vignette: { en: 'Distension, vomiting and absent flatus signal a blocked Crohn bowel.', ar: 'انتفاخ وقيء وغياب غازات يشيرون لأمعاء كرون مسدودة.' }, optionRationales: [
    { en: 'A laxative against obstruction raises pressure and perforation risk in strictured bowel.', ar: 'ملين ضد انسداد يرفع ضغطاً وخطر انثقاب في أمعاء مضيقة.' },
    { en: 'Encouraging fibre adds bulk behind a blockage and worsens distension pain.', ar: 'تشجيع ألياف يضيف كتلة خلف انسداد ويفاقم ألم انتفاخ.' },
    { en: 'Correct — report suspected obstruction urgently and keep the patient nil by mouth.', ar: 'صحيح — أبلغ انسداداً مشتبهاً عاجلاً وابقِ مريضاً لا شيء بالفم.' },
    { en: 'Waiting lets vomiting, dehydration and bowel ischaemia progress without surgical review.', ar: 'انتظار يترك قيئاً وجفافاً وإقفار أمعاء يتقدم دون مراجعة جراحية.' } ] },
  'q-L09-005-11': { vignette: { en: 'Fever and chills develop between infliximab infusions for Crohn disease.', ar: 'حمى وقشعريرة يتطوران بين تسريبات إنفليكسيماب لمرض كرون.' }, optionRationales: [
    { en: 'Ignoring fever on a biologic risks sepsis progressing in immunosuppressed patient.', ar: 'تجاهل حمى على بيولوجي يخاطر بإنتان يتقدم في مريض مكبوت مناعة.' },
    { en: 'An extra amount deepens immunosuppression during possible active infection episode.', ar: 'كمية إضافية تعمق كبت مناعة أثناء نوبة عدوى نشطة محتملة.' },
    { en: 'Stopping fluids worsens dehydration without addressing infection source or severity.', ar: 'إيقاف سوائل يفاقم جفافاً دون معالجة مصدر عدوى أو شدتها.' },
    { en: 'Correct — assess and report fever promptly for possible infection on biologic therapy.', ar: 'صحيح — قيم وأبلغ حمى فوراً لعدوى محتملة على علاج بيولوجي.' } ] },
  'q-L09-005-12': { vignette: { en: 'Painful red shins and aching joints accompany a Crohn flare.', ar: 'سيقان حمراء مؤلمة ومفاصل موجعة ترافق نوبة كرون.' }, optionRationales: [
    { en: 'Correct — erythema nodosum and arthritis are extra-intestinal manifestations accompanying active Crohn disease.', ar: 'صحيح — حمامى عقدية والتهاب مفاصل مظاهر خارج معوية ترافق مرض كرون نشطاً.' },
    { en: 'Allergy does not explain tender shin nodules tracking bowel flare activity.', ar: 'حساسية لا تفسر عقيدات ساق مؤلمة تتبع نشاط نوبة أمعاء.' },
    { en: 'Gout attacks single joints with crystals, not red shins during flares.', ar: 'نقرس يهاجم مفاصل مفردة ببلورات، لا سيقان حمراء أثناء نوبات.' },
    { en: 'Cellulitis alone misses the systemic pattern linking skin, joints and bowel.', ar: 'التهاب خلوي وحده يفوت نمطاً جهازياً يربط جلداً ومفاصل وأمعاء.' } ] },
};
