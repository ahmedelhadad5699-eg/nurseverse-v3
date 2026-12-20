/**
 * Phase 90 question depth, batch 90 — quiz-NV-L11-006 (Paediatric Vital Signs: Normal Ranges and Measurement), quiz-NV-L11-007 (Paediatric Health Assessment: History and Physical Examination), quiz-NV-L11-008 (Paediatric Medication Calculations and Safe Administration), quiz-NV-L11-009 (Medication Safety in Children: Weight-Based Dosing and Double Checks), quiz-NV-L11-010 (The Childhood Immunisation Schedule and Vaccine Counselling), quiz-NV-L11-011 (Common Childhood Infections: Recognition and Nursing Care).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH90_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L11-006 — Paediatric Vital Signs: Normal Ranges and Measurement
  'q-L11-006-01': {
    vignette: { en: 'A child with pneumonia is observed closely for early deterioration signs.', ar: 'طفل بالتهاب رئة يلاحظ عن قرب علامات تدهور مبكرة خطيرة محتملة اليوم.' },
    optionRationales: [
      { en: 'Blood pressure is defended by compensation and falls late in children.', ar: 'ضغط دم يدافع تعويض وينخفض متأخراً لدى أطفال مرضى متدهورين سريرياً.' },
      { en: 'Temperature reflects infection or environment, not earliest physiological deterioration reliably.', ar: 'حرارة تعكس عدوى أو بيئة لا تدهوراً فيزيولوجياً أبكر بموثوقية كافية دائماً.' },
      { en: 'Correct — respiratory rate rises earliest as children compensate for hypoxia and distress.', ar: 'صحيح — معدل تنفس يرتفع أبكر مع تعويض أطفال نقص أكسجة وضائقة.' },
      { en: 'Weight changes slowly and never signals acute deterioration in children.', ar: 'وزن يتغير ببطء ولا يشير تدهوراً حاداً أطفال أبداً إطلاقاً تقريباً.' },
    ],
  },
  'q-L11-006-02': {
    vignette: { en: 'Heart rate slows in a hypoxic child despite oxygen being given.', ar: 'معدل قلب يبطئ طفلاً ناقص أكسجة رغم إعطاء أكسجين علاجي مستمر.' },
    optionRationales: [
      { en: 'Athletic fitness bradycardia belongs to adults, not sick hypoxic children.', ar: 'بطء قلب لياقة رياضية ينتمي بالغين لا أطفالاً مرضى ناقصي أكسجة خطيراً.' },
      { en: 'Pain usually raises heart rate through sympathetic stimulation in children.', ar: 'ألم يرفع معدل قلب عادة تحفيزاً ودياً لدى أطفال مرضى متألمين.' },
      { en: 'Sleep slows rate modestly, never as an ominous hypoxic sign.', ar: 'نوم يبطئ معدلاً باعتدال لا علامة نقص أكسجة منذرة خطيرة أبداً.' },
      { en: 'Correct — bradycardia in a child usually means hypoxia and impending arrest.', ar: 'صحيح — بطء قلب طفل يعني عادة نقص أكسجة وتوقفاً وشيكاً خطيراً جداً.' },
    ],
  },
  'q-L11-006-03': {
    vignette: { en: 'Compensated shock hides behind normal pressure in a septic child.', ar: 'صدمة معوضة تختبئ خلف ضغط طبيعي طفل إنتاني مريض خطيراً اليوم.' },
    optionRationales: [
      { en: 'Correct — hypotension is a late sign because children compensate until sudden collapse.', ar: 'صحيح — انخفاض ضغط علامة متأخرة لأن أطفالاً يعوضون حتى انهيار مفاجئ.' },
      { en: 'First signs are tachycardia and poor perfusion, not falling pressure.', ar: 'علامات أولى تسرع قلب وضعف تروية لا انخفاض ضغط دم طفل.' },
      { en: 'Hypotension matters greatly; it marks decompensated shock needing immediate resuscitation.', ar: 'انخفاض ضغط يهم كثيراً ويعلم صدمة غير معوضة تحتاج إنعاشاً فورياً.' },
      { en: 'Low pressure in shock is pathological, never a normal finding.', ar: 'ضغط منخفض بصدمة مرضي لا موجود طبيعي أبداً لدى طفل مريض.' },
    ],
  },
  'q-L11-006-04': {
    vignette: { en: 'An infant breathes irregularly with pauses between bursts of breaths.', ar: 'رضيع يتنفس بغير انتظام بتوقفات بين دفعات أنفاس سريعة قصيرة متكررة اليوم.' },
    optionRationales: [
      { en: 'Five seconds misses pauses and bursts, giving a meaningless rate.', ar: 'خمس ثوانٍ تفوت توقفات ودفعات معطية معدلاً بلا معنى سريرياً دقيقاً.' },
      { en: 'Correct — count infant respirations for a full minute because breathing is irregular.', ar: 'صحيح — عد أنفاس رضيع دقيقة كاملة لأن تنفساً غير منتظم طبيعياً.' },
      { en: 'Fifteen seconds multiplied magnifies error from periodic breathing patterns greatly.', ar: 'خمس عشرة ثانية مضروبة تضخم خطأ أنماط تنفس دوري كثيراً جداً سريرياً.' },
      { en: 'Ten seconds is too short to capture infant breathing variability.', ar: 'عشر ثوانٍ قصيرة جداً التقاط تباين تنفس رضيع صغير نامٍ بدقة.' },
    ],
  },
  'q-L11-006-05': {
    vignette: { en: 'Cuff size selection affects accuracy of paediatric blood pressure readings.', ar: 'اختيار مقاس كفة يؤثر دقة قراءات ضغط دم أطفال صغار مرضى.' },
    optionRationales: [
      { en: 'Too narrow a bladder falsely raises the measured pressure reading.', ar: 'مثانة ضيقة جداً ترفع قراءة ضغط مقاسة زيفاً لدى طفل مريض.' },
      { en: 'Covering arm and forearm overshoots and distorts pressure transmission badly.', ar: 'تغطية ذراع وساعد تتجاوز وتشوه انتقال ضغط بشكل سيئ جداً سريرياً.' },
      { en: 'Correct — cuff bladder should cover about two thirds of the upper arm.', ar: 'صحيح — مثانة كفة يجب تغطي نحو ثلثي ذراع علوية طفل مريض.' },
      { en: 'Wrist measurement is unreliable for routine paediatric blood pressure assessment.', ar: 'قياس معصم غير موثوق تقييم ضغط دم أطفال روتيني بعيادة محلية.' },
    ],
  },
  'q-L11-006-06': {
    vignette: { en: 'Age-based formulas estimate acceptable systolic pressure limits in young children.', ar: 'صيغ قائمة عمر تقدر حدود ضغط انقباضي مقبولة أطفال صغار مرضى.' },
    optionRationales: [
      { en: 'That value is well below the expected lower limit here.', ar: 'قيمة تلك أقل بكثير حد أدنى متوقع هنا طفل ست سنوات.' },
      { en: 'That value sits above the calculated lower limit of normal.', ar: 'قيمة تلك تجلس فوق حد أدنى محسوب طبيعي ضغط انقباضي طفل.' },
      { en: 'That value resembles adult pressure, not a young child limit.', ar: 'قيمة تلك تشبه ضغط بالغ لا حد طفل صغير نامٍ مريض.' },
      { en: 'Correct — seventy plus twice the age gives the lower systolic limit.', ar: 'صحيح — سبعون زائد ضعف عمر يعطي حداً انقباضياً أدنى طفل صغير.' },
    ],
  },
  'q-L11-006-07': {
    vignette: { en: 'Resting heart rate falls gradually as children grow toward adulthood.', ar: 'معدل قلب راحة ينخفض تدريجياً مع نمو أطفال نحو بلوغ راشد.' },
    optionRationales: [
      { en: 'Correct — school-age resting heart rate is roughly seventy to one hundred ten.', ar: 'صحيح — معدل قلب راحة عمر مدرسة نحو سبعين لمئة وعشرة تقريباً.' },
      { en: 'That range suggests bradycardia or athletic adults, not school children.', ar: 'نطاق ذلك يشير بطء قلب أو بالغين رياضيين لا أطفال مدرسة.' },
      { en: 'That range fits young infants, whose hearts beat much faster.', ar: 'نطاق ذلك يناسب رضّعاً صغاراً قلوبهم تنبض أسرع بكثير عمر مدرسة.' },
      { en: 'That rate would be pathological tachycardia needing urgent assessment immediately.', ar: 'معدل ذلك تسرع قلب مرضي يحتاج تقييماً عاجلاً فورياً لدى طفل.' },
    ],
  },
  'q-L11-006-08': {
    vignette: { en: 'Temperature measurement must be safe and gentle in newborn babies.', ar: 'قياس حرارة يجب يكون آمناً ولطيفاً مواليد جدد صغار حساسين جداً اليوم.' },
    optionRationales: [
      { en: 'Oral measurement is impossible and unsafe in a newborn baby.', ar: 'قياس فموي مستحيل وغير آمن مولود جديد صغير حساس جداً إطلاقاً.' },
      { en: 'Correct — axillary temperature is the safe standard route in newborns.', ar: 'صحيح — حرارة إبطية طريق قياسي آمن مواليد جدد صغار حساسين عادة.' },
      { en: 'Rigid rectal probes risk perforation of the delicate newborn rectum.', ar: 'مجسات مستقيمية صلبة تخاطر ثقب مستقيم مولود رقيق حساس خطيراً جداً.' },
      { en: 'Tympanic readings are unreliable in tiny newborn ear canals generally.', ar: 'قراءات طبلية غير موثوقة قنوات أذن مولود صغيرة عموماً بعيادات أطفال.' },
    ],
  },
  'q-L11-006-09': {
    vignette: { en: 'Perfusion signs reveal shock before blood pressure finally falls down.', ar: 'علامات تروية تكشف صدمة قبل انخفاض ضغط دم أخيراً لدى طفل.' },
    optionRationales: [
      { en: 'Warm dry skin with slow rate does not describe shock.', ar: 'جلد دافئ جاف بمعدل بطيء لا يصف صدمة طفل مريض خطيراً.' },
      { en: 'Normal perfusion and urine output argue against shock being present.', ar: 'تروية وإخراج بول طبيعيان يحاججان ضد وجود صدمة لدى طفل مريض.' },
      { en: 'Correct — tachycardia, cool mottled skin and delayed refill mean compensated shock.', ar: 'صحيح — تسرع قلب وجلد بارد مبقع وعودة متأخرة تعني صدمة معوضة.' },
      { en: 'Hypertension with flushing points away from hypovolaemic or septic shock.', ar: 'ارتفاع ضغط باحمرار يشير بعيداً صدمة نقص حجم أو إنتانية خطيرة.' },
    ],
  },
  'q-L11-006-10': {
    vignette: { en: 'Fast breathing with grunting and recession alarms the ward nurse.', ar: 'تنفس سريع بأنين وانكماش ينذر ممرضة جناح أطفال مزدحم اليوم صباحاً.' },
    optionRationales: [
      { en: 'Waiting an hour risks respiratory failure in a distressed infant.', ar: 'انتظار ساعة يخاطر فشلاً تنفسياً رضيعاً مضطرباً مريضاً خطيراً جداً الآن فوراً.' },
      { en: 'Oral fluids risk aspiration when breathing is severely laboured already.', ar: 'سوائل فموية تخاطر استنشاقاً عندما تنفس مجهد بشدة أصلاً لدى رضيع.' },
      { en: 'Reassurance alone abandons an infant showing clear respiratory distress signs.', ar: 'طمأنة وحدها تهجر رضيعاً يظهر علامات ضائقة تنفسية واضحة خطيرة جداً الآن.' },
      { en: 'Correct — escalate immediately for respiratory support; these signs precede respiratory failure.', ar: 'صحيح — صعّد فوراً دعماً تنفسياً فعلامات هذه تسبق فشلاً تنفسياً وشيكاً خطيراً.' },
    ],
  },
  'q-L11-006-11': {
    vignette: { en: 'Crying and wrong cuff size both distort blood pressure readings.', ar: 'بكاء ومقاس كفة خاطئ كلاهما يشوهان قراءات ضغط دم طفل صغير.' },
    optionRationales: [
      { en: 'Correct — calm the child first, then measure with the correct cuff.', ar: 'صحيح — هدئ طفلاً أولاً ثم قس كفة صحيحة مقاس مناسباً دقيقاً.' },
      { en: 'Crying raises pressure and a small cuff falsely raises it.', ar: 'بكاء يرفع ضغطاً وكفة صغيرة ترفعه زيفاً أكثر لدى طفل صغير.' },
      { en: 'Skipping measurement loses information that may guide urgent treatment decisions.', ar: 'تخطي قياس يفقد معلومات قد توجه قرارات علاج عاجل طفل مريض.' },
      { en: 'Adult cuffs on small arms give falsely low pressure readings.', ar: 'كفات بالغين أذرعاً صغيرة تعطي قراءات ضغط منخفضة زيفاً غير دقيقة.' },
    ],
  },
  'q-L11-006-12': {
    vignette: { en: 'Gastroenteritis losses progress from thirst to poor perfusion and lethargy.', ar: 'خسائر التهاب معدة أمعاء تتقدم عطشاً تروية ضعيفة وخمولاً خطيراً متزايداً بسرعة.' },
    optionRationales: [
      { en: 'One loose stool alone rarely signals dangerous dehydration in children.', ar: 'براز رخو واحد وحده نادراً يشير جفافاً خطيراً لدى أطفال صغار مرضى.' },
      { en: 'Correct — delayed capillary refill with lethargy suggests decompensated shock needing escalation.', ar: 'صحيح — عودة شعيرية متأخرة بخمول تشير صدمة غير معوضة تحتاج تصعيداً.' },
      { en: 'Mild thirst is early dehydration, managed with oral rehydration fluids.', ar: 'عطش خفيف جفاف مبكر يدار سوائل إماهة فموية مناسبة طفل مريض.' },
      { en: 'That temperature is near normal and not an emergency alone.', ar: 'حرارة تلك قرب طبيعية وليست طارئاً وحدها لدى طفل صغير مريض.' },
    ],
  },
  // quiz-NV-L11-007 — Paediatric Health Assessment: History and Physical Examination
  'q-L11-007-01': {
    vignette: { en: 'A young child cannot describe symptoms, timing or past illnesses.', ar: 'طفل صغير لا يصف أعراضاً أو توقيتاً أو أمراضاً ماضية بدقة.' },
    optionRationales: [
      { en: 'Young children alone cannot give reliable detailed clinical histories yet.', ar: 'أطفال صغار وحدهم لا يعطون تواريخ سريرية مفصلة موثوقة بعد إطلاقاً.' },
      { en: 'School nurses add context but rarely hold the full history.', ar: 'ممرضات مدرسة يضفن سياقاً لكن نادراً يحملن تاريخاً كاملاً طفل مريض.' },
      { en: 'Old notes miss the current illness story and recent changes.', ar: 'ملاحظات قديمة تفوت قصة مرض حالي وتغيرات حديثة طفل صغير مريض.' },
      { en: 'Correct — parent or carer usually supplies the paediatric history details.', ar: 'صحيح — والد أو مقدم رعاية يزود عادة تفاصيل تاريخ أطفال سريري.' },
    ],
  },
  'q-L11-007-02': {
    vignette: { en: 'Examination order protects cooperation and accuracy in young children greatly.', ar: 'ترتيب فحص يحمي تعاوناً ودقة لدى أطفال صغار بشكل كبير مهم.' },
    optionRationales: [
      { en: 'Correct — inspect, auscultate and percuss first, leaving palpation until last.', ar: 'صحيح — افحص بصرياً واصغِ واقرع أولاً تاركاً جساً حتى أخيراً تماماً.' },
      { en: 'Palpating first provokes crying that ruins later auscultation findings completely.', ar: 'جس أولاً يثير بكاء يدمر موجودات إصغاء لاحقة كلياً لدى طفل صغير.' },
      { en: 'Palpation before auscultation upsets the child and distorts heart sounds.', ar: 'جس قبل إصغاء يزعج طفلاً ويشوه أصوات قلب مسموعة بسماعة طبية.' },
      { en: 'Starting with pain destroys trust for the whole examination afterwards.', ar: 'بدء بألم يدمر ثقة فحص كامل بعدها لدى طفل صغير خائف.' },
    ],
  },
  'q-L11-007-03': {
    vignette: { en: 'The fontanelle bulges outward in a febrile, irritable young infant.', ar: 'يافوخ ينتفخ خارجاً رضيعاً صغيراً محموماً متهيجاً مريضاً خطيراً اليوم بعيادة أطفال.' },
    optionRationales: [
      { en: 'Dehydration sinks the fontanelle inward, the opposite physical sign entirely.', ar: 'جفاف يغور يافوخاً داخلاً علامة جسدية معاكسة كلياً لدى رضيع صغير مريض.' },
      { en: 'Correct — bulging fontanelle suggests raised intracranial pressure needing urgent assessment.', ar: 'صحيح — يافوخ منتفخ يشير ضغطاً داخل جمجمة مرتفعاً يحتاج تقييماً عاجلاً.' },
      { en: 'Tense bulging is pathological, never a normal infant variation finding.', ar: 'انتفاخ متوتر مرضي لا تباين رضيع طبيعي أبداً بأي فحص سريري.' },
      { en: 'Malnutrition wastes tissues but does not bulge the fontanelle outward.', ar: 'سوء تغذية يهزل أنسجة لكن لا ينتفخ يافوخاً خارجاً لدى رضيع.' },
    ],
  },
  'q-L11-007-04': {
    vignette: { en: 'Some examination steps guarantee crying and end further cooperation immediately.', ar: 'خطوات فحص بعضها تضمن بكاء وتنهي تعاوناً إضافياً فوراً لدى طفل.' },
    optionRationales: [
      { en: 'Auscultation needs quiet, so it comes early before distressing steps.', ar: 'إصغاء يحتاج هدوءاً لذا يأتي مبكراً قبل خطوات مزعجة طفل صغير خائف.' },
      { en: 'Watching gait is painless observation done while the child plays.', ar: 'مشاهدة مشية ملاحظة غير مؤلمة تفعل بينما طفل يلعب بحرية طبيعية.' },
      { en: 'Correct — throat examination provokes gagging and crying, so it comes last.', ar: 'صحيح — فحص حلق يثير تقيؤاً وبكاء لذا يأتي أخيراً بفحص طفل.' },
      { en: 'Abdominal palpation is gentle compared with forcing the mouth open.', ar: 'جس بطن لطيف مقارنة إجبار فم مفتوحاً طفلاً صغيراً خائفاً باكياً.' },
    ],
  },
  'q-L11-007-05': {
    vignette: { en: 'Warmth and parental closeness settle infants for accurate clinical examination.', ar: 'دفء وقرب والدي يهدئان رضّعاً فحصاً سريرياً دقيقاً موثوقاً بعيادة أطفال محلية.' },
    optionRationales: [
      { en: 'Cold couches distress infants and distort heart and respiratory rates.', ar: 'أرائك باردة تزعج رضّعاً وتشوه معدلات قلب وتنفس مقاسة سريرياً بدقة.' },
      { en: 'Restraint by many staff traumatises and ruins examination accuracy completely.', ar: 'تقييد طاقم كثير يصدم ويدمر دقة فحص كلياً لدى رضيع صغير.' },
      { en: 'Fasting infants become irritable and hypoglycaemic without improving examination findings.', ar: 'رضّع صائمون يصبحون متهيجين وناقصي سكر دون تحسين موجودات فحص سريري.' },
      { en: 'Correct — examine infants warm and settled on the carer lap.', ar: 'صحيح — افحص رضّعاً دافئين مستقرين حضن مقدم رعاية مقرب محب.' },
    ],
  },
  'q-L11-007-06': {
    vignette: { en: 'Newborn examination distinguishes normal findings from pathological warning signs carefully.', ar: 'فحص مولود يميز موجودات طبيعية علامات تحذير مرضية بعناية دقيقة جداً.' },
    optionRationales: [
      { en: 'Correct — a soft flat anterior fontanelle is normal in newborns.', ar: 'صحيح — يافوخ أمامي لين مسطح طبيعي مواليد جدد أصحاء عادة.' },
      { en: 'Tense bulging suggests raised intracranial pressure, a pathological newborn sign.', ar: 'انتفاخ متوتر يشير ضغطاً داخل جمجمة مرتفعاً علامة مولود مرضية خطيرة.' },
      { en: 'Sunken fontanelle with dry mucosa indicates dehydration needing prompt treatment.', ar: 'يافوخ غائر بمخاطية جافة يشير جفافاً يحتاج علاجاً سريعاً مناسباً عاجلاً.' },
      { en: 'Absent Moro reflex suggests neurological depression or injury in newborns.', ar: 'غياب منعكس مورو يشير اكتئاباً عصبياً أو إصابة مواليد جدد خطيرة.' },
    ],
  },
  'q-L11-007-07': {
    vignette: { en: 'Preschool fears shrink when procedures are explained through play first.', ar: 'مخاوف ما قبل مدرسة تتقلص عندما إجراءات تشرح لعباً أولاً بلطف.' },
    optionRationales: [
      { en: 'Threatening punishment destroys trust and increases fear and resistance greatly.', ar: 'تهديد عقاب يدمر ثقة ويزيد خوفاً ومقاومة كثيراً لدى طفل صغير.' },
      { en: 'Correct — simple honest explanation with play improves preschool cooperation during assessment.', ar: 'صحيح — شرح بسيط صادق بلعب يحسن تعاون ما قبل مدرسة تقييماً.' },
      { en: 'Silence about procedures lets imagination invent worse fears than reality.', ar: 'صمت إجراءات يتيح خيالاً يخترع مخاوف أسوأ واقعاً لدى طفل صغير.' },
      { en: 'Examining without speaking feels frightening and disrespectful to preschool children.', ar: 'فحص دون كلام يبدو مخيفاً وغير محترم أطفال ما قبل مدرسة.' },
    ],
  },
  'q-L11-007-08': {
    vignette: { en: 'One arm fails to move during the newborn startle reflex.', ar: 'ذراع واحدة تفشل تحركاً أثناء منعكس إجفال مولود جديد صغير حساس.' },
    optionRationales: [
      { en: 'Asymmetry is abnormal and always deserves explanation in newborn examination.', ar: 'عدم تناظر شاذ ويستحق تفسيراً دائماً فحص مولود جديد سريري دقيق.' },
      { en: 'Dehydration affects fontanelle and mucosa, not one-sided reflex movement patterns.', ar: 'جفاف يؤثر يافوخاً ومخاطية لا أنماط حركة منعكس جانب واحد أبداً.' },
      { en: 'Correct — asymmetric Moro suggests brachial plexus injury or clavicle fracture.', ar: 'صحيح — مورو غير متناظر يشير إصابة ضفيرة عضدية أو كسر ترقوة.' },
      { en: 'Sepsis depresses reflexes generally, not one arm in isolation.', ar: 'إنتان يكتئب منعكسات عموماً لا ذراعاً واحدة بمعزل عن بقية جسم.' },
    ],
  },
  'q-L11-007-09': {
    vignette: { en: 'Tiny purple spots fail to fade under gentle glass pressure.', ar: 'بقع أرجوانية صغيرة تفشل تلاشياً تحت ضغط زجاج لطيف بجلد طفل.' },
    optionRationales: [
      { en: 'Reassurance alone could miss meningococcal sepsis progressing within hours dangerously.', ar: 'طمأنة وحدها قد تفوت إنتان مكورات سحائية يتقدم خلال ساعات خطيراً جداً.' },
      { en: 'Delayed review wastes time when serious infection may be advancing.', ar: 'مراجعة مؤجلة تهدر وقتاً عندما عدوى خطيرة قد تتقدم بسرعة كبيرة.' },
      { en: 'Topical cream treats skin surface, not bloodstream infection or coagulopathy.', ar: 'كريم موضعي يعالج سطح جلد لا عدوى مجرى دم أو اعتلال تخثر.' },
      { en: 'Correct — non-blanching petechiae need urgent assessment for infection or bleeding disorder.', ar: 'صحيح — حبرات غير مبيضة تحتاج تقييماً عاجلاً عدوى أو اضطراب نزيف خطير.' },
    ],
  },
  'q-L11-007-10': {
    vignette: { en: 'Unusual quietness and floppiness replace normal infant alertness and tone.', ar: 'هدوء وارتخاء غير معتادين يستبدلان يقظة وتوتر رضيع طبيعيين صحيين نشطين.' },
    optionRationales: [
      { en: 'Correct — treat as emergency and assess airway, breathing and circulation first.', ar: 'صحيح — عالج طارئاً وقيّم مجرى هواء وتنفساً ودورة دم أولاً فوراً.' },
      { en: 'Full history first delays resuscitation of a possibly shocked infant.', ar: 'تاريخ كامل أولاً يؤخر إنعاش رضيع مصدوم محتملاً خطيراً جداً الآن فوراً.' },
      { en: 'Waiting an hour risks arrest in an unresponsive floppy infant.', ar: 'انتظار ساعة يخاطر توقفاً رضيعاً مرتخياً غير مستجيب مريضاً خطيراً جداً الآن.' },
      { en: 'Oral fluids risk aspiration when consciousness and swallowing are impaired.', ar: 'سوائل فموية تخاطر استنشاقاً عندما وعي وبلع ضعيفان لدى رضيع مريض.' },
    ],
  },
  'q-L11-007-11': {
    vignette: { en: 'Injury pattern and explanation given do not match each other.', ar: 'نمط إصابة وتفسير معطى لا يتطابقان بعضهما بعضاً بفحص طفل صغير.' },
    optionRationales: [
      { en: 'Accepting implausible explanations returns the child to possible ongoing harm.', ar: 'قبول تفسيرات غير معقولة يعيد طفلاً أذى مستمر محتملاً خطيراً جداً بالمنزل.' },
      { en: 'Correct — follow safeguarding procedures and document the account objectively and accurately.', ar: 'صحيح — اتبع إجراءات حماية ووثق رواية بموضوعية ودقة كاملة دائماً بأمانة.' },
      { en: 'Toddlers cannot explain mechanisms reliably or protect themselves from harm.', ar: 'أطفال صغار لا يفسرون آليات بموثوقية أو يحمون أنفسهم أذى محتملاً.' },
      { en: 'Calm parents can still harm; demeanour never excludes safeguarding concerns.', ar: 'والدون هادئون قد يؤذون وتصرف لا يستبعد مخاوف حماية أبداً إطلاقاً.' },
    ],
  },
  'q-L11-007-12': {
    vignette: { en: 'Natural behaviour during play reveals development, breathing and interaction quality.', ar: 'سلوك طبيعي أثناء لعب يكشف تطوراً وتنفساً وجودة تفاعل طفل صغير.' },
    optionRationales: [
      { en: 'Parental summary alone misses signs only direct observation can reveal.', ar: 'ملخص والدي وحده يفوت علامات ملاحظة مباشرة فقط تكشفها سريرياً بدقة.' },
      { en: 'Single-system examination misses multisystem disease and developmental red flags together.', ar: 'فحص نظام واحد يفوت مرضاً متعدد أنظمة وعلامات تطورية حمراء معاً.' },
      { en: 'Correct — observing play and interaction throughout gives the most reliable assessment.', ar: 'صحيح — ملاحظة لعب وتفاعل طوال زيارة تعطي تقييماً أكثر موثوقية.' },
      { en: 'Skipping growth plotting misses failure to thrive and chronic disease.', ar: 'تخطي رسم نمو يفوت فشل نمو ومرضاً مزمناً طفل صغير نامٍ.' },
    ],
  },
  // quiz-NV-L11-008 — Paediatric Medication Calculations and Safe Administration
  'q-L11-008-01': {
    vignette: { en: 'Children vary enormously in size, so dosing needs an individual basis.', ar: 'أطفال يختلفون حجماً هائلاً لذا جرعات تحتاج أساساً فردياً آمناً دقيقاً محسوباً.' },
    optionRationales: [
      { en: 'Correct — most paediatric doses are calculated from body weight in kilograms.', ar: 'صحيح — معظم جرعات أطفال تحسب وزن جسم بكيلوغرامات دقيقة آمنة فردياً.' },
      { en: 'Age alone ignores wide weight variation between same-age children entirely.', ar: 'عمر وحده يتجاهل تباين وزن واسعاً أطفال عمر نفسه كلياً تماماً تقريباً.' },
      { en: 'Halving adult doses overdoses small children and underdoses larger ones.', ar: 'تنصيف جرعات بالغين يفرط جرعة أطفال صغار وينقص أكبر منهم سناً.' },
      { en: 'Height alone does not determine drug distribution or clearance needs.', ar: 'طول وحده لا يحدد توزيع دواء أو احتياجات تصفية جسم طفل.' },
    ],
  },
  'q-L11-008-02': {
    vignette: { en: 'A calculated amount exceeds what any adult would ever receive.', ar: 'كمية محسوبة تتجاوز ما أي بالغ يتلقاه أبداً بوصفة طبية عادية.' },
    optionRationales: [
      { en: 'Giving it risks severe toxicity from an obvious calculation error.', ar: 'إعطاؤها يخاطر سمية شديدة خطأ حساب واضح خطير طفل صغير مريض.' },
      { en: 'Correct — treat exceeding the adult maximum as a stop signal and check.', ar: 'صحيح — عالج تجاوز حد بالغ أقصى إشارة توقف وافحص حساباً دقيقاً.' },
      { en: 'Rounding up increases an already excessive calculated amount even further.', ar: 'تقريب لأعلى يزيد كمية محسوبة مفرطة أصلاً أكثر خطورة طفل صغير.' },
      { en: 'Doubling compounds the error into a potentially lethal overdose amount.', ar: 'مضاعفة تضاعف خطأ جرعة زائدة قاتلة محتملة طفل صغير مريض جداً.' },
    ],
  },
  'q-L11-008-03': {
    vignette: { en: 'Accurate small volumes matter greatly when dosing young children safely.', ar: 'حجوم صغيرة دقيقة تهم كثيراً جرعات أطفال صغار بأمان سريري كافٍ.' },
    optionRationales: [
      { en: 'Kitchen teaspoons vary widely and cause significant dosing errors frequently.', ar: 'ملاعق شاي مطبخ تختلف واسعاً وتسبب أخطاء جرعة كبيرة متكررة خطيرة.' },
      { en: 'Dessert spoons are even less standardised than teaspoons for medicines.', ar: 'ملاعق حلوى أقل قياسية ملاعق شاي أدوية أطفال صغار مرضى إطلاقاً.' },
      { en: 'Correct — an oral syringe measures liquid medicine volumes most accurately and safely.', ar: 'صحيح — محقنة فموية تقيس حجوم دواء سائل أدق وأأمن شكل ممكن.' },
      { en: 'Cups cannot measure small paediatric volumes with acceptable accuracy whatsoever.', ar: 'أكواب لا تقيس حجوم أطفال صغيرة بدقة مقبولة إطلاقاً بأي شكل.' },
    ],
  },
  'q-L11-008-04': {
    vignette: { en: 'Weight-based calculation multiplies the child weight by the ordered amount.', ar: 'حساب قائم وزن يضرب وزن طفل كمية موصوفة لكل كيلوغرام جسم.' },
    optionRationales: [
      { en: 'Adding weight and ordered amount instead of multiplying underdoses badly.', ar: 'جمع وزن وكمية موصوفة بدل ضرب ينقص جرعة بشكل سيئ خطير.' },
      { en: 'Misplaced decimals shrink the result into a useless tiny amount.', ar: 'فواصل عشرية خاطئة تقلص نتيجة كمية ضئيلة عديمة فائدة علاجية طفل.' },
      { en: 'Tenfold excess signals a decimal error endangering the child seriously.', ar: 'زيادة عشرة أضعاف تشير خطأ عشرياً يعرض طفلاً خطراً خطيراً جداً.' },
      { en: 'Correct — multiplying weight by the per-kilogram order gives the total amount.', ar: 'صحيح — ضرب وزن أمر لكل كيلوغرام يعطي كمية كلية صحيحة آمنة.' },
    ],
  },
  'q-L11-008-05': {
    vignette: { en: 'Stock strength conversion turns a prescribed amount into measurable volume.', ar: 'تحويل قوة مخزون يحول كمية موصوفة حجماً قابل قياس محقنة فموية دقيقة.' },
    optionRationales: [
      { en: 'Correct — dose divided by stock strength, times stock volume, gives volume.', ar: 'صحيح — جرعة مقسومة قوة مخزون مضروبة حجم مخزون تعطي حجماً صحيحاً.' },
      { en: 'Halving the correct volume underdoses the child by half exactly.', ar: 'تنصيف حجم صحيح ينقص جرعة طفل نصفاً بالضبط علاجاً غير كافٍ.' },
      { en: 'Doubling the correct volume doubles drug exposure and toxicity risk.', ar: 'مضاعفة حجم صحيح تضاعف تعرض دواء وخطر سمية طفل صغير مريض.' },
      { en: 'Tenfold too little volume delivers almost no therapeutic drug effect.', ar: 'حجم أقل عشرة أضعاف يوصل أثر دواء علاجي شبه معدوم طفلاً.' },
    ],
  },
  'q-L11-008-06': {
    vignette: { en: 'Infant muscle masses differ greatly from adult injection site anatomy.', ar: 'كتل عضلات رضيع تختلف كثيراً تشريح مواقع حقن بالغين راشدين ناضجين.' },
    optionRationales: [
      { en: 'Deltoid muscle is too small in infants for intramuscular injections.', ar: 'عضلة دالية صغيرة جداً رضّعاً حقناً عضلياً آمناً كافياً عادة إطلاقاً.' },
      { en: 'Correct — vastus lateralis is the preferred intramuscular site in infants.', ar: 'صحيح — متسعة وحشية موقع عضلي مفضل رضّعاً صغاراً آمناً واسعاً نسبياً.' },
      { en: 'Dorsogluteal site risks sciatic nerve injury in small infants badly.', ar: 'موقع ألوي ظهري يخاطر إصابة عصب وركي رضّعاً صغاراً بشكل سيئ.' },
      { en: 'Ventrogluteal landmarks are difficult and muscle small in young infants.', ar: 'معالم ألوية بطنية صعبة وعضلة صغيرة رضّعاً صغاراً نامين حديثي ولادة.' },
    ],
  },
  'q-L11-008-07': {
    vignette: { en: 'Ear canal angle changes as children grow from infancy onward.', ar: 'زاوية قناة أذن تتغير مع نمو أطفال رضاعة فصاعداً تدريجياً طبيعياً.' },
    optionRationales: [
      { en: 'Up and back suits older children and adults, not infants.', ar: 'لأعلى وخلف يناسب أطفالاً أكبر وبالغين لا رضّعاً صغاراً نامين إطلاقاً.' },
      { en: 'Straight out fails to straighten the infant ear canal adequately.', ar: 'مستقيم خارجاً يفشل تقويم قناة أذن رضيع كفاية قطرات أذن علاجية.' },
      { en: 'Correct — pull the pinna down and back in a one-year-old.', ar: 'صحيح — اسحب صيوان أذن لأسفل وخلف طفل سنة واحدة عمراً.' },
      { en: 'No positioning leaves drops pooling outside the ear canal opening.', ar: 'غياب وضع يترك قطرات تتجمع خارج فتحة قناة أذن طفل صغير.' },
    ],
  },
  'q-L11-008-08': {
    vignette: { en: 'Narrow therapeutic windows demand blood level monitoring during treatment courses.', ar: 'نوافذ علاجية ضيقة تتطلب مراقبة مستوى دم أثناء دورات علاج دوائي.' },
    optionRationales: [
      { en: 'Paracetamol levels are checked in overdose, not routine therapeutic monitoring.', ar: 'مستويات باراسيتامول تفحص جرعة زائدة لا مراقبة علاجية روتينية منتظمة عادة.' },
      { en: 'Salbutamol effect is judged clinically by breathing, not blood levels.', ar: 'أثر سالبوتامول يحكم سريرياً تنفساً لا مستويات دم مخبرية روتينية منتظمة.' },
      { en: 'Cetirizine has a wide safety margin needing no level monitoring.', ar: 'سيتيريزين هامش سلامة واسع لا يحتاج مراقبة مستوى دم علاجي روتينياً.' },
      { en: 'Correct — gentamicin requires therapeutic drug monitoring to prevent kidney and ear toxicity.', ar: 'صحيح — جنتاميسين يتطلب مراقبة دواء علاجية منع سمية كلى وأذن خطيرة.' },
    ],
  },
  'q-L11-008-09': {
    vignette: { en: 'Wrong-patient errors remain preventable with disciplined identification checks every time.', ar: 'أخطاء مريض خاطئ تبقى قابلة منع فحوص تعريف منضبطة كل مرة دائماً.' },
    optionRationales: [
      { en: 'Correct — check two patient identifiers before every single medicine administration.', ar: 'صحيح — افحص معرفي مريض اثنين قبل كل إعطاء دواء مفرد دائماً.' },
      { en: 'Admission checks do not protect later doses given days afterwards.', ar: 'فحوص قبول لا تحمي جرعات لاحقة معطاة أياماً بعدها جناح أطفال.' },
      { en: 'Oral medicines harm wrong patients too, not only intravenous drugs.', ar: 'أدوية فموية تؤذي مرضى خاطئين أيضاً لا أدوية وريدية فقط إطلاقاً.' },
      { en: 'Identification matters every shift, not only during night-time medicine rounds.', ar: 'تعريف يهم كل وردية لا جولات دواء ليلية فقط أبداً إطلاقاً.' },
    ],
  },
  'q-L11-008-10': {
    vignette: { en: 'Prescribed amount exceeds the safe weight-based range for this infant.', ar: 'كمية موصوفة تتجاوز نطاقاً آمناً قائم وزن رضيع صغير مريض هذا.' },
    optionRationales: [
      { en: 'Giving an excessive amount risks liver injury in a small infant.', ar: 'إعطاء كمية مفرطة يخاطر إصابة كبد رضيع صغير حساس خطيراً جداً.' },
      { en: 'Correct — withhold the dose and query the prescriber about the excess.', ar: 'صحيح — احجب جرعة واستفسر واصفاً زيادة محسوبة وزن رضيع صغير مريض.' },
      { en: 'Halving prescribed amounts without authority still guesses at safe dosing.', ar: 'تنصيف كميات موصوفة دون صلاحية ما زال تخمين جرعة آمنة خطيراً.' },
      { en: 'Changing route does not fix an excessive total amount prescribed.', ar: 'تغيير طريق لا يصلح كمية كلية مفرطة موصوفة رضيعاً صغيراً مريضاً.' },
    ],
  },
  'q-L11-008-11': {
    vignette: { en: 'Unit conversion errors cause large paediatric dosing mistakes when missed.', ar: 'أخطاء تحويل وحدات تسبب أخطاء جرعة أطفال كبيرة عند إغفالها سريرياً.' },
    optionRationales: [
      { en: 'Treating pounds as kilograms more than doubles the dosing weight.', ar: 'معاملة أرطال كيلوغرامات تضاعف وزن جرعة أكثر مرتين خطيراً جداً طفلاً.' },
      { en: 'Multiplying instead of dividing inflates weight fourfold beyond reality dangerously.', ar: 'ضرب بدل قسمة ينفخ وزناً أربعة أضعاف واقع خطيراً جداً طفلاً.' },
      { en: 'Correct — dividing pounds by about two point two gives kilograms.', ar: 'صحيح — قسمة أرطال نحو اثنين فاصلة اثنين تعطي كيلوغرامات صحيحة آمنة.' },
      { en: 'Halving again underestimates weight and underdoses weight-based medicines significantly afterwards.', ar: 'تنصيف مجدداً يقلل وزناً وينقص أدوية قائمة وزن كثيراً بعدها علاجياً.' },
    ],
  },
  'q-L11-008-12': {
    vignette: { en: 'Decimal point slips create tenfold overdoses in small children tragically.', ar: 'انزلاقات فاصلة عشرية تخلق جرعات زائدة عشرة أضعاف أطفال صغار مأساوياً.' },
    optionRationales: [
      { en: 'Quick solo checking repeats the same blind spot that caused error.', ar: 'فحص منفرد سريع يكرر نقطة عمياء نفسها سببت خطأ حسابياً خطيراً.' },
      { en: 'Memory fails under pressure; written independent calculation catches decimal errors.', ar: 'ذاكرة تفشل ضغطاً وحساب مستقل مكتوب يكشف أخطاء عشرية خطيرة جداً.' },
      { en: 'Skipping unit conversion is itself a classic tenfold error source.', ar: 'تخطي تحويل وحدات نفسه مصدر خطأ عشرة أضعاف كلاسيكي خطير معروف.' },
      { en: 'Correct — independent double checking of calculations best prevents tenfold dosing errors.', ar: 'صحيح — فحص مزدوج مستقل حسابات يمنع أخطاء جرعة عشرة أضعاف أفضل.' },
    ],
  },
  // quiz-NV-L11-009 — Medication Safety in Children: Weight-Based Dosing and Double Checks
  'q-L11-009-01': {
    vignette: { en: 'Small bodies magnify the consequences of seemingly tiny calculation slips.', ar: 'أجسام صغيرة تضخم عواقب انزلاقات حساب تبدو ضئيلة ظاهرياً خطيرة جداً.' },
    optionRationales: [
      { en: 'Metabolism varies by drug and age, not uniformly faster always.', ar: 'أيض يختلف دواء وعمراً لا أسرع بانتظام دائماً لدى أطفال صغار.' },
      { en: 'Correct — weight-based dosing means small measured errors scale into large overdoses.', ar: 'صحيح — جرعة قائمة وزن تعني أخطاء مقاسة صغيرة تتضخم جرعات زائدة كبيرة.' },
      { en: 'Immature kidneys actually increase vulnerability, especially in young infants greatly.', ar: 'كلى غير ناضجة تزيد قابلية تأثر خاصة رضّعاً صغاراً كثيراً جداً سريرياً.' },
      { en: 'Adult doses would massively overdose most children if applied directly.', ar: 'جرعات بالغين تفرط جرعة معظم أطفال هائلاً إن طبقت مباشرة عليهم.' },
    ],
  },
  'q-L11-009-02': {
    vignette: { en: 'True independence separates a real double check from a signature.', ar: 'استقلالية حقيقية تفصل فحصاً مزدوجاً فعلياً توقيعاً شكلياً فقط ورقياً سطحياً.' },
    optionRationales: [
      { en: 'Copying the first calculation copies its errors along with it.', ar: 'نسخ حساب أول ينسخ أخطاءه معه كلياً دون كشفها أبداً إطلاقاً.' },
      { en: 'Signing without calculating provides false assurance and no safety barrier.', ar: 'توقيع دون حساب يوفر طمأنة زائفة ولا حاجز سلامة حقيقياً إطلاقاً.' },
      { en: 'Correct — second nurse recalculates from the order without seeing the first answer.', ar: 'صحيح — ممرضة ثانية تعيد حساباً أمراً دون رؤية إجابة أولى سابقة.' },
      { en: 'Label-only checks miss calculation errors hidden behind correct-looking packaging entirely.', ar: 'فحوص ملصق فقط تفوت أخطاء حساب مختبئة خلف تغليف صحيح المظهر.' },
    ],
  },
  'q-L11-009-03': {
    vignette: { en: 'High-alert lists flag medicines where errors cause catastrophic harm quickly.', ar: 'قوائم تنبيه عالٍ تعلم أدوية أخطاؤها تسبب ضرراً كارثياً بسرعة كبيرة.' },
    optionRationales: [
      { en: 'Saline nasal spray has minimal systemic risk in children generally.', ar: 'بخاخ أنف ملحي خطر جهازي أدنى لدى أطفال عموماً دون قلق.' },
      { en: 'Calcium carbonate antacid rarely causes catastrophic harm from small errors.', ar: 'كربونات كالسيوم مضاد حموضة نادراً يسبب ضرراً كارثياً أخطاء صغيرة عابرة.' },
      { en: 'Vitamin drops have wide margins compared with high-alert injectable medicines.', ar: 'قطرات فيتامين هوامش واسعة مقارنة أدوية حقن عالية تنبيه خطيرة جداً.' },
      { en: 'Correct — insulin is high alert because errors cause severe hypoglycaemia rapidly.', ar: 'صحيح — إنسولين تنبيه عالٍ لأن أخطاء تسبب نقص سكر شديداً بسرعة.' },
    ],
  },
  'q-L11-009-04': {
    vignette: { en: 'Trailing zeros invite tenfold misreading of handwritten medicine orders dangerously.', ar: 'أصفار لاحقة تدعو قراءة خاطئة عشرة أضعاف أوامر دواء مكتوبة خطيراً.' },
    optionRationales: [
      { en: 'Correct — writing the amount without a trailing zero prevents tenfold misreading.', ar: 'صحيح — كتابة كمية دون صفر لاحق تمنع قراءة خاطئة عشرة أضعاف.' },
      { en: 'Trailing zero can be misread as an extra digit entirely.', ar: 'صفر لاحق قد يقرأ رقماً إضافياً كلياً بوصفة مكتوبة يدوياً خطيرة.' },
      { en: 'Comma decimal separators confuse readers across different prescribing conventions badly.', ar: 'فواصل عشرية فاصلة تربك قراء عبر تقاليد وصف مختلفة بشكل سيئ.' },
      { en: 'Abbreviated plural units invite misreading and are banned in prescribing.', ar: 'وحدات جمع مختصرة تدعو قراءة خاطئة ومحظورة وصفاً طبياً آمناً حديثاً.' },
    ],
  },
  'q-L11-009-05': {
    vignette: { en: 'Daily totals must be split evenly across the prescribed doses.', ar: 'مجاميع يومية يجب تقسم بالتساوي عبر جرعات موصوفة طفل صغير مريض.' },
    optionRationales: [
      { en: 'Giving the whole daily total each time triples intended exposure.', ar: 'إعطاء مجموع يومي كامل كل مرة يضاعف تعرضاً مقصوداً ثلاثاً خطيراً.' },
      { en: 'Correct — dividing the daily total by three doses gives each dose.', ar: 'صحيح — قسمة مجموع يومي ثلاث جرعات تعطي كل جرعة صحيحة آمنة.' },
      { en: 'Halving suits two divided doses, not three doses daily prescribed.', ar: 'تنصيف يناسب جرعتين مقسمتين لا ثلاث جرعات يومية موصوفة طفلاً مريضاً.' },
      { en: 'Multiplying instead of dividing creates a ninefold daily overdose disaster.', ar: 'ضرب بدل قسمة يخلق كارثة جرعة يومية زائدة تسعة أضعاف خطيرة.' },
    ],
  },
  'q-L11-009-06': {
    vignette: { en: 'Home measuring devices decide whether prescribed volumes are actually given.', ar: 'أجهزة قياس منزلية تقرر هل حجوم موصوفة تعطى فعلياً طفلاً مريضاً.' },
    optionRationales: [
      { en: 'Soup spoons hold variable large volumes and overdose small children.', ar: 'ملاعق حساء تحمل حجوماً كبيرة متغيرة وتفرط جرعة أطفال صغار خطيراً.' },
      { en: 'Medicine glasses spill easily and read inaccurately at small volumes.', ar: 'أكواب دواء تنسكب بسهولة وتقرأ بغير دقة حجوماً صغيرة علاجية.' },
      { en: 'Correct — the supplied oral syringe measures home doses most accurately and safely.', ar: 'صحيح — محقنة فموية مزودة تقيس جرعات منزلية أدق وأأمن شكل ممكن.' },
      { en: 'Baby bottles dilute medicine and hide how much was taken.', ar: 'زجاجات رضيع تخفف دواء وتخفي كم أخذ طفل فعلياً منها.' },
    ],
  },
  'q-L11-009-07': {
    vignette: { en: 'Combination cold remedies often hide familiar ingredients under brand names.', ar: 'علاجات برد مركبة تخفي مكونات مألوفة غالباً تحت أسماء تجارية ملونة.' },
    optionRationales: [
      { en: 'Water with paracetamol is normal administration, not duplicate ingredient exposure.', ar: 'ماء بباراسيتامول إعطاء طبيعي لا تعرض مكون مكرر خطير طفلاً مريضاً.' },
      { en: 'Food with ibuprofen actually protects the stomach during treatment courses.', ar: 'طعام بإيبوبروفين يحمي معدة فعلياً أثناء دورات علاج دوائي أطفال مرضى.' },
      { en: 'Juice with antibiotics rarely duplicates active ingredients in dangerous ways.', ar: 'عصير بمضادات نادراً يكرر مكونات فعالة طرقاً خطيرة طفلاً صغيراً مريضاً.' },
      { en: 'Correct — two paracetamol-containing products together risk cumulative overdose and liver injury.', ar: 'صحيح — منتجان محتويان باراسيتامول معاً يخاطران جرعة تراكمية زائدة وإصابة كبد.' },
    ],
  },
  'q-L11-009-08': {
    vignette: { en: 'Over-the-counter cough remedies lack benefit and carry risks in childhood.', ar: 'علاجات سعال دون وصفة تفتقر فائدة وتحمل مخاطر طفولة مبكرة صغيرة.' },
    optionRationales: [
      { en: 'Correct — cough and cold medicines are not recommended for young children.', ar: 'صحيح — أدوية سعال وبرد غير موصى بها أطفال صغار نامين إطلاقاً.' },
      { en: 'Older adults face cautions, but young children are the concern.', ar: 'بالغون أكبر يواجهون تحذيرات لكن أطفالاً صغاراً هم قلق رئيسي هنا.' },
      { en: 'Teenagers may use some products within label age guidance safely.', ar: 'مراهقون قد يستخدمون منتجات بعضها إرشاد عمر ملصق بأمان نسبي كافٍ.' },
      { en: 'Pregnancy cautions exist, yet the question targets young child safety.', ar: 'تحذيرات حمل موجودة لكن سؤالاً يستهدف سلامة طفل صغير نامٍ أساساً.' },
    ],
  },
  'q-L11-009-09': {
    vignette: { en: 'A wrong amount was given and the child needs assessment.', ar: 'كمية خاطئة أعطيت وطفل يحتاج تقييماً سريرياً فورياً دقيقاً الآن بسرعة.' },
    optionRationales: [
      { en: 'Hiding errors prevents monitoring, antidotes and system learning from occurring.', ar: 'إخفاء أخطاء يمنع مراقبة وترياقات وتعلم نظام حدوثاً كلياً خطيراً جداً.' },
      { en: 'Correct — assess the child, inform the team and report the error.', ar: 'صحيح — قيّم طفلاً وأبلغ فريقاً وأبلغ خطأ دوائياً رسمياً فوراً الآن.' },
      { en: 'Waiting a shift delays observation for delayed drug toxicity effects.', ar: 'انتظار وردية يؤخر ملاحظة آثار سمية دواء مؤجلة طفل صغير مريض.' },
      { en: 'Documenting only after harm loses near-miss learning and legal honesty.', ar: 'توثيق بعد ضرر فقط يفقد تعلم حدث قريب وصدقاً قانونياً مهنياً.' },
    ],
  },
  'q-L11-009-10': {
    vignette: { en: 'Drawn-up volume looks ten times larger than the calculated volume.', ar: 'حجم مسحوب يبدو عشرة أضعاف حجم محسوب طفل صغير مريض خطيراً.' },
    optionRationales: [
      { en: 'Giving tenfold opioid volume risks respiratory depression and death rapidly.', ar: 'إعطاء حجم أفيوني عشرة أضعاف يخاطر اكتئاب تنفس وموتاً بسرعة كبيرة.' },
      { en: 'Half of a tenfold amount is still a fivefold overdose.', ar: 'نصف كمية عشرة أضعاف ما زال جرعة زائدة خمسة أضعاف خطيرة.' },
      { en: 'Correct — stop, do not give, and recalculate independently with another nurse.', ar: 'صحيح — توقف لا تعطِ وأعد حساباً مستقلاً ممرضة أخرى مدربة مؤهلة.' },
      { en: 'Parents cannot verify opioid calculations or authorise unsafe administration decisions.', ar: 'والدون لا يتحققون حسابات أفيونية أو يأذنون قرارات إعطاء غير آمنة.' },
    ],
  },
  'q-L11-009-11': {
    vignette: { en: 'Discharge teaching checks whether families can actually measure doses correctly.', ar: 'تعليم خروج يفحص هل عائلات تقيس جرعات صح فعلياً بمنزلها يومياً.' },
    optionRationales: [
      { en: 'Repeating numbers shows recall, not practical measuring skill at home.', ar: 'تكرار أرقام يظهر استدعاء لا مهارة قياس عملية بمنزل عائلة طفل.' },
      { en: 'Signing leaflets proves receipt, never competence measuring medicine volumes accurately.', ar: 'توقيع منشورات يثبت استلاماً لا كفاءة قياس حجوم دواء بدقة أبداً.' },
      { en: 'Buying a spoon reintroduces the inaccurate device teaching tried avoiding.', ar: 'شراء ملعقة يعيد جهازاً غير دقيق تعليم حاول تجنبه أصلاً بعناية.' },
      { en: 'Correct — demonstrating syringe measurement proves the family can dose safely home.', ar: 'صحيح — عرض قياس محقنة يثبت عائلة تجرع بأمان منزلاً يومياً مستقلاً.' },
    ],
  },
  'q-L11-009-12': {
    vignette: { en: 'An error was intercepted seconds before reaching the child today.', ar: 'خطأ اعترض ثوانٍ قبل وصوله طفلاً اليوم بجناح أطفال مزدحم جداً.' },
    optionRationales: [
      { en: 'Correct — report near misses like errors; they reveal system weaknesses early.', ar: 'صحيح — أبلغ أحداثاً قريبة كأخطاء فهي تكشف ضعف نظام مبكراً بوضوح.' },
      { en: 'Ignoring near misses leaves the same trap set for next patient.', ar: 'تجاهل أحداث قريبة يترك فخاً نفسه منصوباً مريضاً تالياً خطيراً جداً.' },
      { en: 'Ward diaries hide hazards from organisational safety learning systems completely.', ar: 'يوميات جناح تخفي مخاطر أنظمة تعلم سلامة تنظيمية كلياً عن إدارة.' },
      { en: 'Blaming prescribers ignores checking and dispensing system defences that failed.', ar: 'لوم واصفين يتجاهل دفاعات نظام فحص وصرف فشلت منع خطأ دوائي.' },
    ],
  },
  // quiz-NV-L11-010 — The Childhood Immunisation Schedule and Vaccine Counselling
  'q-L11-010-01': {
    vignette: { en: 'Immune suppression changes which vaccine types are safe to give.', ar: 'كبت مناعة يغير أنواع لقاح آمنة إعطاء طفلاً مريضاً مناعياً خطيراً.' },
    optionRationales: [
      { en: 'Inactivated vaccines contain no live organism and are generally safe.', ar: 'لقاحات معطلة لا تحتوي كائناً حياً وآمنة عموماً نقص مناعة شديداً.' },
      { en: 'Toxoid vaccines use inactivated toxin, safe in severe immunodeficiency states.', ar: 'لقاحات ذيفان تستخدم سماً معطلاً آمنة حالات نقص مناعة شديدة خطيرة.' },
      { en: 'Correct — live attenuated vaccines replicate and are avoided in severe immunodeficiency.', ar: 'صحيح — لقاحات حية موهنة تتكاثر وتتجنب نقص مناعة شديداً خطيراً جداً.' },
      { en: 'Conjugate vaccines are non-live and do not cause vaccine infection.', ar: 'لقاحات مقترنة غير حية ولا تسبب عدوى لقاح طفل ناقص مناعة.' },
    ],
  },
  'q-L11-010-02': {
    vignette: { en: 'Early protection matters most where exposure begins at birth itself.', ar: 'حماية مبكرة تهم أكثر حيث تعرض يبدأ ولادة نفسها مباشرة فوراً.' },
    optionRationales: [
      { en: 'Waiting years leaves newborns unprotected during highest-risk early life period.', ar: 'انتظار سنوات يترك مواليد غير محميين أثناء فترة حياة مبكرة أخطر.' },
      { en: 'Adolescent timing misses perinatal transmission prevention completely for hepatitis B.', ar: 'توقيت مراهقة يفوت منع انتقال حول ولادة كلياً التهاب كبد باء.' },
      { en: 'Outbreak-only use abandons routine newborn protection these vaccines provide scheduled.', ar: 'استخدام تفشٍ فقط يتخلى حماية مولود روتينية لقاحات هذه توفرها مجدولة.' },
      { en: 'Correct — BCG and hepatitis B vaccines are usually given at birth.', ar: 'صحيح — لقاحا سل والتهاب كبد باء يعطيان عادة عند ولادة مباشرة.' },
    ],
  },
  'q-L11-010-03': {
    vignette: { en: 'Fridge temperature monitoring protects vaccine potency between clinic sessions daily.', ar: 'مراقبة حرارة ثلاجة تحمي فعالية لقاح بين جلسات عيادة يومية منتظمة.' },
    optionRationales: [
      { en: 'Correct — most vaccines keep potency between two and eight degrees Celsius.', ar: 'صحيح — معظم لقاحات تحفظ فعالية بين درجتين وثماني درجات مئوية باردة.' },
      { en: 'Freezing destroys many adjuvanted vaccines and ruins their potency permanently.', ar: 'تجميد يدمر لقاحات مساعدة كثيرة ويفسد فعاليتها دائماً بشكل لا يصلح.' },
      { en: 'Room-temperature storage degrades vaccine potency over hours to days silently.', ar: 'تخزين حرارة غرفة يحلل فعالية لقاح عبر ساعات أيام بصمت خطيراً.' },
      { en: 'Heat exposure rapidly inactivates vaccine antigens and wastes protection entirely.', ar: 'تعرض حرارة يعطل مستضدات لقاح بسرعة ويهدر حماية كلياً طفل صغير.' },
    ],
  },
  'q-L11-010-04': {
    vignette: { en: 'A sniffly but afebrile child arrives for scheduled immunisation today.', ar: 'طفل مزكوم غير محموم يصل تحصيناً مجدولاً اليوم بعيادة أطفال محلية.' },
    optionRationales: [
      { en: 'Delaying for mild colds leaves children unprotected and appointments wasted.', ar: 'تأخير نزلات خفيفة يترك أطفالاً غير محميين ومواعيد مهدرة بلا فائدة.' },
      { en: 'Correct — vaccinate as scheduled; mild cold without fever is no contraindication.', ar: 'صحيح — لقح كما مجدول فنزلة خفيفة دون حمى ليست مانعاً.' },
      { en: 'Antibiotics do not treat viral colds or improve vaccine response.', ar: 'مضادات لا تعالج نزلات فيروسية أو تحسن استجابة لقاح طفل صغير.' },
      { en: 'Half doses give inadequate protection and are never a schedule option.', ar: 'جرعات نصفية تعطي حماية غير كافية وليست خيار جدول أبداً إطلاقاً.' },
    ],
  },
  'q-L11-010-05': {
    vignette: { en: 'Parents ask what reactions to expect tonight after vaccination clinic.', ar: 'والدون يسألون تفاعلات متوقعة الليلة بعد عيادة تحصين طفل صغير اليوم.' },
    optionRationales: [
      { en: 'Anaphylaxis is rare, though clinics prepare adrenaline for it always.', ar: 'تأق نادر رغم عيادات تحضر أدرينالين له دائماً احتياطاً سلامة طفل.' },
      { en: 'Permanent paralysis is not a common expected vaccine reaction whatsoever.', ar: 'شلل دائم ليس تفاعل لقاح متوقعاً شائعاً إطلاقاً بأي شكل كان.' },
      { en: 'Correct — low-grade fever and sore leg commonly follow childhood vaccination.', ar: 'صحيح — حمى منخفضة وساق مؤلمة تتبعان تحصين طفولة شائعاً عادة مؤقتاً.' },
      { en: 'Sepsis indicates infection, not a routine immune response to vaccination.', ar: 'إنتان يشير عدوى لا استجابة مناعية روتينية تحصين طفل صغير صحي.' },
    ],
  },
  'q-L11-010-06': {
    vignette: { en: 'Immediate allergic reactions declare themselves soon after vaccine administration finishes.', ar: 'تفاعلات حساسية فورية تعلن نفسها قريباً بعد انتهاء إعطاء لقاح طفل.' },
    optionRationales: [
      { en: 'One minute misses anaphylaxis that typically begins within minutes afterwards.', ar: 'دقيقة واحدة تفوت تأقاً يبدأ عادة خلال دقائق بعدها لدى طفل.' },
      { en: 'Four hours observation is unnecessary for routine childhood vaccine clinics.', ar: 'ملاحظة أربع ساعات غير ضرورية عيادات لقاح طفولة روتينية منتظمة عادة.' },
      { en: 'Day-long observation wastes resources without detecting immediate reactions better whatsoever.', ar: 'ملاحظة يوم كامل تهدر موارد دون كشف تفاعلات فورية أفضل إطلاقاً.' },
      { en: 'Correct — observe at least fifteen minutes after vaccination for immediate anaphylaxis.', ar: 'صحيح — لاحظ خمس عشرة دقيقة على الأقل بعد تحصين تأقاً فورياً.' },
    ],
  },
  'q-L11-010-07': {
    vignette: { en: 'Infant muscle bulk guides safe intramuscular vaccine site selection choices.', ar: 'كتلة عضلة رضيع توجه خيارات اختيار موقع لقاح عضلي آمن مناسب.' },
    optionRationales: [
      { en: 'Correct — anterolateral thigh has adequate muscle mass for infant vaccines.', ar: 'صحيح — فخذ أمامي وحشي كتلة عضلية كافية لقاحات رضيع صغير آمنة.' },
      { en: 'Deltoid is too small in infants and risks shoulder injury.', ar: 'دالية صغيرة جداً رضّعاً وتخاطر إصابة كتف طفل صغير نامٍ.' },
      { en: 'Buttock injections risk sciatic nerve and poor vaccine absorption infants.', ar: 'حقن ألوية تخاطر عصباً وركياً وامتصاص لقاح ضعيفاً رضّعاً صغاراً جداً.' },
      { en: 'Abdomen is never an intramuscular vaccine site in infant practice.', ar: 'بطن ليس موقع لقاح عضلي أبداً ممارسة رضيع سريرية آمنة إطلاقاً.' },
    ],
  },
  'q-L11-010-08': {
    vignette: { en: 'True contraindications are rare compared with common parental worries listed.', ar: 'موانع حقيقية نادرة مقارنة مخاوف والدية شائعة مدرجة بعيادة تحصين أطفال.' },
    optionRationales: [
      { en: 'Crying during injection is distress, not a medical contraindication ever.', ar: 'بكاء أثناء حقن ضائقة لا مانع طبي أبداً تحصين طفل صغير.' },
      { en: 'Correct — anaphylaxis to a previous dose absolutely contraindicates that vaccine again.', ar: 'صحيح — تأق جرعة سابقة يمنع لقاحاً ذلك مطلقاً مجدداً طفلاً حساساً.' },
      { en: 'Family allergy history alone does not contraindicate childhood vaccines generally.', ar: 'تاريخ حساسية عائلي وحده لا يمنع لقاحات طفولة عموماً دون تقييم.' },
      { en: 'Mild eczema is no barrier to routine childhood immunisation schedules.', ar: 'إكزيما خفيفة ليست حاجزاً جداول تحصين طفولة روتينية منتظمة آمنة عادة.' },
    ],
  },
  'q-L11-010-09': {
    vignette: { en: 'Vaccine hesitancy needs respectful conversation, not coercion or abandonment ever.', ar: 'تردد لقاح يحتاج محادثة محترمة لا إكراهاً أو هجراً أبداً إطلاقاً.' },
    optionRationales: [
      { en: 'Arguing hardens refusal and destroys trust needed for future visits.', ar: 'جدال يقسي رفضاً ويدمر ثقة لازمة زيارات مستقبلية عيادة أطفال محلية.' },
      { en: 'Secret vaccination violates consent and professional ethics profoundly and illegally.', ar: 'تحصين سري ينتهك موافقة وأخلاقيات مهنية بعمق وبشكل غير قانوني خطير.' },
      { en: 'Correct — listen, explain with local data and document the refusal respectfully.', ar: 'صحيح — اصغِ واشرح بيانات محلية ووثق رفضاً باحترام كامل دائماً.' },
      { en: 'Discharging the family abandons the child other health needs entirely.', ar: 'إخراج عائلة يهجر احتياجات صحة طفل أخرى كلياً دون رعاية متابعة.' },
    ],
  },
  'q-L11-010-10': {
    vignette: { en: 'Fever with lethargy on vaccine day signals acute illness needing assessment.', ar: 'حمى بخمول يوم لقاح تشير مرضاً حاداً يحتاج تقييماً سريرياً عاجلاً.' },
    optionRationales: [
      { en: 'Vaccinating anyway masks illness course and confuses reaction attribution afterwards.', ar: 'تحصين رغم ذلك يخفي مسار مرض ويربك نسبة تفاعل بعدها سريرياً.' },
      { en: 'Half doses neither protect properly nor address the acute illness.', ar: 'جرعات نصفية لا تحمي صح ولا تعالج مرضاً حاداً رضيع مريض.' },
      { en: 'Changing route does not make vaccinating a lethargic infant safe.', ar: 'تغيير طريق لا يجعل تحصين رضيع خامل آمناً بأي شكل إطلاقاً.' },
      { en: 'Correct — postpone vaccination and assess the febrile lethargic infant illness first.', ar: 'صحيح — أجل تحصيناً وقيّم مرض رضيع محموم خامل أولاً بسرعة مناسبة.' },
    ],
  },
  'q-L11-010-11': {
    vignette: { en: 'Community immunity shields children who cannot receive live vaccines themselves.', ar: 'مناعة مجتمع تحمي أطفالاً لا يتلقون لقاحات حية أنفسهم بأمان كافٍ.' },
    optionRationales: [
      { en: 'Correct — leukaemia treatment blocks live vaccines, so others vaccination protects him.', ar: 'صحيح — علاج ابيضاض دم يمنع لقاحات حية فتحصين آخرين يحميه.' },
      { en: 'Leukaemia weakens immunity; he is vulnerable, not immune to diseases.', ar: 'ابيضاض دم يضعف مناعة وهو عرضة لا منيع أمراضاً معدية خطيرة.' },
      { en: 'Vaccines work well in children; that is why schedules exist.', ar: 'لقاحات تعمل جيداً أطفالاً لذا جداول تحصين موجودة أصلاً بكل بلد.' },
      { en: 'Cost savings are secondary to preventing life-threatening infection in him.', ar: 'توفير تكلفة ثانوي منع عدوى مهددة حياة لديه طفل مريض خطيراً.' },
    ],
  },
  'q-L11-010-12': {
    vignette: { en: 'Overnight fridge failure leaves vaccine potency uncertain by morning clinic.', ar: 'فشل ثلاجة ليلي يترك فعالية لقاح غير مؤكدة صباح عيادة تحصين.' },
    optionRationales: [
      { en: 'Using it risks giving ineffective vaccine and false parental reassurance.', ar: 'استخدامه يخاطر إعطاء لقاح غير فعال وطمأنة والدية زائفة خطيرة جداً.' },
      { en: 'Correct — do not use it; follow the cold chain incident policy.', ar: 'صحيح — لا تستخدمه واتبع سياسة حادث سلسلة تبريد رسمية معتمدة دائماً.' },
      { en: 'Freezing afterwards cannot restore potency lost during warm overnight storage.', ar: 'تجميد بعدها لا يستعيد فعالية مفقودة أثناء تخزين دافئ ليلي طويل.' },
      { en: 'Adults deserve potent vaccine too; age never excuses degraded stock.', ar: 'بالغون يستحقون لقاحاً فعالاً أيضاً وعمر لا يعذر مخزوناً متحللاً أبداً.' },
    ],
  },
  // quiz-NV-L11-011 — Common Childhood Infections: Recognition and Nursing Care
  'q-L11-011-01': {
    vignette: { en: 'Young infants hide serious infection behind few localising signs initially.', ar: 'رضّع صغار يخفون عدوى خطيرة خلف علامات موضعة قليلة ابتدائياً عادة.' },
    optionRationales: [
      { en: 'Home observation risks rapid deterioration in a very young infant.', ar: 'ملاحظة منزلية تخاطر تدهوراً سريعاً رضيع صغير جداً مريض محموم خطيراً.' },
      { en: 'Paracetamol alone masks fever without excluding serious bacterial infection underlying.', ar: 'باراسيتامول وحده يخفي حمى دون استبعاد عدوى بكتيرية خطيرة كامنة تحتها.' },
      { en: 'No action abandons an infant who may have occult sepsis.', ar: 'غياب فعل يهجر رضيعاً قد لديه إنتان خفي خطير جداً الآن.' },
      { en: 'Correct — fever in an infant under three months needs urgent assessment.', ar: 'صحيح — حمى رضيع دون ثلاثة أشهر تحتاج تقييماً عاجلاً سريعاً مناسباً.' },
    ],
  },
  'q-L11-011-02': {
    vignette: { en: 'Night-time barking cough frightens parents of a toddler at home.', ar: 'سعال نباحي ليلي يخيف والدين طفل صغير بمنزل عائلة هادئ ليلاً.' },
    optionRationales: [
      { en: 'Correct — barking cough with inspiratory stridor characterises croup in young children.', ar: 'صحيح — سعال نباحي بصرير شهيقي يميز خانوقاً أطفال صغار نامين عادة.' },
      { en: 'Drooling with muffled voice suggests epiglottitis, a different airway emergency.', ar: 'سيلان لعاب بصوت مكتوم يشير التهاب لسان مزمار طارئ مجرى مختلفاً.' },
      { en: 'Palmar vesicles point to hand foot and mouth disease instead.', ar: 'حويصلات راحية تشير مرض يد قدم فم بدلاً خانوق تنفسي علوي.' },
      { en: 'Bloody diarrhoea indicates bowel infection, unrelated to croup airway narrowing.', ar: 'إسهال دموي يشير عدوى أمعاء لا علاقة له بتضيق مجرى خانوق.' },
    ],
  },
  'q-L11-011-03': {
    vignette: { en: 'Airway emergencies differ in posture, drooling and cough character markedly.', ar: 'طوارئ مجرى هواء تختلف وضعية وسيلان لعاب وطابع سعال بوضوح كبير.' },
    optionRationales: [
      { en: 'Barking cough is classic croup, not epiglottitis airway swelling presentation.', ar: 'سعال نباحي خانوق كلاسيكي لا عرض تورم مجرى التهاب لسان مزمار.' },
      { en: 'Correct — drooling and sitting forward suggest epiglottitis rather than croup.', ar: 'صحيح — سيلان لعاب وجلوس أماماً يشيران التهاب لسان مزمار لا خانوقاً.' },
      { en: 'Hoarse cry fits croup laryngeal inflammation better than epiglottitis drooling.', ar: 'بكاء أجش يناسب التهاب حنجرة خانوق أفضل سيلان التهاب لسان مزمار.' },
      { en: 'Rash does not distinguish these two upper airway emergencies reliably.', ar: 'طفح لا يميز طارئي مجرى علوي هذين بموثوقية سريرية كافية أبداً.' },
    ],
  },
  'q-L11-011-04': {
    vignette: { en: 'Fever itself distresses children less than the underlying illness symptoms.', ar: 'حمى نفسها تضيق أطفالاً أقل أعراض مرض كامن مسبب لها أصلاً.' },
    optionRationales: [
      { en: 'Antipyretics do not reliably prevent febrile seizures despite common belief.', ar: 'خافضات حرارة لا تمنع نوبات حمى بموثوقية رغم اعتقاد شائع منتشر.' },
      { en: 'Lowering temperature does not kill pathogens or cure underlying infection.', ar: 'خفض حرارة لا يقتل ممرضات أو يشفي عدوى كامنة مسببة حمى.' },
      { en: 'Correct — antipyretics are given mainly to relieve discomfort in febrile children.', ar: 'صحيح — خافضات حرارة تعطى أساساً تخفيف انزعاج أطفال محمومين مرضى متعبين.' },
      { en: 'Illness duration follows pathogen clearance, not fever suppression with antipyretics.', ar: 'مدة مرض تتبع تصفية ممرض لا كبت حمى خافضات حرارة دوائية.' },
    ],
  },
  'q-L11-011-05': {
    vignette: { en: 'Vomiting and diarrhoea drain fluid reserves from small children quickly.', ar: 'قيء وإسهال يستنزفان احتياطيات سوائل أطفال صغار بسرعة كبيرة خطيرة جداً.' },
    optionRationales: [
      { en: 'Constipation is opposite of gastroenteritis fluid loss problem in children.', ar: 'إمساك عكس مشكلة فقدان سوائل التهاب معدة أمعاء لدى أطفال صغار.' },
      { en: 'Blood pressure falls with dehydration rather than rising dangerously upward.', ar: 'ضغط دم ينخفض جفافاً بدل ارتفاع خطيراً لأعلى طفل مريض صغير.' },
      { en: 'Rash may accompany some infections but rarely threatens life directly.', ar: 'طفح قد يرافق عدوات بعضها لكن نادراً يهدد حياة مباشرة طفلاً.' },
      { en: 'Correct — dehydration from fluid loss is the main gastroenteritis danger.', ar: 'صحيح — جفاف فقدان سوائل خطر رئيسي التهاب معدة أمعاء أطفال صغار.' },
    ],
  },
  'q-L11-011-06': {
    vignette: { en: 'Mild dehydration responds to the right oral fluid composition given.', ar: 'جفاف خفيف يستجيب تركيب سائل فموي صحيح معطى طفلاً مريضاً صغيراً.' },
    optionRationales: [
      { en: 'Correct — oral rehydration solution balances glucose and electrolytes for mild dehydration.', ar: 'صحيح — محلول إماهة فموية يوازن غلوكوزاً وشوارد جفاف خفيف طفل مريض.' },
      { en: 'Fizzy drinks lack sodium and worsen diarrhoea with sugar load.', ar: 'مشروبات غازية تفتقر صوديوماً وتفاقم إسهالاً حمل سكر زائد خطير طفلاً.' },
      { en: 'Fruit juice alone is too sugary and low in sodium.', ar: 'عصير فاكهة وحده سكري جداً ومنخفض صوديوم إماهة طفل مريض جاف.' },
      { en: 'Plain water alone fails to replace sodium lost in stool.', ar: 'ماء عادي وحده يفشل تعويض صوديوم مفقود براز طفل مريض جاف.' },
    ],
  },
  'q-L11-011-07': {
    vignette: { en: 'Mouth spots appear before a spreading rash in a febrile child.', ar: 'بقع فم تظهر قبل طفح منتشر طفل محموم مريض بعيادة أطفال.' },
    optionRationales: [
      { en: 'Chickenpox causes itchy vesicles, not Koplik spots inside the mouth.', ar: 'جدري ماء يسبب حويصلات حاكة لا بقع كوبليك داخل فم طفل.' },
      { en: 'Correct — Koplik spots are associated with measles before the rash spreads.', ar: 'صحيح — بقع كوبليك مرتبطة حصبة قبل انتشار طفح جلد طفل محموم.' },
      { en: 'Scarlet fever shows strawberry tongue and sandpaper rash, not Koplik.', ar: 'حمى قرمزية تظهر لسان فراولة وطفح ورق صنفرة لا كوبليك فموياً.' },
      { en: 'Hand foot and mouth causes oral ulcers, not Koplik spots.', ar: 'يد قدم فم تسبب قرح فم لا بقع كوبليك حصبة كلاسيكية.' },
    ],
  },
  'q-L11-011-08': {
    vignette: { en: 'Infectiousness ends when chickenpox lesions reach their final healing stage.', ar: 'عدوى تنتهي عندما آفات جدري ماء تصل مرحلة شفاء أخيرة كاملة.' },
    optionRationales: [
      { en: 'First spot appearance begins exclusion, not ends infectious period safely.', ar: 'ظهور بقعة أولى يبدأ استبعاداً لا ينهي فترة عدوى بأمان كافٍ.' },
      { en: 'Fever height does not mark end of chickenpox infectiousness reliably.', ar: 'ارتفاع حمى لا يعلم نهاية عدوى جدري ماء بموثوقية سريرية كافية.' },
      { en: 'Correct — exclude until all chickenpox lesions have crusted over completely.', ar: 'صحيح — استبعد حتى كل آفات جدري ماء تقشرت كلياً تماماً بأمان.' },
      { en: 'Two days of rash still leaves fresh infectious vesicles appearing.', ar: 'يوما طفح ما زالا يتركان حويصلات معدية جديدة تظهر جلد طفل.' },
    ],
  },
  'q-L11-011-09': {
    vignette: { en: 'Red flag features separate serious infection from common viral illness.', ar: 'سمات علامة حمراء تفصل عدوى خطيرة مرضاً فيروسياً شائعاً بسيطاً عادة.' },
    optionRationales: [
      { en: 'Runny nose is typical viral upper respiratory infection, not danger.', ar: 'سيلان أنف عدوى تنفسية علوية فيروسية نموذجية لا خطر خطير عادة.' },
      { en: 'Mild cough commonly accompanies viral illness without serious bacterial cause.', ar: 'سعال خفيف يرافق مرضاً فيروسياً شائعاً دون سبب بكتيري خطير كامن.' },
      { en: 'Single vomit alone rarely signals serious infection in febrile children.', ar: 'قيء واحد وحده نادراً يشير عدوى خطيرة أطفال محمومين مرضى صغار.' },
      { en: 'Correct — non-blanching rash is a red flag for meningococcal sepsis.', ar: 'صحيح — طفح غير مبيض علامة حمراء إنتان مكورات سحائية خطير جداً.' },
    ],
  },
  'q-L11-011-10': {
    vignette: { en: 'Stridor at rest with recession means severe upper airway obstruction.', ar: 'صرير راحة بانكماش يعني انسداد مجرى علوي شديداً خطيراً طفل صغير مريض.' },
    optionRationales: [
      { en: 'Correct — keep calm, give oxygen and dexamethasone, and escalate urgently now.', ar: 'صحيح — ابقَ هادئاً وأعطِ أكسجيناً وديكساميثازون وصعّد عاجلاً الآن فوراً بسرعة.' },
      { en: 'Throat examination can precipitate complete obstruction in severe croup presentations.', ar: 'فحص حلق قد يثير انسداداً كاملاً عروض خانوق شديدة خطيرة جداً.' },
      { en: 'Cough syrup at home abandons a child with airway obstruction.', ar: 'شراب سعال منزلاً يهجر طفلاً انسداد مجرى هواء خطيراً مهدد حياة.' },
      { en: 'Antibiotics do not treat viral croup airway swelling acutely effectively.', ar: 'مضادات لا تعالج تورم مجرى خانوق فيروسي حاداً بفعالية سريرية كافية.' },
    ],
  },
  'q-L11-011-11': {
    vignette: { en: 'Drooling with refusal to swallow suggests a swollen epiglottis threatening airway.', ar: 'سيلان لعاب برفض بلع يشير لسان مزمار متورماً يهدد مجرى هواء.' },
    optionRationales: [
      { en: 'Tongue depressor examination can trigger complete airway obstruction and arrest.', ar: 'فحص خافض لسان قد يثير انسداد مجرى كاملاً وتوقفاً خطيراً جداً.' },
      { en: 'Correct — avoid throat examination and get urgent airway help immediately now.', ar: 'صحيح — تجنب فحص حلق واحصل مساعدة مجرى عاجلة فوراً الآن بسرعة.' },
      { en: 'Oral fluids risk aspiration and distress in suspected epiglottitis cases.', ar: 'سوائل فموية تخاطر استنشاقاً وضائقة حالات التهاب لسان مزمار مشتبهة خطيرة.' },
      { en: 'Reassurance and discharge could send home a closing airway unmonitored.', ar: 'طمأنة وخروج قد يرسلان منزلاً مجرى ينغلق دون مراقبة طبية آمنة.' },
    ],
  },
  'q-L11-011-12': {
    vignette: { en: 'Measles spreads through air to susceptible household contacts very efficiently.', ar: 'حصبة تنتشر هواءً مخالطين منزليين عرضة بكفاءة كبيرة جداً خطيرة سريعة الانتشار.' },
    optionRationales: [
      { en: 'Sharing towels spreads secretions between household members unnecessarily and avoidably.', ar: 'مشاركة مناشف تنشر إفرازات أعضاء منزل بلا ضرورة ويمكن تجنبها بسهولة.' },
      { en: 'Closed windows concentrate airborne virus inside the household air space.', ar: 'نوافذ مغلقة تركز فيروساً هوائياً داخل مساحة هواء منزل عائلة مريضة.' },
      { en: 'Correct — hand hygiene, respiratory etiquette and separation from unvaccinated contacts reduce spread.', ar: 'صحيح — نظافة يد وآداب تنفس وفصل مخالطين غير ملقحين يقلل انتشاراً.' },
      { en: 'School attendance exposes many susceptible children to airborne measles virus.', ar: 'حضور مدرسة يعرض أطفالاً عرضة كثيرين فيروس حصبة هوائياً منتشراً سريعاً.' },
    ],
  },
};
