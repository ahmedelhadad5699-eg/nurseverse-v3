/**
 * Phase 67 question depth, batch 67 — quiz-NV-L07-015 (Nutrition in
 * Older Adults), quiz-NV-L07-016 (Nutrition in Critical Illness and
 * Recovery), quiz-NV-L07-017 (Cultural and Religious Influences on Food
 * Choices), quiz-NV-L07-018 (Swallowing Difficulties and Aspiration
 * Precautions), quiz-NV-L07-019 (Enteral Feeding: Indications, Routes
 * and Formula Types) and quiz-NV-L07-020 (Enteral Feeding: Nasogastric
 * Tube Insertion and Care).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH67_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L07-015 — Nutrition in Older Adults
  'q-L07-015-01': {
    vignette: { en: 'Older man forgets drinking despite warm weather and dry mouth.', ar: 'رجل مسن ينسى شرباً رغم طقس دافئ وفم جاف.' },
    optionRationales: [
      { en: 'Thirst blunts with ageing, it does not increase reliably.', ar: 'عطش يضعف مع تقدم عمر، لا يزيد بثقة أبداً.' },
      { en: 'Saliva often decreases with medicines, worsening dry mouth eating.', ar: 'لعاب ينقص غالباً مع أدوية، مفاقماً جفاف فم أكل.' },
      { en: 'Digestion does not speed up as defining older-age change.', ar: 'هضم لا يتسارع كتغير معرف لعمر متقدم في إنسان.' },
      { en: 'Correct — reduced thirst sensation makes dehydration more likely silently.', ar: 'صحيح — إحساس عطش منخفض يجعل جفافاً محتملاً بصمت أكثر.' },
    ],
  },
  'q-L07-015-02': {
    vignette: { en: 'Fracture clinic reviews diet for an older woman bones.', ar: 'عيادة كسور تراجع حمية عظام امرأة مسنة بعد سقوط.' },
    optionRationales: [
      { en: 'Correct — calcium with vitamin D supports bone mineral density.', ar: 'صحيح — كالسيوم مع فيتامين د يدعم كثافة معدن عظام.' },
      { en: 'Vitamin C alone cannot mineralise bone or prevent osteoporosis.', ar: 'فيتامين سي وحده لا يمعدن عظاماً أو يمنع هشاشة.' },
      { en: 'Excess sodium increases calcium excretion, harming bone balance overall.', ar: 'صوديوم مفرط يزيد إفراز كالسيوم، مضراً توازن عظام عموماً.' },
      { en: 'Fibre aids bowel, not primary bone-building nutrient pair needed.', ar: 'ألياف تساعد أمعاء، ليست زوج عناصر بناء عظام أساسياً.' },
    ],
  },
  'q-L07-015-03': {
    vignette: { en: 'Retired patient activity and muscle mass gradually decline together.', ar: 'مريض متقاعد نشاطه وكتلة عضلاته ينخفضان تدريجياً معاً ببطء.' },
    optionRationales: [
      { en: 'Energy needs do not double in later life generally.', ar: 'احتياجات طاقة لا تتضاعف في عمر متأخر عموماً أبداً.' },
      { en: 'Correct — lower muscle activity reduces total energy needs daily.', ar: 'صحيح — عضلات ونشاط أقل يقللان احتياجات طاقة يومية كلية.' },
      { en: 'Adolescent growth demands far exceed older adult maintenance energy.', ar: 'مطالب نمو مراهق تتجاوز بكثير طاقة صيانة مسن بالغ.' },
      { en: 'Activity level strongly influences energy expenditure at every age.', ar: 'مستوى نشاط يؤثر بقوة إنفاق طاقة في كل عمر.' },
    ],
  },
  'q-L07-015-04': {
    vignette: { en: 'Dementia resident struggles using cutlery at communal lunch table.', ar: 'مقيم خرف يكافح استخدام أدوات مائدة طاولة غداء جماعية.' },
    optionRationales: [
      { en: 'Removing choices undermines autonomy and may reduce intake further.', ar: 'إزالة خيارات تقوض استقلالاً وقد تقلل تناولاً أكثر فأكثر.' },
      { en: 'Rushing meals increases anxiety, choking risk and food refusal.', ar: 'استعجال وجبات يزيد قلقاً وخطر اختناق ورفض طعام مقدم.' },
      { en: 'Correct — finger foods enable self-feeding when utensils become difficult.', ar: 'صحيح — أطعمة أصابع تمكن إطعاماً ذاتياً عندما تصعب أدوات.' },
      { en: 'Cold-only food is unappetising and nutritionally unnecessary restriction imposed.', ar: 'طعام بارد فقط غير شهي وقيد غذائي غير ضروري.' },
    ],
  },
  'q-L07-015-05': {
    vignette: { en: 'Clothes loosen noticeably over three months without dieting effort.', ar: 'ملابس تتسع بوضوح خلال ثلاثة شهور دون جهد حمية.' },
    optionRationales: [
      { en: 'Praising unintentional loss may celebrate undiagnosed disease or malnutrition.', ar: 'مدح فقدان غير مقصود قد يحتفل مرضاً غير مشخص.' },
      { en: 'Reducing fluids worsens dehydration and does not investigate cause.', ar: 'تقليل سوائل يفاقم جفافاً ولا يحقق سبب فقدان وزن.' },
      { en: 'Waiting six months lets treatable causes progress unchecked dangerously.', ar: 'انتظار ستة شهور يترك أسباباً قابلة علاج تتقدم بخطورة.' },
      { en: 'Correct — screen nutritional risk, report provider and dietitian promptly.', ar: 'صحيح — افحص خطراً غذائياً وأبلغ طبيباً وأخصائي تغذية فوراً.' },
    ],
  },
  'q-L07-015-06': {
    vignette: { en: 'Older patient on heart medicine develops nausea, appetite vanishes.', ar: 'مريض مسن على دواء قلب يطور غثياناً، شهية تختفي.' },
    optionRationales: [
      { en: 'Correct — digoxin toxicity commonly causes anorexia nausea in elders.', ar: 'صحيح — سمية ديجوكسين تسبب فقدان شهية وغثياناً مسنين شائعاً.' },
      { en: 'Vitamin D supplementation does not typically suppress appetite severely.', ar: 'مكمل فيتامين د لا يكبح شهية بشدة عادة أبداً.' },
      { en: 'Calcium alone is not classic appetite-reducing medicine side effect.', ar: 'كالسيوم وحده ليس أثر دواء كلاسيكياً مخفض شهية إنسان.' },
      { en: 'That phrase describes no recognised appetite side effect mechanism.', ar: 'تلك عبارة لا تصف آلية أثر شهية معروفة طبياً.' },
    ],
  },
  'q-L07-015-07': {
    vignette: { en: 'Loose dentures click painfully whenever resident tries chewing meat.', ar: 'أطقم أسنان رخوة تطقطق مؤلماً كلما حاول مقيم مضغ.' },
    optionRationales: [
      { en: 'Reducing meals accelerates weight loss caused by chewing difficulty.', ar: 'تقليل وجبات يعجل فقدان وزن سببه صعوبة مضغ طعام.' },
      { en: 'Correct — dental refit plus temporary texture adjustment restores intake.', ar: 'صحيح — إعادة ضبط أسنان مع تعديل قوام مؤقت يعيد.' },
      { en: 'Removing protein worsens sarcopenia and wound healing in elders.', ar: 'إزالة بروتين تفاقم ضمور عضلات وشفاء جروح لدى مسنين.' },
      { en: 'Waiting leaves painful cause untreated while nutrition keeps falling.', ar: 'انتظار يترك سبباً مؤلماً دون علاج بينما تغذية تنخفض.' },
    ],
  },
  'q-L07-015-08': {
    vignette: { en: 'Care home hydration round offers drinks throughout the day.', ar: 'جولة ترطيب دار رعاية تقدم مشروبات طوال يوم مقيمين مسنين.' },
    optionRationales: [
      { en: 'That tiny volume guarantees dehydration in an older adult.', ar: 'ذلك حجم ضئيل يضمن جفافاً في بالغ مسن تماماً.' },
      { en: 'That volume is far below ordinary daily fluid needs.', ar: 'ذلك حجم أقل بكثير من احتياجات سوائل يومية عادية.' },
      { en: 'Correct — around that range maintains hydration without restriction orders.', ar: 'صحيح — حوالي نطاق ذلك يحافظ ترطيباً دون أوامر تقييد.' },
      { en: 'That excessive volume risks hyponatraemia and cardiac fluid overload.', ar: 'ذلك حجم مفرط يعرض نقص صوديوم وفرط سوائل قلب.' },
    ],
  },
  'q-L07-015-09': {
    vignette: { en: 'Nurse assists a frail resident who eats very slowly.', ar: 'ممرضة تساعد مقيماً ضعيفاً يأكل ببطء شديد جداً يومياً.' },
    optionRationales: [
      { en: 'Standing rushed feeding feels coercive and risks choking episodes.', ar: 'إطعام واقف مستعجل يبدو قسرياً ويعرض نوبات اختناق خطيرة.' },
      { en: 'Talking over patient excludes them and breaches dignity respect.', ar: 'حديث فوق مريض يستبعده ويخرق كرامة واحترام رعاية إنسانية.' },
      { en: 'Cutting food publicly without asking infantilises an adult resident.', ar: 'قطع طعام علناً دون سؤال يعامل مقيماً بالغاً كطفل.' },
      { en: 'Correct — sit eye level, assist patient pace respectfully unhurried.', ar: 'صحيح — اجلس مستوى عين وساعد إيقاع مريض باحترام.' },
    ],
  },
  'q-L07-015-10': {
    vignette: { en: 'Widowed older woman eats alone and mood keeps sinking.', ar: 'امرأة مسنة أرملة تأكل وحدها ومزاجها يواصل هبوطاً مستمراً.' },
    optionRationales: [
      { en: 'Correct — screen depression malnutrition, meal company and refer support.', ar: 'صحيح — افحص اكتئاباً وسوء تغذية ورفقة وجبات وأحل دعماً.' },
      { en: 'Diet prescription alone ignores grief isolation driving poor intake.', ar: 'وصفة حمية وحدها تتجاهل حزناً وعزلة يقودان ضعف تناول.' },
      { en: 'Assuming ageing normalises treatable depression and malnutrition risk together.', ar: 'افتراض شيخوخة يطبع اكتئاباً قابل علاج وخطر سوء تغذية.' },
      { en: 'Discharge without follow-up abandons vulnerable bereaved older woman completely.', ar: 'خروج دون متابعة يتخلى امرأة مسنة ثكلى ضعيفة كلياً.' },
    ],
  },
  'q-L07-015-11': {
    vignette: { en: 'High-protein plan conflicts with advanced kidney disease history recorded.', ar: 'خطة بروتين عالٍ تتعارض تاريخ مرض كلى متقدم مسجل.' },
    optionRationales: [
      { en: 'Increasing anyway may raise urea and worsen kidney burden.', ar: 'زيادة رغم ذلك قد ترفع يوريا وتفاقم عبء كلى.' },
      { en: 'Correct — clarify provider dietitian before increasing protein intake amount.', ar: 'صحيح — وضح طبيباً وأخصائي تغذية قبل زيادة تناول بروتين.' },
      { en: 'Stopping fluids is unrelated dangerous response to protein question.', ar: 'إيقاف سوائل استجابة خطيرة لا علاقة بسؤال بروتين غذائي.' },
      { en: 'Ignoring kidney disease risks harm from unadjusted protein load.', ar: 'تجاهل مرض كلى يعرض ضرراً من حمل بروتين غير.' },
    ],
  },
  'q-L07-015-12': {
    vignette: { en: 'Grip weakens, walking slows, thigh muscles visibly shrink away.', ar: 'قبضة تضعف، مشي يبطئ، عضلات فخذ تنكمش بوضوح تدريجياً.' },
    optionRationales: [
      { en: 'Increased appetite does not define muscle wasting syndrome sarcopenia.', ar: 'شهية متزايدة لا تعرف متلازمة هدر عضلات ضمور شيخوخة.' },
      { en: 'Warm skin reflects perfusion, not strength or muscle mass.', ar: 'جلد دافئ يعكس تروية، لا قوة أو كتلة عضلات.' },
      { en: 'Correct — weak grip slow gait muscle loss hallmark sarcopenia.', ar: 'صحيح — قبضة ضعيفة مشي بطيء فقدان عضلات سمة ضمور.' },
      { en: 'Rapid gain suggests fluid fat, not sarcopenia diagnostic feature.', ar: 'زيادة سريعة توحي سوائل ودهوناً، ليست سمة تشخيص ضمور.' },
    ],
  },
  // quiz-NV-L07-016 — Nutrition in Critical Illness and Recovery
  'q-L07-016-01': {
    vignette: { en: 'Ventilated patient gut works but cannot eat safely orally.', ar: 'مريض تنفس صناعي أمعاؤه تعمل لكن لا يأكل فموياً.' },
    optionRationales: [
      { en: 'Correct — enteral route maintains gut integrity and reduces infections.', ar: 'صحيح — طريق معوي يحافظ سلامة أمعاء ويقلل عدوى مريض.' },
      { en: 'Parenteral bypasses working gut, raising line infection risk unnecessarily.', ar: 'وريدي يتجاوز أمعاء عاملة، رافعاً خطر عدوى خط دون.' },
      { en: 'Rectal route cannot deliver adequate complete nutrition for ICU.', ar: 'طريق مستقيم لا يوفر تغذية كاملة كافية لعناية مركزة.' },
      { en: 'No feeding accelerates catabolism, weakness and poor recovery outcomes.', ar: 'لا تغذية تعجل هدماً وضعفاً ونتائج تعافٍ سيئة مريض.' },
    ],
  },
  'q-L07-016-02': {
    vignette: { en: 'ICU team plans first feed after haemodynamic stabilisation achieved.', ar: 'فريق عناية يخطط رضعة أولى بعد تحقيق استقرار ديناميكي.' },
    optionRationales: [
      { en: 'Waiting week starves gut and worsens catabolic muscle loss.', ar: 'انتظار أسبوع يجوع أمعاء ويفاقم فقدان عضلات هدمي شديد.' },
      { en: 'Correct — early enteral feeding within that window if stable.', ar: 'صحيح — تغذية معوية مبكرة ضمن نافذة تلك إن استقر.' },
      { en: 'Fortnight delay is far beyond early nutrition guidance recommendations.', ar: 'تأخير أسبوعين أبعد بكثير من توصيات تغذية مبكرة إرشادية.' },
      { en: 'Month without feeding is incompatible with critical illness recovery.', ar: 'شهر دون تغذية لا يتوافق تعافي مرض حرج خطير.' },
    ],
  },
  'q-L07-016-03': {
    vignette: { en: 'Tube feed runs while patient head remains elevated continuously.', ar: 'رضعة أنبوب تجري بينما رأس مريض يبقى مرتفعاً باستمرار.' },
    optionRationales: [
      { en: 'Appetite stimulation is not purpose in tube-fed sedated patient.', ar: 'تحفيز شهية ليس غرضاً مريض أنبوب مهدأ في عناية.' },
      { en: 'Glucose rise comes feed carbohydrate, not bed head elevation.', ar: 'ارتفاع سكر يأتي كربوهيدرات رضعة، لا رفع رأس سرير.' },
      { en: 'Correct — elevation reduces reflux and aspiration into airway lungs.', ar: 'صحيح — رفع يقلل ارتجاعاً وشفطاً إلى مجرى هواء.' },
      { en: 'Temperature lowering is unrelated to positioning during tube feeding.', ar: 'خفض حرارة لا علاقة بوضعية أثناء تغذية أنبوب مريض.' },
    ],
  },
  'q-L07-016-04': {
    vignette: { en: 'Severe infection hormones break down muscle for fuel rapidly.', ar: 'هرمونات عدوى شديدة تكسر عضلات وقوداً بسرعة كبيرة جداً.' },
    optionRationales: [
      { en: 'Anabolism builds tissue, opposite dominant critical illness metabolic state.', ar: 'بناء يبني أنسجة، عكس حالة أيض مرض حرج مهيمنة.' },
      { en: 'Hypometabolism only understates stress hypermetabolism and protein breakdown occurring.', ar: 'نقص أيض فقط يقلل فرط أيض إجهاد وتحلل بروتين.' },
      { en: 'Ketosis only misses main catabolic muscle wasting process underway.', ar: 'كيتوزية فقط تفوت عملية هدر عضلات هدمية رئيسية جارية.' },
      { en: 'Correct — critical illness drives catabolism and muscle protein breakdown.', ar: 'صحيح — مرض حرج يقود هدماً وتحلل بروتين عضلات جسم.' },
    ],
  },
  'q-L07-016-05': {
    vignette: { en: 'Feeding restarts after prolonged starvation and electrolytes plummet intracellularly.', ar: 'تغذية تستأنف بعد جوع طويل وأملاح تهبط داخل خلايا.' },
    optionRationales: [
      { en: 'Correct — phosphate potassium magnesium fall in refeeding syndrome dangerously.', ar: 'صحيح — فوسفات وبوتاسيوم ومغنيسيوم تهبط متلازمة إعادة تغذية بخطورة.' },
      { en: 'Sodium only misses hallmark intracellular electrolyte shifts causing arrhythmia.', ar: 'صوديوم فقط يفوت تحولات أملاح داخل خلايا مسببة اضطراب.' },
      { en: 'Calcium only is not defining refeeding electrolyte triad pattern.', ar: 'كالسيوم فقط ليس نمط ثلاثي أملاح إعادة تغذية معرفاً.' },
      { en: 'Glucose only ignores phosphate crash driving cardiac respiratory failure.', ar: 'سكر فقط يتجاهل انهيار فوسفات يقود فشل قلب وتنفس.' },
    ],
  },
  'q-L07-016-06': {
    vignette: { en: 'Severely malnourished patient is prepared for cautious feed restart.', ar: 'مريض سوء تغذية شديد يحضر إعادة رضعة حذرة تدريجية.' },
    optionRationales: [
      { en: 'Full-rate immediate feed precipitates refeeding electrolyte collapse and arrhythmia.', ar: 'رضعة معدل كامل فورية تعجل انهيار أملاح إعادة تغذية.' },
      { en: 'Correct — check replace electrolytes, give thiamine before feeding starts.', ar: 'صحيح — افحص عوض أملاحاً وأعط ثياميناً قبل بدء تغذية.' },
      { en: 'Withholding week prolongs starvation without reducing eventual refeeding risk.', ar: 'حجب أسبوع يطيل جوعاً دون تقليل خطر إعادة تغذية.' },
      { en: 'Stopping monitoring misses early electrolyte falls needing urgent correction.', ar: 'إيقاف مراقبة يفوت هبوط أملاح مبكراً يحتاج تصحيحاً عاجلاً.' },
    ],
  },
  'q-L07-016-07': {
    vignette: { en: 'Ventilator carbon dioxide climbs as feed rate keeps increasing.', ar: 'ثاني أكسيد كربون جهاز تنفس يصعد مع زيادة رضعة.' },
    optionRationales: [
      { en: 'Overfeeding raises metabolic rate, it does not lower metabolism.', ar: 'إفراط تغذية يرفع معدل أيض، لا يخفض أيض جسم.' },
      { en: 'Appetite reduction does not explain ventilator carbon dioxide retention.', ar: 'تقليل شهية لا يفسر احتباس ثاني أكسيد جهاز تنفس.' },
      { en: 'Correct — excess carbohydrate increases carbon dioxide production straining ventilation.', ar: 'صحيح — كربوهيدرات مفرطة تزيد إنتاج ثاني أكسيد مجهدة تنفساً.' },
      { en: 'Airway dilation would ease ventilation, opposite observed problem direction.', ar: 'توسع مجرى هواء يسهل تنفساً، عكس اتجاه مشكلة ملاحظة.' },
    ],
  },
  'q-L07-016-08': {
    vignette: { en: 'ICU glucose chart targets moderate control avoiding hypoglycaemia harm.', ar: 'مخطط سكر عناية يستهدف ضبطاً معتدلاً متجنباً ضرر هبوط.' },
    optionRationales: [
      { en: 'That range is severe hypoglycaemia, dangerous for brain function.', ar: 'ذلك نطاق هبوط سكر شديد، خطير لوظيفة دماغ إنسان.' },
      { en: 'That high range increases infection and poor healing risks.', ar: 'ذلك نطاق عالٍ يزيد عدوى ومخاطر شفاء سيئ جروح.' },
      { en: 'Tight near-normal target raises hypoglycaemia risk in critical illness.', ar: 'هدف ضيق شبه طبيعي يرفع خطر هبوط مرض حرج.' },
      { en: 'Correct — moderate range balances complications against hypoglycaemia risk safely.', ar: 'صحيح — نطاق معتدل يوازن مضاعفات ضد خطر هبوط بأمان.' },
    ],
  },
  'q-L07-016-09': {
    vignette: { en: 'ICU survivor legs feel weak after prolonged bed rest.', ar: 'ناجي عناية مركزة ساقاه ضعيفتان بعد راحة سرير طويلة.' },
    optionRationales: [
      { en: 'Correct — early mobilisation plus adequate protein rebuilds muscle function.', ar: 'صحيح — تحريك مبكر مع بروتين كافٍ يعيد بناء عضلات.' },
      { en: 'Bed rest low protein accelerates ICU-acquired weakness muscle wasting.', ar: 'راحة سرير بروتين منخفض تعجل ضعف عناية وهدر عضلات.' },
      { en: 'Fasting deprives recovering muscle amino acids and energy substrates.', ar: 'صيام يحرم عضلات متعافية أحماضاً أمينية وركائز طاقة لازمة.' },
      { en: 'Fluid restriction does not rebuild strength and risks dehydration.', ar: 'تقييد سوائل لا يعيد بناء قوة ويعرض جفاف جسم.' },
    ],
  },
  'q-L07-016-10': {
    vignette: { en: 'Gastric feed patient vomits repeatedly with high residual volumes.', ar: 'مريض رضعة معدة يتقيأ مراراً بأحجام متبقية عالية مقاسة.' },
    optionRationales: [
      { en: 'Increasing rate worsens gastric distension vomiting aspiration risk further.', ar: 'زيادة معدل تفاقم انتفاخ معدة وقيئاً وخطر شفط أكثر.' },
      { en: 'Correct — report, check position, consider prokinetics post-pyloric route options.', ar: 'صحيح — أبلغ وافحص موضعاً واعتبر محفزات وطريقاً بعد بواب.' },
      { en: 'Flushing more feed adds volume to intolerant stomach already.', ar: 'دفع رضعة أكثر يضيف حجماً معدة غير متحملة أصلاً.' },
      { en: 'Removing elevation increases reflux aspiration during vomiting episodes dangerously.', ar: 'إزالة رفع تزيد ارتجاعاً وشفطاً أثناء نوبات قيء بخطورة.' },
    ],
  },
  'q-L07-016-11': {
    vignette: { en: 'Day after refeeding heartbeat becomes irregular, muscles feel weak.', ar: 'يوم بعد إعادة تغذية نبض يضطرب وعضلات تشعر ضعفاً.' },
    optionRationales: [
      { en: 'Mild hunger is expected benign sign, not urgent alarm.', ar: 'جوع خفيف علامة حميدة متوقعة، ليس إنذاراً عاجلاً خطيراً.' },
      { en: 'Stable weight reassures and needs no urgent escalation action.', ar: 'وزن ثابت يطمئن ولا يحتاج إجراء تصعيد عاجل فوري.' },
      { en: 'Correct — arrhythmia weakness may signal severe refeeding electrolyte depletion.', ar: 'صحيح — اضطراب نظم وضعف قد يشيران نضوب أملاح إعادة.' },
      { en: 'Normal temperature is reassuring, not refeeding emergency warning sign.', ar: 'حرارة طبيعية مطمئنة، ليست علامة تحذير طارئ إعادة تغذية.' },
    ],
  },
  'q-L07-016-12': {
    vignette: { en: 'Recently extubated patient asks eagerly for a cup of tea.', ar: 'مريض نزع أنبوب حديثاً يطلب بحماس كوب شاي ساخن.' },
    optionRationales: [
      { en: 'Normal diet immediately risks aspiration from post-extubation swallowing dysfunction.', ar: 'حمية عادية فوراً تعرض شفطاً من خلل بلع بعد نزع.' },
      { en: 'Thin fluids test is hardest consistency and unsafe unscreened.', ar: 'اختبار سوائل رقيقة أصعب قوام وغير آمن دون فحص.' },
      { en: 'Parenteral nutrition bypasses gut unnecessarily before swallow assessment done.', ar: 'تغذية وريدية تتجاوز أمعاء دون داعٍ قبل تقييم بلع.' },
      { en: 'Correct — swallowing screen before any oral intake after extubation.', ar: 'صحيح — فحص بلع قبل أي تناول فموي بعد نزع.' },
    ],
  },
  // quiz-NV-L07-017 — Cultural and Religious Influences on Food Choices
  'q-L07-017-01': {
    vignette: { en: 'Halal menu planning excludes one meat from patient tray.', ar: 'تخطيط قائمة حلال يستبعد لحماً واحداً من صينية مريض.' },
    optionRationales: [
      { en: 'Properly slaughtered halal chicken is permitted in halal diet.', ar: 'دجاج حلال مذبوح صحيحاً مسموح في حمية حلال إسلامية.' },
      { en: 'Correct — pork is forbidden in halal dietary law observance.', ar: 'صحيح — لحم خنزير محظور في قانون حمية حلال.' },
      { en: 'Fish is generally permitted halal food for Muslim patients.', ar: 'سمك مسموح عموماً طعاماً حلالاً لمرضى مسلمين في مستشفى.' },
      { en: 'Lentils plant food contains nothing forbidden halal diet rules.', ar: 'عدس طعام نباتي لا يحوي محظوراً قواعد حمية حلال.' },
    ],
  },
  'q-L07-017-02': {
    vignette: { en: 'New patient food practices are unknown to ward team.', ar: 'ممارسات طعام مريض جديد غير معروفة لفريق جناح مستشفى.' },
    optionRationales: [
      { en: 'Assuming name stereotypes individual and often guesses practices wrongly.', ar: 'افتراض اسم ينمط فرداً ويخمن ممارسات خطأ غالباً جداً.' },
      { en: 'Colleagues cannot know personal preferences better than patient family.', ar: 'زملاء لا يعرفون تفضيلات شخصية أفضل من مريض وعائلة.' },
      { en: 'Correct — ask patient or family about actual food practices.', ar: 'صحيح — اسأل مريضاً أو عائلة عن ممارسات طعام فعلية.' },
      { en: 'Standard-only food ignores beliefs and may leave patient unfed.', ar: 'طعام قياسي فقط يتجاهل معتقدات وقد يترك مريضاً جائعاً.' },
    ],
  },
  'q-L07-017-03': {
    vignette: { en: 'Ramadan meal timings are planned around ward medicine rounds.', ar: 'أوقات وجبات رمضان تخطط حول جولات أدوية جناح مستشفى.' },
    optionRationales: [
      { en: 'Sunset to dawn reverses fast; eating happens those hours.', ar: 'غروب لفجر يعكس صياماً؛ أكل يحدث تلك ساعات ليلاً.' },
      { en: 'Fast occurs daily Ramadan, not weekends only observance pattern.', ar: 'صيام يحدث يومياً رمضان، لا عطلات نهاية أسبوع فقط.' },
      { en: 'One hour grossly understates dawn-to-sunset fasting duration daily.', ar: 'ساعة واحدة تقلل بشدة مدة صيام فجر لغروب يومياً.' },
      { en: 'Correct — abstain food drink from dawn until sunset daily.', ar: 'صحيح — امتنع طعاماً وشراباً من فجر حتى غروب يومياً.' },
    ],
  },
  'q-L07-017-04': {
    vignette: { en: 'Kosher tray preparation keeps two food groups strictly apart.', ar: 'تحضير صينية كوشر يبقي مجموعتي طعام منفصلتين بصرامة تامة.' },
    optionRationales: [
      { en: 'Correct — kosher law separates meat and dairy food consumption.', ar: 'صحيح — قانون كوشر يفصل استهلاك لحم وألبان طعاماً.' },
      { en: 'Rice bread are both grains, no separation rule applies.', ar: 'أرز وخبز حبوب كلاهما، لا قاعدة فصل تنطبق عليهما.' },
      { en: 'Fruit vegetables can combine freely under kosher dietary rules.', ar: 'فاكهة وخضار تجتمع بحرية تحت قواعد حمية كوشر يهودية.' },
      { en: 'Water tea separation is not kosher law requirement described.', ar: 'فصل ماء وشاي ليس متطلب قانون كوشر موصوفاً هنا.' },
    ],
  },
  'q-L07-017-05': {
    vignette: { en: 'Insulin-treated patient wishes fasting during upcoming religious month.', ar: 'مريض إنسولين يرغب صياماً أثناء شهر ديني قادم قريباً.' },
    optionRationales: [
      { en: 'Flat refusal dismisses beliefs without exploring safer fasting plan.', ar: 'رفض قاطع يرفض معتقدات دون استكشاف خطة صيام آمنة.' },
      { en: 'Correct — discuss provider plan doses checks safety before fasting.', ar: 'صحيح — ناقش طبيباً خطة جرعات وفحوص وسلامة قبل صيام.' },
      { en: 'Usual insulin without food plan risks severe hypoglycaemia episodes.', ar: 'إنسولين معتاد دون خطة طعام يعرض هبوط سكر شديداً.' },
      { en: 'Stopping insulin risks hyperglycaemia ketoacidosis during fasting illness stress.', ar: 'إيقاف إنسولين يعرض فرط سكر وحماضاً كيتونياً أثناء صيام.' },
    ],
  },
  'q-L07-017-06': {
    vignette: { en: 'Beef stew arrives for Hindu vegetarian patient by mistake.', ar: 'يخنة لحم بقر تصل مريضاً هندوسياً نباتياً بالخطأ اليوم.' },
    optionRationales: [
      { en: 'Vegetables cooked beef stew remain unacceptable and cross-contaminated food.', ar: 'خضار مطهوة يخنة بقر تبقى غير مقبولة وملوثة متقاطعاً.' },
      { en: 'Saying fine dismisses religious belief and erodes patient trust.', ar: 'قول لا بأس يرفض معتقداً دينياً ويقوض ثقة مريض.' },
      { en: 'Correct — apologise, replace meal, update diet record preventing repeat.', ar: 'صحيح — اعتذر واستبدل وجبة وحدث سجل حمية مانعاً تكراراً.' },
      { en: 'Ignoring error leaves patient unfed and record still wrong.', ar: 'تجاهل خطأ يترك مريضاً جائعاً وسجلاً ما زال خاطئاً.' },
    ],
  },
  'q-L07-017-07': {
    vignette: { en: 'Capsule shell ingredient conflicts patient religious dietary observance rules.', ar: 'مكون غلاف كبسولة يتعارض قواعد مراقبة حمية دينية مريض.' },
    optionRationales: [
      { en: 'Insisting violates beliefs when alternative formulation may exist available.', ar: 'إصرار ينتهك معتقدات عندما صياغة بديلة قد توجد متاحة.' },
      { en: 'Silent skipping omits prescribed treatment without team knowledge plan.', ar: 'تخطي صامت يحذف علاجاً موصوفاً دون معرفة فريق وخطة.' },
      { en: 'Hiding medicine food deceives patient and breaches consent trust.', ar: 'إخفاء دواء طعاماً يخدع مريضاً ويخرق موافقة وثقة علاجية.' },
      { en: 'Correct — pharmacist can find alternative formulation respecting beliefs treatment.', ar: 'صحيح — صيدلي يجد صياغة بديلة تحترم معتقدات وعلاجاً معاً.' },
    ],
  },
  'q-L07-017-08': {
    vignette: { en: 'Family brings home cooking for renal diet patient ward.', ar: 'عائلة تحضر طبخ منزل لمريض حمية كلى بجناح.' },
    optionRationales: [
      { en: 'Correct — review dietitian adapt family recipes within renal limits.', ar: 'صحيح — راجع أخصائي تغذية كيف وصفات عائلة حدود كلى.' },
      { en: 'Refusing outright alienates family and loses culturally familiar nutrition.', ar: 'رفض قاطع ينفر عائلة ويفقد تغذية مألوفة ثقافياً للمريض.' },
      { en: 'Allowing anything risks potassium phosphate salt fluid overload harm.', ar: 'سماح أي شيء يعرض بوتاسيوم فوسفات ملح فرط سوائل.' },
      { en: 'Silent discarding disrespects family effort and patient cultural identity.', ar: 'تخلص صامت لا يحترم جهد عائلة وهوية مريض ثقافية.' },
    ],
  },
  'q-L07-017-09': {
    vignette: { en: 'Generic spicy fatty advice given based solely patient origin.', ar: 'نصيحة عامة حارة دسمة تعطى بناء أصل مريض فقط.' },
    optionRationales: [
      { en: 'Cultural humility asks learns individual, opposite assuming group traits.', ar: 'تواضع ثقافي يسأل يتعلم فرداً، عكس افتراض سمات مجموعة.' },
      { en: 'Correct — assuming group pattern for individual is stereotyping practice.', ar: 'صحيح — افتراض نمط مجموعة لفرد ممارسة تنميط ثقافي خاطئة.' },
      { en: 'Person-centred care tailors advice individual preferences, not origin assumptions.', ar: 'رعاية متمحورة شخص تكيف نصيحة تفضيلات فرد، لا افتراضات.' },
      { en: 'Generic inaccurate advice cannot count effective patient teaching outcome.', ar: 'نصيحة عامة غير دقيقة لا تعد نتيجة تعليم فعال.' },
    ],
  },
  'q-L07-017-10': {
    vignette: { en: 'Admission interview explores foods important to patient daily life.', ar: 'مقابلة دخول تستكشف أطعمة مهمة حياة مريض يومية عادية.' },
    optionRationales: [
      { en: 'Closed special-diet question invites yes-no, little useful detail obtained.', ar: 'سؤال حمية خاصة مغلق يدعو نعم لا، تفاصيل قليلة.' },
      { en: 'Assuming religion from appearance stereotypes and may offend patient.', ar: 'افتراض دين من مظهر ينمط وقد يسيء مريضاً بشدة.' },
      { en: 'Correct — open question elicits important avoided foods patient words.', ar: 'صحيح — سؤال مفتوح يستخرج أطعمة مهمة متجنبة بكلمات مريض.' },
      { en: 'Problem framing is vague negative and yields minimal information.', ar: 'تأطير مشكلة غامض سلبي ويعطي معلومات ضئيلة جداً مفيدة.' },
    ],
  },
  'q-L07-017-11': {
    vignette: { en: 'Fasting patient becomes sweaty shaky with very low glucose.', ar: 'مريض صائم يصبح متعرقاً مرتجفاً بسكر منخفض جداً مقاس.' },
    optionRationales: [
      { en: 'Continuing fast during hypoglycaemia risks seizures unconsciousness brain injury.', ar: 'مواصلة صيام أثناء هبوط سكر تعرض نوبات وفقدان وعي.' },
      { en: 'Waiting sunset delays emergency treatment for dangerous low glucose.', ar: 'انتظار غروب يؤخر علاجاً طارئاً لسكر منخفض خطير حالياً.' },
      { en: 'Giving nothing allows hypoglycaemia deepen toward coma cardiac arrhythmia.', ar: 'إعطاء لا شيء يترك هبوطاً يتعمق نحو غيبوبة واضطراب.' },
      { en: 'Correct — treat hypoglycaemia immediately; health permits breaking fast religiously.', ar: 'صحيح — عالج هبوط سكر فوراً؛ صحة تسمح كسر صيام.' },
    ],
  },
  'q-L07-017-12': {
    vignette: { en: 'Care plan must communicate food preferences across every shift.', ar: 'خطة رعاية يجب توصيل تفضيلات طعام عبر كل وردية.' },
    optionRationales: [
      { en: 'Correct — specific halal gelatin family dietitian details ensure continuity.', ar: 'صحيح — تفاصيل حلال جيلاتين عائلة أخصائي تضمن استمرارية رعاية.' },
      { en: 'Standard diet erases preferences and invites repeated serving errors.', ar: 'حمية قياسية تمحو تفضيلات وتدعو أخطاء تقديم متكررة يومياً.' },
      { en: 'Picky label judges patient without actionable dietary information recorded.', ar: 'وصف انتقائي يحكم مريضاً دون معلومات غذائية قابلة تنفيذ.' },
      { en: 'Ward routine prioritises system convenience over individual cultural needs.', ar: 'روتين جناح يقدم راحة نظام على احتياجات ثقافية فردية.' },
    ],
  },
  // quiz-NV-L07-018 — Swallowing Difficulties and Aspiration Precautions
  'q-L07-018-01': {
    vignette: { en: 'Dysphagia patient is positioned before supervised lunch tray arrives.', ar: 'مريض عسر بلع يوضع قبل وصول صينية غداء مشرف.' },
    optionRationales: [
      { en: 'Flat lying pools food toward airway and increases aspiration.', ar: 'استلقاء مسطح يجمع طعاماً نحو مجرى هواء ويزيد شفطاً.' },
      { en: 'Slumped posture compresses swallow mechanics and impairs airway protection.', ar: 'وضعية منحنية تضغط آليات بلع وتضعف حماية مجرى هواء.' },
      { en: 'Correct — upright ninety degrees aligns swallow, gravity protects airway.', ar: 'صحيح — منتصب تسعين درجة يحاذي بلعاً وجاذبية تحمي مجرى.' },
      { en: 'Side-lying is not safest routine eating position dysphagia care.', ar: 'استلقاء جانبي ليس وضعية أكل روتينية آمنة عسر بلع.' },
    ],
  },
  'q-L07-018-02': {
    vignette: { en: 'Mealtime coughing repeatedly interrupts an older stroke survivor lunch.', ar: 'سعال وجبات يقاطع مراراً غداء ناجي سكتة مسن ضعيف.' },
    optionRationales: [
      { en: 'Hunger is normal appetite signal, not swallowing difficulty sign.', ar: 'جوع إشارة شهية طبيعية، ليست علامة صعوبة بلع مرضية.' },
      { en: 'Cold hands reflect circulation temperature, unrelated swallowing safety assessment.', ar: 'يدان باردتان تعكسان دورة وحرارة، لا علاقة سلامة بلع.' },
      { en: 'Itchy skin suggests allergy irritation, not dysphagia clinical presentation.', ar: 'جلد حاك يوحي حساسية وتهيجاً، لا عرض عسر بلع.' },
      { en: 'Correct — coughing meals suggests material entering airway instead oesophagus.', ar: 'صحيح — سعال وجبات يوحي مادة تدخل مجرى بدل مريء.' },
    ],
  },
  'q-L07-018-03': {
    vignette: { en: 'Acute stroke patient thirsty before any swallow screening completed.', ar: 'مريض سكتة حادة عطشان قبل إكمال أي فحص بلع.' },
    optionRationales: [
      { en: 'Correct — remain nil mouth until swallowing screen passed safely.', ar: 'صحيح — ابق لا شيء فماً حتى يجتاز فحص بلع.' },
      { en: 'Morning timing alone does not prove swallowing has recovered.', ar: 'توقيت صباح وحده لا يثبت بلعاً تعافى بأمان كافٍ.' },
      { en: 'Visitors arrival has no bearing airway protection swallowing safety.', ar: 'وصول زوار لا علاقة حماية مجرى هواء سلامة بلع.' },
      { en: 'Patient request cannot override aspiration risk before screening assessment.', ar: 'طلب مريض لا يتجاوز خطر شفط قبل تقييم فحص.' },
    ],
  },
  'q-L07-018-04': {
    vignette: { en: 'Mouth care precedes meals for a patient with dysphagia.', ar: 'عناية فم تسبق وجبات لمريض يعاني عسر بلع مزمناً.' },
    optionRationales: [
      { en: 'Appetite may improve comfort, but infection prevention is key.', ar: 'شهية قد تتحسن راحة، لكن منع عدوى هو أساس.' },
      { en: 'Correct — fewer oral bacteria makes aspirate less likely pneumonia.', ar: 'صحيح — بكتيريا فم أقل تجعل شفطاً أقل احتمال التهاب.' },
      { en: 'Blood pressure lowering is not purpose dysphagia mouth care.', ar: 'خفض ضغط دم ليس غرض عناية فم عسر بلع.' },
      { en: 'Food temperature is kitchen issue, unrelated oral hygiene benefit.', ar: 'حرارة طعام قضية مطبخ، لا علاقة فائدة نظافة فم.' },
    ],
  },
  'q-L07-018-05': {
    vignette: { en: 'No cough observed, yet chest infections keep recurring repeatedly.', ar: 'لا سعال ملاحظ، لكن عدوى صدر تواصل تكراراً متكرراً.' },
    optionRationales: [
      { en: 'Silent aspiration by definition may produce no cough response.', ar: 'شفط صامت تعريفاً قد لا ينتج استجابة سعال أبداً.' },
      { en: 'Stroke commonly impairs sensation causing silent aspiration events frequently.', ar: 'سكتة تضعف إحساساً شائعاً مسببة أحداث شفط صامت متكررة.' },
      { en: 'Correct — absent coughing does not exclude aspiration occurring silently.', ar: 'صحيح — غياب سعال لا يستبعد شفطاً يحدث بصمت تام.' },
      { en: 'Aspiration can happen upright too when swallow coordination fails.', ar: 'شفط قد يحدث منتصباً أيضاً عندما يفشل تنسيق بلع.' },
    ],
  },
  'q-L07-018-06': {
    vignette: { en: 'Voice turns wet gurgly immediately after sips of water.', ar: 'صوت يصبح رطباً غرغرياً فوراً بعد رشفات ماء صغيرة.' },
    optionRationales: [
      { en: 'More water adds aspirate to already compromised airway protection.', ar: 'ماء أكثر يضيف شفطاً حماية مجرى هواء متضررة أصلاً.' },
      { en: 'Testing thicker drink continues intake before specialist assessment happens.', ar: 'اختبار مشروب أثخن يواصل تناولاً قبل تقييم أخصائي بلع.' },
      { en: 'Continuing feeding ignores clear aspiration warning sign wet voice.', ar: 'مواصلة إطعام تتجاهل علامة تحذير شفط واضحة صوت رطب.' },
      { en: 'Correct — stop oral intake, refer swallowing assessment urgently now.', ar: 'صحيح — أوقف تناولاً فموياً وأحل تقييم بلع عاجلاً الآن.' },
    ],
  },
  'q-L07-018-07': {
    vignette: { en: 'Supervised meal proceeds slowly with one mouthful at time.', ar: 'وجبة مشرف عليها تتقدم ببطء لقمة واحدة كل مرة.' },
    optionRationales: [
      { en: 'Correct — small bites time swallow clear each mouthful safely.', ar: 'صحيح — لقم صغيرة ووقت بلع يفرغان كل لقمة بأمان.' },
      { en: 'Hurrying overwhelms impaired swallow and increases choking aspiration risk.', ar: 'استعجال يرهق بلعاً ضعيفاً ويزيد خطر اختناق وشفط رئة.' },
      { en: 'Several items together confuse bolus control in dysphagia patients.', ar: 'عناصر عدة معاً تربك تحكم لقمة مرضى عسر بلع.' },
      { en: 'Leaving alone removes help if choking aspiration event occurs.', ar: 'ترك وحيداً يزيل مساعدة إن حدث اختناق أو شفط.' },
    ],
  },
  'q-L07-018-08': {
    vignette: { en: 'Thickened drinks are prepared exactly to prescribed consistency level.', ar: 'مشروبات مثخنة تحضر بالضبط مستوى قوام موصوف طبياً للمريض.' },
    optionRationales: [
      { en: 'Any thickness guessing may be too thin unsafe swallow.', ar: 'تخمين أي سمك قد يكون رقيقاً جداً بلع غير.' },
      { en: 'Correct — use prescribed IDDSI level consistently all fluids given.', ar: 'صحيح — استخدم مستوى IDDSI موصوفاً باستمرار كل سوائل مقدمة.' },
      { en: 'Thin medicine water bypasses thickening prescription and risks aspiration.', ar: 'ماء دواء رقيق يتجاوز وصفة تثخين ويعرض خطر شفط.' },
      { en: 'Stopping specialist recommendation reintroduces unsafe thin fluid swallowing risk.', ar: 'إيقاف توصية أخصائي يعيد خطر بلع سائل رقيق غير.' },
    ],
  },
  'q-L07-018-09': {
    vignette: { en: 'Day after choking, breathing worsens and temperature rises steadily.', ar: 'يوم بعد اختناق، تنفس يسوء وحرارة ترتفع بثبات تدريجياً.' },
    optionRationales: [
      { en: 'Mild hunger is normal recovery sign, not pneumonia evidence.', ar: 'جوع خفيف علامة تعافٍ طبيعية، ليست دليل التهاب رئة.' },
      { en: 'Dry lips alone suggest dehydration, not lung infection developing.', ar: 'شفاه جافة وحدها توحي جفافاً، لا عدوى رئة تتطور.' },
      { en: 'Correct — fever crackles falling saturation suggest aspiration pneumonia developing.', ar: 'صحيح — حمى وخرخرة وتشبع هابط توحي التهاب رئة شفطي.' },
      { en: 'Normal temperature clear lungs argue against pneumonia currently present.', ar: 'حرارة طبيعية ورئتان صافيتان تجادلان ضد التهاب رئة حالي.' },
    ],
  },
  'q-L07-018-10': {
    vignette: { en: 'Conscious adult silently clutches throat, cannot cough or speak.', ar: 'بالغ واعٍ يمسك حلقاً بصمت، لا يسعل أو يتكلم.' },
    optionRationales: [
      { en: 'Water cannot pass obstructed airway and delays rescue manoeuvres.', ar: 'ماء لا يمر مجرى مسدوداً ويؤخر مناورات إنقاذ حياة.' },
      { en: 'Waiting allows complete obstruction cause unconsciousness cardiac arrest quickly.', ar: 'انتظار يترك انسداداً كاملاً يسبب فقدان وعي وتوقف قلب.' },
      { en: 'Blind finger sweep can push object deeper airway obstruction.', ar: 'مسح إصبع أعمى قد يدفع جسماً أعمق انسداد مجرى.' },
      { en: 'Correct — call help, back blows then abdominal thrusts sequence.', ar: 'صحيح — اطلب مساعدة وضربات ظهر ثم دفعات بطن تسلسلاً.' },
    ],
  },
  'q-L07-018-11': {
    vignette: { en: 'Dementia patient pockets food cheeks, coughs after every meal.', ar: 'مريض خرف يخزن طعاماً خدوداً ويسعل بعد كل وجبة.' },
    optionRationales: [
      { en: 'Correct — speech referral, mouth checks, supervision, adapted textures plan.', ar: 'صحيح — إحالة نطق وفحص فم وإشراف وقوام مكيف خطة.' },
      { en: 'Larger portions increase pocketing residue and post-meal aspiration risk.', ar: 'حصص أكبر تزيد بقايا تخزين وخطر شفط بعد وجبة.' },
      { en: 'Rushing meals worsens pocketing and unsafe swallow coordination further.', ar: 'استعجال وجبات يفاقم تخزيناً وتنسيق بلع غير آمن أكثر.' },
      { en: 'Leaving tray unsupervised risks delayed aspiration from pocketed food.', ar: 'ترك صينية دون إشراف يعرض شفطاً متأخراً طعام مخزن.' },
    ],
  },
  'q-L07-018-12': {
    vignette: { en: 'Suspected aspiration event is documented for follow-up team review.', ar: 'حدث شفط مشتبه يوثق مراجعة فريق متابعة لاحقة دقيقة.' },
    optionRationales: [
      { en: 'Patient choked alone lacks timing signs actions notifications details.', ar: 'اختنق مريض وحده يفتقر توقيتاً وعلامات وإجراءات وإبلاغات تفصيلية.' },
      { en: 'Correct — time food signs vitals action notification diet level.', ar: 'صحيح — وقت وطعام وعلامات وحيويات وإجراء وإبلاغ ومستوى حمية.' },
      { en: 'Coughed once minimises event and omits clinical response record.', ar: 'سعل مرة يبسط حدثاً ويحذف سجل استجابة سريرية كاملة.' },
      { en: 'Fine afterwards gives no evidence monitoring or prevention planning.', ar: 'جيد بعدها لا يعطي دليل مراقبة أو تخطيط منع.' },
    ],
  },
  // quiz-NV-L07-019 — Enteral Feeding: Indications, Routes and Formula Types
  'q-L07-019-01': {
    vignette: { en: 'Gut functions, yet oral intake remains far below needs.', ar: 'أمعاء تعمل، لكن تناولاً فموياً يبقى أقل احتياجات بكثير.' },
    optionRationales: [
      { en: 'Obstructed bowel cannot safely receive enteral feed beyond blockage.', ar: 'أمعاء مسدودة لا تستقبل رضعة معوية بأمان بعد انسداد.' },
      { en: 'Ileus means gut not moving feed, enteral feeding contraindicated.', ar: 'علوص يعني أمعاء لا تحرك رضعة، تغذية معوية ممنوعة.' },
      { en: 'Ischaemic gut feeding worsens injury and risks perforation necrosis.', ar: 'تغذية أمعاء إقفارية تفاقم إصابة وتعرض ثقباً ونخر أنسجة.' },
      { en: 'Correct — working gut inadequate oral intake indicates enteral nutrition.', ar: 'صحيح — أمعاء عاملة تناول فموي غير كافٍ تشير معوية.' },
    ],
  },
  'q-L07-019-02': {
    vignette: { en: 'Feeding expected few weeks while swallowing recovers after stroke.', ar: 'تغذية متوقعة أسابيع قليلة بينما بلع يتعافى بعد سكتة.' },
    optionRationales: [
      { en: 'Correct — nasogastric tube suits short-term feeding up to weeks.', ar: 'صحيح — أنبوب أنفي معدي يناسب تغذية قصيرة حتى أسابيع.' },
      { en: 'PEG is longer-term gastrostomy, more invasive than short need.', ar: 'PEG فغر معدة أطول أجلاً، أكثر تدخلاً حاجة قصيرة.' },
      { en: 'Jejunostomy surgical route reserved specific long-term post-pyloric indications only.', ar: 'فغر صائم طريق جراحي محفوظ مؤشرات بعد بواب طويلة.' },
      { en: 'Central line is parenteral route, not enteral tube feeding.', ar: 'خط مركزي طريق وريدي، ليس تغذية أنبوب معوية أبداً.' },
    ],
  },
  'q-L07-019-03': {
    vignette: { en: 'Abdominal distension vomiting suggest mechanical bowel blockage is present.', ar: 'انتفاخ بطن وقيء يوحيان انسداد أمعاء ميكانيكياً موجوداً حالياً.' },
    optionRationales: [
      { en: 'Stroke dysphagia is classic indication enteral feeding, not contraindication.', ar: 'عسر بلع سكتة مؤشر كلاسيكي تغذية معوية، لا مانع.' },
      { en: 'Correct — bowel obstruction contraindicates enteral feeding into blocked gut.', ar: 'صحيح — انسداد أمعاء يمنع تغذية معوية أمعاء مسدودة تماماً.' },
      { en: 'Head neck cancer often needs enteral support during treatment.', ar: 'سرطان رأس رقبة يحتاج دعماً معوياً غالباً أثناء علاج.' },
      { en: 'Anorexia may require careful enteral feeding under specialist supervision.', ar: 'فقدان شهية قد يتطلب تغذية معوية حذرة إشراف أخصائي.' },
    ],
  },
  'q-L07-019-04': {
    vignette: { en: 'Purple enteral syringe cannot connect intravenous line ports accidentally.', ar: 'محقنة معوية بنفسجية لا تتصل منافذ خط وريدي عرضاً.' },
    optionRationales: [
      { en: 'Speed is controlled pump prescription, not syringe connector purpose.', ar: 'سرعة تتحكم مضخة ووصفة، ليست غرض موصل محقنة معوية.' },
      { en: 'Heating feed is not function enteral-specific syringe connector design.', ar: 'تسخين رضعة ليس وظيفة تصميم موصل محقنة معوية خاصة.' },
      { en: 'Correct — dedicated connectors prevent fatal wrong-route intravenous feed connections.', ar: 'صحيح — موصلات مخصصة تمنع وصلات رضعة وريدية خاطئة قاتلة.' },
      { en: 'Cost reduction is incidental, safety misconnection prevention is purpose.', ar: 'تقليل تكلفة عرضي، منع سوء وصل سلامة هو غرض.' },
    ],
  },
  'q-L07-019-05': {
    vignette: { en: 'Gastroparesis stomach empties slowly, aspiration risk remains very high.', ar: 'خزل معدة يفرغ ببطء، خطر شفط يبقى عالياً جداً.' },
    optionRationales: [
      { en: 'Orogastric still delivers stomach, same gastroparesis aspiration problem persists.', ar: 'فموي معدي يوصل معدة ما زال، مشكلة خزل شفط.' },
      { en: 'Gastric bolus large volume worsens reflux aspiration risk further.', ar: 'دفعة معدة حجم كبير تفاقم ارتجاعاً وخطر شفط أكثر.' },
      { en: 'Oral supplements require safe swallow stomach emptying patient lacks.', ar: 'مكملات فموية تتطلب بلعاً آمناً وإفراغ معدة يفتقده مريض.' },
      { en: 'Correct — nasojejunal post-pyloric feeding bypasses stomach lowering aspiration risk.', ar: 'صحيح — تغذية أنفية صائمية بعد بواب تتجاوز معدة مخفضة.' },
    ],
  },
  'q-L07-019-06': {
    vignette: { en: 'Tube-fed diabetic patient glucose swings after standard formula feeds.', ar: 'مريض سكري أنبوب يتأرجح سكره بعد رضعات تركيبة قياسية.' },
    optionRationales: [
      { en: 'Correct — diabetes-specific higher-fibre formula moderates glucose response tube feeding.', ar: 'صحيح — تركيبة سكري ألياف أعلى تعدل استجابة سكر أنبوب.' },
      { en: 'High-sugar formula worsens hyperglycaemia and osmotic diarrhoea risk.', ar: 'تركيبة سكر عالٍ تفاقم فرط سكر وخطر إسهال أسموزي.' },
      { en: 'Water only provides hydration, no energy protein nutrition whatsoever.', ar: 'ماء فقط يوفر ترطيباً، لا طاقة أو بروتين تغذية.' },
      { en: 'Clear juice lacks complete nutrition and spikes glucose rapidly.', ar: 'عصير صافٍ يفتقر تغذية كاملة ويرفع سكراً بسرعة كبيرة.' },
    ],
  },
  'q-L07-019-07': {
    vignette: { en: 'Bolus syringe feeding is considered for two tube positions.', ar: 'تغذية محقنة دفعة تعتبر موضعي أنبوب مختلفين في مريض.' },
    optionRationales: [
      { en: 'Continuous pump suits gastric and jejunal tubes both safely.', ar: 'مضخة مستمرة تناسب أنابيب معدة وصائم كليهما بأمان عام.' },
      { en: 'Correct — bolus appropriate gastric only; jejunum cannot handle bolus.', ar: 'صحيح — دفعة مناسبة معدة فقط؛ صائم لا يتحمل دفعة.' },
      { en: 'Cyclic pump feeding can run jejunal route overnight safely.', ar: 'تغذية مضخة دورية تجري طريق صائم ليلاً بأمان عادة.' },
      { en: 'Pump jejunal feeding is standard because small bowel needs slow.', ar: 'تغذية مضخة صائم قياسية لأن أمعاء دقيقة تحتاج بطئاً.' },
    ],
  },
  'q-L07-019-08': {
    vignette: { en: 'Bed angle is checked before starting continuous tube feed.', ar: 'زاوية سرير تفحص قبل بدء رضعة أنبوب مستمرة مريض.' },
    optionRationales: [
      { en: 'Flat position maximises reflux aspiration during enteral feeding administration.', ar: 'وضع مسطح يعظم ارتجاعاً وشفطاً أثناء إعطاء تغذية معوية.' },
      { en: 'Slight elevation below minimum still leaves aspiration risk high.', ar: 'رفع خفيف تحت حد أدنى يترك خطر شفط عالياً.' },
      { en: 'Correct — at least thirty degrees reduces reflux aspiration risk.', ar: 'صحيح — ثلاثون درجة على الأقل تقلل ارتجاعاً وخطر شفط.' },
      { en: 'That angle is half minimum recommended head elevation feeding.', ar: 'تلك زاوية نصف حد أدنى موصى رفع رأس تغذية.' },
    ],
  },
  'q-L07-019-09': {
    vignette: { en: 'Swallowing unlikely recover for many months after severe stroke.', ar: 'بلع غير محتمل تعافٍ شهوراً كثيرة بعد سكتة شديدة.' },
    optionRationales: [
      { en: 'Repeated nasal tubes cause trauma discomfort dislodgement long-term burden.', ar: 'أنابيب أنفية متكررة تسبب رضحاً وانزعاجاً وانخلاعاً عبء طويل.' },
      { en: 'Oral sips inadequate unsafe when long-term feeding need established.', ar: 'رشفات فموية غير كافية غير آمنة حاجة تغذية طويلة.' },
      { en: 'Rectal feeding cannot provide complete long-term nutrition patient needs.', ar: 'تغذية مستقيم لا توفر تغذية طويلة كاملة يحتاجها مريض.' },
      { en: 'Correct — gastrostomy PEG stable comfortable route beyond six weeks.', ar: 'صحيح — فغر معدة PEG طريق مستقر مريح بعد ستة.' },
    ],
  },
  'q-L07-019-10': {
    vignette: { en: 'Feed bag hangs room temperature far beyond policy limit.', ar: 'كيس رضعة يتدلى حرارة غرفة أبعد حد سياسة بكثير.' },
    optionRationales: [
      { en: 'Correct — discard prolonged hang feed, use fresh bag policy.', ar: 'صحيح — تخلص رضعة معلقة طويلاً واستخدم كيساً طازجاً سياسة.' },
      { en: 'Continuing infuse risks bacterial contamination and patient infection sepsis.', ar: 'مواصلة ضخ تعرض تلوثاً بكتيرياً وعدوى مريض وإنتاناً خطيراً.' },
      { en: 'Topping up mixes fresh old contaminated feed prolonging risk.', ar: 'إضافة فوق تخلط رضعة طازجة قديمة ملوثة مطيلة خطراً.' },
      { en: 'Warming accelerates bacterial growth, does not sterilise old feed.', ar: 'تدفئة تعجل نمو بكتيريا، لا تعقم رضعة قديمة معلقة.' },
    ],
  },
  'q-L07-019-11': {
    vignette: { en: 'Repeated feed pauses leave patient well below energy target.', ar: 'توقفات رضعة متكررة تترك مريضاً أقل هدف طاقة بكثير.' },
    optionRationales: [
      { en: 'Ignoring under-delivery causes malnutrition weakness poor wound healing outcomes.', ar: 'تجاهل نقص توصيل يسبب سوء تغذية وضعفاً وشفاء سيئاً.' },
      { en: 'Correct — review pause reasons, report, dietitian adjusts plan safely.', ar: 'صحيح — راجع أسباب توقف وأبلغ وأخصائي يعدل خطة بأمان.' },
      { en: 'Doubling rate risks intolerance aspiration diarrhoea hyperglycaemia complications developing.', ar: 'مضاعفة معدل تعرض عدم تحمل وشفطاً وإسهالاً وفرط سكر.' },
      { en: 'Stopping feeding guarantees worsening energy protein deficit recovery failure.', ar: 'إيقاف تغذية يضمن تفاقم عجز طاقة بروتين وفشل تعافٍ.' },
    ],
  },
  'q-L07-019-12': {
    vignette: { en: 'Enteral connector is near line labelled intravenous at bedside.', ar: 'موصل معوي قرب خط موسوم وريدياً بجانب سرير مريض.' },
    optionRationales: [
      { en: 'Connecting feed vein can be fatal wrong-route administration event.', ar: 'وصل رضعة وريداً قد يكون حدث إعطاء خاطئ قاتلاً.' },
      { en: 'Asking later after connection is far too late safety.', ar: 'سؤال لاحقاً بعد وصل متأخر جداً سلامة مريض خطيرة.' },
      { en: 'Correct — stop, trace line patient source before connecting anything.', ar: 'صحيح — توقف وتتبع خطاً مريضاً مصدراً قبل وصل شيء.' },
      { en: 'Adaptor defeating safety connector enables fatal misconnection deliberately bypassed.', ar: 'محول يهزم موصل سلامة يمكن سوء وصل قاتلاً متجاوزاً.' },
    ],
  },
  // quiz-NV-L07-020 — Enteral Feeding: Nasogastric Tube Insertion and Care
  'q-L07-020-01': {
    vignette: { en: 'Tube length is measured before insertion begins at bedside.', ar: 'طول أنبوب يقاس قبل بدء إدخال بجانب سرير مريض.' },
    optionRationales: [
      { en: 'Correct — nose earlobe xiphisternum estimates length reaching stomach safely.', ar: 'صحيح — أنف شحمة أذن قص يقدر طولاً يصل معدة.' },
      { en: 'Mouth navel route ignores nasal entry anatomy tube path.', ar: 'طريق فم سرة يتجاهل تشريح دخول أنفي مسار أنبوب.' },
      { en: 'Ear ear measurement bears no relation oesophageal stomach distance.', ar: 'قياس أذن أذن لا علاقة مسافة مريء معدة إنسان.' },
      { en: 'Nose umbilicus only overshoots stomach and risks duodenal placement.', ar: 'أنف سرة فقط يتجاوز معدة ويعرض موضعاً اثني عشرياً.' },
    ],
  },
  'q-L07-020-02': {
    vignette: { en: 'Alert patient sits up cooperating swallowing during tube insertion.', ar: 'مريض يقظ يجلس متعاوناً بلعاً أثناء إدخال أنبوب أنفي.' },
    optionRationales: [
      { en: 'Flat supine increases airway entry aspiration risk during insertion.', ar: 'استلقاء مسطح يزيد دخول مجرى هواء وخطر شفط إدخال.' },
      { en: 'Correct — upright aligns oesophagus, swallowing guides tube, protects airway.', ar: 'صحيح — منتصب يحاذي مريئاً وبلع يوجه أنبوباً ويحمي مجرى.' },
      { en: 'Head down worsens reflux airway contamination insertion difficulty greatly.', ar: 'رأس منخفض يفاقم ارتجاعاً وتلوث مجرى وصعوبة إدخال بشدة.' },
      { en: 'Prone position makes nasal insertion cooperation airway monitoring impossible.', ar: 'وضع انبطاح يجعل إدخالاً أنفياً وتعاوناً ومراقبة مجرى مستحيلة.' },
    ],
  },
  'q-L07-020-03': {
    vignette: { en: 'Aspirate tested on pH paper before first feed given.', ar: 'شفاط يختبر ورق حموضة قبل إعطاء رضعة أولى مريض.' },
    optionRationales: [
      { en: 'Neutral reading could be lung intestinal fluid, unsafe feed.', ar: 'قراءة متعادلة قد تكون سائل رئة أمعاء، تغذية غير.' },
      { en: 'Alkaline reading strongly suggests tube not in acidic stomach.', ar: 'قراءة قلوية توحي بقوة أنبوباً ليس معدة حمضية أصلاً.' },
      { en: 'Correct — acidic aspirate at below threshold suggests gastric position.', ar: 'صحيح — شفاط حمضي تحت حد يوحي موضعاً معدياً آمناً.' },
      { en: 'Very alkaline reading is incompatible confirmed gastric aspirate safety.', ar: 'قراءة قلوية جداً لا تتوافق سلامة شفاط معدي مؤكد.' },
    ],
  },
  'q-L07-020-04': {
    vignette: { en: 'Old whoosh test is proposed confirming tube position quickly.', ar: 'اختبار نفخ قديم يقترح تأكيد موضع أنبوب بسرعة سريرية.' },
    optionRationales: [
      { en: 'pH aspirate testing is accepted first-line confirmation method policy.', ar: 'فحص حموضة شفاط طريقة تأكيد خط أول مقبولة سياسة.' },
      { en: 'Chest imaging per policy confirms position when pH inconclusive.', ar: 'تصوير صدر سياسة يؤكد موضعاً عندما حموضة غير حاسمة.' },
      { en: 'External length check supports ongoing displacement monitoring between feeds.', ar: 'فحص طول خارجي يدعم مراقبة انزياح مستمرة بين رضعات.' },
      { en: 'Correct — air whoosh auscultation unreliable, sounds transmit lung stomach.', ar: 'صحيح — تسمع نفخ هواء غير موثوق، أصوات تنتقل رئة.' },
    ],
  },
  'q-L07-020-05': {
    vignette: { en: 'Coughing breathlessness erupt as tube advances through patient nose.', ar: 'سعال وضيق نفس ينفجران بينما أنبوب يتقدم أنف مريض.' },
    optionRationales: [
      { en: 'Correct — stop, withdraw tube, assess airway breathing immediately now.', ar: 'صحيح — توقف واسحب أنبوباً وقيم مجرى هواء وتنفساً فوراً.' },
      { en: 'Continuing advancing may push tube deeper into lung tissue.', ar: 'مواصلة تقدم قد تدفع أنبوباً أعمق أنسجة رئة مريض.' },
      { en: 'Pushing faster compounds airway trauma and respiratory distress severity.', ar: 'دفع أسرع يضاعف رضح مجرى هواء وشدة ضيق تنفس.' },
      { en: 'Instilling water into possible lung tube causes aspiration harm.', ar: 'صب ماء أنبوب رئة محتمل يسبب ضرر شفط خطيراً.' },
    ],
  },
  'q-L07-020-06': {
    vignette: { en: 'Syringe draws no aspirate despite gentle tube aspiration attempt.', ar: 'محقنة لا تسحب شفاطاً رغم محاولة شفط أنبوب لطيفة.' },
    optionRationales: [
      { en: 'Feeding unconfirmed position risks delivering feed into patient lung.', ar: 'تغذية موضع غير مؤكد تعرض توصيل رضعة رئة مريض.' },
      { en: 'Correct — follow policy reposition retest or request imaging confirmation.', ar: 'صحيح — اتبع سياسة إعادة وضع واختبار أو اطلب تصويراً.' },
      { en: 'Air flush whoosh cannot confirm position and gives false reassurance.', ar: 'دفع هواء نفخ لا يؤكد موضعاً ويعطي طمأنة خاطئة.' },
      { en: 'Removing pH paper solves nothing; position remains unconfirmed unsafe.', ar: 'إزالة ورق حموضة لا تحل شيئاً؛ موضع يبقى غير.' },
    ],
  },
  'q-L07-020-07': {
    vignette: { en: 'Liquid medicine is prepared for administration through feeding tube.', ar: 'دواء سائل يحضر إعطاء عبر أنبوب تغذية مريض مقيم.' },
    optionRationales: [
      { en: 'Mixing feed bag alters absorption dosing and contaminates feed.', ar: 'خلط كيس رضعة يغير امتصاص جرعة ويلوث رضعة كاملة.' },
      { en: 'Giving drugs together risks interactions incompatibility tube blockage formation.', ar: 'إعطاء أدوية معاً يعرض تفاعلات وعدم توافق وانسداد أنبوب.' },
      { en: 'Correct — flush, give separately, flush again each medicine administration.', ar: 'صحيح — ادفع ماء وأعط منفصلاً وادفع مجدداً كل دواء.' },
      { en: 'Crushing all together may destroy modified-release coatings and interact.', ar: 'سحق كل معاً قد يدمر أغلفة إطلاق معدل ويتفاعل.' },
    ],
  },
  'q-L07-020-08': {
    vignette: { en: 'External tube marking has moved outward since last check.', ar: 'علامة أنبوب خارجية تحركت خارجاً منذ فحص أخير موثق.' },
    optionRationales: [
      { en: 'Using displaced tube risks feed entering oesophagus or lung.', ar: 'استخدام أنبوب منزاح يعرض رضعة دخول مريء أو رئة.' },
      { en: 'Pushing back blindly cannot guarantee tip returns stomach safely.', ar: 'دفع عودة أعمى لا يضمن طرفاً يعود معدة بأمان.' },
      { en: 'Continuing medicine through displaced tube risks wrong-site drug delivery.', ar: 'مواصلة دواء أنبوب منزاح تعرض توصيل دواء موضع خاطئ.' },
      { en: 'Correct — stop feeding and recheck placement before any use.', ar: 'صحيح — أوقف تغذية وأعد فحص موضع قبل أي استخدام.' },
    ],
  },
  'q-L07-020-09': {
    vignette: { en: 'Feed residue blocks tube lumen during morning medicine round.', ar: 'بقايا رضعة تسد تجويف أنبوب أثناء جولة دواء صباح.' },
    optionRationales: [
      { en: 'Correct — warm water gentle push-pull softens residue safely first-line.', ar: 'صحيح — ماء دافئ دفع سحب لطيف يلين بقايا بأمان.' },
      { en: 'Guidewire can perforate tube oesophagus stomach causing serious injury.', ar: 'سلك توجيه قد يثقب أنبوباً ومريئاً ومعدة مسبباً إصابة.' },
      { en: 'High-pressure flush can rupture tube or injure gastrointestinal tract.', ar: 'دفع ضغط عالٍ قد يمزق أنبوباً أو يصيب هضمياً.' },
      { en: 'Cola only is not recommended first-line blocked tube management.', ar: 'كولا فقط ليست إدارة خط أول موصى أنبوب مسدود.' },
    ],
  },
  'q-L07-020-10': {
    vignette: { en: 'Partly pulled tube and new cough precede scheduled feed.', ar: 'أنبوب مسحوب جزئياً وسعال جديد يسبقان رضعة مجدولة مريض.' },
    optionRationales: [
      { en: 'Feeding planned risks aspiration through displaced tube tip position.', ar: 'تغذية مخططة تعرض شفطاً عبر موضع طرف أنبوب منزاح.' },
      { en: 'Correct — hold feed, assess respiration, re-confirm or reinsert tube.', ar: 'صحيح — احجز رضعة وقيم تنفساً وأعد تأكيد أو إدخال.' },
      { en: 'Pushing back blindly may coil tube oesophagus or airway.', ar: 'دفع عودة أعمى قد يلف أنبوباً مريئاً أو مجرى.' },
      { en: 'Faster feed magnifies aspiration volume if tube misplaced currently.', ar: 'رضعة أسرع تضخم حجم شفط إن أنبوب منحرف حالياً.' },
    ],
  },
  'q-L07-020-11': {
    vignette: { en: 'Saturation falls coughing, no gastric aspirate confirmed after insertion.', ar: 'تشبع يهبط سعالاً، لا شفاط معدي مؤكد بعد إدخال.' },
    optionRationales: [
      { en: 'Mild nasal discomfort expected after insertion, not urgent emergency.', ar: 'انزعاج أنفي خفيف متوقع بعد إدخال، ليس طارئاً عاجلاً.' },
      { en: 'Dry lips reflect mouth breathing hydration, not tube misplacement.', ar: 'شفاه جافة تعكس تنفس فم وترطيباً، لا انحراف أنبوب.' },
      { en: 'Correct — falling saturation coughing unconfirmed aspirate suggests lung misplacement.', ar: 'صحيح — تشبع هابط وسعال وشفاط غير مؤكد يوحيان رئة.' },
      { en: 'Minor mucus alone is common benign finding after insertion.', ar: 'مخاط بسيط وحده نتيجة حميدة شائعة بعد إدخال أنبوب.' },
    ],
  },
  'q-L07-020-12': {
    vignette: { en: 'Insertion record is completed for next nurse safety checks.', ar: 'سجل إدخال يكمل فحوص سلامة ممرضة تالية وردية قادمة.' },
    optionRationales: [
      { en: 'Time only gives no baseline detecting later tube displacement.', ar: 'وقت فقط لا يعطي أساساً كشف انزياح أنبوب لاحق.' },
      { en: 'Patient mood irrelevant tube type length position confirmation record.', ar: 'مزاج مريض لا علاقة نوع أنبوب وطول وتأكيد موضع.' },
      { en: 'Manufacturer name alone cannot support safe ongoing tube checks.', ar: 'اسم مصنع وحده لا يدعم فحوص أنبوب مستمرة آمنة.' },
      { en: 'Correct — type size external length nostril pH checker documented.', ar: 'صحيح — نوع وحجم وطول خارجي ومنخر وحموضة وفاحص موثقة.' },
    ],
  },
};
