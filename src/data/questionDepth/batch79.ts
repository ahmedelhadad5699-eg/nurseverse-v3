/**
 * Phase 79 question depth, batch 79 — quiz-NV-L09-024 (Hip Fracture:
 * Assessment and Postoperative Care), quiz-NV-L09-025 (Osteoporosis:
 * Prevention, Assessment and Management), quiz-NV-L09-026 (Osteoarthritis:
 * Assessment and Nursing Care), quiz-NV-L09-027 (Rheumatoid Arthritis:
 * Assessment and Long-Term Care), quiz-NV-L09-028 (Gout and Crystal
 * Arthritis: Assessment and Care) and quiz-NV-L09-029 (Back Pain and
 * Spinal Disorders: Assessment and Care).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH79_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L09-024 — Hip Fracture: Assessment and Postoperative Care
  'q-L09-024-01': {
    vignette: { en: 'An older woman falls and cannot move her painful leg.', ar: 'امرأة مسنة تسقط ولا تستطيع تحريك ساقها المؤلمة.' },
    optionRationales: [
      { en: 'Correct — fractured hip leg typically shortens and externally rotates from muscle pull.', ar: 'صحيح — ساق كسر ورك تقصر وتدور خارجياً عادة من شد عضلات.' },
      { en: 'Lengthening contradicts fracture displacement shortening the limb.', ar: 'إطالة تناقض إزاحة كسر تقصر طرفاً مصاباً.' },
      { en: 'Internal rotation suggests dislocation pattern, not typical hip fracture.', ar: 'دوران داخلي يوحي بنمط خلع، لا كسر ورك نموذجي.' },
      { en: 'Normal position is unlikely with displaced hip fracture pain.', ar: 'وضع طبيعي غير مرجح مع ألم كسر ورك مزاح.' },
    ],
  },
  'q-L09-024-02': {
    vignette: { en: 'Theatre scheduling prioritises an older hip fracture patient.', ar: 'جدولة عمليات تعطي أولوية لمريضة كسر ورك مسنة.' },
    optionRationales: [
      { en: 'Waiting weeks invites pneumonia clots pressure injury and death.', ar: 'انتظار أسابيع يدعو التهاب رئة جلطات قرح ضغط وموتاً.' },
      { en: 'Correct — early surgery within the recommended window reduces complications and mortality.', ar: 'صحيح — جراحة مبكرة ضمن نافذة موصى تقلل مضاعفات ووفيات.' },
      { en: 'A month delay guarantees deconditioning and systemic complications.', ar: 'تأخير شهر يضمن ضعف لياقة ومضاعفات جهازية خطيرة.' },
      { en: 'Never operating leaves pain and immobility permanently.', ar: 'عدم جراحة أبداً يترك ألماً وعدم حركة دائماً.' },
    ],
  },
  'q-L09-024-03': {
    vignette: { en: 'Falls clinic stratifies hip fracture risk by age and bone health.', ar: 'عيادة سقوط تصنف خطر كسر ورك بعمر وصحة عظم.' },
    optionRationales: [
      { en: 'Young athletes have strong bones and low fragility risk.', ar: 'رياضيون شباب عظامهم قوية وخطر هشاشة منخفض.' },
      { en: 'Children heal quickly and rarely sustain osteoporotic hip fractures.', ar: 'أطفال يشفون بسرعة ونادراً يصابون كسور ورك هشاشة.' },
      { en: 'Correct — older women with osteoporosis carry highest hip fracture risk.', ar: 'صحيح — نساء مسنات بهشاشة عظام يحملن أعلى خطر كسر ورك.' },
      { en: 'Healthy young men have peak bone density protecting hips.', ar: 'رجال شباب أصحاء كثافة عظم ذروة تحمي أوراكاً.' },
    ],
  },
  'q-L09-024-04': {
    vignette: { en: 'Physiotherapy plans first steps after hip fracture surgery.', ar: 'علاج طبيعي يخطط خطوات أولى بعد جراحة كسر ورك.' },
    optionRationales: [
      { en: 'A week immobile invites clots pneumonia and pressure injury.', ar: 'أسبوع عدم حركة يدعو جلطات التهاب رئة قرح ضغط.' },
      { en: 'A month bed rest destroys muscle and independence.', ar: 'شهر راحة سرير يدمر عضلات واستقلالية مريض.' },
      { en: 'Never mobilising guarantees complications and permanent disability.', ar: 'عدم تحريك أبداً يضمن مضاعفات وإعاقة دائمة.' },
      { en: 'Correct — mobilising the day after surgery prevents clots pneumonia pressure injury.', ar: 'صحيح — تحريك يوم بعد جراحة يمنع جلطات التهاب رئة قرح ضغط.' },
    ],
  },
  'q-L09-024-05': {
    vignette: { en: 'Hip precautions are taught before hemiarthroplasty discharge home.', ar: 'احتياطات ورك تُعلم قبل خروج استبدال نصف مفصل منزل.' },
    optionRationales: [
      { en: 'Correct — avoiding deep hip flexion prevents femoral head dislodging from socket.', ar: 'صحيح — تجنب ثني ورك عميق يمنع رأس فخذ ينخلع من تجويف.' },
      { en: 'Crossing legs adducts hip and risks prosthesis dislocation.', ar: 'تقاطع ساقين يقرب وركاً ويخاطر بخلع بدلة.' },
      { en: 'Deep squats flex hip excessively and endanger prosthesis.', ar: 'قرفصاء عميقة تثني وركاً بإفراط وتعرض بدلة لخطر.' },
      { en: 'Low sitting forces deep flexion beyond safe precaution.', ar: 'جلوس منخفض يجبر ثنياً عميقاً خارج احتياط آمن.' },
    ],
  },
  'q-L09-024-06': {
    vignette: { en: 'New confusion appears after hip surgery in an older patient.', ar: 'تشوش جديد يظهر بعد جراحة ورك لدى مريضة مسنة.' },
    optionRationales: [
      { en: 'Eczema is skin inflammation, not common hip surgery complication.', ar: 'إكزيما التهاب جلد، لا مضاعفة جراحة ورك شائعة.' },
      { en: 'Correct — delirium commonly follows pain anaesthesia and unfamiliar environment.', ar: 'صحيح — هذيان يتبع عادة ألماً تخديراً وبيئة غير مألوفة.' },
      { en: 'Gout may flare but confusion is commoner postoperative problem.', ar: 'نقرس قد يهيج لكن تشوش مشكلة بعد جراحة أشيع.' },
      { en: 'Migraine is not typical complication of hip fracture surgery.', ar: 'شقيقة ليست مضاعفة نموذجية لجراحة كسر ورك.' },
    ],
  },
  'q-L09-024-07': {
    vignette: { en: 'Thromboprophylaxis is prescribed after orthopaedic hip surgery.', ar: 'وقاية خثار توصف بعد جراحة ورك عظمية.' },
    optionRationales: [
      { en: 'Paracetamol relieves pain without preventing venous thrombosis.', ar: 'باراسيتامول يخفف ألماً دون منع خثار وريدي.' },
      { en: 'Antacid neutralises stomach acid, not clot formation.', ar: 'مضاد حموضة يحيد حمض معدة، لا تكون جلطات.' },
      { en: 'Correct — low-molecular-weight heparin provides pharmacological thromboprophylaxis after orthopaedic surgery.', ar: 'صحيح — هيبارين منخفض وزن جزيئي يوفر وقاية خثار دوائية بعد جراحة عظام.' },
      { en: 'Insulin controls glucose and does not prevent DVT.', ar: 'أنسولين يضبط غلوكوزاً ولا يمنع خثاراً وريدياً عميقاً.' },
    ],
  },
  'q-L09-024-08': {
    vignette: { en: 'Bone protection is reviewed after a fragility hip fracture.', ar: 'حماية عظم تُراجع بعد كسر ورك هشاشة.' },
    optionRationales: [
      { en: 'Rest alone weakens bone and muscle further.', ar: 'راحة وحدها تضعف عظماً وعضلات أكثر.' },
      { en: 'Steroids accelerate bone loss and future fracture risk.', ar: 'ستيرويدات تسرع فقدان عظم وخطر كسر مستقبلي.' },
      { en: 'Painkillers ease symptoms without strengthening fragile bone.', ar: 'مسكنات تخفف أعراضاً دون تقوية عظم هش.' },
      { en: 'Correct — bisphosphonate with calcium vitamin D improves bone strength, reducing fractures.', ar: 'صحيح — بيسفوسفونات مع كالسيوم فيتامين د يحسن قوة عظم، مقللاً كسوراً.' },
    ],
  },
  'q-L09-024-09': {
    vignette: { en: 'Sudden hip pain with shortening follows a twisting movement.', ar: 'ألم ورك مفاجئ مع قصر يتبع حركة التواء.' },
    optionRationales: [
      { en: 'Correct — sudden pain shortening rotation strongly suggest hip prosthesis dislocation.', ar: 'صحيح — ألم مفاجئ قصر دوران يوحي بقوة بخلع بدلة ورك.' },
      { en: 'Mild stiffness is expected recovery, not dislocation.', ar: 'تيبس خفيف تعافٍ متوقع، لا خلع مفصل.' },
      { en: 'Warmth suggests inflammation or infection, not mechanical dislocation.', ar: 'سخونة توحي بالتهاب أو عدوى، لا خلعاً ميكانيكياً.' },
      { en: 'Itch relates to wound healing or dressing allergy.', ar: 'حكة ترتبط بشفاء جرح أو حساسية ضماد.' },
    ],
  },
  'q-L09-024-10': {
    vignette: { en: 'An older patient becomes newly confused after hip surgery.', ar: 'مريضة مسنة تصبح مشوشة حديثاً بعد جراحة ورك.' },
    optionRationales: [
      { en: 'Sedation worsens delirium and masks treatable triggers.', ar: 'تهدئة تفاقم هذياناً وتخفي محفزات قابلة علاجاً.' },
      { en: 'Correct — seek pain infection constipation retention causes of delirium.', ar: 'صحيح — ابحث أسباب هذيان ألم عدوى إمساك احتباس.' },
      { en: 'Ignoring delirium lets reversible causes harm patient.', ar: 'تجاهل هذيان يترك أسباباً قابلة عكساً تضر مريضة.' },
      { en: 'Restraint increases agitation injury and delirium duration.', ar: 'تقييد يزيد هياجاً إصابة ومدة هذيان.' },
    ],
  },
  'q-L09-024-11': {
    vignette: { en: 'Swollen painful calf and breathlessness develop after hip surgery.', ar: 'ساق متورمة مؤلمة وضيق نفس يتطوران بعد جراحة ورك.' },
    optionRationales: [
      { en: 'Ordinary pain does not explain breathlessness with calf swelling.', ar: 'ألم عادي لا يفسر ضيق نفس مع تورم ساق.' },
      { en: 'Anxiety cannot cause unilateral swollen painful calf.', ar: 'قلق لا يسبب ساقاً متورمة مؤلمة أحادية جانب.' },
      { en: 'Correct — calf DVT embolising to lungs causes pulmonary embolism breathlessness.', ar: 'صحيح — خثار ساق ينصم لرئتين مسبباً ضيق نفس انسداد رئوي.' },
      { en: 'Gout inflames joints, not calf veins and lungs together.', ar: 'نقرس يلهب مفاصل، لا أوردة ساق ورئتين معاً.' },
    ],
  },
  'q-L09-024-12': {
    vignette: { en: 'Discharge planning aims to prevent another hip fracture.', ar: 'تخطيط خروج يهدف منع كسر ورك آخر.' },
    optionRationales: [
      { en: 'No follow-up misses bone protection and rehabilitation needs.', ar: 'غياب متابعة يفوت حماية عظم واحتياجات تأهيل.' },
      { en: 'Bed rest only deconditions and raises complication risk.', ar: 'راحة سرير فقط تضعف لياقة وترفع خطر مضاعفات.' },
      { en: 'Stopping all activity guarantees weakness and falls.', ar: 'إيقاف كل نشاط يضمن ضعفاً وسقوطاً متكرراً.' },
      { en: 'Correct — physiotherapy home safety falls prevention reduce recurrence and disability.', ar: 'صحيح — علاج طبيعي سلامة منزل منع سقوط يقلل انتكاساً وإعاقة.' },
    ],
  },
  // quiz-NV-L09-025 — Osteoporosis: Prevention, Assessment and Management
  'q-L09-025-01': {
    vignette: { en: 'A minor fall fractures a wrist in an older woman.', ar: 'سقوط بسيط يكسر معصماً لدى امرأة مسنة.' },
    optionRationales: [
      { en: 'Asthma is airway disease unrelated to bone fragility.', ar: 'ربو مرض مجرى هواء دون علاقة بهشاشة عظم.' },
      { en: 'Correct — weaker osteoporotic bones break from minor trauma fragility fractures.', ar: 'صحيح — عظام هشاشة أضعف تنكسر من رضح بسيط كسور هشاشة.' },
      { en: 'Gout is urate arthritis, not osteoporosis consequence.', ar: 'نقرس التهاب مفصل يورات، لا نتيجة هشاشة عظام.' },
      { en: 'Anaemia reflects blood loss or marrow, not bone density.', ar: 'فقر دم يعكس فقدان دم أو نخاعاً، لا كثافة عظم.' },
    ],
  },
  'q-L09-025-02': {
    vignette: { en: 'Bone density assessment is booked after fragility fracture.', ar: 'تقييم كثافة عظم يُحجز بعد كسر هشاشة.' },
    optionRationales: [
      { en: 'Chest imaging cannot measure bone mineral density accurately.', ar: 'تصوير صدر لا يقيس كثافة معدن عظم بدقة.' },
      { en: 'ECG records heart rhythm, not skeletal density.', ar: 'تخطيط قلب يسجل نظم قلب، لا كثافة هيكل.' },
      { en: 'Correct — DXA scan is gold standard measuring bone mineral density.', ar: 'صحيح — مسح كثافة عظم معيار ذهبي يقيس كثافة معدن عظم.' },
      { en: 'Spirometry measures airflow, unrelated to osteoporosis diagnosis.', ar: 'قياس تنفس يقيس تدفق هواء، دون علاقة بتشخيص هشاشة.' },
    ],
  },
  'q-L09-025-03': {
    vignette: { en: 'Exercise prescription aims to stimulate bone formation safely.', ar: 'وصفة تمرين تهدف تحفيز تكون عظم بأمان.' },
    optionRationales: [
      { en: 'Swimming only unloads skeleton, giving little bone stimulus.', ar: 'سباحة فقط تفرغ هيكلاً، معطية محفز عظم قليلاً.' },
      { en: 'Bed rest accelerates bone and muscle loss.', ar: 'راحة سرير تسرع فقدان عظم وعضلات.' },
      { en: 'No exercise removes mechanical stimulus bones need.', ar: 'غياب تمرين يزيل محفزاً ميكانيكياً تحتاجه عظام.' },
      { en: 'Correct — weight-bearing exercise stresses bone stimulating osteoblast density gains.', ar: 'صحيح — تمرين حمل وزن يجهد عظماً محفزاً بانيات عظم وكثافة.' },
    ],
  },
  'q-L09-025-04': {
    vignette: { en: 'Bone loss accelerates in years following menopause transition.', ar: 'فقدان عظم يتسارع بسنوات تتبع انتقال انقطاع طمث.' },
    optionRationales: [
      { en: 'Correct — falling oestrogen removes bone protection, speeding postmenopausal loss.', ar: 'صحيح — هبوط إستروجين يزيل حماية عظم، مسرعاً فقدان ما بعد طمث.' },
      { en: 'High calcium intake protects bone, not accelerates loss.', ar: 'تناول كالسيوم عالٍ يحمي عظماً، لا يسرع فقداناً.' },
      { en: 'High vitamin D supports mineralisation rather than bone loss.', ar: 'فيتامين د عالٍ يدعم تمعدناً بدل فقدان عظم.' },
      { en: 'Exercise stimulates bone formation, opposing menopausal loss.', ar: 'تمرين يحفز تكون عظم، معاكساً فقدان انقطاع طمث.' },
    ],
  },
  'q-L09-025-05': {
    vignette: { en: 'Weekly tablet technique is taught to prevent oesophageal injury.', ar: 'تقنية قرص أسبوعي تُعلم لمنع إصابة مريء.' },
    optionRationales: [
      { en: 'Coffee reduces alendronate absorption and irritates oesophagus.', ar: 'قهوة تقلل امتصاص أليندرونات وتهيج مريئاً.' },
      { en: 'Correct — waking plain water remaining upright prevents severe oesophagitis.', ar: 'صحيح — استيقاظ ماء سادة بقاء منتصباً يمنع التهاب مريء شديداً.' },
      { en: 'Bedtime lying down pools tablet against oesophageal mucosa.', ar: 'نوم استلقاء يجمع قرصاً ضد مخاطية مريء.' },
      { en: 'Food blocks alendronate absorption almost completely.', ar: 'طعام يحجب امتصاص أليندرونات كلياً تقريباً.' },
    ],
  },
  'q-L09-025-06': {
    vignette: { en: 'A DXA report T-score is explained during clinic review.', ar: 'درجة مسح كثافة تُشرح أثناء مراجعة عيادة.' },
    optionRationales: [
      { en: 'Normal density sits near young adult mean, not low threshold.', ar: 'كثافة طبيعية قرب متوسط بالغ شاب، لا عتبة منخفضة.' },
      { en: 'Osteopenia is intermediate loss, above osteoporosis threshold.', ar: 'قلة عظم فقدان متوسط، فوق عتبة هشاشة.' },
      { en: 'Correct — T-score at diagnostic threshold or lower indicates osteoporosis.', ar: 'صحيح — درجة عند عتبة تشخيص أو أخفض تشير لهشاشة عظام.' },
      { en: 'Arthritis is joint disease, not DXA density category.', ar: 'التهاب مفصل مرض مفصل، لا فئة كثافة مسح.' },
    ],
  },
  'q-L09-025-07': {
    vignette: { en: 'Long-term prescriptions are reviewed for bone harm.', ar: 'وصفات طويلة أمد تُراجع لضرر عظم.' },
    optionRationales: [
      { en: 'Vitamin D supports bone mineralisation, not osteoporosis risk.', ar: 'فيتامين د يدعم تمعدن عظم، لا خطر هشاشة.' },
      { en: 'Calcium supplies mineral bone needs for strength.', ar: 'كالسيوم يوفر معدناً تحتاجه عظام لقوة.' },
      { en: 'Bisphosphonates treat osteoporosis by reducing bone resorption.', ar: 'بيسفوسفونات تعالج هشاشة بتقليل ارتشاف عظم.' },
      { en: 'Correct — long-term corticosteroids suppress formation increase resorption raising osteoporosis risk.', ar: 'صحيح — كورتيكوستيرويدات طويلة تكبت تكوناً تزيد ارتشافاً رافعة خطر هشاشة.' },
    ],
  },
  'q-L09-025-08': {
    vignette: { en: 'Dental review is advised before bisphosphonate therapy starts.', ar: 'مراجعة أسنان تُنصح قبل بدء علاج بيسفوسفونات.' },
    optionRationales: [
      { en: 'Correct — osteonecrosis of jaw is rare bisphosphonate complication needing dental checks.', ar: 'صحيح — تنخر عظم فك مضاعفة بيسفوسفونات نادرة تحتاج فحوص أسنان.' },
      { en: 'Hearing loss is not recognised bisphosphonate complication.', ar: 'فقدان سمع ليس مضاعفة بيسفوسفونات معروفة أبداً.' },
      { en: 'Diabetes is not caused by bisphosphonate bone therapy.', ar: 'سكري لا يسببه علاج بيسفوسفونات عظم أبداً.' },
      { en: 'Gout is urate disease unrelated to bisphosphonates.', ar: 'نقرس مرض يورات دون علاقة ببيسفوسفونات.' },
    ],
  },
  'q-L09-025-09': {
    vignette: { en: 'Sudden back pain and lost height trouble an older woman.', ar: 'ألم ظهر مفاجئ وطول مفقود يزعجان امرأة مسنة.' },
    optionRationales: [
      { en: 'Muscle strain does not shorten stature through vertebral collapse.', ar: 'إجهاد عضلة لا يقصر قامة بانهيار فقرة.' },
      { en: 'Correct — weak vertebrae collapse under normal load causing pain height loss.', ar: 'صحيح — فقرات ضعيفة تنهار تحت حمل طبيعي مسببة ألماً فقدان طول.' },
      { en: 'Gout attacks peripheral joints, not vertebral bodies.', ar: 'نقرس يهاجم مفاصل طرفية، لا أجسام فقرات.' },
      { en: 'Infection only rarely explains height loss pattern here.', ar: 'عدوى فقط نادراً تفسر نمط فقدان طول هنا.' },
    ],
  },
  'q-L09-025-10': {
    vignette: { en: 'Chest burning follows alendronate taken while lying down.', ar: 'حرقة صدر تتبع أليندرونات مأخوذاً أثناء استلقاء.' },
    optionRationales: [
      { en: 'Increasing amount worsens oesophageal mucosal injury.', ar: 'زيادة كمية تفاقم إصابة مخاطية مريء.' },
      { en: 'Ignoring burning misses oesophagitis needing assessment.', ar: 'تجاهل حرقة يفوت التهاب مريء يحتاج تقييماً.' },
      { en: 'Correct — re-teach upright technique and report oesophagitis symptoms promptly.', ar: 'صحيح — أعد تعليم تقنية منتصبة وأبلغ أعراض التهاب مريء سريعاً.' },
      { en: 'Stopping all drugs abandons unrelated essential treatments.', ar: 'إيقاف كل أدوية يتخلى عن علاجات أساسية غير مرتبطة.' },
    ],
  },
  'q-L09-025-11': {
    vignette: { en: 'Referral urgency is triaged among osteoporosis assessment requests.', ar: 'إلحاح إحالة يُفرز بين طلبات تقييم هشاشة.' },
    optionRationales: [
      { en: 'Healthy young adult has low fragility fracture probability.', ar: 'بالغ شاب صحي احتمال كسر هشاشة منخفض.' },
      { en: 'Childhood fractures usually reflect trauma not osteoporosis.', ar: 'كسور طفولة تعكس رضحاً عادة لا هشاشة عظام.' },
      { en: 'Active young adult lacks fragility fracture warning sign.', ar: 'بالغ شاب نشط يفتقد علامة تحذير كسر هشاشة.' },
      { en: 'Correct — wrist fracture from standing height signals compromised bone needing assessment.', ar: 'صحيح — كسر معصم من ارتفاع وقوف يشير لعظم ممسوس يحتاج تقييماً.' },
    ],
  },
  'q-L09-025-12': {
    vignette: { en: 'Home visit identifies trip hazards for a frail patient.', ar: 'زيارة منزل تحدد مخاطر تعثر لمريضة واهنة.' },
    optionRationales: [
      { en: 'Correct — removing rugs improving lighting reviewing sedatives prevents falls effectively.', ar: 'صحيح — إزالة سجاد تحسين إضاءة مراجعة مهدئات يمنع سقوطاً بفعالية.' },
      { en: 'Loose slippers catch feet and provoke trips.', ar: 'شباشب فضفاضة تعلق أقداماً وتحفز تعثراً.' },
      { en: 'Dim lights hide hazards from ageing eyes.', ar: 'أضواء خافتة تخفي مخاطر عن عيون مسنة.' },
      { en: 'Adding sedatives increases dizziness and fall risk.', ar: 'إضافة مهدئات تزيد دوخة وخطر سقوط.' },
    ],
  },
  // quiz-NV-L09-026 — Osteoarthritis: Assessment and Nursing Care
  'q-L09-026-01': {
    vignette: { en: 'Knee pain pattern is charted across activity and rest.', ar: 'نمط ألم ركبة يُسجل عبر نشاط وراحة.' },
    optionRationales: [
      { en: 'Worst at rest suggests inflammatory arthritis, not mechanical OA.', ar: 'أسوأ براحة يوحي بالتهاب مفصل التهابي، لا خشونة ميكانيكية.' },
      { en: 'Absent pain contradicts symptomatic osteoarthritis presentation.', ar: 'غياب ألم يناقض عرض خشونة مفصل عرضية.' },
      { en: 'Correct — osteoarthritis pain worsens with activity eases with rest mechanically.', ar: 'صحيح — ألم خشونة يسوء بنشاط يخف براحة ميكانيكياً.' },
      { en: 'Night-only pain is not classic osteoarthritis pattern.', ar: 'ألم ليلي فقط ليس نمط خشونة كلاسيكياً.' },
    ],
  },
  'q-L09-026-02': {
    vignette: { en: 'Morning joint stiffness duration distinguishes arthritis types.', ar: 'مدة تيبس مفصل صباحي تميز أنواع التهاب مفصل.' },
    optionRationales: [
      { en: 'Hours stiffness points to inflammatory rheumatoid arthritis.', ar: 'تيبس ساعات يشير لالتهاب مفصل روماتويدي التهابي.' },
      { en: 'All-day stiffness exceeds brief osteoarthritis morning pattern.', ar: 'تيبس كل يوم يتجاوز نمط خشونة صباحي قصير.' },
      { en: 'Weeks stiffness is not osteoarthritis morning feature.', ar: 'تيبس أسابيع ليس سمة خشونة صباحية أبداً.' },
      { en: 'Correct — osteoarthritis morning stiffness is brief, under half hour typically.', ar: 'صحيح — تيبس خشونة صباحي قصير، تحت نصف ساعة عادة.' },
    ],
  },
  'q-L09-026-03': {
    vignette: { en: 'Weight-bearing joint wear dominates osteoarthritis clinic caseload.', ar: 'تآكل مفصل حامل وزن يهيمن حالات عيادة خشونة.' },
    optionRationales: [
      { en: 'Correct — knee bears chronic mechanical wear making osteoarthritis common.', ar: 'صحيح — ركبة تحمل تآكلاً ميكانيكياً مزمناً جاعلة خشونة شائعة.' },
      { en: 'Elbow only is uncommon primary osteoarthritis site.', ar: 'مرفق فقط موقع خشونة أولية غير شائع.' },
      { en: 'Skull has no synovial joint for osteoarthritis.', ar: 'جمجمة بلا مفصل زليلي لخشونة مفصل.' },
      { en: 'Jaw only rarely dominates osteoarthritis presentations.', ar: 'فك فقط نادراً يهيمن عروض خشونة مفصل.' },
    ],
  },
  'q-L09-026-04': {
    vignette: { en: 'Lifestyle plan targets knee load and supporting muscle strength.', ar: 'خطة نمط حياة تستهدف حمل ركبة وقوة عضلات داعمة.' },
    optionRationales: [
      { en: 'Bed rest weakens muscles protecting osteoarthritic joint.', ar: 'راحة سرير تضعف عضلات تحمي مفصل خشونة.' },
      { en: 'Correct — weight loss exercise decrease joint load strengthen supporting muscles.', ar: 'صحيح — فقدان وزن تمرين يقللان حمل مفصل يقويان عضلات داعمة.' },
      { en: 'Cold baths only give transient symptom relief.', ar: 'حمامات باردة فقط تعطي تخفيف عرض عابراً.' },
      { en: 'Smoking harms circulation healing without helping osteoarthritis.', ar: 'تدخين يضر دورة شفاء دون مساعدة خشونة.' },
    ],
  },
  'q-L09-026-05': {
    vignette: { en: 'Hard bony finger enlargements are examined in clinic.', ar: 'تضخمات إصبع عظمية صلبة تُفحص بعيادة.' },
    optionRationales: [
      { en: 'Knees develop osteophytes, not Heberden nodes specifically.', ar: 'ركب تطور نتوءات عظمية، لا عقد هيبردن نوعياً.' },
      { en: 'Spine facet osteoarthritis lacks Heberden finger nodes.', ar: 'خشونة وجيه عمود تفتقد عقد إصبع هيبردن.' },
      { en: 'Correct — Heberden nodes enlarge distal interphalangeal joints in osteoarthritis.', ar: 'صحيح — عقد هيبردن تضخم مفاصل سلامية بعيدة بخشونة.' },
      { en: 'Hips are ball socket joints without Heberden nodes.', ar: 'أوراك مفاصل كرة تجويف دون عقد هيبردن.' },
    ],
  },
  'q-L09-026-06': {
    vignette: { en: 'Analgesia ladder starts safely for knee osteoarthritis pain.', ar: 'سلم مسكنات يبدأ بأمان لألم خشونة ركبة.' },
    optionRationales: [
      { en: 'Opioids bring dependence falls without first-line benefit.', ar: 'أفيونات تجلب اعتماداً سقوطاً دون فائدة خط أول.' },
      { en: 'Antibiotics treat infection, not degenerative joint pain.', ar: 'مضادات حيوية تعالج عدوى، لا ألم مفصل تنكسياً.' },
      { en: 'Insulin controls glucose unrelated to knee osteoarthritis.', ar: 'أنسولين يضبط غلوكوزاً دون علاقة بخشونة ركبة.' },
      { en: 'Correct — topical NSAID gives local relief fewer systemic effects.', ar: 'صحيح — مضاد التهاب موضعي يعطي تخفيفاً موضعياً آثاراً جهازية أقل.' },
    ],
  },
  'q-L09-026-07': {
    vignette: { en: 'Oral NSAID safety counselling covers stomach kidney risks.', ar: 'مشورة سلامة مضاد التهاب فموي تغطي مخاطر معدة كلى.' },
    optionRationales: [
      { en: 'Correct — lowest effective amount with gastroprotection minimises gastrointestinal renal risks.', ar: 'صحيح — أقل كمية فعالة مع حماية معدة تقلل مخاطر معدة كلى.' },
      { en: 'High amounts multiply ulcer kidney cardiovascular harm.', ar: 'كميات عالية تضاعف ضرر قرحة كلى قلب وعائي.' },
      { en: 'Alcohol with NSAIDs raises gastrointestinal bleeding risk.', ar: 'كحول مع مضادات التهاب يرفع خطر نزيف معدي معوي.' },
      { en: 'Without review adverse effects go undetected dangerously.', ar: 'دون مراجعة آثار ضارة تمر دون كشف بخطورة.' },
    ],
  },
  'q-L09-026-08': {
    vignette: { en: 'A hot swollen joint with fever arrives urgently.', ar: 'مفصل ساخن متورم مع حمى يصل عاجلاً.' },
    optionRationales: [
      { en: 'Mild stiffness fits osteoarthritis, not septic arthritis alarm.', ar: 'تيبس خفيف يناسب خشونة، لا إنذار التهاب مفصل إنتاني.' },
      { en: 'Correct — hot swollen painful joint fever is septic arthritis until aspirated.', ar: 'صحيح — مفصل ساخن متورم مؤلم حمى التهاب إنتاني حتى بزل.' },
      { en: 'Gradual pain reflects degenerative rather than infected joint.', ar: 'ألم تدريجي يعكس مفصلاً تنكسياً لا مصاباً.' },
      { en: 'Crepitus is cartilage grating typical of osteoarthritis.', ar: 'طقطقة احتكاك غضروف نموذجي لخشونة مفصل.' },
    ],
  },
  'q-L09-026-09': {
    vignette: { en: 'Surgical referral is considered after conservative osteoarthritis treatment fails.', ar: 'إحالة جراحية تُعتبر بعد فشل علاج خشونة محافظ.' },
    optionRationales: [
      { en: 'Mild pain does not justify major joint replacement risks.', ar: 'ألم خفيف لا يبرر مخاطر استبدال مفصل كبير.' },
      { en: 'Day stiffness is transient, not surgical indication.', ar: 'تيبس يوم عابر، لا استطباب جراحي أبداً.' },
      { en: 'Correct — severe pain disability persisting despite treatment warrants replacement consideration.', ar: 'صحيح — ألم شديد إعاقة مستمرة رغم علاج يستحق اعتبار استبدال.' },
      { en: 'Young active patients wear prostheses faster, delaying replacement.', ar: 'مرضى شباب نشطون يبلون بدلات أسرع، مؤجلين استبدالاً.' },
    ],
  },
  'q-L09-026-10': {
    vignette: { en: 'An obese patient asks how to exercise with knee OA.', ar: 'مريض سمين يسأل كيف يتمرن مع خشونة ركبة.' },
    optionRationales: [
      { en: 'Avoiding all exercise weakens muscles and worsens pain.', ar: 'تجنب كل تمرين يضعف عضلات ويفاقم ألماً.' },
      { en: 'Daily running overloads osteoarthritic knee joint severely.', ar: 'جري يومي يحمل مفصل ركبة خشونة بشدة.' },
      { en: 'Bed rest deconditions and increases joint stiffness.', ar: 'راحة سرير تضعف لياقة وتزيد تيبس مفصل.' },
      { en: 'Correct — low-impact exercise weight support improves function without overstressing knees.', ar: 'صحيح — تمرين منخفض تأثير دعم وزن يحسن وظيفة دون إجهاد ركب.' },
    ],
  },
  'q-L09-026-11': {
    vignette: { en: 'Black stools appear during NSAID treatment for osteoarthritis.', ar: 'براز أسود يظهر أثناء علاج مضاد التهاب لخشونة.' },
    optionRationales: [
      { en: 'Correct — report suspected gastrointestinal bleeding urgently; NSAIDs cause ulcers.', ar: 'صحيح — أبلغ نزيفاً معدياً معوياً مشتبهاً عاجلاً؛ مضادات تسبب قرحاً.' },
      { en: 'Reassurance misses melaena from bleeding gastric ulcer.', ar: 'طمأنينة تفوت برازاً أسود من قرحة معدة نازفة.' },
      { en: 'Increasing NSAID worsens ulcer bleeding dangerously.', ar: 'زيادة مضاد التهاب تفاقم نزيف قرحة بخطورة.' },
      { en: 'Ignoring black stool risks hypovolaemic shock progression.', ar: 'تجاهل براز أسود يخاطر بتقدم صدمة نقص حجم.' },
    ],
  },
  'q-L09-026-12': {
    vignette: { en: 'Joint protection teaching is checked by teach-back method.', ar: 'تعليم حماية مفصل يُفحص بطريقة إعادة تعليم.' },
    optionRationales: [
      { en: 'Avoiding all movement stiffens joint and weakens muscle.', ar: 'تجنب كل حركة ييبس مفصلاً ويضعف عضلات.' },
      { en: 'Correct — pacing activity walking aid reduce stress while staying active.', ar: 'صحيح — تنظيم نشاط وسيلة مشي يقللان إجهاداً مع بقاء نشطاً.' },
      { en: 'Heavy loads overload damaged osteoarthritic cartilage.', ar: 'أحمال ثقيلة تحمل غضروف خشونة تالفاً بإفراط.' },
      { en: 'Ignoring pain risks overuse flare and injury.', ar: 'تجاهل ألم يخاطر بتهيج إفراط وإصابة مفصل.' },
    ],
  },
  // quiz-NV-L09-027 — Rheumatoid Arthritis: Assessment and Long-Term Care
  'q-L09-027-01': {
    vignette: { en: 'Both hands swell symmetrically at small finger joints.', ar: 'يدان تتورمان بتناظر عند مفاصل أصابع صغيرة.' },
    optionRationales: [
      { en: 'One-sided pattern fits osteoarthritis or injury, not RA.', ar: 'نمط أحادي جانب يناسب خشونة أو إصابة، لا روماتويد.' },
      { en: 'Spine-only disease suggests ankylosing spondylitis instead.', ar: 'مرض عمود فقط يوحي بالتهاب فقار لاصق بدلاً.' },
      { en: 'Hips only rarely define rheumatoid presentation pattern.', ar: 'أوراك فقط نادراً تعرف نمط عرض روماتويدي.' },
      { en: 'Correct — symmetrical joint involvement is hallmark rheumatoid arthritis feature.', ar: 'صحيح — إصابة مفاصل متناظرة سمة التهاب مفصل روماتويدي مميزة.' },
    ],
  },
  'q-L09-027-02': {
    vignette: { en: 'Morning stiffness duration is timed by a patient diary.', ar: 'مدة تيبس صباحي تُوقت بمذكرة مريضة.' },
    optionRationales: [
      { en: 'Correct — prolonged morning stiffness indicates active inflammatory arthritis.', ar: 'صحيح — تيبس صباحي مطول يشير لالتهاب مفصل التهابي نشط.' },
      { en: 'Brief stiffness fits mechanical osteoarthritis pattern instead.', ar: 'تيبس قصير يناسب نمط خشونة ميكانيكي بدلاً.' },
      { en: 'No stiffness argues against active rheumatoid inflammation.', ar: 'غياب تيبس يناقض التهاباً روماتويدياً نشطاً.' },
      { en: 'Momentary stiffness lacks inflammatory significance in RA.', ar: 'تيبس لحظي يفتقد أهمية التهابية بالروماتويد.' },
    ],
  },
  'q-L09-027-03': {
    vignette: { en: 'Autoantibody results return for suspected rheumatoid arthritis.', ar: 'نتائج أضداد ذاتية تعود لاشتباه التهاب مفصل روماتويدي.' },
    optionRationales: [
      { en: 'Anti-dsDNA is specific for systemic lupus erythematosus.', ar: 'ضد حمض نووي مزدوج نوعي لذئبة حمامية جهازية.' },
      { en: 'Correct — anti-CCP antibody is highly specific for rheumatoid arthritis.', ar: 'صحيح — ضد ببتيد سيتروليني حلقي عالي نوعية لالتهاب روماتويدي.' },
      { en: 'ANCA marks small-vessel vasculitis, not rheumatoid arthritis.', ar: 'ضد سيتوبلازم عدلات علامة التهاب أوعية صغيرة، لا روماتويد.' },
      { en: 'Anti-TPO marks autoimmune thyroid disease instead.', ar: 'ضد بيروكسيداز درقية علامة مرض درقية مناعي بدلاً.' },
    ],
  },
  'q-L09-027-04': {
    vignette: { en: 'Methotrexate schedule safety is emphasised at rheumatology clinic.', ar: 'سلامة جدول ميثوتركسات تُؤكد بعيادة روماتولوجي.' },
    optionRationales: [
      { en: 'Daily methotrexate causes severe life-threatening toxicity.', ar: 'ميثوتركسات يومي يسبب سمية شديدة مهددة حياة.' },
      { en: 'Hourly dosing would be catastrophic marrow liver poisoning.', ar: 'جرعة ساعية تسمم نخاع كبد كارثي.' },
      { en: 'Correct — methotrexate in RA is strict weekly schedule only.', ar: 'صحيح — ميثوتركسات بروماتويد جدول أسبوعي صارم فقط.' },
      { en: 'Monthly dosing undertreats active rheumatoid inflammation.', ar: 'جرعة شهرية تعالج التهاباً روماتويدياً نشطاً بنقص.' },
    ],
  },
  'q-L09-027-05': {
    vignette: { en: 'A supplement is co-prescribed to reduce methotrexate side effects.', ar: 'مكمل يُوصف مشاركة لتقليل آثار ميثوتركسات جانبية.' },
    optionRationales: [
      { en: 'Iron treats deficiency anaemia, not methotrexate folate antagonism.', ar: 'حديد يعالج فقر دم نقص، لا مضادة ميثوتركسات فولات.' },
      { en: 'Vitamin C does not rescue folate pathways blocked.', ar: 'فيتامين ج لا ينقذ مسارات فولات محجوبة.' },
      { en: 'Zinc has no role countering methotrexate toxicity.', ar: 'زنك بلا دور معاكسة سمية ميثوتركسات.' },
      { en: 'Correct — folic acid reduces mouth ulcers methotrexate side effects.', ar: 'صحيح — حمض فوليك يقلل قرح فم آثار ميثوتركسات جانبية.' },
    ],
  },
  'q-L09-027-06': {
    vignette: { en: 'Monitoring bloods are booked for methotrexate therapy safety.', ar: 'دم مراقبة يُحجز لسلامة علاج ميثوتركسات.' },
    optionRationales: [
      { en: 'Correct — blood count liver kidney tests detect marrow organ toxicity.', ar: 'صحيح — تعداد دم فحوص كبد كلى تكشف سمية نخاع أعضاء.' },
      { en: 'Hearing test misses methotrexate marrow suppression entirely.', ar: 'فحص سمع يفوت كبت نخاع ميثوتركسات كلياً.' },
      { en: 'ECG does not monitor methotrexate organ toxicity.', ar: 'تخطيط قلب لا يراقب سمية أعضاء ميثوتركسات.' },
      { en: 'Spirometry only misses blood liver kidney toxicity.', ar: 'قياس تنفس فقط يفوت سمية دم كبد كلى.' },
    ],
  },
  'q-L09-027-07': {
    vignette: { en: 'Family planning counselling precedes methotrexate prescription.', ar: 'مشورة تخطيط عائلة تسبق وصفة ميثوتركسات.' },
    optionRationales: [
      { en: 'Adults are main methotrexate recipients with monitoring.', ar: 'بالغون متلقو ميثوتركسات رئيسيون مع مراقبة.' },
      { en: 'Correct — methotrexate is teratogenic, avoid in pregnancy fetal harm miscarriage.', ar: 'صحيح — ميثوتركسات مشوه أجنة، تجنب بحمل ضرر جنين إجهاض.' },
      { en: 'Obesity needs dose care, not absolute avoidance.', ar: 'سمنة تحتاج عناية جرعة، لا تجنباً مطلقاً.' },
      { en: 'Hypertension alone does not forbid methotrexate therapy.', ar: 'ارتفاع ضغط وحده لا يمنع علاج ميثوتركسات.' },
    ],
  },
  'q-L09-027-08': {
    vignette: { en: 'Fingers drift sideways after years of rheumatoid synovitis.', ar: 'أصابع تنحرف جانبياً بعد سنوات التهاب غشاء روماتويدي.' },
    optionRationales: [
      { en: 'Pes cavus is high arched foot deformity.', ar: 'قدم جوفاء تشوه قوس قدم عالٍ.' },
      { en: 'Kyphosis curves thoracic spine, not rheumatoid fingers.', ar: 'حداب يقوس عموداً صدرياً، لا أصابع روماتويدية.' },
      { en: 'Correct — ulnar deviation follows chronic synovitis tendon ligament damage.', ar: 'صحيح — انحراف زندي يتبع ضرر أوتار أربطة التهاب غشاء مزمن.' },
      { en: 'Genu valgum is knock knees alignment deformity.', ar: 'ركبة روحاء تشوه محاذاة ركب متقاربة.' },
    ],
  },
  'q-L09-027-09': {
    vignette: { en: 'Biologic therapy counselling covers infection and vaccine safety.', ar: 'مشورة علاج بيولوجي تغطي عدوى سلامة لقاح.' },
    optionRationales: [
      { en: 'Extra biologic doses deepen immunosuppression dangerously.', ar: 'جرعات بيولوجي إضافية تعمق كبت مناعة بخطورة.' },
      { en: 'Avoiding all vaccines leaves preventable infections unprotected.', ar: 'تجنب كل لقاحات يترك عدوى قابلة منع دون حماية.' },
      { en: 'No precautions ignores biologic immunosuppression infection risk.', ar: 'غياب احتياطات يتجاهل خطر عدوى كبت مناعة بيولوجي.' },
      { en: 'Correct — avoid live vaccines report fever during biologic immunosuppression.', ar: 'صحيح — تجنب لقاحات حية أبلغ حمى أثناء كبت مناعة بيولوجي.' },
    ],
  },
  'q-L09-027-10': {
    vignette: { en: 'Sore throat and mouth ulcers develop on methotrexate.', ar: 'التهاب حلق وقرح فم تتطور على ميثوتركسات.' },
    optionRationales: [
      { en: 'Correct — report urgently for blood count; marrow suppression possible.', ar: 'صحيح — أبلغ عاجلاً لتعداد دم؛ كبت نخاع محتمل.' },
      { en: 'Lozenges only soothe throat missing marrow toxicity.', ar: 'أقراص مص فقط تلطف حلقاً مفوتة سمية نخاع.' },
      { en: 'Ignoring symptoms risks neutropenic sepsis progression.', ar: 'تجاهل أعراض يخاطر بتقدم إنتان نقص عدلات.' },
      { en: 'Increasing methotrexate worsens marrow suppression toxicity.', ar: 'زيادة ميثوتركسات تفاقم سمية كبت نخاع.' },
    ],
  },
  'q-L09-027-11': {
    vignette: { en: 'One knee becomes suddenly hot swollen with fever in RA.', ar: 'ركبة واحدة تصبح فجأة ساخنة متورمة بحمى بروماتويد.' },
    optionRationales: [
      { en: 'Normal flare is symmetrical, not single hot joint fever.', ar: 'تهيج طبيعي متناظر، لا مفصل ساخن واحد حمى.' },
      { en: 'Correct — single hot swollen joint fever suggests septic arthritis needing aspiration.', ar: 'صحيح — مفصل ساخن متورم واحد حمى يوحي بالتهاب إنتاني يحتاج بزلاً.' },
      { en: 'Gout possible but sepsis must be excluded first.', ar: 'نقرس محتمل لكن إنتان يجب استبعاده أولاً.' },
      { en: 'Anxiety cannot heat swell joint with fever.', ar: 'قلق لا يسخن يورم مفصلاً مع حمى.' },
    ],
  },
  'q-L09-027-12': {
    vignette: { en: 'Self-management plan balances activity rest and monitoring attendance.', ar: 'خطة إدارة ذاتية توازن نشاطاً راحة حضور مراقبة.' },
    optionRationales: [
      { en: 'Stopping medicines when well invites rheumatoid flare damage.', ar: 'إيقاف أدوية عند تحسن يدعو ضرر تهيج روماتويدي.' },
      { en: 'Staying in bed stiffens joints weakens muscles.', ar: 'بقاء بسرير ييبس مفاصل يضعف عضلات.' },
      { en: 'Correct — pacing exercise monitoring manage symptoms prevent joint damage.', ar: 'صحيح — تنظيم تمرين مراقبة يدير أعراضاً يمنع ضرر مفصل.' },
      { en: 'Avoiding review misses drug toxicity disease activity.', ar: 'تجنب مراجعة يفوت سمية دواء نشاط مرض.' },
    ],
  },
  // quiz-NV-L09-028 — Gout and Crystal Arthritis: Assessment and Care
  'q-L09-028-01': {
    vignette: { en: 'Joint fluid crystals are identified under polarised microscopy.', ar: 'بلورات سائل مفصل تُحدد تحت مجهر مستقطب.' },
    optionRationales: [
      { en: 'Correct — monosodium urate crystals from hyperuricaemia cause gout inflammation.', ar: 'صحيح — بلورات يورات أحادية صوديوم من فرط حمض يوريك تسبب التهاب نقرس.' },
      { en: 'Calcium oxalate forms kidney stones, not gout crystals.', ar: 'أكسالات كالسيوم تكون حصوات كلى، لا بلورات نقرس.' },
      { en: 'Cholesterol crystals appear in atherosclerotic plaques instead.', ar: 'بلورات كوليسترول تظهر بلويحات تصلب شرايين بدلاً.' },
      { en: 'Phosphate crystals are not gout causative agent.', ar: 'بلورات فوسفات ليست عامل نقرس مسبباً.' },
    ],
  },
  'q-L09-028-02': {
    vignette: { en: 'A great toe joint becomes red hot exquisitely tender overnight.', ar: 'مفصل إصبع قدم كبير يصبح أحمر ساخناً مؤلماً بشدة ليلاً.' },
    optionRationales: [
      { en: 'Elbow gout occurs later, not classic first site.', ar: 'نقرس مرفق يحدث لاحقاً، لا موقع أول كلاسيكي.' },
      { en: 'Correct — first metatarsophalangeal joint is classic initial acute gout site.', ar: 'صحيح — مفصل مشط سلامي أول موقع نقرس حاد أولي كلاسيكي.' },
      { en: 'Shoulder is uncommon gout presentation site.', ar: 'كتف موقع عرض نقرس غير شائع.' },
      { en: 'Spine gout is rare, not classic presentation.', ar: 'نقرس عمود نادر، لا عرض كلاسيكي.' },
    ],
  },
  'q-L09-028-03': {
    vignette: { en: 'Drink history reveals a trigger before recurrent gout attacks.', ar: 'تاريخ مشروب يكشف محفزاً قبل نوبات نقرس متكررة.' },
    optionRationales: [
      { en: 'Water dilutes urate and helps prevent attacks.', ar: 'ماء يخفف يورات ويساعد منع نوبات.' },
      { en: 'Milk is low purine and may protect.', ar: 'حليب منخفض بيورين وقد يحمي من نقرس.' },
      { en: 'Correct — beer raises uric acid rich purines triggering gout.', ar: 'صحيح — بيرة ترفع حمض يوريك غنية بيورين محفزة نقرساً.' },
      { en: 'Tea is not major gout trigger drink.', ar: 'شاي ليس مشروب محفز نقرس رئيسياً.' },
    ],
  },
  'q-L09-028-04': {
    vignette: { en: 'Diet counselling targets purine load and alcohol intake.', ar: 'مشورة حمية تستهدف حمل بيورين تناول كحول.' },
    optionRationales: [
      { en: 'More beer raises urate and attack frequency.', ar: 'بيرة أكثر ترفع يورات وتكرار نوبات نقرس.' },
      { en: 'Sugary drinks raise uric acid production.', ar: 'مشروبات سكرية ترفع إنتاج حمض يوريك.' },
      { en: 'Skipping fluids concentrates urate promoting crystallisation.', ar: 'تخطي سوائل يركز يورات معززاً تبلوراً.' },
      { en: 'Correct — reducing red meat seafood alcohol decreases uric acid attacks.', ar: 'صحيح — تقليل لحم أحمر مأكولات بحرية كحول يقلل حمض يوريك نوبات.' },
    ],
  },
  'q-L09-028-05': {
    vignette: { en: 'Urate-lowering therapy timing is planned around acute attack.', ar: 'توقيت علاج خفض يورات يُخطط حول نوبة حادة.' },
    optionRationales: [
      { en: 'Correct — start allopurinol after acute attack settles avoiding mobilisation prolonging inflammation.', ar: 'صحيح — ابدأ ألوبيورينول بعد استقرار نوبة حادة متجنباً تعبئة تطيل التهاباً.' },
      { en: 'During attack starting may prolong inflammation course.', ar: 'أثناء نوبة بدء قد يطيل مسار التهاب.' },
      { en: 'Never treating invites tophi joint kidney damage.', ar: 'عدم علاج أبداً يدعو توفاً ضرر مفصل كلى.' },
      { en: 'With every NSAID is not allopurinol timing rule.', ar: 'مع كل مضاد التهاب ليس قاعدة توقيت ألوبيورينول.' },
    ],
  },
  'q-L09-028-06': {
    vignette: { en: 'Bowel upset follows colchicine treatment for acute gout.', ar: 'اضطراب أمعاء يتبع علاج كولشيسين لنقرس حاد.' },
    optionRationales: [
      { en: 'Constipation is opioid effect, not colchicine hallmark.', ar: 'إمساك أثر أفيون، لا سمة كولشيسين مميزة.' },
      { en: 'Correct — diarrhoea is very common colchicine side effect signalling review.', ar: 'صحيح — إسهال أثر كولشيسين جانبي شائع جداً يشير لمراجعة.' },
      { en: 'Hypertension is not characteristic colchicine adverse effect.', ar: 'ارتفاع ضغط ليس أثر كولشيسين ضاراً مميزاً.' },
      { en: 'Rash only misses common gastrointestinal colchicine toxicity.', ar: 'طفح فقط يفوت سمية كولشيسين معدية معوية شائعة.' },
    ],
  },
  'q-L09-028-07': {
    vignette: { en: 'Antihypertensive review finds a drug raising uric acid.', ar: 'مراجعة خافض ضغط تجد دواء يرفع حمض يوريك.' },
    optionRationales: [
      { en: 'Allopurinol lowers uric acid production therapeutically.', ar: 'ألوبيورينول يخفض إنتاج حمض يوريك علاجياً.' },
      { en: 'Colchicine treats inflammation without raising urate.', ar: 'كولشيسين يعالج التهاباً دون رفع يورات.' },
      { en: 'Correct — thiazide diuretics reduce renal urate excretion elevating blood levels.', ar: 'صحيح — مدرات ثيازيد تقلل إخراج يورات كلوي رافعة مستويات دم.' },
      { en: 'Vitamin C may modestly lower urate levels.', ar: 'فيتامين ج قد يخفض مستويات يورات باعتدال.' },
    ],
  },
  'q-L09-028-08': {
    vignette: { en: 'Rhomboid crystals appear in knee fluid of older patient.', ar: 'بلورات معينية تظهر بسائل ركبة مريضة مسنة.' },
    optionRationales: [
      { en: 'Uric acid crystals cause gout, not pseudogout.', ar: 'بلورات حمض يوريك تسبب نقرساً، لا نقرساً كاذباً.' },
      { en: 'Iron deposition causes haemochromatosis arthropathy instead.', ar: 'ترسب حديد يسبب اعتلال مفصل داء ترسب أصبغة دموية بدلاً.' },
      { en: 'Calcium carbonate is antacid, not pseudogout crystal.', ar: 'كربونات كالسيوم مضاد حموضة، لا بلورة نقرس كاذب.' },
      { en: 'Correct — calcium pyrophosphate crystals cause pseudogout rhomboid weakly birefringent.', ar: 'صحيح — بلورات بيروفوسفات كالسيوم تسبب نقرساً كاذباً معينية ضعيفة انكسار.' },
    ],
  },
  'q-L09-028-09': {
    vignette: { en: 'Hard lumps deform ears and fingers in chronic gout.', ar: 'كتل صلبة تشوه آذاناً وأصابع بنقرس مزمن.' },
    optionRationales: [
      { en: 'Correct — tophi are urate deposits under skin in chronic gout.', ar: 'صحيح — توف ترسبات يورات تحت جلد بنقرس مزمن.' },
      { en: 'Blisters are fluid skin lesions, not urate tophi.', ar: 'فقاعات آفات جلد سائلة، لا توف يورات.' },
      { en: 'Bruises are blood under skin resolving colourfully.', ar: 'كدمات دم تحت جلد تزول ملونة تدريجياً.' },
      { en: 'Fluid cysts lack solid urate crystal deposits.', ar: 'أكياس سائلة تفتقد ترسبات بلورة يورات صلبة.' },
    ],
  },
  'q-L09-028-10': {
    vignette: { en: 'Hot swollen joint with high fever, no gout history.', ar: 'مفصل ساخن متورم بحمى عالية، دون تاريخ نقرس.' },
    optionRationales: [
      { en: 'Starting allopurinol misses septic arthritis destroying joint.', ar: 'بدء ألوبيورينول يفوت التهاب مفصل إنتانياً يدمر مفصلاً.' },
      { en: 'Correct — urgent joint aspiration excludes septic arthritis quickly.', ar: 'صحيح — بزل مفصل عاجل يستبعد التهاباً إنتانياً بسرعة.' },
      { en: 'Ice only delays diagnosis of infected joint.', ar: 'ثلج فقط يؤخر تشخيص مفصل مصاب بعدوى.' },
      { en: 'Discharge abandons potentially septic joint emergency.', ar: 'خروج يتخلى عن طارئ مفصل إنتاني محتمل.' },
    ],
  },
  'q-L09-028-11': {
    vignette: { en: 'A gout patient with kidney disease requests ibuprofen.', ar: 'مريض نقرس بمرض كلى يطلب إيبوبروفين.' },
    optionRationales: [
      { en: 'Giving freely risks renal blood flow deterioration.', ar: 'إعطاء بحرية يخاطر بتدهور تدفق دم كلوي.' },
      { en: 'Doubling amount multiplies kidney gastrointestinal harm.', ar: 'مضاعفة كمية تضاعف ضرر كلى معدة أمعاء.' },
      { en: 'Correct — check prescriber; NSAIDs may harm kidneys in CKD.', ar: 'صحيح — تحقق واصف؛ مضادات التهاب قد تضر كلى بمرض مزمن.' },
      { en: 'Ignoring request misses safer analgesia planning.', ar: 'تجاهل طلب يفوت تخطيط مسكن أكثر أماناً.' },
    ],
  },
  'q-L09-028-12': {
    vignette: { en: 'Allopurinol is stopped once gout symptoms vanish.', ar: 'ألوبيورينول يُوقف عند اختفاء أعراض نقرس.' },
    optionRationales: [
      { en: 'Only for attacks misstates preventive urate lowering purpose.', ar: 'لنوبات فقط يخطئ غرض خفض يورات وقائي.' },
      { en: 'Stopping forever lets urate rise attacks recur.', ar: 'إيقاف للأبد يترك يورات يرتفع نوبات تنتكس.' },
      { en: 'Alcohol with treatment undermines urate control.', ar: 'كحول مع علاج يقوض ضبط يورات.' },
      { en: 'Correct — allopurinol is long-term preventive treatment, not attack-only therapy.', ar: 'صحيح — ألوبيورينول علاج وقائي طويل أمد، لا علاج نوبات فقط.' },
    ],
  },
  // quiz-NV-L09-029 — Back Pain and Spinal Disorders: Assessment and Care
  'q-L09-029-01': {
    vignette: { en: 'Ordinary low back pain presents without red flag features.', ar: 'ألم ظهر سفلي عادي يعرض دون سمات علامة حمراء.' },
    optionRationales: [
      { en: 'Cancer causes minority back pain with systemic features.', ar: 'سرطان يسبب أقلية ألم ظهر بسمات جهازية.' },
      { en: 'Correct — most low back pain is non-specific mechanical, serious pathology rare.', ar: 'صحيح — معظم ألم ظهر سفلي ميكانيكي غير نوعي، مرض خطير نادر.' },
      { en: 'Infection is uncommon cause needing fever risk factors.', ar: 'عدوى سبب غير شائع يحتاج حمى عوامل خطر.' },
      { en: 'Fracture follows trauma or osteoporosis, not most cases.', ar: 'كسر يتبع رضحاً أو هشاشة، لا معظم حالات.' },
    ],
  },
  'q-L09-029-02': {
    vignette: { en: 'Activity advice is given for non-specific back pain.', ar: 'نصيحة نشاط تعطى لألم ظهر غير نوعي.' },
    optionRationales: [
      { en: 'Strict bed rest deconditions and prolongs back pain.', ar: 'راحة سرير صارمة تضعف لياقة وتطيل ألم ظهر.' },
      { en: 'Avoiding walking stiffens spine and weakens muscles.', ar: 'تجنب مشي ييبس عموداً ويضعف عضلات.' },
      { en: 'Correct — staying active speeds recovery from non-specific back pain.', ar: 'صحيح — بقاء نشطاً يسرع تعافي ألم ظهر غير نوعي.' },
      { en: 'Heavy lifting strains injured back tissues further.', ar: 'رفع ثقيل يجهد أنسجة ظهر مصابة أكثر.' },
    ],
  },
  'q-L09-029-03': {
    vignette: { en: 'Manual handling training demonstrates safe lifting technique.', ar: 'تدريب مناولة يدوية يظهر تقنية رفع آمنة.' },
    optionRationales: [
      { en: 'Bending back concentrates load on lumbar discs.', ar: 'ثني ظهر يركز حملاً على أقراص قطنية.' },
      { en: 'Twisting while lifting shears spinal structures dangerously.', ar: 'التواء أثناء رفع يقص هياكل عمودية بخطورة.' },
      { en: 'Lifting alone always ignores team aids assessment.', ar: 'رفع وحيداً دائماً يتجاهل تقييم فريق وسائل.' },
      { en: 'Correct — bending knees keeping load close reduces spinal strain.', ar: 'صحيح — ثني ركب إبقاء حمل قريباً يقلل إجهاد عمود.' },
    ],
  },
  'q-L09-029-04': {
    vignette: { en: 'Shooting pain travels from buttock down one leg.', ar: 'ألم قاذف يسافر من أرداف أسفل ساق واحدة.' },
    optionRationales: [
      { en: 'Correct — sciatica follows sciatic nerve root compression down leg.', ar: 'صحيح — عرق نسا يتبع ضغط جذر عصب وركي أسفل ساق.' },
      { en: 'Arm pain follows cervical roots, not sciatic nerve.', ar: 'ألم ذراع يتبع جذوراً رقبية، لا عصباً وركياً.' },
      { en: 'Chest pain needs cardiac exclusion, not sciatica label.', ar: 'ألم صدر يحتاج استبعاداً قلبياً، لا وصف عرق نسا.' },
      { en: 'Jaw pain suggests dental cardiac or temporomandibular causes.', ar: 'ألم فك يوحي بأسباب أسنان قلب مفصل صدغي فكي.' },
    ],
  },
  'q-L09-029-05': {
    vignette: { en: 'Red flag screening asks about saddle sensation bladder function.', ar: 'مسح علامة حمراء يسأل إحساس سرج وظيفة مثانة.' },
    optionRationales: [
      { en: 'Muscle ache is common mechanical pain feature.', ar: 'وجع عضلة سمة ألم ميكانيكي شائعة.' },
      { en: 'Correct — saddle numbness urinary retention indicate cauda equina surgical emergency.', ar: 'صحيح — خدر سرج احتباس بول يشيران لذيل فرس طارئ جراحي.' },
      { en: 'Stiffness after sitting is benign mechanical pattern.', ar: 'تيبس بعد جلوس نمط ميكانيكي حميد.' },
      { en: 'Mild pain alone lacks neurological red flag significance.', ar: 'ألم خفيف وحده يفتقد أهمية علامة عصبية حمراء.' },
    ],
  },
  'q-L09-029-06': {
    vignette: { en: 'Imaging decisions follow red flag assessment in back pain.', ar: 'قرارات تصوير تتبع تقييم علامة حمراء بألم ظهر.' },
    optionRationales: [
      { en: 'Fever back pain needs imaging for spinal infection.', ar: 'حمى ألم ظهر يحتاج تصويراً لعدوى عمودية.' },
      { en: 'Cancer history raises metastasis concern warranting imaging.', ar: 'تاريخ سرطان يرفع قلق نقائل يستحق تصويراً.' },
      { en: 'Correct — imaging rarely changes non-specific back pain without red flags.', ar: 'صحيح — تصوير نادراً يغير ألم ظهر غير نوعي دون علامات حمراء.' },
      { en: 'Trauma may fracture vertebrae needing imaging assessment.', ar: 'رضح قد يكسر فقرات يحتاج تقييم تصوير.' },
    ],
  },
  'q-L09-029-07': {
    vignette: { en: 'Chronic back pain medicines are reviewed for harm benefit.', ar: 'أدوية ألم ظهر مزمن تُراجع لضرر فائدة.' },
    optionRationales: [
      { en: 'Exercise is recommended core chronic back pain therapy.', ar: 'تمرين علاج ألم ظهر مزمن أساسي موصى.' },
      { en: 'Physiotherapy supports activity strength pain self-management.', ar: 'علاج طبيعي يدعم نشاطاً قوة إدارة ألم ذاتية.' },
      { en: 'Short NSAID course can help selected patients safely.', ar: 'دورة مضاد التهاب قصيرة قد تساعد مرضى مختارين بأمان.' },
      { en: 'Correct — opioids not recommended chronic back pain poor benefit dependence risk.', ar: 'صحيح — أفيونات لا تُوصى ألم ظهر مزمن فائدة ضعيفة خطر اعتماد.' },
    ],
  },
  'q-L09-029-08': {
    vignette: { en: 'Turning technique protects spine after spinal surgery.', ar: 'تقنية تقليب تحمي عموداً بعد جراحة عمودية.' },
    optionRationales: [
      { en: 'Correct — log-rolling keeps spine aligned after spinal surgery.', ar: 'صحيح — تقليب جذع يحافظ محاذاة عمود بعد جراحة عمودية.' },
      { en: 'Twisting stresses operated spinal segments dangerously.', ar: 'التواء يجهد قطاعات عمودية معملية بخطورة.' },
      { en: 'Pulling arms rotates trunk unevenly harming alignment.', ar: 'سحب ذراعين يدير جذعاً بلا تساوٍ مضراً محاذاة.' },
      { en: 'Sitting up fast flexes spine against surgical precautions.', ar: 'جلوس سريع يثني عموداً ضد احتياطات جراحية.' },
    ],
  },
  'q-L09-029-09': {
    vignette: { en: 'Bladder changes are screened during back pain assessment.', ar: 'تغيرات مثانة تُمسح أثناء تقييم ألم ظهر.' },
    optionRationales: [
      { en: 'Frequent drinking explains urine volume, not nerve compression.', ar: 'شرب متكرر يفسر حجم بول، لا ضغط عصب.' },
      { en: 'Correct — retention new incontinence indicate cord root compression needing urgent evaluation.', ar: 'صحيح — احتباس سلس جديد يشيران لضغط حبل جذر يحتاج تقييماً عاجلاً.' },
      { en: 'Mild urgency is common without neurological emergency.', ar: 'إلحاح خفيف شائع دون طارئ عصبي.' },
      { en: 'Normal voiding reassures against cauda equina compression.', ar: 'تبول طبيعي يطمئن ضد ضغط ذيل فرس.' },
    ],
  },
  'q-L09-029-10': {
    vignette: { en: 'Fever back pain recent intravenous drug use converge.', ar: 'حمى ألم ظهر تعاطٍ وريدي حديث تتقارب.' },
    optionRationales: [
      { en: 'Heat pack comforts muscle missing spinal infection.', ar: 'كمادة حرارة تريح عضلة مفوتة عدوى عمودية.' },
      { en: 'Rest advice delays discitis abscess diagnosis dangerously.', ar: 'نصيحة راحة تؤخر تشخيص التهاب قرص خراج بخطورة.' },
      { en: 'Correct — report suspected spinal infection urgently discitis abscess possible.', ar: 'صحيح — أبلغ عدوى عمودية مشتبهة عاجلاً التهاب قرص خراج محتمل.' },
      { en: 'Discharge abandons spinal infection risking paralysis sepsis.', ar: 'خروج يتخلى عن عدوى عمودية تخاطر بشلل إنتان.' },
    ],
  },
  'q-L09-029-11': {
    vignette: { en: 'Bilateral leg weakness inability void follow discectomy surgery.', ar: 'ضعف ساقين عدم تبول يتبعان جراحة استئصال قرص.' },
    optionRationales: [
      { en: 'Analgesia alone masks cauda equina compression progression.', ar: 'مسكن وحده يخفي تقدم ضغط ذيل فرس.' },
      { en: 'Reassurance delays emergency decompression window critically.', ar: 'طمأنينة تؤخر نافذة تخفيف ضغط طارئة حرجياً.' },
      { en: 'Observation risks permanent bladder leg paralysis.', ar: 'مراقبة تخاطر بشلل مثانة ساق دائم.' },
      { en: 'Correct — escalate emergency cauda equina bilateral weakness retention post-discectomy.', ar: 'صحيح — صعد طارئ ذيل فرس ضعف ساقين احتباس بعد استئصال قرص.' },
    ],
  },
  'q-L09-029-12': {
    vignette: { en: 'Teach-back checks back pain self-care and red flags.', ar: 'إعادة تعليم تفحص رعاية ألم ظهر ذاتية علامات حمراء.' },
    optionRationales: [
      { en: 'Correct — keeping moving reporting leg weakness balances activity vigilance.', ar: 'صحيح — استمرار حركة إبلاغ ضعف ساق يوازن نشاطاً يقظة.' },
      { en: 'Resting weeks deconditions prolongs mechanical back pain.', ar: 'راحة أسابيع تضعف لياقة تطيل ألم ظهر ميكانيكياً.' },
      { en: 'Lifting quickly with bent back strains discs.', ar: 'رفع سريع بظهر مثني يجهد أقراصاً قطنية.' },
      { en: 'Ignoring numbness misses nerve compression red flag.', ar: 'تجاهل خدر يفوت علامة ضغط عصب حمراء.' },
    ],
  },
};
