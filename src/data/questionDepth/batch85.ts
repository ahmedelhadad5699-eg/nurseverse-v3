/**
 * Phase 85 question depth, batch 85 — quiz-NV-L10-017 (Pain Management in Labour: Non-Pharmacological and Pharmacological Approaches), quiz-NV-L10-018 (Fetal Monitoring: Interpreting the Cardiotocograph), quiz-NV-L10-019 (Normal Vaginal Birth: The Role of the Nurse), quiz-NV-L10-020 (Caesarean Birth: Indications, Preparation and Recovery), quiz-NV-L10-021 (Postpartum Assessment and Care in the First Week), quiz-NV-L10-023 (Breastfeeding Support and Common Challenges).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH85_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L10-017 — Pain Management in Labour: Non-Pharmacological and Pharmacological Approaches
  'q-L10-017-01': {
    vignette: { en: 'Pain relief options across labour stages are discussed antenatally today.', ar: 'تُناقش خيارات تخفيف ألم عبر مراحل مخاض قبل ولادة اليوم بالعيادة.' },
    optionRationales: [
      { en: 'Opioid timing matters because late doses can depress newborn breathing significantly.', ar: 'توقيت أفيون يهم لأن جرعات متأخرة قد تكتئب تنفس وليد كثيراً.' },
      { en: 'Correct — breathing and positioning are safe at any stage without fetal effects.', ar: 'صحيح — تنفس ووضعية آمنان بأي مرحلة دون آثار جنينية إطلاقاً أبداً.' },
      { en: 'Epidural needs anaesthetist, consent and monitoring, not instant any-stage availability always.', ar: 'فوق جافية يحتاج طبيب تخدير وموافقة ومراقبة لا توفراً فورياً دائماً.' },
      { en: 'General anaesthesia is reserved for operative birth, never routine labour analgesia.', ar: 'تخدير عام محفوظ لولادة جراحية لا تسكين مخاض روتيني إطلاقاً أبداً.' },
    ],
  },
  'q-L10-017-02': {
    vignette: { en: 'Nitrous oxide use is demonstrated with a mouthpiece during contractions.', ar: 'يُعرض استخدام أكسيد نيتروز بقطعة فم أثناء انقباضات مخاض للمرأة الحامل.' },
    optionRationales: [
      { en: 'Effects wear off within minutes once inhalation stops between contractions completely.', ar: 'آثار تزول خلال دقائق عند توقف استنشاق بين انقباضات تماماً عادة بأمان.' },
      { en: 'Paralysis belongs to neuromuscular blockers in theatre, not nitrous oxide analgesia.', ar: 'شلل يخص حاصرات عصبية عضلية بغرفة عمليات لا تسكين أكسيد نيتروز.' },
      { en: 'Correct — self-administered inhalation gives rapid relief the woman controls herself during contractions.', ar: 'صحيح — استنشاق ذاتي يعطي تخفيفاً سريعاً تتحكم به المرأة نفسها بانقباضات.' },
      { en: 'Amnesia lasting days is not an effect of nitrous oxide use.', ar: 'فقدان ذاكرة يدوم أياماً ليس أثر استخدام أكسيد نيتروز إطلاقاً أبداً.' },
    ],
  },
  'q-L10-017-03': {
    vignette: { en: 'Epidural monitoring chart is started after block insertion in labour.', ar: 'يُبدأ مخطط مراقبة فوق جافية بعد إدخال حصار بمخاض المرأة اليوم.' },
    optionRationales: [
      { en: 'Hair growth is irrelevant to epidural safety monitoring during labour care.', ar: 'نمو شعر غير ذي صلة بمراقبة سلامة فوق جافية برعاية مخاض.' },
      { en: 'Weight was recorded antenatally and does not detect block complications acutely.', ar: 'وزن سُجل قبل ولادة ولا يكشف مضاعفات حصار حادة أثناء مخاض.' },
      { en: 'Vision alone cannot detect hypotension or ascending block level changes early.', ar: 'رؤية وحدها لا تكشف انخفاض ضغط أو تغيرات مستوى حصار صاعد مبكراً.' },
      { en: 'Correct — blood pressure and block level monitoring detect hypotension and high block.', ar: 'صحيح — مراقبة ضغط دم ومستوى حصار تكشف انخفاضاً وحصاراً عالياً خطيراً مبكراً.' },
    ],
  },
  'q-L10-017-04': {
    vignette: { en: 'Opioid timing near birth is reviewed with the labouring woman.', ar: 'يُراجع توقيت أفيون قرب ولادة مع امرأة بمخاض بجناح ولادة اليوم.' },
    optionRationales: [
      { en: 'Correct — opioids crossing placenta can depress newborn breathing if birth follows soon.', ar: 'صحيح — أفيونات عابرة مشيمة قد تكتئب تنفس وليد إن تبعت ولادة قريباً.' },
      { en: 'Rash is a minor possible effect, not the dangerous newborn concern.', ar: 'طفح أثر محتمل بسيط لا قلق وليد خطير المقصود هنا إطلاقاً.' },
      { en: 'Constipation affects the mother more and is not a newborn emergency.', ar: 'إمساك يؤثر أماً أكثر وليس طارئ وليد عند ولادة إطلاقاً أبداً.' },
      { en: 'Hiccups are benign and unrelated to opioid effects on newborn respiration.', ar: 'فواق حميد وغير مرتبط بآثار أفيون على تنفس وليد حديث ولادة.' },
    ],
  },
  'q-L10-017-05': {
    vignette: { en: 'Preparation before epidural insertion is checked with the anaesthetist present.', ar: 'يُفحص تحضير قبل إدخال فوق جافية بحضور طبيب تخدير بجناح ولادة.' },
    optionRationales: [
      { en: 'Walking with a working epidural risks falls from motor block weakness.', ar: 'مشي بفوق جافية عامل يخاطر بسقوط من ضعف حصار حركي بالساقين.' },
      { en: 'Correct — fluid bolus and clotting check when indicated reduce hypotension and haematoma risk.', ar: 'صحيح — دفعة سوائل وفحص تخثر عند استطباب يقللان انخفاضاً وخطر ورم دموي.' },
      { en: 'Oral fluids alone do not pre-load circulation against sympathetic block hypotension.', ar: 'سوائل فموية وحدها لا تحمل دورة مسبقاً ضد انخفاض حصار ودي.' },
      { en: 'Skipping consent for an invasive anaesthetic procedure is unlawful and unsafe.', ar: 'تخطي موافقة لإجراء تخدير غازٍ غير قانوني وغير آمن إطلاقاً أبداً.' },
    ],
  },
  'q-L10-017-06': {
    vignette: { en: 'A rising epidural block level alarms the midwife during labour.', ar: 'مستوى حصار فوق جافية صاعد يقلق قابلة أثناء مخاض المرأة اليوم.' },
    optionRationales: [
      { en: 'Sympathetic block lowers vascular tone, causing hypotension rather than hypertension typically.', ar: 'حصار ودي يخفض توتراً وعائياً مسبباً انخفاضاً بدل ارتفاع عادة لدى المرأة.' },
      { en: 'Fever may occur with epidurals but does not define high block danger.', ar: 'حمى قد تحدث بفوق جافية لكن لا تعرّف خطر حصار عالٍ.' },
      { en: 'Correct — high block weakens intercostal muscles and drops blood pressure, impairing breathing.', ar: 'صحيح — حصار عالٍ يضعف عضلات بين ضلوع ويخفض ضغطاً معيقاً تنفساً خطيراً.' },
      { en: 'Diarrhoea is not a feature of ascending epidural block complications recognised.', ar: 'إسهال ليس سمة مضاعفات حصار فوق جافية صاعد معروفة سريرياً إطلاقاً.' },
    ],
  },
  'q-L10-017-07': {
    vignette: { en: 'Severe headache after epidural is assessed on the postnatal ward.', ar: 'يُقيّم صداع شديد بعد فوق جافية بجناح ما بعد ولادة اليوم.' },
    optionRationales: [
      { en: 'This headache is typically severe, not mild and constant in character.', ar: 'هذا صداع شديد عادة لا خفيفاً ثابتاً بطابعه لدى المرأة بعدها.' },
      { en: 'Posture, not time of night, characteristically worsens post-dural puncture headache symptoms.', ar: 'وضعية لا وقت ليل تفاقم مميزاً أعراض صداع بعد بزل جافية.' },
      { en: 'Dehydration can coexist, but cerebrospinal fluid leak is the underlying mechanism.', ar: 'جفاف قد يرافق لكن تسرب سائل دماغي شوكي آلية أساسية للصداع.' },
      { en: 'Correct — severe headache worse sitting upright suggests cerebrospinal fluid leak after dural puncture.', ar: 'صحيح — صداع شديد أسوأ جلوساً منتصبة يشير تسرب سائل دماغي بعد بزل جافية.' },
    ],
  },
  'q-L10-017-08': {
    vignette: { en: 'Back pain dominates contractions for a woman in established labour.', ar: 'ألم ظهر يهيمن انقباضات لامرأة بمخاض قائم بجناح ولادة هذا المساء.' },
    optionRationales: [
      { en: 'Correct — warm compress and massage ease muscle tension and back pain naturally.', ar: 'صحيح — كمادة دافئة وتدليك يخففان توتر عضلات وألم ظهر طبيعياً بأمان.' },
      { en: 'A cold room increases tension and discomfort without relieving back pain.', ar: 'غرفة باردة تزيد توتراً وانزعاجاً دون تخفيف ألم ظهر لدى المرأة.' },
      { en: 'Fasting removes energy and does nothing for labour back pain relief.', ar: 'صيام يزيل طاقة ولا يفعل شيئاً لتخفيف ألم ظهر مخاض إطلاقاً.' },
      { en: 'Lying still often worsens back pain; movement and pressure help more.', ar: 'استلقاء ساكنة يفاقم غالباً ألم ظهر وحركة وضغط يساعدان أكثر كثيراً.' },
    ],
  },
  'q-L10-017-09': {
    vignette: { en: 'Naloxone availability is checked where opioids are used in labour.', ar: 'يُفحص توفر نالوكسون حيث تستخدم أفيونات بمخاض بجناح ولادة بالمستشفى اليوم.' },
    optionRationales: [
      { en: 'Epidural local anaesthetic block is not reversed by naloxone administration either.', ar: 'حصار مخدر موضعي فوق جافية لا يعكسه إعطاء نالوكسون أيضاً إطلاقاً.' },
      { en: 'Correct — naloxone antagonises opioid effects in mother or newborn when needed.', ar: 'صحيح — نالوكسون يعاكس آثار أفيون بأم أو وليد عند حاجة سريرية.' },
      { en: 'Nitrous oxide effects fade rapidly without any antagonist drug being required.', ar: 'آثار أكسيد نيتروز تزول بسرعة دون أي دواء مضاد مطلوب إطلاقاً.' },
      { en: 'Oxytocin uterine effects are not reversed by an opioid antagonist drug.', ar: 'آثار أوكسيتوسين رحم لا يعكسها دواء مضاد أفيون إطلاقاً أبداً نهائياً.' },
    ],
  },
  'q-L10-017-10': {
    vignette: { en: 'Hypotension with fetal bradycardia follows epidural top-up during labour tonight.', ar: 'انخفاض ضغط ببطء جنين يتبع جرعة فوق جافية إضافية الليلة بالمستشفى.' },
    optionRationales: [
      { en: 'Sitting her up worsens venous pooling and aortocaval compression effects further.', ar: 'إجلاسها منتصبة يفاقم تجمعاً وريدياً وآثار ضغط أبهري أجوف أكثر كثيراً.' },
      { en: 'More epidural deepens sympathetic block and hypotension endangering fetal perfusion further.', ar: 'فوق جافية أكثر يعمق حصاراً ودياً وانخفاضاً معرضاً تروية جنين خطراً أكبر.' },
      { en: 'Correct — reposition left lateral, give fluids and escalate for hypotension management urgently.', ar: 'صحيح — غيّر وضعية جانبية يسرى وأعط سوائل وصعّد لتدبير انخفاض عاجلاً.' },
      { en: 'Ignoring hypotension with bradycardia risks fetal acidosis from reduced placental perfusion.', ar: 'تجاهل انخفاض ببطء قلب يخاطر بحماض جنين من تروية مشيمة منخفضة.' },
    ],
  },
  'q-L10-017-11': {
    vignette: { en: 'Birth plan preferences change as labour progresses this afternoon unexpectedly.', ar: 'تفضيلات خطة ولادة تتغير إذ يتقدم مخاض بعد ظهر اليوم فجأة.' },
    optionRationales: [
      { en: 'Persuading her overrides autonomy about her own body and birth experience.', ar: 'إقناعها يتجاوز استقلالية حول جسدها وتجربة ولادتها الخاصة بها تماماً أبداً.' },
      { en: 'Refusal denies her right to change consent for analgesia choices anytime.', ar: 'رفض ينكر حقها تغيير موافقة خيارات تسكين بأي وقت تشاء إطلاقاً.' },
      { en: 'Delaying response dismisses her wishes while labour continues progressing without support.', ar: 'تأخير استجابة يرفض رغباتها بينما مخاض يستمر متقدماً دون دعم مناسب.' },
      { en: 'Correct — support her choice and adapt care; preferences may change during labour.', ar: 'صحيح — ادعم اختيارها وكيّف رعاية فتفضيلات قد تتغير أثناء مخاض طبيعياً.' },
    ],
  },
  'q-L10-017-12': {
    vignette: { en: 'Opioid timing understanding is checked by teach-back before administration given.', ar: 'يُفحص فهم توقيت أفيون بإعادة شرح قبل إعطاء مقدم للمرأة بالمخاض.' },
    optionRationales: [
      { en: 'Correct — late opioid doses can depress newborn breathing after birth occurs soon.', ar: 'صحيح — جرعات أفيون متأخرة قد تكتئب تنفس وليد بعد ولادة قريبة.' },
      { en: 'Opioids cross placenta readily, so newborn effects are a real concern.', ar: 'أفيونات تعبر مشيمة بسهولة فآثار وليد قلق حقيقي لدى فريق ولادة.' },
      { en: 'Always safe ignores timing, dose and individual maternal-fetal susceptibility factors entirely.', ar: 'آمن دائماً يتجاهل توقيتاً وجرعة وعوامل قابلية أم جنين فردية تماماً.' },
      { en: 'Hourly administration is not standard and would accumulate maternal sedation dangerously.', ar: 'إعطاء كل ساعة ليس معيارياً ويراكم تخدير أم بشكل خطير جداً.' },
    ],
  },
  // quiz-NV-L10-018 — Fetal Monitoring: Interpreting the Cardiotocograph
  'q-L10-018-01': {
    vignette: { en: 'Baseline fetal heart rate is identified on a cardiotocograph trace.', ar: 'يُحدد معدل قلب جنين أساسي على تخطيط قلب جنين بجناح ولادة.' },
    optionRationales: [
      { en: 'That range is bradycardic for a fetus and needs urgent review.', ar: 'ذلك مدى بطء قلب لجنين ويحتاج مراجعة عاجلة فورية دون تأخير.' },
      { en: 'That range is severe tachycardia suggesting infection or hypoxia needing escalation.', ar: 'ذلك مدى تسارع شديد يشير عدوى أو نقص أكسجة محتاجاً تصعيداً.' },
      { en: 'Correct — normal baseline sits within the accepted reassuring range for term fetuses.', ar: 'صحيح — أساس طبيعي يقع ضمن مدى مطمئن مقبول لأجنة أوان كامل.' },
      { en: 'That range is incompatible with a reassuring trace and demands action.', ar: 'ذلك مدى غير متوافق بتخطيط مطمئن ويتطلب إجراءً عاجلاً فورياً الآن.' },
    ],
  },
  'q-L10-018-02': {
    vignette: { en: 'Variability is classified during systematic cardiotocograph interpretation teaching session today.', ar: 'تُصنف تقلبية أثناء جلسة تعليم تفسير تخطيط قلب جنين منهجي اليوم.' },
    optionRationales: [
      { en: 'Minimal variability may reflect sleep, drugs or developing fetal acidosis instead.', ar: 'تقلبية دنيا قد تعكس نوماً أو أدوية أو حماض جنين يتطور.' },
      { en: 'That exaggerated range is saltatory pattern, not moderate reassuring variability classification.', ar: 'ذلك مدى مبالغ نمط قفزي لا تصنيف تقلبية معتدلة مطمئنة إطلاقاً.' },
      { en: 'Absent variability is concerning and never classed as moderate reassuring pattern.', ar: 'تقلبية غائبة مقلقة ولا تصنف أبداً نمطاً معتدلاً مطمئناً لدى جنين.' },
      { en: 'Correct — moderate variability reflects an intact, well-oxygenated fetal nervous system response.', ar: 'صحيح — تقلبية معتدلة تعكس استجابة جهاز عصبي جنيني سليم جيد أكسجة.' },
    ],
  },
  'q-L10-018-03': {
    vignette: { en: 'Decelerations mirroring contractions appear in the second stage of labour.', ar: 'تباطؤات تعكس انقباضات تظهر بمرحلة ثانية مخاض بجناح ولادة هذا المساء.' },
    optionRationales: [
      { en: 'Correct — early decelerations from head compression mirror contractions and are benign.', ar: 'صحيح — تباطؤات مبكرة من ضغط رأس تعكس انقباضات وحميدة عموماً للجنين.' },
      { en: 'Cord compression causes variable decelerations with abrupt drops and recoveries instead.', ar: 'ضغط حبل يسبب تباطؤات متغيرة بانخفاضات مفاجئة وتعافيات بدلاً من ذلك.' },
      { en: 'Placental insufficiency produces late decelerations after contraction peaks, a worrying pattern.', ar: 'قصور مشيمة ينتج تباطؤات متأخرة بعد ذروات انقباض وهو نمط مقلق.' },
      { en: 'Maternal fever causes fetal tachycardia rather than early deceleration patterns typically.', ar: 'حمى أم تسبب تسارع جنين بدل أنماط تباطؤ مبكر عادة سريرياً.' },
    ],
  },
  'q-L10-018-04': {
    vignette: { en: 'Decelerations lagging behind contractions develop on continuous fetal monitoring.', ar: 'تباطؤات متأخرة خلف انقباضات تتطور بمراقبة جنين مستمرة بجناح ولادة اليوم.' },
    optionRationales: [
      { en: 'Head compression gives early decelerations mirroring contractions, not lagging behind them.', ar: 'ضغط رأس يعطي تباطؤات مبكرة تعكس انقباضات لا تتأخر خلفها إطلاقاً.' },
      { en: 'Correct — late decelerations indicate uteroplacental insufficiency and need urgent corrective action.', ar: 'صحيح — تباطؤات متأخرة تشير قصور رحمي مشيمي وتحتاج إجراءً تصحيحياً عاجلاً فورياً.' },
      { en: 'Late decelerations are never dismissed as normal labour without full assessment.', ar: 'تباطؤات متأخرة لا تُرفض أبداً كمخاض طبيعي دون تقييم كامل شامل.' },
      { en: 'Cord compression typically produces variable, abrupt decelerations rather than late patterns.', ar: 'ضغط حبل ينتج عادة تباطؤات متغيرة مفاجئة بدل أنماط متأخرة متدرجة.' },
    ],
  },
  'q-L10-018-05': {
    vignette: { en: 'A non-reassuring trace develops during oxytocin augmentation of labour tonight.', ar: 'تخطيط غير مطمئن يتطور أثناء تعزيز مخاض أوكسيتوسين الليلة بجناح ولادة.' },
    optionRationales: [
      { en: 'Increasing oxytocin worsens uterine hyperstimulation and reduces placental perfusion time further.', ar: 'زيادة أوكسيتوسين تفاقم فرط تنبيه رحم وتقلل وقت تروية مشيمة أكثر.' },
      { en: 'Oral fluids do not correct hyperstimulation or improve fetal oxygenation promptly.', ar: 'سوائل فموية لا تصحح فرط تنبيه أو تحسن أكسجة جنين فوراً.' },
      { en: 'Correct — stop oxytocin and reposition to improve uteroplacental perfusion and fetal recovery.', ar: 'صحيح — أوقف أوكسيتوسين وغيّر وضعية لتحسين تروية رحمية مشيمية وتعافي جنين.' },
      { en: 'Leaving the room abandons a compromised fetus without monitoring or intervention.', ar: 'مغادرة غرفة تترك جنيناً مضطرباً دون مراقبة أو تدخل علاجي مناسب.' },
    ],
  },
  'q-L10-018-06': {
    vignette: { en: 'Abrupt variable decelerations appear with changing shapes on the trace.', ar: 'تباطؤات متغيرة مفاجئة تظهر بأشكال متغيرة على تخطيط قلب جنين اليوم.' },
    optionRationales: [
      { en: 'Head compression produces uniform early decelerations mirroring contractions, not variable shapes.', ar: 'ضغط رأس ينتج تباطؤات مبكرة موحدة تعكس انقباضات لا أشكالاً متغيرة.' },
      { en: 'Placental ageing relates growth and late decelerations, not abrupt variable drops.', ar: 'شيخوخة مشيمة ترتبط نمواً وتباطؤات متأخرة لا انخفاضات متغيرة مفاجئة حادة.' },
      { en: 'Infection typically raises baseline rate rather than causing variable deceleration patterns.', ar: 'عدوى ترفع عادة معدلاً أساسياً بدل تسبب أنماط تباطؤ متغير مفاجئة.' },
      { en: 'Correct — variable decelerations suggest umbilical cord compression relieved by position change often.', ar: 'صحيح — تباطؤات متغيرة تشير ضغط حبل سري يخففه تغيير وضعية غالباً.' },
    ],
  },
  'q-L10-018-07': {
    vignette: { en: 'A prolonged deceleration triggers the emergency call bell in labour.', ar: 'تباطؤ مطول يطلق جرس نداء طوارئ بمخاض بجناح ولادة هذا الصباح.' },
    optionRationales: [
      { en: 'Correct — decelerations lasting beyond two minutes are prolonged and need urgent action.', ar: 'صحيح — تباطؤات تدوم بعد دقيقتين مطولة وتحتاج إجراءً عاجلاً فورياً الآن.' },
      { en: 'Brief dips of seconds are not classified as prolonged decelerations clinically.', ar: 'انخفاضات وجيزة ثوانٍ لا تصنف تباطؤات مطولة سريرياً لدى جنين مخاض.' },
      { en: 'Half a minute remains a short deceleration, below prolonged definition threshold.', ar: 'نصف دقيقة يبقى تباطؤاً قصيراً دون حد تعريف مطول معتمد سريرياً.' },
      { en: 'Hours of bradycardia would be catastrophic, far beyond emergency response timescales.', ar: 'ساعات بطء قلب كارثية بعد مقاييس استجابة طوارئ بكثير جداً للجنين.' },
    ],
  },
  'q-L10-018-08': {
    vignette: { en: 'A smooth sinusoidal waveform replaces normal variability on the trace.', ar: 'موجة جيبية ناعمة تستبدل تقلبية طبيعية على تخطيط قلب جنين اليوم.' },
    optionRationales: [
      { en: 'Fetal sleep reduces variability but never produces a true sinusoidal pattern.', ar: 'نوم جنين يقلل تقلبية لكن لا ينتج أبداً نمطاً جيبياً حقيقياً.' },
      { en: 'Correct — sinusoidal pattern indicates severe fetal anaemia or hypoxia needing urgent escalation.', ar: 'صحيح — نمط جيبي يشير فقر دم جنين شديداً أو نقص أكسجة محتاجاً تصعيداً.' },
      { en: 'Mild variability is a different classification from smooth sinusoidal waveform morphology.', ar: 'تقلبية خفيفة تصنيف مختلف عن شكل موجة جيبية ناعمة على تخطيط.' },
      { en: 'Contractions are recorded on the lower trace channel, not sinusoidal patterns.', ar: 'انقباضات تسجل بقناة تخطيط سفلية لا أنماط جيبية بقلب جنين أبداً.' },
    ],
  },
  'q-L10-018-09': {
    vignette: { en: 'Sudden bradycardia after membrane rupture raises cord prolapse concern immediately.', ar: 'بطء قلب مفاجئ بعد تمزق أغشية يثير قلق تدلي حبل فوراً.' },
    optionRationales: [
      { en: 'Abdominal imaging delays diagnosis and cannot feel a prolapsed pulsating cord.', ar: 'تصوير بطن يؤخر تشخيصاً ولا يشعر حبلاً متدلياً نابضاً بالمهبل أبداً.' },
      { en: 'Maternal electrocardiogram cannot exclude cord prolapse in the birth canal either.', ar: 'تخطيط قلب أم لا يستبعد تدلي حبل بقناة ولادة أيضاً إطلاقاً.' },
      { en: 'Correct — vaginal examination may reveal pulsating cord in vagina or at cervix.', ar: 'صحيح — فحص مهبلي قد يكشف حبلاً نابضاً بمهبل أو عند عنق.' },
      { en: 'Urine testing has no role excluding an obstetric emergency like prolapse.', ar: 'فحص بول بلا دور استبعاد طارئ توليدي كتدلي حبل سري خطير.' },
    ],
  },
  'q-L10-018-10': {
    vignette: { en: 'Late decelerations with minimal variability persist despite corrective measures taken.', ar: 'تباطؤات متأخرة بتقلبية دنيا تستمر رغم تدابير تصحيحية متخذة بجناح ولادة.' },
    optionRationales: [
      { en: 'Continuing monitoring alone watches acidosis develop without expediting birth for fetus.', ar: 'استمرار مراقبة وحدها يراقب حماضاً يتطور دون تعجيل ولادة لجنين مضطرب.' },
      { en: 'Oxytocin increases contraction stress on an already compromised placental circulation badly.', ar: 'أوكسيتوسين يزيد إجهاد انقباض على دورة مشيمية مضطربة بالفعل بشكل سيئ.' },
      { en: 'Reassurance is false with persistent late decelerations and minimal variability present.', ar: 'طمأنة زائفة بتباطؤات متأخرة مستمرة وتقلبية دنيا حاضرة على تخطيط جنين.' },
      { en: 'Correct — escalate urgently and prepare for expedited birth before acidosis worsens further.', ar: 'صحيح — صعّد عاجلاً وجهز ولادة معجلة قبل تفاقم حماض أكثر خطورة.' },
    ],
  },
  'q-L10-018-11': {
    vignette: { en: 'Continuous monitoring benefits and drawbacks are explained before consent given.', ar: 'تُشرح فوائد وعيوب مراقبة مستمرة قبل موافقة مقدمة بجناح ولادة اليوم.' },
    optionRationales: [
      { en: 'Correct — it shows fetal response to labour but may increase caesarean rates.', ar: 'صحيح — يظهر استجابة جنين لمخاض لكن قد يزيد معدلات قيصرية إجمالاً.' },
      { en: 'No monitoring guarantees a healthy baby; interpretation limits and false positives exist.', ar: 'لا مراقبة تضمن طفلاً سليماً فحدود تفسير وإيجابيات زائفة موجودة دائماً.' },
      { en: 'Examinations of progress and presentation remain necessary alongside electronic fetal monitoring.', ar: 'فحوص تقدم ومجيء تبقى ضرورية بجانب مراقبة جنين إلكترونية مستمرة عادة.' },
      { en: 'Low-risk women may use intermittent auscultation instead of continuous monitoring safely.', ar: 'نساء منخفضات خطر قد يستخدمن تسمعاً متقطعاً بدل مراقبة مستمرة بأمان.' },
    ],
  },
  'q-L10-018-12': {
    vignette: { en: 'Abnormal trace documentation is reviewed after an emergency birth today.', ar: 'تُراجع وثائق تخطيط شاذ بعد ولادة طارئة اليوم بجناح أمومة بالمستشفى.' },
    optionRationales: [
      { en: 'Outcome alone omits decisions and responses that reviewers need to understand.', ar: 'نتيجة وحدها تحذف قرارات واستجابات يحتاج مراجعون فهمها بتسلسل أحداث كامل.' },
      { en: 'Correct — interventions, timings and response show reasoning and continuity of care provided.', ar: 'صحيح — تدخلات وتوقيتات واستجابة تظهر منطقاً واستمرارية رعاية مقدمة للمرأة والجنين.' },
      { en: 'Staff names alone record accountability without clinical actions or fetal response.', ar: 'أسماء طاقم وحدها تسجل مساءلة دون إجراءات سريرية أو استجابة جنين.' },
      { en: 'Recording nothing breaches professional standards and harms later review and learning.', ar: 'تسجيل لا شيء ينتهك معايير مهنية ويضر مراجعة وتعلماً لاحقين كثيراً جداً.' },
    ],
  },
  // quiz-NV-L10-019 — Normal Vaginal Birth: The Role of the Nurse
  'q-L10-019-01': {
    vignette: { en: 'Birth positions are discussed during a physiological birth planning session.', ar: 'تُناقش وضعيات ولادة أثناء جلسة تخطيط ولادة فيزيولوجية بعيادة أمومة اليوم.' },
    optionRationales: [
      { en: 'Flat on back compresses vena cava and works against gravity descent.', ar: 'استلقاء مسطح على ظهر يضغط وريداً أجوف ويعمل ضد نزول جاذبية.' },
      { en: 'Prone positioning is impractical with a term gravid abdomen during birth.', ar: 'وضعية انبطاح غير عملية ببطن حامل أوان كامل أثناء ولادة طفل.' },
      { en: 'Head-down tilt impedes descent and maternal breathing during pushing efforts significantly.', ar: 'إمالة رأس لأسفل تعيق نزولاً وتنفس أم أثناء جهود دفع كثيراً.' },
      { en: 'Correct — upright mobile positions use gravity assisting descent and pelvic outlet dimensions.', ar: 'صحيح — وضعيات منتصبة متحركة تستخدم جاذبية مساعدة نزولاً وأبعاد مخرج حوض.' },
    ],
  },
  'q-L10-019-02': {
    vignette: { en: 'Cord clamping timing is decided as a vigorous baby is born.', ar: 'يُقرر توقيت مشبك حبل إذ يولد طفل نشط بجناح ولادة اليوم.' },
    optionRationales: [
      { en: 'Correct — delayed clamping in a well baby improves iron stores and transition.', ar: 'صحيح — مشبك متأخر بطفل سليم يحسن مخزون حديد وانتقالاً بعد ولادة.' },
      { en: 'Asphyxiated babies need immediate resuscitation access, so clamping is not delayed.', ar: 'أطفال مختنقون يحتاجون وصول إنعاش فوري فلا يؤخر مشبك حبل لهم.' },
      { en: 'Preterm decisions are individualised; always delaying ignores resuscitation needs sometimes present.', ar: 'قرارات مبكرة فردية وتأخير دائماً يتجاهل احتياجات إنعاش حاضرة أحياناً فعلاً.' },
      { en: 'A cold baby needs warming and assessment, not delayed clamping priority.', ar: 'طفل بارد يحتاج تدفئة وتقييماً لا أولوية مشبك متأخر إطلاقاً أبداً.' },
    ],
  },
  'q-L10-019-03': {
    vignette: { en: 'Newborn adaptation scoring times are confirmed in the birth room.', ar: 'تُؤكد أوقات تسجيل تكيف وليد بغرفة ولادة بعد خروج طفل مباشرة.' },
    optionRationales: [
      { en: 'Later scores may be recorded if resuscitation continues, not routine timing.', ar: 'درجات لاحقة قد تسجل إن استمر إنعاش لا توقيتاً روتينياً معتاداً.' },
      { en: 'Correct — Apgar is scored at one and five minutes after birth routinely.', ar: 'صحيح — أبغار يسجل بدقيقة وخمس دقائق بعد ولادة روتينياً لكل وليد.' },
      { en: 'Waiting an hour misses the immediate transition assessment Apgar is designed for.', ar: 'انتظار ساعة يفوت تقييم انتقال فوري مصمم أبغار لأجله أصلاً سريرياً.' },
      { en: 'A single birth score cannot show response to resuscitation over time.', ar: 'درجة ولادة واحدة لا تظهر استجابة إنعاش عبر زمن لدى وليد.' },
    ],
  },
  'q-L10-019-04': {
    vignette: { en: 'Newborn prophylaxis is offered and explained to parents after birth.', ar: 'تُعرض وقاية وليد وتُشرح لوالدين بعد ولادة بجناح أمومة هذا المساء.' },
    optionRationales: [
      { en: 'Vitamin C is not given to prevent newborn haemorrhagic disease prophylactically.', ar: 'فيتامين سي لا يعطى لمنع مرض نزفي وليد وقائياً إطلاقاً أبداً.' },
      { en: 'Vitamin A supplementation is not routine newborn haemorrhage prevention practice here.', ar: 'مكمل فيتامين ألف ليس ممارسة منع نزيف وليد روتينية هنا إطلاقاً.' },
      { en: 'Correct — vitamin K prevents vitamin K deficiency bleeding in the newborn period.', ar: 'صحيح — فيتامين كاف يمنع نزيف نقص فيتامين كاف بفترة وليد مبكرة.' },
      { en: 'Vitamin E has no role preventing newborn bleeding from clotting immaturity.', ar: 'فيتامين هاء بلا دور منع نزيف وليد من عدم نضج تخثر.' },
    ],
  },
  'q-L10-019-05': {
    vignette: { en: 'Perineal protection technique is used as the head crowns slowly.', ar: 'تُستخدم تقنية حماية عجان إذ يتوج رأس ببطء بجناح ولادة اليوم.' },
    optionRationales: [
      { en: 'Rapid pulling stretches perineum suddenly and increases severe tear risk significantly.', ar: 'سحب سريع يمدد عجاناً فجأة ويزيد خطر تمزق شديد بشكل كبير.' },
      { en: 'Fundal pressure is dangerous, risking uterine rupture and fetal compromise severely.', ar: 'ضغط قاع خطير يخاطر بتمزق رحم وضائقة جنين بشدة كبيرة جداً.' },
      { en: 'Routine episiotomy for all increases trauma without improving outcomes for most.', ar: 'شق عجان روتيني للجميع يزيد رضاً دون تحسين نتائج لمعظم نساء.' },
      { en: 'Correct — warm compress and controlled head birth reduce perineal tear severity.', ar: 'صحيح — كمادة دافئة وولادة رأس مضبوطة تقللان شدة تمزق عجان لدى المرأة.' },
    ],
  },
  'q-L10-019-06': {
    vignette: { en: 'Second stage observations are triaged for urgent help requests today.', ar: 'تُفرز ملاحظات مرحلة ثانية لطلبات مساعدة عاجلة اليوم بجناح ولادة بالمستشفى.' },
    optionRationales: [
      { en: 'Correct — abnormal fetal heart rate suggests compromise needing urgent senior help immediately.', ar: 'صحيح — معدل قلب جنين شاذ يشير ضائقة تحتاج مساعدة عليا عاجلة فوراً.' },
      { en: 'Crowning is expected progress as head stretches perineum before birth occurs.', ar: 'تتويج تقدم متوقع إذ يمدد رأس عجاناً قبل حدوث ولادة طفل.' },
      { en: 'Urge to push is physiological at full dilatation with presenting part low.', ar: 'رغبة دفع فيزيولوجية باتساع كامل بجزء متقدم منخفض بالحوض لدى المرأة.' },
      { en: 'Sweating reflects exertion and warmth, not an emergency sign by itself.', ar: 'تعرق يعكس جهداً ودفئاً لا علامة طارئة بحد ذاته إطلاقاً أبداً.' },
    ],
  },
  'q-L10-019-07': {
    vignette: { en: 'Immediate skin-to-skin contact is facilitated after an uncomplicated birth today.', ar: 'يُيسر تلامس جلد لجلد فوري بعد ولادة غير معقدة اليوم بالمستشفى.' },
    optionRationales: [
      { en: 'Weight gain is a longer-term feeding outcome, not immediate skin-to-skin benefit.', ar: 'زيادة وزن نتيجة إطعام أطول أجلاً لا فائدة تلامس جلد فورية.' },
      { en: 'Correct — skin-to-skin stabilises temperature, breathing, glucose and promotes bonding and feeding.', ar: 'صحيح — تلامس جلد يثبت حرارة وتنفساً وغلوكوزاً ويعزز ترابطاً وإطعاماً مبكراً.' },
      { en: 'Sleep alone understates wide physiological benefits of immediate skin-to-skin contact.', ar: 'نوم وحده يقلل فوائد فيزيولوجية واسعة لتلامس جلد فوري بعد ولادة.' },
      { en: 'Feeding benefits exist, but thermoregulation and bonding are equally important outcomes.', ar: 'فوائد إطعام موجودة لكن تنظيم حرارة وترابطاً نتائج مهمة بالتساوي أيضاً.' },
    ],
  },
  'q-L10-019-08': {
    vignette: { en: 'Perineal assessment follows birth before any repair decisions are made.', ar: 'يتبع تقييم عجان ولادة قبل أي قرارات إصلاح بجناح ولادة اليوم.' },
    optionRationales: [
      { en: 'Abdominal palpation assesses uterine tone, not perineal or vaginal trauma extent.', ar: 'جس بطن يقيم توتر رحم لا مدى رض عجان أو مهبل.' },
      { en: 'Chest auscultation examines maternal lungs, unrelated to birth canal trauma assessment.', ar: 'تسمع صدر يفحص رئتي أم غير مرتبط بتقييم رض قناة ولادة.' },
      { en: 'Correct — systematic inspection after birth identifies tears, sphincter involvement and repair needs.', ar: 'صحيح — فحص منهجي بعد ولادة يحدد تمزقات وإصابة مصرة واحتياجات إصلاح.' },
      { en: 'Urine dipstick cannot visualise perineal tears or anal sphincter injury either.', ar: 'شريط بول لا يرى تمزقات عجان أو إصابة مصرة شرج أيضاً.' },
    ],
  },
  'q-L10-019-09': {
    vignette: { en: 'Immediate postpartum observations are scheduled in the first hour after birth.', ar: 'تُجدول ملاحظات فورية بعد ولادة بالساعة الأولى بعد خروج طفل اليوم.' },
    optionRationales: [
      { en: 'Daily checks would miss atonic haemorrhage developing within minutes after birth.', ar: 'فحوص يومية تفوت نزيف وهن يتطور خلال دقائق بعد ولادة طفل.' },
      { en: 'Weekly review is far too infrequent for immediate postpartum haemorrhage detection.', ar: 'مراجعة أسبوعية غير متكررة كفاية لكشف نزيف فوري بعد ولادة إطلاقاً.' },
      { en: 'Never checking lochia and tone abandons basic postpartum haemorrhage surveillance standards.', ar: 'عدم فحص هلابة وتوتر أبداً يترك معايير مراقبة نزيف أساسية تماماً.' },
      { en: 'Correct — frequent early checks of lochia and uterine tone detect haemorrhage promptly.', ar: 'صحيح — فحوص مبكرة متكررة هلابة وتوتر رحم تكشف نزيفاً فوراً لدى المرأة.' },
    ],
  },
  'q-L10-019-10': {
    vignette: { en: 'A limp newborn with slow heart rate is born unexpectedly.', ar: 'وليد رخو بمعدل قلب بطيء يولد فجأة بجناح ولادة هذا الصباح.' },
    optionRationales: [
      { en: 'Correct — start newborn resuscitation steps and call for help without delay immediately.', ar: 'صحيح — ابدأ خطوات إنعاش وليد واتصل مساعدة دون تأخير فوراً الآن.' },
      { en: 'Wrapping and observing a limp bradycardic newborn delays ventilation he urgently needs.', ar: 'لف وملاحظة وليد رخو بطيء يؤخر تهوية يحتاجها عاجلاً بشدة كبيرة.' },
      { en: 'Vitamin K is routine prophylaxis, never before resuscitation of a compromised newborn.', ar: 'فيتامين كاف وقاية روتينية لا قبل إنعاش وليد مضطرب إطلاقاً أبداً.' },
      { en: 'Weighing can wait; airway and breathing support take absolute priority now.', ar: 'وزن يمكن انتظار فدعم مجرى هواء وتنفس أولوية مطلقة الآن فوراً.' },
    ],
  },
  'q-L10-019-11': {
    vignette: { en: 'A third-degree perineal tear is identified after vaginal birth today.', ar: 'يُحدد تمزق عجان درجة ثالثة بعد ولادة مهبلية اليوم بجناح أمومة.' },
    optionRationales: [
      { en: 'Ignoring sphincter injury risks faecal incontinence and fistula without specialist repair.', ar: 'تجاهل إصابة مصرة يخاطر بسلس برازي وناسور دون إصلاح متخصص مناسب.' },
      { en: 'Correct — ensure specialist repair in theatre and structured follow-up for sphincter injury.', ar: 'صحيح — اضمن إصلاحاً متخصصاً بغرفة عمليات ومتابعة منظمة لإصابة مصرة شرجية.' },
      { en: 'Cream cannot repair a torn anal sphincter or restore continence function.', ar: 'كريم لا يصلح مصرة شرج ممزقة أو يستعيد وظيفة تحكم برازي.' },
      { en: 'Discharge without review abandons her to incontinence and wound complications risk.', ar: 'خروج دون مراجعة يتركها لسلس ومضاعفات جرح خطيرة دون علاج مناسب.' },
    ],
  },
  'q-L10-019-12': {
    vignette: { en: 'Immediate newborn care priorities are checked by teach-back with parents.', ar: 'تُفحص أولويات رعاية وليد فورية بإعادة شرح مع والدين بجناح ولادة.' },
    optionRationales: [
      { en: 'Weighing before drying promotes heat loss in a wet newborn baby.', ar: 'وزن قبل تجفيف يعزز فقدان حرارة لدى وليد مبلل حديث ولادة.' },
      { en: 'Immediate bathing causes hypothermia and separates baby from mother unnecessarily early.', ar: 'استحمام فوري يسبب انخفاض حرارة ويفصل طفلاً عن أم دون ضرورة.' },
      { en: 'Correct — dry, warm and skin-to-skin come first, stabilising temperature and breathing.', ar: 'صحيح — تجفيف وتدفئة وتلامس جلد أولاً مثبتة حرارة وتنفساً لدى وليد.' },
      { en: 'Delaying feeding risks hypoglycaemia and undermines early breastfeeding establishment for both.', ar: 'تأخير إطعام يخاطر بنقص سكر ويقوض تأسيس رضاعة مبكرة لكليهما معاً كثيراً.' },
    ],
  },
  // quiz-NV-L10-020 — Caesarean Birth: Indications, Preparation and Recovery
  'q-L10-020-01': {
    vignette: { en: 'Caesarean indications are reviewed during an emergency theatre decision discussion.', ar: 'تُراجع استطبابات قيصرية أثناء نقاش قرار غرفة عمليات طارئة بجناح ولادة.' },
    optionRationales: [
      { en: 'Correct — fetal distress means baby cannot safely tolerate labour, needing expedited birth.', ar: 'صحيح — ضائقة جنين تعني طفلاً لا يتحمل مخاضاً بأمان محتاجاً ولادة معجلة.' },
      { en: 'Mild backache is managed with comfort measures, never an operative indication.', ar: 'ألم ظهر خفيف يدبر بتدابير راحة لا استطباباً جراحياً إطلاقاً أبداً نهائياً.' },
      { en: 'First pregnancy alone is not an indication for caesarean birth surgery.', ar: 'حمل أول وحده ليس استطباباً لجراحة ولادة قيصرية لدى المرأة إطلاقاً.' },
      { en: 'Normal labour progress supports vaginal birth, not surgical intervention without indication.', ar: 'تقدم مخاض طبيعي يدعم ولادة مهبلية لا تدخلاً جراحياً دون استطباب.' },
    ],
  },
  'q-L10-020-02': {
    vignette: { en: 'Preoperative preparation is checked before elective caesarean birth this morning.', ar: 'يُفحص تحضير قبل عملية قبل ولادة قيصرية انتخابية هذا الصباح بالمستشفى.' },
    optionRationales: [
      { en: 'A large meal increases aspiration risk if general anaesthesia becomes necessary.', ar: 'وجبة كبيرة تزيد خطر شفط إن أصبح تخدير عام ضرورياً فجأة.' },
      { en: 'Correct — fasting as instructed reduces aspiration risk during anaesthesia for caesarean birth.', ar: 'صحيح — صيام كما تعليمات يقلل خطر شفط أثناء تخدير ولادة قيصرية.' },
      { en: 'Walking alone does not prepare stomach or consent for operative birth.', ar: 'مشي وحده لا يحضر معدة أو موافقة لولادة جراحية لدى المرأة.' },
      { en: 'Free oral fluids contradict fasting instructions before planned anaesthesia and surgery.', ar: 'سوائل فموية حرة تناقض تعليمات صيام قبل تخدير وجراحة مخططة مسبقاً.' },
    ],
  },
  'q-L10-020-03': {
    vignette: { en: 'Catheterisation is planned as part of caesarean birth preparation checklist.', ar: 'تُخطط قسطرة كجزء قائمة تحضير ولادة قيصرية بجناح عمليات أمومة اليوم.' },
    optionRationales: [
      { en: 'Central lines are for critical care access, not routine caesarean preparation.', ar: 'خطوط مركزية لوصول رعاية حرجة لا تحضير قيصرية روتيني إطلاقاً أبداً.' },
      { en: 'Chest drains treat pleural problems, unrelated to caesarean birth surgical preparation.', ar: 'مصارف صدر تعالج مشكلات جنبية غير مرتبطة بتحضير جراحة قيصرية إطلاقاً.' },
      { en: 'Correct — urinary catheter keeps bladder empty, protecting it and monitoring output postoperatively.', ar: 'صحيح — قسطرة بولية تبقي مثانة فارغة حامية إياها ومراقبة إخراجاً بعد عملية.' },
      { en: 'Nasogastric tubes are not routine unless bowel complications are anticipated specifically.', ar: 'أنابيب أنفية معدية ليست روتينية إلا توقع مضاعفات أمعاء تحديداً سريرياً.' },
    ],
  },
  'q-L10-020-04': {
    vignette: { en: 'Early mobilisation is encouraged on the postnatal ward after caesarean.', ar: 'يُشجع تحريك مبكر بجناح ما بعد ولادة بعد قيصرية لدى المرأة.' },
    optionRationales: [
      { en: 'Mobilisation supports circulation and healing rather than reducing wound healing capacity.', ar: 'تحريك يدعم دورة والتئاماً بدل تقليل قدرة التئام جرح لدى المرأة.' },
      { en: 'Breast milk production depends feeding frequency, not reduced by walking early.', ar: 'إنتاج حليب ثدي يعتمد تكرار إطعام لا ينخفض بمشي مبكر إطلاقاً.' },
      { en: 'Pain needs analgesia review; mobilisation may ease stiffness but not purpose.', ar: 'ألم يحتاج مراجعة تسكين وتحريك قد يخفف تيبساً لا غرضاً أساسياً.' },
      { en: 'Correct — early mobilisation reduces venous thrombosis and ileus after caesarean birth surgery.', ar: 'صحيح — تحريك مبكر يقلل تخثراً وريدياً وعلوصاً بعد جراحة ولادة قيصرية.' },
    ],
  },
  'q-L10-020-05': {
    vignette: { en: 'Breastfeeding positions after caesarean are demonstrated at the bedside today.', ar: 'تُعرض وضعيات رضاعة بعد قيصرية بجانب سرير اليوم بجناح ما بعد ولادة.' },
    optionRationales: [
      { en: 'Correct — rugby hold tucks baby beside mother, away from abdominal wound pressure.', ar: 'صحيح — مسكة رغبي تضع طفلاً بجانب أم بعيداً ضغط جرح بطن.' },
      { en: 'Lying on abdomen presses directly on fresh caesarean wound causing pain.', ar: 'استلقاء على بطن يضغط مباشرة جرح قيصرية حديثاً مسبباً ألماً شديداً.' },
      { en: 'Standing to feed postoperatively risks dizziness, falls and wound strain unnecessarily.', ar: 'وقوف إطعام بعد عملية يخاطر بدوخة وسقوط وإجهاد جرح دون ضرورة.' },
      { en: 'Flat on back makes attachment awkward and baby weight presses abdomen.', ar: 'استلقاء مسطح ظهر يجعل تعلقاً صعباً ووزن طفل يضغط بطناً مؤلماً.' },
    ],
  },
  'q-L10-020-06': {
    vignette: { en: 'Wound review findings are triaged on the postnatal ward round.', ar: 'تُفرز نتائج مراجعة جرح بجولة جناح ما بعد ولادة هذا الصباح.' },
    optionRationales: [
      { en: 'Mild itch commonly accompanies healing and needs only routine wound observation.', ar: 'حكة خفيفة ترافق عادة التئاماً وتحتاج ملاحظة جرح روتينية فقط بأمان.' },
      { en: 'Correct — wound discharge with fever suggests infection needing urgent review and treatment.', ar: 'صحيح — إفراز جرح بحمى يشير عدوى تحتاج مراجعة وعلاجاً عاجلين فوراً.' },
      { en: 'Tiredness after surgery and newborn care is expected without infection signs.', ar: 'تعب بعد جراحة ورعاية وليد متوقع دون علامات عدوى لدى المرأة.' },
      { en: 'Hunger signals recovering appetite, not a wound complication requiring urgent review.', ar: 'جوع يشير شهية تتعافى لا مضاعفة جرح تتطلب مراجعة عاجلة إطلاقاً.' },
    ],
  },
  'q-L10-020-07': {
    vignette: { en: 'Thromboprophylaxis purpose is explained after caesarean birth on postnatal ward.', ar: 'يُشرح غرض وقاية تخثر بعد ولادة قيصرية بجناح ما بعد ولادة.' },
    optionRationales: [
      { en: 'Antibiotics and wound care prevent infection; thromboprophylaxis targets clots specifically instead.', ar: 'مضادات حيوية ورعاية جرح تمنع عدوى ووقاية تخثر تستهدف جلطات تحديداً.' },
      { en: 'Anaemia prevention uses iron and blood management, not thromboprophylaxis measures either.', ar: 'منع فقر دم يستخدم حديداً وتدبير دم لا تدابير وقاية تخثر.' },
      { en: 'Correct — thromboprophylaxis prevents venous thromboembolism heightened by pregnancy and pelvic surgery combined.', ar: 'صحيح — وقاية تخثر تمنع انصماماً خثارياً وريدياً يرفعه حمل وجراحة حوض معاً.' },
      { en: 'Ileus improves with mobilisation and feeding, separate from clot prevention purpose.', ar: 'علوص يتحسن بتحريك وإطعام منفصلاً عن غرض منع جلطة لدى المرأة.' },
    ],
  },
  'q-L10-020-08': {
    vignette: { en: 'Theatre team roles are introduced before emergency caesarean birth begins.', ar: 'تُقدم أدوار فريق عمليات قبل بدء ولادة قيصرية طارئة بجناح أمومة.' },
    optionRationales: [
      { en: 'Surgical assistance comes from obstetric team members, not neonatal staff present.', ar: 'مساعدة جراحية تأتي أعضاء فريق توليد لا طاقم وليد حاضر بالعمليات.' },
      { en: 'Documentation is shared theatre responsibility, not neonatal team primary purpose there.', ar: 'توثيق مسؤولية عمليات مشتركة لا غرض فريق وليد أساسي هناك إطلاقاً.' },
      { en: 'Ward management continues outside theatre and is not neonatal team role.', ar: 'تدبير جناح يستمر خارج عمليات وليس دور فريق وليد إطلاقاً أبداً.' },
      { en: 'Correct — neonatal team supports newborn transition and resuscitation if needed at birth.', ar: 'صحيح — فريق وليد يدعم انتقال وليد وإنعاشاً عند حاجة عند ولادة.' },
    ],
  },
  'q-L10-020-09': {
    vignette: { en: 'Bladder function is assessed after urinary catheter removal post-caesarean today.', ar: 'تُقيّم وظيفة مثانة بعد إزالة قسطرة بولية بعد قيصرية اليوم بالمستشفى.' },
    optionRationales: [
      { en: 'Correct — low output with palpable full bladder indicates urinary retention needing intervention.', ar: 'صحيح — إخراج منخفض بمثانة ممتلئة محسوسة يشير احتباس بول يحتاج تدخلاً علاجياً.' },
      { en: 'High output shows kidneys and bladder emptying are working well postoperatively.', ar: 'إخراج عالٍ يظهر كليتين ومثانة تفرغان جيداً بعد عملية لدى المرأة.' },
      { en: 'Thirst reflects fluid needs, not bladder emptying failure after catheter removal.', ar: 'عطش يعكس احتياجات سوائل لا فشل إفراغ مثانة بعد إزالة قسطرة.' },
      { en: 'Sweating is nonspecific and does not diagnose postpartum urinary retention clinically.', ar: 'تعرق غير نوعي ولا يشخص احتباس بول بعد ولادة سريرياً إطلاقاً.' },
    ],
  },
  'q-L10-020-10': {
    vignette: { en: 'Fever, tachycardia and abdominal pain develop the day after caesarean.', ar: 'حمى وتسارع وألم بطن تتطور يوماً بعد قيصرية بجناح ما بعد ولادة.' },
    optionRationales: [
      { en: 'Analgesia alone masks pain while possible sepsis progresses untreated behind it.', ar: 'تسكين وحده يخفي ألماً بينما إنتان محتمل يتقدم غير معالج خلفه.' },
      { en: 'Correct — assess and escalate for possible infection or sepsis requiring urgent treatment.', ar: 'صحيح — قيّم وصعّد لعدوى أو إنتان محتمل يتطلب علاجاً عاجلاً فورياً.' },
      { en: 'Discharge with fever and tachycardia after surgery risks septic deterioration home.', ar: 'خروج بحمى وتسارع بعد جراحة يخاطر بتدهور إنتاني بالمنزل دون مراقبة.' },
      { en: 'Ignoring postoperative sepsis signs is dangerous and breaches basic surgical safety.', ar: 'تجاهل علامات إنتان بعد عملية خطير وينتهك سلامة جراحية أساسية تماماً.' },
    ],
  },
  'q-L10-020-11': {
    vignette: { en: 'Distress after emergency caesarean is voiced during postnatal ward conversation.', ar: 'يُعبّر ضيق بعد قيصرية طارئة أثناء محادثة جناح ما بعد ولادة.' },
    optionRationales: [
      { en: 'Dismissing feelings invalidates trauma and may worsen postnatal mental health outcomes.', ar: 'رفض مشاعر يبطل رضاً وقد يفاقم نتائج صحة نفسية بعد ولادة.' },
      { en: 'Avoiding discussion leaves questions unanswered and fear about future births growing.', ar: 'تجنب نقاش يترك أسئلة دون جواب وخوفاً حول ولادات مستقبلية ينمو.' },
      { en: 'Correct — listen, explain what happened and offer support or debrief referral.', ar: 'صحيح — استمع واشرح ما حدث واعرض دعماً أو إحالة تفريغ نفسي.' },
      { en: 'Blaming her for emergency surgery is cruel and clinically entirely unjustified.', ar: 'لومها جراحة طارئة قاسٍ وغير مبرر سريرياً تماماً إطلاقاً أبداً نهائياً.' },
    ],
  },
  'q-L10-020-12': {
    vignette: { en: 'Future birth options after caesarean are discussed at postnatal review.', ar: 'تُناقش خيارات ولادة مستقبلية بعد قيصرية بمراجعة ما بعد ولادة للمرأة.' },
    optionRationales: [
      { en: 'Repeat caesarean is an option, not mandatory for every woman afterwards.', ar: 'قيصرية متكررة خيار لا إلزامية لكل امرأة بعدها إطلاقاً أبداً نهائياً.' },
      { en: 'Vaginal birth after caesarean is possible for many women with planning.', ar: 'ولادة مهبلية بعد قيصرية ممكنة لكثير نساء بتخطيط مناسب ومراقبة دقيقة.' },
      { en: 'Discussion is essential so risks, benefits and preferences shape informed choice.', ar: 'نقاش أساسي لتشكل مخاطر وفوائد وتفضيلات اختياراً مستنيراً لدى المرأة مستقبلاً.' },
      { en: 'Correct — options should be discussed individually considering scar, history and her preferences.', ar: 'صحيح — خيارات تناقش فردياً باعتبار ندبة وسوابق وتفضيلاتها الخاصة بها شخصياً.' },
    ],
  },
  // quiz-NV-L10-021 — Postpartum Assessment and Care in the First Week
  'q-L10-021-01': {
    vignette: { en: 'Lochia colour changes are explained during first week postnatal teaching.', ar: 'تُشرح تغيرات لون هلابة أثناء تعليم أسبوع أول بعد ولادة للمرأة.' },
    optionRationales: [
      { en: 'Red lochia for three weeks suggests retained products or infection needing review.', ar: 'هلابة حمراء ثلاثة أسابيع تشير منتجات محتبسة أو عدوى تحتاج مراجعة.' },
      { en: 'Correct — lochia rubra is red for about three to four days initially.', ar: 'صحيح — هلابة حمراء لونها أحمر نحو ثلاثة لأربعة أيام أولاً طبيعياً.' },
      { en: 'One hour is far shorter than normal red lochia duration postpartum.', ar: 'ساعة واحدة أقصر بكثير من مدة هلابة حمراء طبيعية بعد ولادة.' },
      { en: 'Three months of red discharge is abnormal and requires medical assessment.', ar: 'ثلاثة أشهر إفراز أحمر شاذ ويتطلب تقييماً طبياً لدى المرأة بعدها.' },
    ],
  },
  'q-L10-021-02': {
    vignette: { en: 'Uterine involution is charted during daily postnatal abdominal examinations here.', ar: 'يُرسم انكماش رحم أثناء فحوص بطن يومية بعد ولادة هنا بالمستشفى.' },
    optionRationales: [
      { en: 'That rapid hourly descent does not occur in normal uterine involution.', ar: 'ذلك نزول ساعي سريع لا يحدث بانكماش رحم طبيعي بعد ولادة.' },
      { en: 'Fundus does descend as uterus involutes over the first postnatal week.', ar: 'قاع ينزل إذ ينكمش رحم عبر أسبوع أول بعد ولادة تدريجياً.' },
      { en: 'Correct — fundus descends roughly one centimetre daily as uterus involutes after birth.', ar: 'صحيح — قاع ينزل نحو سنتيمتر يومياً إذ ينكمش رحم بعد ولادة.' },
      { en: 'That weekly rate understates normal involution pace in the first week.', ar: 'ذلك معدل أسبوعي يقلل وتيرة انكماش طبيعية بأسبوع أول بعد ولادة.' },
    ],
  },
  'q-L10-021-03': {
    vignette: { en: 'Postnatal findings are triaged for urgent reporting on ward round.', ar: 'تُفرز نتائج بعد ولادة لإبلاغ عاجل بجولة جناح أمومة هذا الصباح.' },
    optionRationales: [
      { en: 'Mild afterpains reflect uterine contraction and usually need simple analgesia only.', ar: 'آلام بعدية خفيفة تعكس انقباض رحم وتحتاج عادة تسكيناً بسيطاً فقط.' },
      { en: 'Lochia itself is expected; amount, odour and trend determine concern level.', ar: 'هلابة نفسها متوقعة وكمية ورائحة واتجاه تحدد مستوى قلق سريرياً عادة.' },
      { en: 'Breast fullness as milk comes in is physiological in first week.', ar: 'امتلاء ثدي إذ يأتي حليب فيزيولوجي بأسبوع أول بعد ولادة طبيعياً.' },
      { en: 'Correct — heavy bleeding with soft fundus suggests atony needing urgent reporting immediately.', ar: 'صحيح — نزيف ثقيل بقاع لين يشير وهناً يحتاج إبلاغاً عاجلاً فوراً الآن.' },
    ],
  },
  'q-L10-021-04': {
    vignette: { en: 'Urinary retention risk factors are reviewed after an instrumental birth.', ar: 'تُراجع عوامل خطر احتباس بول بعد ولادة بأدوات بجناح ما بعد ولادة.' },
    optionRationales: [
      { en: 'Correct — epidural and instrumental birth blunt bladder sensation, causing postpartum retention commonly.', ar: 'صحيح — فوق جافية وولادة أدوات تبلد إحساس مثانة مسببة احتباساً بعد ولادة.' },
      { en: 'Normal walking promotes bladder emptying rather than causing retention after birth.', ar: 'مشي طبيعي يعزز إفراغ مثانة بدل تسبب احتباس بعد ولادة إطلاقاً.' },
      { en: 'Eating has no direct link to postpartum bladder sensation loss either.', ar: 'أكل بلا صلة مباشرة بفقدان إحساس مثانة بعد ولادة أيضاً إطلاقاً.' },
      { en: 'Sleeping normally does not cause retention beyond ordinary bladder filling overnight.', ar: 'نوم طبيعي لا يسبب احتباساً بعد امتلاء مثانة عادي ليلاً عادة.' },
    ],
  },
  'q-L10-021-05': {
    vignette: { en: 'Breast engorgement timing is anticipated in first week feeding support.', ar: 'يُتوقع توقيت احتقان ثدي بدعم إطعام أسبوع أول بعد ولادة للمرأة.' },
    optionRationales: [
      { en: 'Day one colostrum volumes are small; engorgement comes with milk production.', ar: 'يوم أول أحجام لبأ صغيرة واحتقان يأتي بإنتاج حليب لاحقاً تدريجياً.' },
      { en: 'Correct — engorgement peaks around days three to five as milk production increases.', ar: 'صحيح — احتقان يبلغ ذروة حول أيام ثلاثة لخمسة إذ يزيد إنتاج حليب.' },
      { en: 'By two weeks feeding usually settles and engorgement has typically resolved.', ar: 'بأسبوعين إطعام يستقر عادة واحتقان زال نموذجياً لدى معظم نساء مرضعة.' },
      { en: 'A month later new engorgement suggests blocked duct or mastitis instead.', ar: 'شهر لاحقاً احتقان جديد يشير قناة مسدودة أو التهاب ثدي بدلاً.' },
    ],
  },
  'q-L10-021-06': {
    vignette: { en: 'Constipation after birth worries a woman with perineal stitches healing.', ar: 'إمساك بعد ولادة يقلق امرأة بغرز عجان تلتئم بجناح ما بعد ولادة.' },
    optionRationales: [
      { en: 'Bed rest slows bowel motility and worsens postpartum constipation further still.', ar: 'راحة سرير تبطئ حركة أمعاء وتفاقم إمساك بعد ولادة أكثر كثيراً.' },
      { en: 'Low fibre hardens stool and increases straining against healing perineal tissues.', ar: 'ألياف منخفضة تصلب برازاً وتزيد إجهاداً ضد أنسجة عجان تلتئم تدريجياً.' },
      { en: 'Correct — fluids, fibre and early walking stimulate bowel motility after birth safely.', ar: 'صحيح — سوائل وألياف ومشي مبكر تحفز حركة أمعاء بعد ولادة بأمان.' },
      { en: 'Withholding fluids dehydrates and hardens stool, worsening constipation and haemorrhoid pain.', ar: 'حجب سوائل يجفف ويصلب برازاً مفاقماً إمساكاً وألم بواسير لدى المرأة.' },
    ],
  },
  'q-L10-021-07': {
    vignette: { en: 'Afterpains intensity differences are explained during postnatal ward teaching rounds.', ar: 'تُشرح فروق شدة آلام بعدية أثناء جولات تعليم جناح ما بعد ولادة.' },
    optionRationales: [
      { en: 'Sleep amount does not drive uterine contraction pain after birth physiologically.', ar: 'كمية نوم لا تقود ألم انقباض رحم بعد ولادة فيزيولوجياً إطلاقاً.' },
      { en: 'Walking eases discomfort generally rather than intensifying afterpains through oxytocin release.', ar: 'مشي يخفف انزعاجاً عموماً بدل تكثيف آلام بعدية بإطلاق أوكسيتوسين هرمونياً.' },
      { en: 'Fasting has no hormonal link to stronger postpartum uterine contractions either.', ar: 'صيام بلا صلة هرمونية بانقباضات رحم أقوى بعد ولادة أيضاً إطلاقاً.' },
      { en: 'Correct — breastfeeding releases oxytocin, contracting uterus and intensifying afterpains during feeds.', ar: 'صحيح — رضاعة تطلق أوكسيتوسين مقبضة رحماً ومكثفة آلاماً بعدية أثناء رضعات طفل.' },
    ],
  },
  'q-L10-021-08': {
    vignette: { en: 'Postpartum infection signs are taught before discharge home with baby.', ar: 'تُعلّم علامات عدوى بعد ولادة قبل خروج منزلاً بطفل حديث ولادة.' },
    optionRationales: [
      { en: 'Correct — fever with offensive lochia suggests endometritis needing urgent medical review promptly.', ar: 'صحيح — حمى بهلابة كريهة تشير التهاب بطانة رحم يحتاج مراجعة طبية عاجلة.' },
      { en: 'Mild tiredness is expected with newborn care and broken sleep patterns.', ar: 'تعب خفيف متوقع برعاية وليد وأنماط نوم متقطعة لدى أم جديدة.' },
      { en: 'Hunger reflects recovery and breastfeeding energy demands, not uterine infection signs.', ar: 'جوع يعكس تعافياً ومتطلبات طاقة رضاعة لا علامات عدوى رحم إطلاقاً.' },
      { en: 'Red lochia in first days is normal unless heavy, offensive or febrile.', ar: 'هلابة حمراء بأيام أولى طبيعية إلا ثقيلة أو كريهة أو محمومة.' },
    ],
  },
  'q-L10-021-09': {
    vignette: { en: 'Leg symptoms after birth are triaged for thrombosis red flags.', ar: 'تُفرز أعراض ساق بعد ولادة لعلامات تخثر حمراء بجناح ما بعد ولادة.' },
    optionRationales: [
      { en: 'Bilateral mild ache commonly reflects exertion and fluid shifts after birth.', ar: 'ألم خفيف ثنائي يعكس عادة جهداً وتحولات سوائل بعد ولادة طبيعياً.' },
      { en: 'Correct — unilateral calf pain and swelling are classic deep vein thrombosis flags.', ar: 'صحيح — ألم وتورم ساق أحاديا علامتا جلطة وريدية عميقة كلاسيكيتان خطيرتان عاجلاً.' },
      { en: 'Itching alone suggests skin irritation rather than venous thrombosis in leg.', ar: 'حكة وحدها تشير تهيج جلد بدل تخثر وريدي بساق لدى المرأة.' },
      { en: 'Dry skin is a dermatological issue unrelated to postpartum thrombosis assessment.', ar: 'جلد جاف قضية جلدية غير مرتبطة بتقييم تخثر بعد ولادة إطلاقاً.' },
    ],
  },
  'q-L10-021-10': {
    vignette: { en: 'A boggy uterus with heavy bleeding is found on day two.', ar: 'يُوجد رحم رخو بنزيف ثقيل بيوم ثانٍ بعد ولادة بجناح أمومة.' },
    optionRationales: [
      { en: 'Oral iron treats later anaemia, not acute atonic haemorrhage happening now.', ar: 'حديد فموي يعالج فقر دم لاحقاً لا نزيف وهن حاداً حاصلاً الآن.' },
      { en: 'Observation alone lets atonic bleeding continue toward hypovolaemic shock without intervention.', ar: 'ملاحظة وحدها تتيح نزيف وهن يستمر نحو صدمة نقص حجم دون تدخل.' },
      { en: 'Correct — massage fundus, give prescribed uterotonic and escalate for atonic haemorrhage urgently.', ar: 'صحيح — دلّك قاعاً وأعط مقبض رحم موصوفاً وصعّد لنزيف وهن عاجلاً.' },
      { en: 'Discharge during heavy atonic bleeding would endanger her life at home.', ar: 'خروج أثناء نزيف وهن ثقيل يعرض حياتها خطراً بالمنزل دون مراقبة.' },
    ],
  },
  'q-L10-021-11': {
    vignette: { en: 'Hopelessness and inability to care for baby are disclosed quietly.', ar: 'يُفصح يأس وعدم قدرة رعاية طفل بهدوء بجناح ما بعد ولادة.' },
    optionRationales: [
      { en: 'Calling it normal dismisses possible postnatal depression needing assessment and support.', ar: 'تسميته طبيعياً يرفض اكتئاباً بعد ولادة محتملاً يحتاج تقييماً ودعماً مناسبين.' },
      { en: 'Ignoring hopelessness risks harm to mother and baby without safety assessment.', ar: 'تجاهل يأس يخاطر بضرر أم وطفل دون تقييم سلامة مناسب أبداً.' },
      { en: 'Sleep advice alone cannot assess mood, safety or support needs adequately.', ar: 'نصيحة نوم وحدها لا تقيم مزاجاً وسلامة أو احتياجات دعم كفاية.' },
      { en: 'Correct — ask sensitively about mood and safety, and refer for support promptly.', ar: 'صحيح — اسأل بحساسية مزاجاً وسلامة وأحل لدعم فوراً دون تأخير أبداً.' },
    ],
  },
  'q-L10-021-12': {
    vignette: { en: 'Pelvic floor recovery teaching is given before postnatal discharge home.', ar: 'يُعطى تعليم تعافي قاع حوض قبل خروج بعد ولادة منزلاً للمرأة.' },
    optionRationales: [
      { en: 'Correct — regular pelvic floor exercises strengthen support, reducing incontinence and prolapse risk.', ar: 'صحيح — تمارين قاع حوض منتظمة تقوي دعماً مخففة سلساً وخطر هبوط.' },
      { en: 'Heavy lifting early strains healing pelvic floor and perineal tissues unnecessarily.', ar: 'رفع ثقيل مبكر يجهد قاع حوض وأنسجة عجان تلتئم دون ضرورة.' },
      { en: 'Long standing increases pelvic pressure without strengthening muscles supporting pelvic organs.', ar: 'وقوف طويل يزيد ضغط حوض دون تقوية عضلات داعمة أعضاء حوض.' },
      { en: 'Straining at stool weakens pelvic floor and worsens haemorrhoids after birth.', ar: 'إجهاد براز يضعف قاع حوض ويفاقم بواسير بعد ولادة لدى المرأة.' },
    ],
  },
  // quiz-NV-L10-023 — Breastfeeding Support and Common Challenges
  'q-L10-023-01': {
    vignette: { en: 'Milk production hormones are explained during antenatal breastfeeding education class.', ar: 'تُشرح هرمونات إنتاج حليب أثناء صف تعليم رضاعة قبل ولادة للأمهات.' },
    optionRationales: [
      { en: 'Oxytocin ejects milk through let-down reflex rather than producing it initially.', ar: 'أوكسيتوسين يقذف حليباً بمنعكس إدرار بدل إنتاجه أولاً بغدد ثدي الأم.' },
      { en: 'Insulin regulates glucose and does not drive milk synthesis in breast.', ar: 'إنسولين ينظم غلوكوزاً ولا يقود تركيب حليب بثدي أم مرضعة إطلاقاً.' },
      { en: 'Thyroxine sets metabolic rate, not mammary milk production after birth either.', ar: 'ثيروكسين يضبط معدل أيض لا إنتاج حليب ثدي بعد ولادة أيضاً.' },
      { en: 'Correct — prolactin produces milk, rising with suckling and frequent effective feeding.', ar: 'صحيح — برولاكتين ينتج حليباً مرتفعاً بمص وإطعام فعال متكرر لطفل رضيع.' },
    ],
  },
  'q-L10-023-02': {
    vignette: { en: 'Attachment is observed during a breastfeed on postnatal ward today.', ar: 'يُلاحظ تعلق أثناء رضعة بجناح ما بعد ولادة اليوم للأم والطفل.' },
    optionRationales: [
      { en: 'Correct — wide mouth with slow deep sucks and swallowing shows good attachment.', ar: 'صحيح — فم واسع بمصات عميقة بطيئة وبلع يظهر تعلقاً جيداً بالثدي.' },
      { en: 'Clicking sounds suggest poor seal and shallow attachment needing position correction.', ar: 'أصوات نقر تشير ختماً ضعيفاً وتعلقاً ضحلاً يحتاج تصحيح وضعية رضاعة.' },
      { en: 'Painful nipples usually indicate shallow attachment traumatising nipple tissue during feeds.', ar: 'حلمات مؤلمة تشير عادة تعلقاً ضحلاً يرض نسيج حلمة أثناء رضعات.' },
      { en: 'Shallow fast sucking transfers little milk and tires baby without feeding.', ar: 'مص ضحل سريع ينقل حليباً قليلاً ويتعب طفلاً دون إطعام فعال.' },
    ],
  },
  'q-L10-023-03': {
    vignette: { en: 'Exclusive breastfeeding duration guidance is discussed with expectant parents antenatally.', ar: 'تُناقش إرشادات مدة رضاعة حصرية مع والدين منتظرين قبل ولادة بعيادة.' },
    optionRationales: [
      { en: 'One week is far shorter than recommended exclusive breastfeeding duration guidance.', ar: 'أسبوع واحد أقصر بكثير من إرشاد مدة رضاعة حصرية موصى بها.' },
      { en: 'Correct — exclusive breastfeeding is recommended for about the first six months of life.', ar: 'صحيح — رضاعة حصرية موصى بها نحو ستة أشهر أولى من حياة طفل.' },
      { en: 'Three years exclusive would delay complementary foods far beyond developmental needs.', ar: 'ثلاث سنوات حصرية تؤخر أطعمة تكميلية بعد احتياجات تطور بكثير جداً.' },
      { en: 'One day gives none of the sustained benefits exclusive breastfeeding provides.', ar: 'يوم واحد لا يعطي فوائد مستدامة توفرها رضاعة حصرية لطفل رضيع.' },
    ],
  },
  'q-L10-023-04': {
    vignette: { en: 'Painful breast engorgement develops as milk comes in after birth.', ar: 'احتقان ثدي مؤلم يتطور إذ يأتي حليب بعد ولادة لدى الأم.' },
    optionRationales: [
      { en: 'Stopping feeding worsens stasis, pain and mastitis risk in engorged breasts.', ar: 'إيقاف إطعام يفاقم ركوداً وألماً وخطر التهاب ثدي بأثداء محتقنة كثيراً.' },
      { en: 'Hot baths alone may increase swelling without removing milk effectively either.', ar: 'حمامات حارة وحدها قد تزيد تورماً دون إزالة حليب بفعالية أيضاً.' },
      { en: 'Correct — frequent feeding removes milk and cold packs reduce swelling and discomfort.', ar: 'صحيح — إطعام متكرر يزيل حليباً وكمادات باردة تقلل تورماً وانزعاجاً لدى أم.' },
      { en: 'Tight binding obstructs drainage and increases engorgement and mastitis risk significantly.', ar: 'ربط ضيق يعيق تصريفاً ويزيد احتقاناً وخطر التهاب ثدي بشكل كبير.' },
    ],
  },
  'q-L10-023-05': {
    vignette: { en: 'Nipple pain during feeds is assessed with observed attachment check.', ar: 'يُقيّم ألم حلمة أثناء رضعات بفحص تعلق ملاحظ بجناح ما بعد ولادة.' },
    optionRationales: [
      { en: 'Infection can occur, but pain usually starts with attachment problems first.', ar: 'عدوى قد تحدث لكن ألماً يبدأ عادة مشكلات تعلق أولاً بالرضاعة.' },
      { en: 'Low supply does not itself cause nipple trauma pain during feeding.', ar: 'إمداد منخفض لا يسبب نفسه ألم رض حلمة أثناء إطعام طفل.' },
      { en: 'Persistent nipple pain is not normal and should never be dismissed.', ar: 'ألم حلمة مستمر ليس طبيعياً ويجب ألا يُرفض أبداً دون تقييم.' },
      { en: 'Correct — poor attachment compresses nipple tissue, so correct positioning first before anything.', ar: 'صحيح — تعلق ضعيف يضغط نسيج حلمة فصحح وضعية أولاً قبل أي شيء.' },
    ],
  },
  'q-L10-023-06': {
    vignette: { en: 'A red painful breast segment with fever suggests mastitis developing.', ar: 'قطعة ثدي حمراء مؤلمة بحمى تشير التهاب ثدي يتطور لدى أم مرضعة.' },
    optionRationales: [
      { en: 'Correct — continued feeding drains breast while medical review assesses antibiotic need promptly.', ar: 'صحيح — إطعام مستمر يصرف ثدياً بينما مراجعة طبية تقيم حاجة مضاد حيوي.' },
      { en: 'Stopping feeding worsens milk stasis and abscess risk in mastitis significantly.', ar: 'إيقاف إطعام يفاقم ركود حليب وخطر خراج بالتهاب ثدي بشكل كبير.' },
      { en: 'Antibiotics without drainage leave infected milk stasis unresolved in affected segment.', ar: 'مضادات دون تصريف تترك ركود حليب مصاباً غير محلول بقطعة متأثرة.' },
      { en: 'Avoiding cold packs is irrelevant; drainage and review are the priorities.', ar: 'تجنب كمادات باردة غير ذي صلة فتصريف ومراجعة أولويتان أساسيتان للعلاج.' },
    ],
  },
  'q-L10-023-07': {
    vignette: { en: 'Milk supply concerns are explored with a mother feeding frequently.', ar: 'تُستكشف مخاوف إمداد حليب مع أم تطعم بتكرار بجناح ما بعد ولادة.' },
    optionRationales: [
      { en: 'Long scheduled gaps reduce demand signalling and gradually lower milk production.', ar: 'فجوات مجدولة طويلة تقلل إشارة طلب وتخفض تدريجياً إنتاج حليب ثدي الأم.' },
      { en: 'Correct — frequent effective feeding drives supply because demand controls milk production physiologically.', ar: 'صحيح — إطعام فعال متكرر يقود إمداداً لأن طلباً يضبط إنتاج حليب فيزيولوجياً.' },
      { en: 'Restricting water dehydrates mother without increasing milk volume for baby either.', ar: 'تقييد ماء يجفف أماً دون زيادة حجم حليب لطفل أيضاً إطلاقاً.' },
      { en: 'Routine top-ups reduce breast demand and can undermine supply establishment early.', ar: 'إضافات روتينية تقلل طلب ثدي وقد تقوض تأسيس إمداد مبكراً كثيراً جداً.' },
    ],
  },
  'q-L10-023-08': {
    vignette: { en: 'Expressed milk storage is taught before discharge from postnatal ward.', ar: 'يُعلّم تخزين حليب معصر قبل خروج من جناح ما بعد ولادة.' },
    optionRationales: [
      { en: 'Days at room temperature allow bacterial growth in expressed breast milk.', ar: 'أيام بحرارة غرفة تتيح نمو بكتيريا بحليب ثدي معصر مخزن بأمان.' },
      { en: 'Sunlight warms milk and degrades nutrients while encouraging bacterial multiplication rapidly.', ar: 'ضوء شمس يدفئ حليباً ويتلف مغذيات مشجعاً تكاثر بكتيريا بسرعة كبيرة.' },
      { en: 'Correct — refrigerate promptly in clean covered container labelled with date expressed.', ar: 'صحيح — برّد فوراً بحاوية نظيفة مغطاة موسومة بتاريخ عصر حليب ثدي.' },
      { en: 'Uncovered storage invites contamination from fridge contents and airborne microbes daily.', ar: 'تخزين مكشوف يدعو تلوثاً من محتويات ثلاجة وميكروبات هواء يومياً كثيراً.' },
    ],
  },
  'q-L10-023-09': {
    vignette: { en: 'Rooming-in arrangements are explained on the postnatal ward this evening.', ar: 'تُشرح ترتيبات إقامة معاً بجناح ما بعد ولادة هذا المساء للأمهات.' },
    optionRationales: [
      { en: 'Rooming-in increases mother-baby contact, the opposite of reducing it at all.', ar: 'إقامة معاً تزيد تلامس أم طفل عكس تقليله إطلاقاً أبداً نهائياً.' },
      { en: 'Separating them describes nursery care, not rooming-in practice supporting breastfeeding establishment.', ar: 'فصلهما يصف رعاية حضانة لا ممارسة إقامة تدعم تأسيس رضاعة طبيعية.' },
      { en: 'Limiting feeds undermines demand-led supply that rooming-in is designed to support.', ar: 'تقييد رضعات يقوض إمداداً قائداً طلباً صممت إقامة معاً لدعمه أساساً.' },
      { en: 'Correct — keeping baby close allows feeding on demand and responsive cue recognition.', ar: 'صحيح — إبقاء طفل قريباً يتيح إطعاماً عند طلب وتعرف إشارات مستجيبة مبكراً.' },
    ],
  },
  'q-L10-023-10': {
    vignette: { en: 'Fever with a red painful breast presents during breastfeeding week.', ar: 'حمى بثدي أحمر مؤلم تظهر أثناء أسبوع رضاعة لدى أم جديدة.' },
    optionRationales: [
      { en: 'Correct — advise continued feeding and arrange medical review for likely mastitis promptly.', ar: 'صحيح — انصح إطعاماً مستمراً ورتب مراجعة طبية لالتهاب ثدي محتمل فوراً الآن.' },
      { en: 'Stopping feeding worsens stasis and risks breast abscess formation developing quickly.', ar: 'إيقاف إطعام يفاقم ركوداً ويخاطر بتشكل خراج ثدي يتطور بسرعة كبيرة.' },
      { en: 'Ice alone may soothe but cannot assess infection needing antibiotic treatment.', ar: 'ثلج وحده قد يهدئ لكن لا يقيم عدوى تحتاج علاج مضاد حيوي.' },
      { en: 'Ignoring mastitis risks sepsis and abscess in a breastfeeding mother untreated.', ar: 'تجاهل التهاب ثدي يخاطر بإنتان وخراج لدى أم مرضعة غير معالجة.' },
    ],
  },
  'q-L10-023-11': {
    vignette: { en: 'A mother fears she has no milk on day two.', ar: 'تخاف أم ألا حليب لديها بيوم ثانٍ بعد ولادة طفلها الجديد.' },
    optionRationales: [
      { en: 'Formula only undermines supply establishment when colostrum feeding is physiologically normal.', ar: 'حليب صناعي فقط يقوض تأسيس إمداد عندما إطعام لبأ طبيعي فيزيولوجياً.' },
      { en: 'Correct — explain colostrum volumes are small and support frequent feeding and attachment.', ar: 'صحيح — اشرح أحجام لبأ صغيرة وادعم إطعاماً متكرراً وتعلقاً جيداً بالثدي.' },
      { en: 'Declaring supply failed is inaccurate and destroys confidence on day two.', ar: 'إعلان فشل إمداد غير دقيق ويدمر ثقة بيوم ثانٍ بعد ولادة.' },
      { en: 'Stopping feeding removes demand signal needed for milk production to increase.', ar: 'إيقاف إطعام يزيل إشارة طلب مطلوبة لزيادة إنتاج حليب ثدي الأم.' },
    ],
  },
  'q-L10-023-12': {
    vignette: { en: 'Feeding choices are discussed respectfully without pressure on the mother.', ar: 'تُناقش خيارات إطعام باحترام دون ضغط على أم بجناح ما بعد ولادة.' },
    optionRationales: [
      { en: 'Pressure undermines autonomy and can damage trust and mental health postpartum.', ar: 'ضغط يقوض استقلالية وقد يضر ثقة وصحة نفسية بعد ولادة كثيراً.' },
      { en: 'Refusing help abandons her whatever feeding method she ultimately chooses freely.', ar: 'رفض مساعدة يتركها أي طريقة إطعام تختارها أخيراً بحرية كاملة أبداً.' },
      { en: 'Correct — discuss benefits honestly and support her informed decision without judgement either way.', ar: 'صحيح — ناقش فوائد بصدق وادعم قرارها المستنير دون حكم بأي اتجاه.' },
      { en: 'Judging her choices is unprofessional and may deter seeking feeding support.', ar: 'حكم خياراتها غير مهني وقد يردع طلب دعم إطعام مستقبلاً كثيراً.' },
    ],
  },
};
