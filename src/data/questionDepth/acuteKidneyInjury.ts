/**
 * Phase 24 question depth — quiz-NV-L08-030 (Acute Kidney Injury: Causes, Staging and Nursing Care).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts belong to the local protocol and the prescriber. Draft study
 * material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const ACUTE_KIDNEY_INJURY_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  'q-L08-030-01': {
    vignette: {
      en: "Hourly urine output is charted for a critically ill patient whose kidneys may be failing.",
      ar: "إخراج بول ساعي يسجل لمريض حرج قد تفشل كليتاه.",
    },
    optionRationales: [
      { en: "This output is well above the oliguria threshold and would be reassuring, not low.", ar: "هذا الإخراج أعلى بكثير من حد قلة البول وسيكون مطمئناً لا منخفضاً." },
      { en: "This very high output describes polyuria, the opposite of oliguria.", ar: "هذا الإخراج العالي جداً يصف كثرة بول عكس قلة البول." },
      { en: "Correct — output below this rate is oliguria, signalling inadequate renal perfusion or function.", ar: "صحيح — إخراج تحت هذا المعدل قلة بول تشير لتروية أو وظيفة كلى غير كافية." },
      { en: "This extreme output is far from oliguria and incompatible with failing kidneys.", ar: "هذا الإخراج الشديد بعيد عن قلة البول وغير متوافق مع كلى فاشلة." },
    ],
  },
  'q-L08-030-02': {
    vignette: {
      en: "A dehydrated patient with vomiting develops rising creatinine and falling urine output.",
      ar: "مريض جاف مع قيء يتطور لديه كرياتينين صاعد وإخراج بول هابط.",
    },
    optionRationales: [
      { en: "Stones obstruct outflow, a postrenal cause, not reduced perfusion before the kidney.", ar: "حصوات تسد التدفق سبب بعد كلوي لا تروية منخفضة قبل الكلية." },
      { en: "Glomerulonephritis damages kidney tissue itself, an intrinsic renal cause.", ar: "التهاب كبيبات يضر نسيج الكلية نفسه سبب كلوي داخلي." },
      { en: "Polycystic disease is a chronic structural kidney condition, not a prerenal cause.", ar: "مرض تكيس الكلى حالة كلوية بنيوية مزمنة لا سبب قبل كلوي." },
      { en: "Correct — hypovolaemia reduces renal blood flow and filtration, the classic prerenal cause.", ar: "صحيح — نقص حجم الدم يقلل تدفق دم الكلى وترشيحها السبب قبل الكلوي الكلاسيكي." },
    ],
  },
  'q-L08-030-03': {
    vignette: {
      en: "An ECG is recorded for an AKI patient whose potassium result is awaited urgently.",
      ar: "يسجل تخطيط قلب لمريض إصابة كلى حادة تنتظر نتيجة بوتاسيومه عاجلاً.",
    },
    optionRationales: [
      { en: "Correct — peaked T waves are the classic early ECG change of hyperkalaemia.", ar: "صحيح — موجات T مدببة هي تغير تخطيط القلب المبكر الكلاسيكي لفرط البوتاسيوم." },
      { en: "Absent P waves occur later and alone are not the classic early sign asked for.", ar: "غياب موجات P يحدث لاحقاً وحده ليس العلامة المبكرة الكلاسيكية المطلوبة." },
      { en: "ST depression suggests ischaemia rather than the repolarisation change of high potassium.", ar: "هبوط ST يشير لإقفار لا تغير إعادة استقطاب بوتاسيوم مرتفع." },
      { en: "A delta wave indicates pre-excitation in Wolff-Parkinson-White, not hyperkalaemia.", ar: "موجة دلتا تشير لاستثارة مبكرة في وولف باركنسون وايت لا فرط بوتاسيوم." },
    ],
  },
  'q-L08-030-04': {
    vignette: {
      en: "A hyperkalaemic AKI patient has ECG changes and the team protects the heart first.",
      ar: "مريض إصابة كلى حادة بفرط بوتاسيوم لديه تغيرات تخطيط وفريق يحمي القلب أولاً.",
    },
    optionRationales: [
      { en: "Furosemide removes potassium in urine slowly and does not stabilise the heart membrane.", ar: "الفوروسيميد يزيل بوتاسيوم في بول ببطء ولا يثبت غشاء القلب." },
      { en: "Correct — calcium gluconate stabilises the myocardial membrane against fatal arrhythmia.", ar: "صحيح — غلوكونات الكالسيوم تثبت غشاء عضلة القلب ضد اضطراب نظم قاتل." },
      { en: "Digoxin can worsen arrhythmia risk here and does not protect against hyperkalaemia.", ar: "الديجوكسين قد يسوء خطر اضطراب النظم هنا ولا يحمي من فرط البوتاسيوم." },
      { en: "Amiodarone treats some arrhythmias but does not counteract potassium membrane effects.", ar: "الأميودارون يعالج بعض اضطرابات النظم لكنه لا يعاكس آثار غشاء البوتاسيوم." },
    ],
  },
  'q-L08-030-05': {
    vignette: {
      en: "The drug chart of an AKI patient is reviewed for medicines that can worsen kidney injury.",
      ar: "قائمة أدوية مريض إصابة كلى حادة تراجع لأدوية قد تسوء إصابة الكلى.",
    },
    optionRationales: [
      { en: "Paracetamol at prescribed doses is generally the safer analgesic choice in AKI.", ar: "الباراسيتامول بجرعات موصوفة عموماً خيار مسكن أكثر أماناً في إصابة كلى حادة." },
      { en: "Vitamin D alone is not a nephrotoxic medicine needing review in AKI.", ar: "فيتامين د وحده ليس دواء ساماً للكلى يحتاج مراجعة في إصابة حادة." },
      { en: "Correct — NSAIDs block renal prostaglandins, reducing kidney blood flow and worsening AKI.", ar: "صحيح — مضادات الالتهاب غير الستيرويدية تحصر بروستاغلاندينات الكلى فتقلل تدفق دمها وتسوء الإصابة." },
      { en: "Calcium carbonate is a phosphate binder or antacid, not the nephrotoxic concern here.", ar: "كربونات الكالسيوم رابط فوسفات أو مضاد حموضة لا قلق السمية الكلوية هنا." },
    ],
  },
  'q-L08-030-06': {
    vignette: {
      en: "A critically ill AKI patient needs precise hourly urine output to guide fluid therapy.",
      ar: "مريض إصابة كلى حادة حرج يحتاج إخراج بول ساعياً دقيقاً لتوجيه علاج السوائل.",
    },
    optionRationales: [
      { en: "No records make hourly trends invisible and fluid decisions unsafe.", ar: "لا سجلات تجعل اتجاهات ساعية غير مرئية وقرارات سوائل غير آمنة." },
      { en: "Weekly weighing cannot show hour-by-hour urine output in critical illness.", ar: "وزن أسبوعي لا يستطيع إظهار إخراج بول ساعة بساعة في مرض حرج." },
      { en: "Occasional dipsticks test urine content, not measured hourly volume.", ar: "شرائط غمس عرضية تختبر محتوى بول لا حجماً ساعياً مقاساً." },
      { en: "Correct — a urinary catheter in critical illness allows accurate hourly urine measurement.", ar: "صحيح — قسطرة بولية في مرض حرج تسمح بقياس بول ساعي دقيق." },
    ],
  },
  'q-L08-030-07': {
    vignette: {
      en: "An older man with a weak stream and palpable bladder develops AKI from outflow blockage.",
      ar: "رجل أكبر بتيار ضعيف ومثانة محسوسة يتطور لديه إصابة كلى حادة من انسداد تدفق.",
    },
    optionRationales: [
      { en: "Correct — prostatic obstruction blocks outflow, raising pressure back into the kidneys.", ar: "صحيح — انسداد بروستاتا يسد التدفق فيرفع ضغطاً راجعاً للكليتين." },
      { en: "Hypotension reduces renal perfusion, a prerenal rather than postrenal cause.", ar: "انخفاض ضغط يقلل تروية كلى سبب قبل كلوي لا بعد كلوي." },
      { en: "Sepsis injures kidney tissue and perfusion, not outflow obstruction.", ar: "الإنتان يصيب نسيج كلى وترويتها لا انسداد تدفق." },
      { en: "Heart failure reduces forward flow to kidneys, a prerenal mechanism.", ar: "فشل قلب يقلل تدفقاً أمامياً لكلى آلية قبل كلوية." },
    ],
  },
  'q-L08-030-08': {
    vignette: {
      en: "Insulin with glucose is given to shift potassium into cells in hyperkalaemia.",
      ar: "إنسولين مع غلوكوز يعطى لنقل بوتاسيوم لخلايا في فرط البوتاسيوم.",
    },
    optionRationales: [
      { en: "Cholesterol is unrelated to the immediate risks of insulin and glucose therapy.", ar: "الكولسترول غير مرتبط بمخاطر فورية لعلاج إنسولين وغلوكوز." },
      { en: "Correct — insulin drives glucose into cells, so blood glucose monitoring prevents severe hypoglycaemia.", ar: "صحيح — الإنسولين يدفع غلوكوز لخلايا فمراقبة سكر الدم تمنع نقص سكر شديداً." },
      { en: "Bone density changes over months and is not monitored after this emergency treatment.", ar: "كثافة عظم تتغير عبر أشهر ولا تراقب بعد هذا علاج الطوارئ." },
      { en: "Glycated haemoglobin reflects months of control, not acute glucose falls after insulin.", ar: "الهيموغلوبين السكري يعكس أشهر تحكم لا هبوط سكر حاداً بعد إنسولين." },
    ],
  },
  'q-L08-030-09': {
    vignette: {
      en: "Daily fluid status is assessed in AKI to detect retention or depletion early.",
      ar: "حالة سوائل يومية تقيم في إصابة كلى حادة لكشف احتباس أو نقص مبكراً.",
    },
    optionRationales: [
      { en: "Height never changes with fluid status and cannot track daily balance.", ar: "الطول لا يتغير أبداً مع حالة سوائل ولا يستطيع متابعة توازن يومي." },
      { en: "Waist size is too imprecise and slow to show daily fluid shifts.", ar: "حجم خصر غير دقيق وبطيء جداً لإظهار تحولات سوائل يومية." },
      { en: "Correct — daily weight is the most sensitive bedside indicator of fluid balance change.", ar: "صحيح — وزن يومي هو مؤشر سريري أكثر حساسية لتغير توازن سوائل." },
      { en: "Shoe size does not measure body fluid and has no role in AKI assessment.", ar: "مقاس حذاء لا يقيس سوائل جسم ولا دور له في تقييم إصابة كلى حادة." },
    ],
  },
  'q-L08-030-10': {
    vignette: {
      en: "An AKI patient has dangerously high potassium with peaked T waves on the monitor.",
      ar: "مريض إصابة كلى حادة لديه بوتاسيوم مرتفع بخطر مع موجات T مدببة على المراقب.",
    },
    optionRationales: [
      { en: "Oral potassium would raise levels further toward cardiac arrest.", ar: "بوتاسيوم فموي سيرفع مستويات أكثر نحو توقف قلب." },
      { en: "Fluid restriction alone does nothing to protect the heart from high potassium.", ar: "تقييد سوائل وحده لا يفعل شيئاً لحماية قلب من بوتاسيوم مرتفع." },
      { en: "Waiting for a repeat test delays treatment while arrhythmia risk is present.", ar: "انتظار اختبار معاد يؤخر علاجاً بينما خطر اضطراب نظم حاضر." },
      { en: "Correct — intravenous calcium gluconate with urgent escalation protects the heart first.", ar: "صحيح — غلوكونات كالسيوم وريدية مع تصعيد عاجل تحمي قلباً أولاً." },
    ],
  },
  'q-L08-030-11': {
    vignette: {
      en: "Creatinine rises after contrast imaging and the nurse reviews the care plan.",
      ar: "كرياتينين يرتفع بعد تصوير بصبغة وتراجع الممرضة خطة رعاية.",
    },
    optionRationales: [
      { en: "Correct — reviewing nephrotoxic drugs and ensuring hydration limits further kidney insult.", ar: "صحيح — مراجعة أدوية سامة للكلى وضمان إماهة يحدان إهانة كلى إضافية." },
      { en: "NSAIDs reduce renal blood flow and would worsen contrast-associated AKI.", ar: "مضادات التهاب غير ستيرويدية تقلل تدفق دم كلى وستسوء إصابة مرتبطة بصبغة." },
      { en: "Restricting all fluids worsens renal perfusion unless overload dictates otherwise.", ar: "تقييد كل سوائل يسوء تروية كلى ما لم يفرض حمل زائد غير ذلك." },
      { en: "Ignoring rising creatinine misses early AKI when intervention helps most.", ar: "تجاهل كرياتينين صاعد يفوّت إصابة مبكرة عندما تدخل يساعد أكثر." },
    ],
  },
  'q-L08-030-12': {
    vignette: {
      en: "The nephrology team is asked which AKI complication needs emergency dialysis.",
      ar: "فريق كلى يسأل أي مضاعفة إصابة حادة تحتاج غسيل طوارئ.",
    },
    optionRationales: [
      { en: "A mild creatinine rise alone is managed supportively, not with emergency dialysis.", ar: "ارتفاع كرياتينين خفيف وحده يدبر داعماً لا بغسيل طوارئ." },
      { en: "Correct — refractory hyperkalaemia with arrhythmia is life-threatening and needs renal replacement.", ar: "صحيح — فرط بوتاسيوم مقاوم مع اضطراب نظم مهدد للحياة ويحتاج استبدال كلى." },
      { en: "Normal potassium shows no metabolic emergency requiring dialysis.", ar: "بوتاسيوم طبيعي يظهر لا طارئ استقلابي يحتاج غسيلاً." },
      { en: "Mild thirst is corrected with oral fluids, not emergency dialysis.", ar: "عطش خفيف يصحح بسوائل فموية لا غسيل طوارئ." },
    ],
  },
};
