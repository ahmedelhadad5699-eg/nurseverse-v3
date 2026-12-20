/**
 * Phase 81 question depth, batch 81 — quiz-NV-L09-036 (Burns: Assessment, Classification and Initial Care), quiz-NV-L09-037 (Burn Care: Wound Management, Fluids and Rehabilitation), quiz-NV-L09-038 (Anemia: Iron Deficiency and Other Common Types), quiz-NV-L09-039 (Leukemia: Assessment and Nursing Care), quiz-NV-L09-040 (Lymphoma: Assessment and Nursing Care), quiz-NV-L09-041 (HIV and AIDS: Assessment, Treatment and Nursing Care).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH81_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L09-036 — Burns: Assessment, Classification and Initial Care
  'q-L09-036-01': {
    vignette: { en: 'A scalded forearm is held under a tap at home.', ar: 'ساعد مسلوخ يمسك تحت صنبور ماء بالمنزل فوراً بعد حادث.' },
    optionRationales: [
      { en: 'Correct — cool running water limits burn depth without causing hypothermia.', ar: 'صحيح — ماء جارٍ بارد يحد عمق حرق دون إحداث انخفاض حرارة.' },
      { en: 'Ice constricts vessels and deepens tissue injury in burned skin.', ar: 'ثلج يقبض أوعية ويعمق إصابة نسيج بجلد محروق حساس أصلاً.' },
      { en: 'Butter traps heat, contaminates wound and obscures depth assessment badly.', ar: 'زبدة تحبس حرارة وتلوث جرحاً وتحجب تقييم عمق بشكل سيئ.' },
      { en: 'Toothpaste irritates burned tissue and must be scrubbed off painfully.', ar: 'معجون أسنان يهيج نسيجاً محروقاً ويجب فركه مؤلماً لإزالته لاحقاً.' },
    ],
  },
  'q-L09-036-02': {
    vignette: { en: 'First aid supplies are gathered beside a fresh thermal burn.', ar: 'تُجمع لوازم إسعاف أولي بجانب حرق حراري حديث مؤلم جداً.' },
    optionRationales: [
      { en: 'Cling film protects cooled burn from air and reduces pain.', ar: 'غلاف لاصق يحمي حرقاً مبرداً من هواء ويقلل ألماً محسوساً.' },
      { en: 'Correct — ice causes vasoconstriction and deepens burn injury, so avoid it.', ar: 'صحيح — ثلج يسبب تقبض أوعية ويعمق إصابة حرق لذا تجنبه.' },
      { en: 'Running cool water is the recommended immediate first aid measure.', ar: 'ماء بارد جارٍ إجراء إسعاف أولي فوري موصى به عالمياً.' },
      { en: 'A clean dressing shields the burn after cooling is complete.', ar: 'ضمادة نظيفة تحمي حرقاً بعد اكتمال تبريد مناسب بالماء الجاري.' },
    ],
  },
  'q-L09-036-03': {
    vignette: { en: 'Charred leathery skin feels no pain when touched lightly today.', ar: 'جلد متفحم جلدي لا يشعر ألماً عند لمسه بخفة اليوم.' },
    optionRationales: [
      { en: 'Red painful skin indicates superficial burn with intact nerve endings.', ar: 'جلد أحمر مؤلم يشير حرقاً سطحياً بنهايات عصب سليمة حية.' },
      { en: 'Blistered moist skin is partial-thickness burn with viable dermis remaining.', ar: 'جلد متقرح رطب حرق سماكة جزئية بأدمة حية متبقية تحته.' },
      { en: 'Correct — full-thickness burns destroy nerves, leaving leathery painless skin behind.', ar: 'صحيح — حروق سماكة كاملة تدمر أعصاباً تاركة جلداً جلدياً غير مؤلم.' },
      { en: 'Pink blanching skin suggests superficial damage that usually heals spontaneously.', ar: 'جلد وردي مبيض يشير تلفاً سطحياً يشفى تلقائياً عادة دون جراحة.' },
    ],
  },
  'q-L09-036-04': {
    vignette: { en: 'Burn size is estimated quickly in the emergency department bay.', ar: 'يُقدّر حجم حرق بسرعة بخليج قسم طوارئ مزدحم جداً الآن.' },
    optionRationales: [
      { en: 'Depth is judged by appearance, sensation and blistering, not percentages.', ar: 'عمق يحكم بمظهر وإحساس وتقرح لا بنسب مئوية سطحية محسوبة.' },
      { en: 'Pain severity does not map onto body surface area charts.', ar: 'شدة ألم لا ترسم على مخططات مساحة سطح جسم محروق.' },
      { en: 'Age adjusts charts for children but is not estimated itself.', ar: 'عمر يعدل مخططات أطفال لكن لا يُقدّر نفسه بهذه القاعدة.' },
      { en: 'Correct — rule of nines estimates percentage of body surface burned.', ar: 'صحيح — قاعدة تسعات تقدّر نسبة سطح جسم محروق تقريباً بسرعة.' },
    ],
  },
  'q-L09-036-05': {
    vignette: { en: 'Hoarseness and singed nasal hairs follow a house fire rescue.', ar: 'بحة وشعر أنف محترق يتبعان إنقاذاً من حريق منزل مغلق.' },
    optionRationales: [
      { en: 'Correct — singed nasal hair with hoarseness suggests inhalation injury and airway oedema.', ar: 'صحيح — شعر أنف محترق مع بحة يشير إصابة استنشاق ووذمة مجرى.' },
      { en: 'Dehydration causes thirst and dry mouth, not singed nasal hairs.', ar: 'جفاف يسبب عطشاً وفماً جافاً لا شعر أنف محترقاً أبداً.' },
      { en: 'Gastritis inflames stomach lining without affecting voice or nasal hair.', ar: 'التهاب معدة يلهب بطانتها دون تأثير صوت أو شعر أنف.' },
      { en: 'Asthma alone does not singe hairs after smoke exposure indoors.', ar: 'ربو وحده لا يحرق شعراً بعد تعرض دخان داخل منزل مغلق.' },
    ],
  },
  'q-L09-036-06': {
    vignette: { en: 'Referral criteria are reviewed for burns to special body areas.', ar: 'تُراجع معايير إحالة لحروق مناطق جسم خاصة حساسة وظيفياً جداً.' },
    optionRationales: [
      { en: 'Minor sunburn heals with simple measures and needs no specialist unit.', ar: 'حرق شمس بسيط يشفى بإجراءات بسيطة ولا يحتاج وحدة متخصصة.' },
      { en: 'Correct — facial or hand burns risk scarring and function, needing specialist care.', ar: 'صحيح — حروق وجه أو يد تخاطر ندبات ووظيفة تحتاج رعاية متخصصة.' },
      { en: 'A tiny blister can be dressed locally with routine follow-up.', ar: 'بثرة صغيرة يمكن تضميدها محلياً بمتابعة روتينية بسيطة آمنة عادة.' },
      { en: 'Small superficial burns heal without burns unit admission in most cases.', ar: 'حروق سطحية صغيرة تشفى دون دخول وحدة حروق بمعظم حالات.' },
    ],
  },
  'q-L09-036-07': {
    vignette: { en: 'Swelling tightens beneath a circumferential burn around the forearm today.', ar: 'تورم يشد تحت حرق محيطي حول ساعد اليوم بشكل متزايد خطير.' },
    optionRationales: [
      { en: 'Gout is joint crystal inflammation, not pressure under burned eschar.', ar: 'نقرس التهاب مفصل بلوري لا ضغط تحت خشارة محروقة مشدودة.' },
      { en: 'Anaemia develops from blood loss, not circumferential limb burn swelling.', ar: 'فقر دم يتطور فقدان دم لا تورم حرق طرف محيطي ضاغط.' },
      { en: 'Correct — tight eschar with swelling risks compartment syndrome and limb ischaemia.', ar: 'صحيح — خشارة مشدودة مع تورم تخاطر متلازمة حجرة وإقفار طرف مهدد.' },
      { en: 'Obesity is chronic weight excess unrelated to acute burn eschar pressure.', ar: 'سمنة زيادة وزن مزمنة لا علاقة لها بضغط خشارة حرق حاد.' },
    ],
  },
  'q-L09-036-08': {
    vignette: { en: 'Dry chemical powder coats a worker\'s arm after factory accident.', ar: 'مسحوق كيميائي جاف يغطي ذراع عامل بعد حادث مصنع صناعي.' },
    optionRationales: [
      { en: 'A little water can activate powder and intensify chemical reaction.', ar: 'ماء قليل قد ينشط مسحوقاً ويكثف تفاعلاً كيميائياً حارقاً للجلد.' },
      { en: 'Covering traps reactive powder against skin and prolongs chemical burning.', ar: 'تغطية تحبس مسحوقاً تفاعلياً ضد جلد وتطيل حرقاً كيميائياً مؤلماً مستمراً.' },
      { en: 'Ignoring powder leaves alkali or acid destroying tissue minute by minute.', ar: 'تجاهل مسحوق يترك قلوياً أو حمضاً يدمر نسيجاً دقيقة بدقيقة.' },
      { en: 'Correct — brush dry powder off first, then irrigate copiously afterwards.', ar: 'صحيح — فرش مسحوقاً جافاً أولاً ثم اروِ بغزارة بعد ذلك بأمان.' },
    ],
  },
  'q-L09-036-09': {
    vignette: { en: 'Headache and confusion follow rescue from an enclosed-space fire scene.', ar: 'صداع وتشوش يتبعان إنقاذاً من مشهد حريق مكان مغلق مدخن.' },
    optionRationales: [
      { en: 'Correct — carbon monoxide from enclosed fires poisons haemoglobin and tissues silently.', ar: 'صحيح — أول أكسيد كربون من حرائق مغلقة يسمم هيموغلوبين وأنسجة صامتاً.' },
      { en: 'Lead poisoning builds chronically from paint or industry, not smoke.', ar: 'تسمم رصاص يتراكم مزمناً من طلاء أو صناعة لا دخان.' },
      { en: 'Iron poisoning follows tablet ingestion, especially in small children accidentally.', ar: 'تسمم حديد يتبع ابتلاع أقراص خاصة أطفالاً صغاراً عرضياً بالمنزل.' },
      { en: 'Mercury exposure comes from specific sources, not ordinary house fire smoke.', ar: 'تعرض زئبق يأتي مصادر محددة لا دخان حريق منزل عادي.' },
    ],
  },
  'q-L09-036-10': {
    vignette: { en: 'Shivering begins after prolonged cooling of a large burn area.', ar: 'ارتعاش يبدأ بعد تبريد مطول لمنطقة حرق كبيرة مؤلمة جداً.' },
    optionRationales: [
      { en: 'Continuing cooling deepens hypothermia and impairs clotting and healing responses.', ar: 'مواصلة تبريد تعمق انخفاض حرارة وتضعف تخثراً واستجابات شفاء جسم.' },
      { en: 'Correct — stop cooling and warm the patient to prevent hypothermia harm.', ar: 'صحيح — أوقف تبريداً ودفئ مريضاً لمنع ضرر انخفاض حرارة جسم.' },
      { en: 'Ice would worsen both burn depth and whole-body temperature fall.', ar: 'ثلج يفاقم عمق حرق وانخفاض حرارة جسم كامل معاً خطيراً جداً.' },
      { en: 'Removing blankets accelerates heat loss from damaged skin lacking barrier.', ar: 'إزالة بطانيات تسرع فقدان حرارة من جلد تالف يفتقد حاجزاً.' },
    ],
  },
  'q-L09-036-11': {
    vignette: { en: 'Stridor develops in a patient with facial burns and soot.', ar: 'صرير يتطور لدى مريض حروق وجه وسخام حول فمه وأنفه.' },
    optionRationales: [
      { en: 'Oral fluids risk aspiration through a swelling compromised upper airway.', ar: 'سوائل فموية تخاطر استنشاقاً عبر مجرى هواء علوي متورم مهدد.' },
      { en: 'Observation alone lets oedema close the airway without warning time.', ar: 'ملاحظة وحدها تتيح وذمة تغلق مجرى هواء دون وقت تحذير.' },
      { en: 'Correct — call urgently for airway protection before oedema obstructs breathing completely.', ar: 'صحيح — اتصل عاجلاً لحماية مجرى هواء قبل وذمة تسد تنفساً كلياً.' },
      { en: 'Cream on face does nothing for internal airway swelling danger.', ar: 'كريم وجه لا يفعل شيئاً لخطر تورم مجرى هواء داخلي.' },
    ],
  },
  'q-L09-036-12': {
    vignette: { en: 'A burn that looked superficial blisters and deepens by tomorrow.', ar: 'حرق بدا سطحياً يتقرح ويعمق بحلول غد بعد تقييم أولي.' },
    optionRationales: [
      { en: 'Initial assessment can be accurate yet burns still evolve afterwards.', ar: 'تقييم أولي قد يكون دقيقاً ومع ذلك حروق تتطور لاحقاً طبيعياً.' },
      { en: 'Blistering and deepening show progression, not completed healing of burn.', ar: 'تقرح وتعميق يظهران تقدماً لا شفاء مكتملاً لحرق جلدي مصاب.' },
      { en: 'Infection is only one cause; ischaemia also deepens burn wounds.', ar: 'عدوى سبب واحد فقط وإقفار أيضاً يعمق جروح حرق تدريجياً خطيراً.' },
      { en: 'Correct — burn depth can evolve over the first two days, requiring reassessment.', ar: 'صحيح — عمق حرق قد يتطور أول يومين متطلباً إعادة تقييم منتظمة.' },
    ],
  },
  // quiz-NV-L09-037 — Burn Care: Wound Management, Fluids and Rehabilitation
  'q-L09-037-01': {
    vignette: { en: 'Fluid resuscitation is calculated for a major burn admission tonight.', ar: 'تُحسب إنعاش سوائل لدخول حرق كبير الليلة بوحدة حروق متخصصة.' },
    optionRationales: [
      { en: 'Apgar scores newborns, never burn fluid resuscitation volumes for adults.', ar: 'أبغار يسجل مواليد لا أحجام إنعاش سوائل حروق لبالغين أبداً.' },
      { en: 'Correct — Parkland formula guides early burn fluid resuscitation from time of injury.', ar: 'صحيح — صيغة باركلاند توجه إنعاش سوائل حرق مبكراً من وقت إصابة.' },
      { en: 'Glasgow scale grades consciousness after head injury, not fluid needs.', ar: 'مقياس غلاسكو يدرج وعياً بعد إصابة رأس لا احتياجات سوائل.' },
      { en: 'Braden scale predicts pressure injury risk on wards, not resuscitation.', ar: 'مقياس برادن يتنبأ خطر إصابة ضغط بأجنحة لا إنعاش سوائل.' },
    ],
  },
  'q-L09-037-02': {
    vignette: { en: 'Hourly urine output guides titration of burn resuscitation fluids carefully.', ar: 'إخراج بول ساعي يوجه معايرة سوائل إنعاش حرق بحذر شديد مستمر.' },
    optionRationales: [
      { en: 'Far above target output suggests over-resuscitation and oedema risk rising.', ar: 'إخراج فوق هدف بكثير يشير إفراط إنعاش وخطر وذمة متزايداً.' },
      { en: 'No urine output signals renal failure or blocked catheter emergency.', ar: 'غياب إخراج بول يشير فشل كلوي أو طارئ قسطرة مسدودة خطير.' },
      { en: 'Correct — modest hourly output per body weight confirms adequate organ perfusion.', ar: 'صحيح — إخراج ساعي متواضع لكل وزن جسم يؤكد تروية أعضاء كافية.' },
      { en: 'Tenfold target output would flood tissues and cause compartment syndromes.', ar: 'إخراج عشرة أضعاف هدف يغرق أنسجة ويسبب متلازمات حجرة خطيرة.' },
    ],
  },
  'q-L09-037-03': {
    vignette: { en: 'Enteral feeding is planned for a hypermetabolic major burn patient.', ar: 'تُخطط تغذية معوية لمريض حرق كبير مفرط أيض بشكل شديد.' },
    optionRationales: [
      { en: 'Waiting a week starves gut mucosa and worsens catabolic muscle loss.', ar: 'انتظار أسبوع يجوع مخاطية أمعاء ويفاقم فقدان عضلات تقويضياً سريعاً.' },
      { en: 'Never feeding guarantees malnutrition, infection and failed wound healing afterwards.', ar: 'عدم تغذية أبداً يضمن سوء تغذية وعدوى وفشل شفاء جروح لاحقاً.' },
      { en: 'Intravenous nutrition alone bypasses gut benefits when enteral route works.', ar: 'تغذية وريدية وحدها تتجاوز فوائد أمعاء عندما طريق معوي يعمل.' },
      { en: 'Correct — early enteral nutrition supports gut integrity and counters hypermetabolic response.', ar: 'صحيح — تغذية معوية مبكرة تدعم سلامة أمعاء وتواجه استجابة فرط أيض.' },
    ],
  },
  'q-L09-037-04': {
    vignette: { en: 'Deep dermal burns show no healing after two weeks observation.', ar: 'حروق أدمة عميقة لا تظهر شفاء بعد أسبوعي ملاحظة دقيقة مستمرة.' },
    optionRationales: [
      { en: 'Correct — excision and skin grafting replace tissue that cannot regenerate itself.', ar: 'صحيح — استئصال وترقيع جلد يستبدلان نسيجاً عاجزاً تجديد نفسه تلقائياً.' },
      { en: 'Dressings alone cannot recreate destroyed dermis in deep burn wounds.', ar: 'ضمادات وحدها لا تعيد خلق أدمة مدمرة بجروح حرق عميقة.' },
      { en: 'Ice deepens burn injury and has no role in healing.', ar: 'ثلج يعمق إصابة حرق ولا دور له بشفاء نسيج تالف.' },
      { en: 'Doing nothing invites infection, contracture and chronic open wound breakdown.', ar: 'عدم فعل شيء يدعو عدوى وتقفعاً وانهيار جرح مفتوح مزمناً.' },
    ],
  },
  'q-L09-037-05': {
    vignette: { en: 'The resuscitation clock starts at the moment of burn injury.', ar: 'ساعة إنعاش تبدأ لحظة إصابة حرق لا وصول مستشفى متأخراً أبداً.' },
    optionRationales: [
      { en: 'First hour alone is too rapid for half the calculated volume.', ar: 'ساعة أولى وحدها سريعة جداً لنصف حجم محسوب إنعاشياً بأمان.' },
      { en: 'Correct — half the Parkland volume is given in the first eight hours.', ar: 'صحيح — نصف حجم باركلاند يعطى بأول ثماني ساعات من حرق.' },
      { en: 'Last hours timing would leave early burn shock untreated dangerously long.', ar: 'توقيت ساعات أخيرة يترك صدمة حرق مبكرة غير معالجة طويلاً خطيراً.' },
      { en: 'First week spreads fluid far beyond the acute resuscitation window needed.', ar: 'أسبوع أول ينشر سائلاً بعيداً بعد نافذة إنعاش حاد لازمة فورياً.' },
    ],
  },
  'q-L09-037-06': {
    vignette: { en: 'Tissues swell markedly as burn fluids run faster than needed.', ar: 'أنسجة تتورم بوضوح بينما سوائل حرق تجري أسرع من لازم.' },
    optionRationales: [
      { en: 'Dehydration results from too little fluid, opposite of over-resuscitation effects.', ar: 'جفاف ينتج سائلاً قليلاً جداً عكس آثار إفراط إنعاش سوائل.' },
      { en: 'Hypothermia comes from exposure and cooling, not excess resuscitation volume.', ar: 'انخفاض حرارة يأتي تعرضاً وتبريداً لا حجم إنعاش زائداً مفرطاً بالجسم.' },
      { en: 'Correct — over-resuscitation causes oedema and compartment syndrome in burned limbs.', ar: 'صحيح — إفراط إنعاش يسبب وذمة ومتلازمة حجرة بأطراف محروقة متورمة.' },
      { en: 'Anaemia reflects red cell loss, not fluid flooding interstitial tissues.', ar: 'فقر دم يعكس فقدان خلايا حمراء لا سائلاً يغرق أنسجة بينية.' },
    ],
  },
  'q-L09-037-07': {
    vignette: { en: 'Splinting and movement preserve hand function after burn injury healing.', ar: 'تجبير وحركة يحفظان وظيفة يد بعد شفاء إصابة حرق مؤلمة.' },
    optionRationales: [
      { en: 'Gout prevention depends on urate control, not burn physiotherapy exercises.', ar: 'منع نقرس يعتمد ضبط يورات لا تمارين علاج طبيعي حروق.' },
      { en: 'Asthma management uses inhalers, unrelated to mobilising burned joints daily.', ar: 'تدبير ربو يستخدم بخاخات لا علاقة له بتحريك مفاصل محروقة يومياً.' },
      { en: 'Anaemia correction needs iron or transfusion decisions, not joint movement.', ar: 'تصحيح فقر دم يحتاج حديداً أو قرارات نقل لا حركة مفاصل.' },
      { en: 'Correct — early physiotherapy prevents contractures by preserving joint range of motion.', ar: 'صحيح — علاج طبيعي مبكر يمنع تقفعات بحفظ مدى حركة مفاصل.' },
    ],
  },
  'q-L09-037-08': {
    vignette: { en: 'Custom pressure garments are fitted once burn wounds have closed.', ar: 'ملابس ضغط مخصصة تُركب بعد إغلاق جروح حرق والتئام سطحها.' },
    optionRationales: [
      { en: 'Correct — sustained pressure flattens and softens hypertrophic scar tissue over months.', ar: 'صحيح — ضغط مستمر يسطح ويلين نسيج ندبة تضخمية عبر أشهر طويلة.' },
      { en: 'Fever signals infection needing assessment, not garment compression therapy benefits.', ar: 'حمى تشير عدوى تحتاج تقييماً لا فوائد علاج ضغط ملابس.' },
      { en: 'Cough arises from airways, untouched by pressure on healed skin.', ar: 'سعال ينشأ مجاري هواء لا يمسه ضغط على جلد مشفى.' },
      { en: 'Diarrhoea reflects gut disturbance, not scar maturation under pressure garments.', ar: 'إسهال يعكس اضطراب أمعاء لا نضج ندبة تحت ملابس ضغط.' },
    ],
  },
  'q-L09-037-09': {
    vignette: { en: 'Dark tea-coloured urine appears after an electrical burn injury today.', ar: 'بول داكن بلون شاي يظهر بعد إصابة حرق كهربائي اليوم بالمستشفى.' },
    optionRationales: [
      { en: 'Dark urine after burns is never dismissed as simply normal.', ar: 'بول داكن بعد حروق لا يرفض كبسيط طبيعي أبداً إطلاقاً.' },
      { en: 'Correct — myoglobinuria threatens kidney injury and needs fluids plus urgent reporting.', ar: 'صحيح — بيلة ميوغلوبين تهدد إصابة كلى وتحتاج سوائل وإبلاغاً عاجلاً فورياً.' },
      { en: 'Dehydration alone misses pigment load damaging renal tubules after muscle injury.', ar: 'جفاف وحده يفوت حمل صباغ يتلف أنابيب كلوية بعد إصابة عضلات.' },
      { en: 'Infection usually clouds urine with fever, not dark pigment colour.', ar: 'عدوى عادة تعكر بولاً بحمى لا لون صباغ داكناً مميزاً.' },
    ],
  },
  'q-L09-037-10': {
    vignette: { en: 'Urine output falls below target during burn fluid resuscitation tonight.', ar: 'إخراج بول ينخفض تحت هدف أثناء إنعاش سوائل حرق الليلة بوحدة.' },
    optionRationales: [
      { en: 'Reducing fluid worsens renal perfusion when output already signals under-resuscitation.', ar: 'تقليل سائل يفاقم تروية كلوية عندما إخراج يشير نقص إنعاش أصلاً.' },
      { en: 'Stopping fluid invites burn shock, kidney failure and tissue ischaemia.', ar: 'إيقاف سائل يدعو صدمة حرق وفشل كلوي وإقفار أنسجة خطيراً.' },
      { en: 'Correct — report low output and expect the fluid rate to increase.', ar: 'صحيح — أبلغ إخراجاً منخفضاً وتوقع زيادة معدل سائل إنعاشي معطى.' },
      { en: 'Ignoring oliguria lets acute kidney injury establish itself silently overnight.', ar: 'تجاهل قلة بول يتيح إصابة كلى حادة تثبت نفسها صامتة ليلاً.' },
    ],
  },
  'q-L09-037-11': {
    vignette: { en: 'Spreading redness and foul odour develop around a burn wound.', ar: 'احمرار منتشر ورائحة كريهة تتطور حول جرح حرق مؤلم متسع.' },
    optionRationales: [
      { en: 'Ice damages burned tissue and never treats wound infection signs.', ar: 'ثلج يتلف نسيجاً محروقاً ولا يعالج علامات عدوى جرح أبداً.' },
      { en: 'Ignoring spreading redness risks invasive burn wound sepsis and graft loss.', ar: 'تجاهل احمرار منتشر يخاطر إنتان جرح حرق غازياً وفقدان ترقيع.' },
      { en: 'Leaving wound open exposes it to contamination and painful drying.', ar: 'ترك جرح مفتوحاً يعرضه تلوثاً وجفافاً مؤلماً دون حماية ضمادة.' },
      { en: 'Correct — report suspected infection and take a swab before antibiotics.', ar: 'صحيح — أبلغ عدوى مشتبهة وخذ مسحة قبل مضادات حيوية موصوفة طبياً.' },
    ],
  },
  'q-L09-037-12': {
    vignette: { en: 'A burn survivor avoids mirrors and withdraws from family visits.', ar: 'ناجٍ من حرق يتجنب مرايا وينسحب من زيارات عائلة داعمة.' },
    optionRationales: [
      { en: 'Correct — psychological support and peer networks help body image adjustment gradually.', ar: 'صحيح — دعم نفسي وشبكات أقران تساعد تكيف صورة جسم تدريجياً بأمان.' },
      { en: 'Dismissing distress deepens isolation and delays adjustment after disfiguring injury.', ar: 'رفض ضيق يعمق عزلة ويؤخر تكيفاً بعد إصابة مشوهة مؤلمة نفسياً.' },
      { en: 'Isolation removes social support that protects against depression after burns.', ar: 'عزلة تزيل دعماً اجتماعياً يحمي ضد اكتئاب بعد حروق شديدة.' },
      { en: 'Forcing mirror exposure retraumatises without therapeutic pacing or consent given.', ar: 'إجبار تعرض مرآة يعيد صدمة دون إيقاع علاجي أو موافقة معطاة.' },
    ],
  },
  // quiz-NV-L09-038 — Anemia: Iron Deficiency and Other Common Types
  'q-L09-038-01': {
    vignette: { en: 'Small pale red cells appear on a tired woman\'s blood film.', ar: 'خلايا حمراء صغيرة شاحبة تظهر بمسحة دم امرأة متعبة جداً.' },
    optionRationales: [
      { en: 'B12 deficiency enlarges red cells instead of shrinking them microcytic.', ar: 'نقص باثني عشر يكبر خلايا حمراء بدل تصغيرها صغيرة الحجم.' },
      { en: 'Alcohol more often enlarges red cells through folate and marrow effects.', ar: 'كحول غالباً يكبر خلايا حمراء عبر فولات وآثار نخاع عظم.' },
      { en: 'Correct — iron deficiency limits haemoglobin, producing microcytic hypochromic red cells.', ar: 'صحيح — نقص حديد يحد هيموغلوبين منتجاً خلايا صغيرة ناقصة صباغ.' },
      { en: 'Hypothyroidism can contribute anaemia but typically not this microcytic picture.', ar: 'قصور درقية قد يساهم فقر دم لكن عادة لا صورة صغيرة هذه.' },
    ],
  },
  'q-L09-038-02': {
    vignette: { en: 'Iron tablets begin and bowel habit changes within days afterwards.', ar: 'أقراص حديد تبدأ وعادة أمعاء تتغير خلال أيام بعدها مباشرة.' },
    optionRationales: [
      { en: 'Diarrhoea can occur, but constipation with dark stool is classic.', ar: 'إسهال قد يحدث لكن إمساكاً ببراز داكن كلاسيكي مع حديد فموي.' },
      { en: 'Hypertension is not a recognised effect of oral iron therapy.', ar: 'ارتفاع ضغط ليس أثراً معروفاً لعلاج حديد فموي معتاد يومي.' },
      { en: 'Cough points to respiratory causes, not iron tablets taken orally.', ar: 'سعال يشير أسباباً تنفسية لا أقراص حديد تؤخذ فموياً يومياً بانتظام.' },
      { en: 'Correct — dark stools and constipation commonly follow oral iron and need warning.', ar: 'صحيح — براز داكن وإمساك يتبعان حديداً فموياً عادة ويحتاجان تحذيراً مسبقاً.' },
    ],
  },
  'q-L09-038-03': {
    vignette: { en: 'Breakfast choices are discussed to maximise iron tablet absorption daily.', ar: 'خيارات إفطار تُناقش لتعظيم امتصاص قرص حديد يومياً بفعالية أفضل للمريضة.' },
    optionRationales: [
      { en: 'Correct — vitamin C enhances non-haem iron absorption in the gut.', ar: 'صحيح — فيتامين سي يعزز امتصاص حديد غير هيمي بالأمعاء جيداً.' },
      { en: 'Tea tannins bind iron and reduce how much is absorbed.', ar: 'عفص شاي يربط حديداً ويقلل كمية ممتصة منه بالأمعاء الدقيقة.' },
      { en: 'Calcium competes with iron absorption when taken at same time.', ar: 'كالسيوم ينافس امتصاص حديد عند أخذه بنفس وقت تقريباً يومياً.' },
      { en: 'Antacid raises gastric acidity barrier and impairs iron dissolution absorption.', ar: 'مضاد حموضة يرفع حاجز حموضة معدة ويضعف ذوبان وامتصاص حديد.' },
    ],
  },
  'q-L09-038-04': {
    vignette: { en: 'Nails curve upward like spoons in chronic iron deficiency anaemia.', ar: 'أظافر تنحني لأعلى كملاعق بفقر دم نقص حديد مزمن طويل.' },
    optionRationales: [
      { en: 'Clubbing bulges fingertips from lung or heart disease, not spooning.', ar: 'تعجر ينفخ أطراف أصابع من مرض رئة أو قلب لا تقعر.' },
      { en: 'Correct — koilonychia is spoon-shaped nail change from chronic iron deficiency.', ar: 'صحيح — تقعر أظافر تغير ملعقي الشكل من نقص حديد مزمن.' },
      { en: 'Pitting dents nails in psoriasis or alopecia, not iron deficiency.', ar: 'تنقر يثقب أظافر بصدفية أو ثعلبة لا نقص حديد مزمن.' },
      { en: 'Leukonychia whitens nails from hypoalbuminaemia or trauma, not spooning shape.', ar: 'ابيضاض أظافر يبيضها من نقص ألبومين أو صدمة لا شكل ملعقي.' },
    ],
  },
  'q-L09-038-05': {
    vignette: { en: 'Large red cells with hypersegmented neutrophils appear on blood film.', ar: 'خلايا حمراء كبيرة بعدلات مفرطة تفصص تظهر بمسحة دم مريضة.' },
    optionRationales: [
      { en: 'Iron deficiency shrinks red cells; it never enlarges them macrocytic.', ar: 'نقص حديد يصغر خلايا حمراء ولا يكبرها كبيرة الحجم أبداً.' },
      { en: 'Acute bleeding loses normal-sized cells before marrow response changes indices.', ar: 'نزيف حاد يفقد خلايا طبيعية حجم قبل استجابة نخاع تغير مؤشرات.' },
      { en: 'Correct — B12 or folate deficiency impairs DNA synthesis, enlarging red cells.', ar: 'صحيح — نقص باثني عشر أو فولات يضعف تخليق حمض نووي مكبراً خلايا.' },
      { en: 'Thalassaemia trait produces small red cells despite near-normal haemoglobin levels.', ar: 'سمة ثلاسيميا تنتج خلايا صغيرة رغم هيموغلوبين قرب طبيعي عادة بالمختبر.' },
    ],
  },
  'q-L09-038-06': {
    vignette: { en: 'Autoimmune loss of intrinsic factor prevents B12 absorption from gut.', ar: 'فقدان مناعي لعامل داخلي يمنع امتصاص باثني عشر من أمعاء دقيقة.' },
    optionRationales: [
      { en: 'Oral iron cannot replace missing B12 or prevent neurological damage.', ar: 'حديد فموي لا يعوض باثني عشر مفقوداً أو يمنع تلفاً عصبياً.' },
      { en: 'Folic acid alone may mask anaemia while cord damage progresses silently.', ar: 'حمض فوليك وحده قد يخفي فقر دم بينما تلف حبل يتقدم صامتاً.' },
      { en: 'Steroids do not restore intrinsic factor or B12 body stores.', ar: 'ستيرويدات لا تعيد عاملاً داخلياً أو مخازن باثني عشر بالجسم أبداً.' },
      { en: 'Correct — lifelong intramuscular B12 bypasses failed gut absorption in pernicious anaemia.', ar: 'صحيح — باثني عشر عضلي مدى حياة يتجاوز امتصاص أمعاء فاشلاً بفقر خبيث.' },
    ],
  },
  'q-L09-038-07': {
    vignette: { en: 'A cup of tea accompanies every iron tablet at breakfast.', ar: 'كوب شاي يرافق كل قرص حديد عند إفطار صباحي يومي معتاد.' },
    optionRationales: [
      { en: 'Correct — tannins in tea bind iron and cut absorption substantially.', ar: 'صحيح — عفص شاي يربط حديداً ويقطع امتصاصه بشكل كبير ملحوظ.' },
      { en: 'Tea does not cause gastrointestinal bleeding at ordinary drinking amounts.', ar: 'شاي لا يسبب نزيفاً معدياً معوياً بكميات شرب عادية يومية معتدلة.' },
      { en: 'Fever is not produced by drinking tea with iron tablets.', ar: 'حمى لا تنتج بشرب شاي مع أقراص حديد فموية يومية.' },
      { en: 'Blood pressure does not rise from this combination in patients.', ar: 'ضغط دم لا يرتفع من هذا مزيج لدى مرضى عادة أبداً.' },
    ],
  },
  'q-L09-038-08': {
    vignette: { en: 'New iron deficiency appears years after the menopause has finished.', ar: 'نقص حديد جديد يظهر سنوات بعد انتهاء سن يأس تماماً لدى امرأة.' },
    optionRationales: [
      { en: 'Reassurance misses possible gastrointestinal cancer bleeding silently into bowel lumen.', ar: 'طمأنة تفوت سرطاناً معدياً معوياً محتملاً ينزف صامتاً داخل تجويف أمعاء.' },
      { en: 'Correct — search for gastrointestinal blood loss and exclude malignancy urgently.', ar: 'صحيح — ابحث فقدان دم معدي معوي واستبعد خباثة بشكل عاجل مناسب.' },
      { en: 'Iron alone treats the number while the bleeding source grows.', ar: 'حديد وحده يعالج رقماً بينما مصدر نزيف ينمو دون اكتشاف مبكر.' },
      { en: 'Diet cannot explain postmenopausal iron loss without menstrual blood loss.', ar: 'حمية لا تفسر فقدان حديد بعد يأس دون فقدان دم حيضي.' },
    ],
  },
  'q-L09-038-09': {
    vignette: { en: 'Liquid iron is prescribed for a patient who cannot swallow tablets.', ar: 'حديد سائل يوصف لمريضة عاجزة بلع أقراص صلبة بأمان يومياً.' },
    optionRationales: [
      { en: 'A straw does not change gut absorption of liquid iron.', ar: 'قشة لا تغير امتصاص أمعاء لحديد سائل معطى فموياً للمريضة.' },
      { en: 'Nausea depends on gastric irritation, not contact with front teeth.', ar: 'غثيان يعتمد تهيج معدة لا اتصالاً بأسنان أمامية أثناء شرب.' },
      { en: 'Correct — drinking through a straw avoids iron staining the teeth enamel.', ar: 'صحيح — شرب بقشة يتجنب حديداً يصبغ مينا أسنان أمامية داكناً.' },
      { en: 'Taste masking needs flavouring; a straw mainly bypasses teeth contact.', ar: 'إخفاء طعم يحتاج منكهاً وقشة أساساً تتجاوز اتصال أسنان فقط.' },
    ],
  },
  'q-L09-038-10': {
    vignette: { en: 'Chest pain and breathlessness at rest accompany severe anaemia today.', ar: 'ألم صدر وضيق نفس براحة يرافقان فقر دم شديداً اليوم بالمستشفى.' },
    optionRationales: [
      { en: 'An iron tablet works over weeks, not during myocardial ischaemia now.', ar: 'قرص حديد يعمل أسابيع لا أثناء إقفار عضلة قلب الآن حالياً.' },
      { en: 'Rest alone leaves cardiac ischaemia from oxygen-carrying failure untreated dangerously.', ar: 'راحة وحدها تترك إقفار قلب من فشل حمل أكسجين غير معالج خطيراً.' },
      { en: 'Discharge sends an unstable ischaemic patient home without urgent assessment.', ar: 'خروج يرسل مريض إقفار غير مستقر منزلاً دون تقييم عاجل مناسب.' },
      { en: 'Correct — oxygen and urgent escalation treat possible myocardial ischaemia from anaemia.', ar: 'صحيح — أكسجين وتصعيد عاجل يعالجان إقفار عضلة قلب محتملاً من فقر دم.' },
    ],
  },
  'q-L09-038-11': {
    vignette: { en: 'A vegan patient reports tingling feet and a sore smooth tongue.', ar: 'مريضة نباتية تبلغ وخز قدمين ولساناً مؤلماً أملس غير معتاد لديها.' },
    optionRationales: [
      { en: 'Correct — B12 deficiency causes paraesthesia and glossitis, especially without animal products.', ar: 'صحيح — نقص باثني عشر يسبب مذلاً والتهاب لسان خاصة دون منتجات حيوانية.' },
      { en: 'Iron deficiency causes fatigue and koilonychia, not this neurological picture.', ar: 'نقص حديد يسبب تعباً وتقعر أظافر لا صورة عصبية هذه أبداً.' },
      { en: 'Gout attacks joints painfully without tingling feet or sore tongue.', ar: 'نقرس يهاجم مفاصل مؤلماً دون وخز قدمين أو لسان مؤلم أملس.' },
      { en: 'Diabetes can tingle feet but sore tongue points toward B12.', ar: 'سكري قد يوخز قدمين لكن لساناً مؤلماً يشير نحو باثني عشر.' },
    ],
  },
  'q-L09-038-12': {
    vignette: { en: 'Black stool with abdominal pain and dizziness frightens an iron patient.', ar: 'براز أسود بألم بطن ودوخة يخيف مريض حديد فموي اليوم جداً.' },
    optionRationales: [
      { en: 'Ignoring pain and dizziness could miss acute gastrointestinal haemorrhage progressing.', ar: 'تجاهل ألم ودوخة قد يفوت نزيفاً معدياً معوياً حاداً يتقدم بسرعة.' },
      { en: 'Correct — assess for bleeding; iron stool is painless without dizziness.', ar: 'صحيح — قيّم نزيفاً فبراز حديد غير مؤلم دون دوخة مصاحبة عادة.' },
      { en: 'Increasing iron adds constipation while a bleeding ulcer continues unchecked.', ar: 'زيادة حديد تضيف إمساكاً بينما قرحة نازفة تستمر دون ضبط طبي.' },
      { en: 'Laxative may worsen bleeding and masks assessment of melaena stool.', ar: 'ملين قد يفاقم نزيفاً ويخفي تقييم براز أسود قطراني نازف.' },
    ],
  },
  // quiz-NV-L09-039 — Leukemia: Assessment and Nursing Care
  'q-L09-039-01': {
    vignette: { en: 'A young child presents with pallor, bruising and recurrent infections.', ar: 'طفل صغير يقدم شحوباً وكدمات وعدوى متكررة دون سبب واضح سابق.' },
    optionRationales: [
      { en: 'Chronic lymphocytic leukaemia mainly affects older adults, rarely young children.', ar: 'لوكيميا لمفاوية مزمنة تؤثر مسنين أساساً ونادراً أطفالاً صغاراً جداً أبداً.' },
      { en: 'Chronic myeloid leukaemia is predominantly an adult disease with Philadelphia chromosome.', ar: 'لوكيميا نقوية مزمنة مرض بالغين غالباً بكروموسوم فيلادلفيا المميز المعروف مخبرياً.' },
      { en: 'Hairy cell leukaemia affects middle-aged adults, not typical childhood presentations.', ar: 'لوكيميا خلية شعرية تؤثر بالغين متوسطي عمر لا عروض طفولة نموذجية.' },
      { en: 'Correct — acute lymphoblastic leukaemia is the commonest childhood leukaemia and malignancy.', ar: 'صحيح — لوكيميا لمفاوية حادة أشيع لوكيميا وخباثة طفولة بين أطفال.' },
    ],
  },
  'q-L09-039-02': {
    vignette: { en: 'Petechiae and gum bleeding appear as platelet count falls sharply.', ar: 'نمشات ونزيف لثة تظهر بينما عدد صفائح ينخفض بشدة سريعة واضحة.' },
    optionRationales: [
      { en: 'Correct — thrombocytopenia impairs primary haemostasis, causing bruising and spontaneous bleeding episodes.', ar: 'صحيح — نقص صفائح يضعف إرقاء أولياً مسبباً كدمات ونوبات نزيف تلقائي.' },
      { en: 'Infection risk rises from neutropenia, not low platelet count itself.', ar: 'خطر عدوى يرتفع نقص عدلات لا عدد صفائح منخفضاً نفسه مباشرة.' },
      { en: 'Pallor reflects anaemia from marrow failure, separate from platelet bleeding.', ar: 'شحوب يعكس فقر دم من فشل نخاع منفصلاً عن نزيف صفائح.' },
      { en: 'Cough suggests respiratory infection or infiltration, not thrombocytopenia bleeding tendency alone.', ar: 'سعال يشير عدوى تنفسية أو ارتشاحاً لا ميل نزيف نقص صفائح وحده.' },
    ],
  },
  'q-L09-039-03': {
    vignette: { en: 'Chemotherapy nadir leaves almost no neutrophils to fight bacterial invasion.', ar: 'حضيض علاج كيميائي يترك تقريباً لا عدلات لمحاربة غزو بكتيري خطير.' },
    optionRationales: [
      { en: 'Bruising follows platelet failure, while neutrophils defend against bacterial infection.', ar: 'كدمات تتبع فشل صفائح بينما عدلات تدافع ضد عدوى بكتيرية غازية.' },
      { en: 'Correct — neutropenia removes bacterial defence, so infection can overwhelm rapidly.', ar: 'صحيح — نقص عدلات يزيل دفاعاً بكتيرياً لذا عدوى قد تغلب بسرعة.' },
      { en: 'Anaemia comes from red cell production failure in suppressed marrow.', ar: 'فقر دم يأتي فشل إنتاج خلايا حمراء بنخاع مكبوت علاجياً.' },
      { en: 'Oedema reflects fluid or protein shifts, not neutrophil count falling.', ar: 'وذمة تعكس تحولات سائل أو بروتين لا انخفاض عدد عدلات.' },
    ],
  },
  'q-L09-039-04': {
    vignette: { en: 'Cytogenetics reports a translocation creating the BCR-ABL fusion gene product.', ar: 'وراثيات خلوية تبلغ انتقالاً يخلق منتج جين اندماج بي سي آر.' },
    optionRationales: [
      { en: 'Acute lymphoblastic cases can carry it, but classic link differs.', ar: 'حالات لمفاوية حادة قد تحمله لكن ارتباطاً كلاسيكياً يختلف أساساً هنا.' },
      { en: 'Lymphoma arises in lymphoid tissue without this defining myeloid translocation.', ar: 'ليمفوما تنشأ نسيج لمفاوي دون انتقال نقوي معرف هذا عادة مخبرياً.' },
      { en: 'Correct — Philadelphia chromosome drives chronic myeloid leukaemia through BCR-ABL signalling.', ar: 'صحيح — كروموسوم فيلادلفيا يقود لوكيميا نقوية مزمنة عبر إشارة اندماج جيني.' },
      { en: 'Myeloma is plasma cell malignancy with paraprotein, not Philadelphia chromosome.', ar: 'ورم نقوي خباثة خلية بلازما ببروتين شاذ لا كروموسوم فيلادلفيا.' },
    ],
  },
  'q-L09-039-05': {
    vignette: { en: 'Targeted oral therapy controls a chronic myeloid leukaemia patient\'s counts.', ar: 'علاج فموي مستهدف يضبط أعداد مريض لوكيميا نقوية مزمنة جيداً باستمرار.' },
    optionRationales: [
      { en: 'Acute lymphoblastic leukaemia needs multi-agent chemotherapy protocols, not imatinib alone.', ar: 'لوكيميا لمفاوية حادة تحتاج بروتوكولات علاج كيميائي متعددة لا إيماتينيب وحده.' },
      { en: 'Sepsis needs urgent antibiotics and resuscitation, not tyrosine kinase inhibition.', ar: 'إنتان يحتاج مضادات عاجلة وإنعاشاً لا تثبيط كيناز تيروزين مستهدفاً دوائياً.' },
      { en: 'Anaemia treatment addresses cause; imatinib does not replace red cells.', ar: 'علاج فقر دم يعالج سبباً وإيماتينيب لا يعوض خلايا حمراء مفقودة.' },
      { en: 'Correct — imatinib inhibits BCR-ABL tyrosine kinase in chronic myeloid leukaemia.', ar: 'صحيح — إيماتينيب يثبط كيناز تيروزين اندماجي بلوكيميا نقوية مزمنة مشخصة مخبرياً.' },
    ],
  },
  'q-L09-039-06': {
    vignette: { en: 'Fever during neutropenia triggers the emergency antibiotic pathway immediately tonight.', ar: 'حمى أثناء نقص عدلات تثير مسار مضاد طارئ فوراً الليلة بالقسم.' },
    optionRationales: [
      { en: 'Correct — antibiotics within the first hour reduce septic shock and death risk.', ar: 'صحيح — مضادات بساعة أولى تقلل صدمة إنتانية وخطر موت بشكل كبير.' },
      { en: 'Waiting a day lets bacteria multiply without neutrophil defence unchecked.', ar: 'انتظار يوم يتيح بكتيريا تتكاثر دون دفاع عدلات دون ضبط خطير.' },
      { en: 'Three days delay would almost guarantee overwhelming sepsis in neutropenia.', ar: 'تأخير ثلاثة أيام يضمن تقريباً إنتاناً غالباً بنقص عدلات شديد خطير.' },
      { en: 'A week is far beyond any safe neutropenic fever window.', ar: 'أسبوع بعيد جداً بعد أي نافذة آمنة لحمى نقص عدلات طارئة.' },
    ],
  },
  'q-L09-039-07': {
    vignette: { en: 'Chemotherapy rapidly lyses a huge leukaemic cell burden overnight suddenly.', ar: 'علاج كيميائي يحلل بسرعة عبء خلية لوكيميا ضخماً طوال ليل فجأة.' },
    optionRationales: [
      { en: 'Potassium rises from lysed cells; low potassium contradicts tumour lysis.', ar: 'بوتاسيوم يرتفع خلايا محللة وانخفاضه يناقض تحلل ورم حاداً سريعاً.' },
      { en: 'Correct — high potassium, urate and phosphate spill from lysed cancer cells.', ar: 'صحيح — بوتاسيوم ويورات وفوسفات مرتفعة تنسكب خلايا سرطان محللة بسرعة.' },
      { en: 'Sodium excess is not the hallmark electrolyte pattern of lysis.', ar: 'زيادة صوديوم ليست نمط كهارل مميزاً لتحلل ورم حاد سريع.' },
      { en: 'Urate climbs from nucleic acid breakdown, risking acute kidney injury.', ar: 'يورات يصعد تحلل حمض نووي مخاطراً إصابة كلى حادة خطيرة.' },
    ],
  },
  'q-L09-039-08': {
    vignette: { en: 'Vaccination advice is given during intensive leukaemia chemotherapy treatment cycles.', ar: 'نصيحة تطعيم تعطى أثناء دورات علاج لوكيميا كيميائي مكثف متكررة بالمستشفى.' },
    optionRationales: [
      { en: 'Inactivated vaccines cannot replicate and are generally safe when advised.', ar: 'لقاحات معطلة لا تتكاثر وآمنة عموماً عند نصح طبي متخصص بها.' },
      { en: 'Influenza injection is inactivated and recommended for immunocompromised patients seasonally.', ar: 'حقنة إنفلونزا معطلة وموصى بها مرضى منقوصي مناعة موسمياً عادة بأمان.' },
      { en: 'Correct — live vaccines can cause uncontrolled infection during chemotherapy immunosuppression.', ar: 'صحيح — لقاحات حية قد تسبب عدوى غير مضبوطة أثناء كبت مناعة كيميائي.' },
      { en: 'Pneumococcal vaccine is non-live and protects against serious bacterial infection.', ar: 'لقاح مكورات رئوية غير حي ويحمي ضد عدوى بكتيرية خطيرة محتملة.' },
    ],
  },
  'q-L09-039-09': {
    vignette: { en: 'Mouth ulcers threaten during chemotherapy-induced mucositis and neutropenia combined together.', ar: 'قرح فم تهدد أثناء التهاب مخاطية كيميائي ونقص عدلات معاً مجتمعين.' },
    optionRationales: [
      { en: 'Alcohol mouthwash burns ulcerated mucosa and worsens pain and dryness.', ar: 'غسول فم كحولي يحرق مخاطية متقرحة ويفاقم ألماً وجفافاً شديداً بالفم.' },
      { en: 'Hard brushing traumatises gums and invites bleeding with low platelets.', ar: 'فرش قاسٍ يصدم لثة ويدعو نزيفاً بصفائح منخفضة أثناء علاج كيميائي.' },
      { en: 'No mouth care lets plaque, candida and bacterial infection flourish unchecked.', ar: 'غياب عناية فم يتيح لويحة ومبيضات وعدوى بكتيرية تزدهر دون ضبط.' },
      { en: 'Correct — soft toothbrush and gentle rinses protect mucosa and reduce infection.', ar: 'صحيح — فرشاة ناعمة وشطف لطيف يحميان مخاطية ويقللان عدوى فم مؤلمة.' },
    ],
  },
  'q-L09-039-10': {
    vignette: { en: 'Fever with very low neutrophils follows chemotherapy this evening suddenly.', ar: 'حمى بعدلات منخفضة جداً تتبع علاجاً كيميائياً هذا مساء فجأة خطيراً.' },
    optionRationales: [
      { en: 'Correct — start sepsis pathway and urgent antibiotics without waiting for cultures results.', ar: 'صحيح — ابدأ مسار إنتان ومضادات عاجلة دون انتظار نتائج مزارع دم.' },
      { en: 'Paracetamol masks fever while bacteria invade without neutrophil defence present.', ar: 'باراسيتامول يخفي حمى بينما بكتيريا تغزو دون دفاع عدلات حاضر فعلياً.' },
      { en: 'Observation wastes the golden hour before septic shock develops rapidly.', ar: 'ملاحظة تهدر ساعة ذهبية قبل تطور صدمة إنتانية بسرعة خطيرة جداً.' },
      { en: 'Delay is the dangerous error in febrile neutropenia management protocols.', ar: 'تأخير خطأ خطير ببروتوكولات تدبير حمى نقص عدلات طارئة دائماً بالمستشفيات.' },
    ],
  },
  'q-L09-039-11': {
    vignette: { en: 'Gum bleeding continues with extremely low platelets in acute myeloid leukaemia.', ar: 'نزيف لثة يستمر بصفائح منخفضة للغاية بلوكيميا نقوية حادة مشخصة حديثاً.' },
    optionRationales: [
      { en: 'Harder brushing tears gums and worsens bleeding from thrombocytopenia severely.', ar: 'فرش أقسى يمزق لثة ويفاقم نزيفاً من نقص صفائح بشدة خطيرة.' },
      { en: 'Correct — report urgently and anticipate platelet transfusion for spontaneous bleeding risk.', ar: 'صحيح — أبلغ عاجلاً وتوقع نقل صفائح لخطر نزيف تلقائي مهدد حياة.' },
      { en: 'Aspirin disables remaining platelets and could provoke catastrophic haemorrhage quickly afterwards.', ar: 'أسبرين يعطل صفائح متبقية وقد يثير نزيفاً كارثياً بسرعة بعدها مباشرة.' },
      { en: 'Ignoring gum bleeding misses warning of intracranial or gut haemorrhage risk.', ar: 'تجاهل نزيف لثة يفوت تحذير نزيف داخل جمجمة أو أمعاء محتمل.' },
    ],
  },
  'q-L09-039-12': {
    vignette: { en: 'A young patient asks about future children before chemotherapy starts.', ar: 'مريضة شابة تسأل أطفالاً مستقبليين قبل بدء علاج كيميائي مخطط لها.' },
    optionRationales: [
      { en: 'Saying no effect is false; several agents damage gonadal function.', ar: 'قول لا أثر كاذب فعوامل عدة تتلف وظيفة غدد تناسلية دائماً.' },
      { en: 'Avoiding question denies her chance to preserve fertility before treatment.', ar: 'تجنب سؤال ينكر فرصتها حفظ خصوبة قبل علاج سام للغدد التناسلية.' },
      { en: 'Correct — arrange fertility counselling before treatment so preservation options remain possible.', ar: 'صحيح — رتب مشورة خصوبة قبل علاج لتبقى خيارات حفظ ممكنة فعلياً.' },
      { en: 'Delaying discussion until after chemotherapy closes the preservation window permanently.', ar: 'تأخير نقاش لبعد علاج كيميائي يغلق نافذة حفظ بشكل دائم نهائي.' },
    ],
  },
  // quiz-NV-L09-040 — Lymphoma: Assessment and Nursing Care
  'q-L09-040-01': {
    vignette: { en: 'A rubbery neck lump enlarges painlessly over several weeks now.', ar: 'كتلة رقبة مطاطية تكبر دون ألم عبر أسابيع عدة الآن تدريجياً.' },
    optionRationales: [
      { en: 'Correct — painless lymph node swelling is the typical lymphoma presentation initially.', ar: 'صحيح — تورم عقدة لمفاوية غير مؤلم عرض ليمفوما نموذجي أولياً عادة.' },
      { en: 'Cough alone points respiratory disease, though mediastinal lymphoma can compress airways.', ar: 'سعال وحده يشير مرضاً تنفسياً رغم ليمفوما منصفية قد تضغط مجاري.' },
      { en: 'Rash alone suggests skin disease rather than nodal lymphoma presentation.', ar: 'طفح وحده يشير مرض جلد بدل عرض ليمفوما عقدية كلاسيكية معروفة.' },
      { en: 'Diarrhoea alone reflects gut disturbance, not painless lymphadenopathy of lymphoma.', ar: 'إسهال وحده يعكس اضطراب أمعاء لا اعتلال عقد غير مؤلم لليمفوما.' },
    ],
  },
  'q-L09-040-02': {
    vignette: { en: 'Drenching sweats, fever and weight loss accompany enlarging lymph nodes.', ar: 'تعرق غزير وحمى وفقدان وزن يرافقان عقداً لمفاوية متكبرة تدريجياً باستمرار.' },
    optionRationales: [
      { en: 'Cough with sputum indicates chest infection, not systemic B symptoms.', ar: 'سعال ببلغم يشير عدوى صدر لا أعراض ب جهازية لليمفوما.' },
      { en: 'Correct — fever, night sweats and weight loss are B symptoms.', ar: 'صحيح — حمى وتعرق ليلي وفقدان وزن أعراض ب جهازية لليمفوما.' },
      { en: 'Rash and itch can occur but are not defining B symptoms.', ar: 'طفح وحكة قد يحدثان لكن ليسا أعراض ب معرفة رسمياً بالتصنيف.' },
      { en: 'Headache alone is nonspecific and absent from the B symptom triad.', ar: 'صداع وحده غير محدد وغائب ثلاثي أعراض ب جهازية المعروف طبياً.' },
    ],
  },
  'q-L09-040-03': {
    vignette: { en: 'Biopsy microscopy shows large binucleate cells with prominent nucleoli present.', ar: 'مجهر خزعة يظهر خلايا كبيرة ثنائية نواة بنويات بارزة واضحة جداً.' },
    optionRationales: [
      { en: 'Non-Hodgkin lymphoma lacks Reed-Sternberg cells as its diagnostic hallmark feature.', ar: 'ليمفوما لا هودجكين تفتقد خلايا ريد ستيرنبرغ كسمة تشخيصية مميزة لها.' },
      { en: 'Chronic myeloid leukaemia is defined by BCR-ABL, not Reed-Sternberg cells.', ar: 'لوكيميا نقوية مزمنة تعرّف باندماج جيني لا خلايا ريد ستيرنبرغ مميزة.' },
      { en: 'Correct — Reed-Sternberg cells are the hallmark of Hodgkin lymphoma histology.', ar: 'صحيح — خلايا ريد ستيرنبرغ علامة نسيجية مميزة لليمفوما هودجكين كلاسيكية مشخصة.' },
      { en: 'Anaemia is a blood count finding, not a biopsy cell type.', ar: 'فقر دم موجودة تعداد دم لا نوع خلية خزعة نسيجية مشخصة.' },
    ],
  },
  'q-L09-040-04': {
    vignette: { en: 'Imaging shows nodes, but tissue diagnosis is still required definitively.', ar: 'تصوير يظهر عقداً لكن تشخيص نسيج ما زال مطلوباً بشكل نهائي.' },
    optionRationales: [
      { en: 'Chest X-ray shows shadows without identifying lymphoma subtype or grade.', ar: 'أشعة صدر تظهر ظلالاً دون تحديد نوع فرعي أو درجة ليمفوما.' },
      { en: 'ECG records cardiac rhythm and cannot diagnose lymph node malignancy.', ar: 'تخطيط قلب يسجل نظم قلب ولا يشخص خباثة عقدة لمفاوية أبداً.' },
      { en: 'Urine testing cannot provide nodal histology needed for lymphoma classification.', ar: 'فحص بول لا يوفر نسيج عقدة لازماً لتصنيف ليمفوما دقيقاً علاجياً.' },
      { en: 'Correct — lymph node biopsy histology confirms lymphoma and its exact subtype.', ar: 'صحيح — نسيج خزعة عقدة لمفاوية يؤكد ليمفوما ونوعها الفرعي الدقيق علاجياً.' },
    ],
  },
  'q-L09-040-05': {
    vignette: { en: 'Echocardiogram monitoring is arranged before anthracycline chemotherapy cycles begin soon.', ar: 'مراقبة مخطط صدى قلب ترتب قبل بدء دورات علاج أنثراسيكلين كيميائي قريباً.' },
    optionRationales: [
      { en: 'Correct — doxorubicin damages heart muscle cumulatively and can cause cardiomyopathy.', ar: 'صحيح — دوكسوروبيسين يتلف عضلة قلب تراكمياً وقد يسبب اعتلال عضلة قلب.' },
      { en: 'Rituximab targets B cells; infusion reactions outweigh chronic cardiotoxicity concerns.', ar: 'ريتوكسيماب يستهدف خلايا ب وتفاعلات تسريب تفوق مخاوف سمية قلب مزمنة.' },
      { en: 'Prednisolone raises glucose and mood, not cumulative anthracycline heart failure.', ar: 'بريدنيزولون يرفع غلوكوزاً ومزاجاً لا فشل قلب أنثراسيكلين تراكمياً تدريجياً خطيراً.' },
      { en: 'Vincristine causes peripheral neuropathy and constipation rather than heart muscle toxicity.', ar: 'فينكريستين يسبب اعتلال أعصاب طرفية وإمساكاً بدل سمية عضلة قلب مباشرة.' },
    ],
  },
  'q-L09-040-06': {
    vignette: { en: 'New cough and breathlessness are reported during Hodgkin chemotherapy treatment.', ar: 'سعال جديد وضيق نفس يبلغان أثناء علاج هودجكين كيميائي جارٍ حالياً.' },
    optionRationales: [
      { en: 'Doxorubicin threatens the heart, while bleomycin injures lung tissue specifically.', ar: 'دوكسوروبيسين يهدد قلباً بينما بليوميسين يؤذي نسيج رئة تحديداً بشكل معروف.' },
      { en: 'Correct — bleomycin can cause pulmonary fibrosis, so respiratory symptoms need reporting.', ar: 'صحيح — بليوميسين قد يسبب تليفاً رئوياً لذا أعراض تنفسية تحتاج إبلاغاً سريعاً.' },
      { en: 'Dacarbazine mainly causes nausea and marrow suppression, not pulmonary fibrosis.', ar: 'داكاربازين أساساً يسبب غثياناً وكبت نخاع لا تليفاً رئوياً تدريجياً معروفاً.' },
      { en: 'Vinblastine suppresses marrow and nerves more than it scars lungs.', ar: 'فينبلاستين يكبت نخاعاً وأعصاباً أكثر مما يندب رئتين بنسيج ليفي.' },
    ],
  },
  'q-L09-040-07': {
    vignette: { en: 'Facial swelling with breathlessness develops from a mediastinal mass compressing veins.', ar: 'تورم وجه بضيق نفس يتطور كتلة منصفية تضغط أوردة صدرية كبيرة.' },
    optionRationales: [
      { en: 'Asthma wheezes from bronchospasm without facial venous congestion swelling pattern.', ar: 'ربو يزيز تشنج قصبات دون نمط تورم احتقان وريدي وجهي واضح.' },
      { en: 'Anaemia causes pallor and fatigue, not sudden facial swelling breathlessness.', ar: 'فقر دم يسبب شحوباً وتعباً لا تورم وجه مفاجئاً بضيق نفس.' },
      { en: 'Correct — superior vena cava obstruction causes facial oedema and dyspnoea urgently.', ar: 'صحيح — انسداد وريد أجوف علوي يسبب وذمة وجه وضيق نفس عاجلاً.' },
      { en: 'Gout inflames joints and never obstructs central chest veins mechanically.', ar: 'نقرس يلهب مفاصل ولا يسد أوردة صدر مركزية ميكانيكياً أبداً إطلاقاً.' },
    ],
  },
  'q-L09-040-08': {
    vignette: { en: 'Back pain with leg weakness appears in a lymphoma patient.', ar: 'ألم ظهر بضعف ساق يظهر لدى مريض ليمفوما مشخص سابقاً بالمستشفى.' },
    optionRationales: [
      { en: 'Muscle strain does not explain progressive leg weakness with lymphoma history.', ar: 'إجهاد عضلي لا يفسر ضعف ساق متقدماً بتاريخ ليمفوما معروف سابقاً.' },
      { en: 'Gout attacks peripheral joints, not spinal cord function and leg power.', ar: 'نقرس يهاجم مفاصل طرفية لا وظيفة حبل شوكي وقوة ساق حركية.' },
      { en: 'Infection alone misses mechanical cord compression needing urgent imaging assessment.', ar: 'عدوى وحدها تفوت ضغط حبل ميكانيكياً يحتاج تقييم تصوير عاجل فوري.' },
      { en: 'Correct — back pain plus leg weakness suggests spinal cord compression emergency.', ar: 'صحيح — ألم ظهر مع ضعف ساق يشير طارئ ضغط حبل شوكي.' },
    ],
  },
  'q-L09-040-09': {
    vignette: { en: 'Staging suffix is explained after lymphoma assessment and imaging completed.', ar: 'لاحقة تصنيف مرحلي تُشرح بعد اكتمال تقييم وتصوير ليمفوما مشخصة حديثاً.' },
    optionRationales: [
      { en: 'Correct — suffix B records systemic B symptoms are present clinically.', ar: 'صحيح — لاحقة ب تسجل أعراض ب جهازية حاضرة سريرياً لدى مريض.' },
      { en: 'Absence of symptoms is suffix A, the opposite designation used.', ar: 'غياب أعراض لاحقة أ التسمية المعاكسة المستخدمة بتصنيف آن أربور.' },
      { en: 'Bone involvement changes stage number, not the B symptom suffix.', ar: 'إصابة عظم تغير رقم مرحلة لا لاحقة أعراض ب جهازية نفسها.' },
      { en: 'Brain disease is extranodal spread, not what suffix B denotes.', ar: 'مرض دماغ انتشار خارج عقدي لا ما تدل عليه لاحقة ب.' },
    ],
  },
  'q-L09-040-10': {
    vignette: { en: 'Fever and feeling unwell occur during R-CHOP chemotherapy cycles.', ar: 'حمى وشعور توعك يحدثان أثناء دورات علاج كيميائي مناعي مركب جارية.' },
    optionRationales: [
      { en: 'Paracetamol and waiting mask neutropenic sepsis until shock develops rapidly.', ar: 'باراسيتامول وانتظار يخفيان إنتان نقص عدلات حتى تتطور صدمة بسرعة.' },
      { en: 'Correct — treat fever on R-CHOP as neutropenic sepsis and escalate urgently.', ar: 'صحيح — عالج حمى بعلاج مركب كإنتان نقص عدلات وصعّد عاجلاً فوراً.' },
      { en: 'Observation wastes time when neutrophil defence may be absent entirely.', ar: 'ملاحظة تهدر وقتاً عندما دفاع عدلات قد يكون غائباً كلياً فعلياً.' },
      { en: 'Discharge sends a potentially septic neutropenic patient away from antibiotics.', ar: 'خروج يرسل مريض نقص عدلات إنتانياً محتملاً بعيداً عن مضادات حيوية.' },
    ],
  },
  'q-L09-040-11': {
    vignette: { en: 'A young Hodgkin patient asks about children after chemotherapy treatment.', ar: 'مريضة هودجكين شابة تسأل أطفالاً بعد علاج كيميائي مخطط لها قريباً.' },
    optionRationales: [
      { en: 'Saying no risk ignores gonadotoxic agents in several Hodgkin regimens.', ar: 'قول لا خطر يتجاهل عوامل سامة غدد بأنظمة هودجكين عدة علاجية.' },
      { en: 'Ignoring her question loses the only window for fertility preservation.', ar: 'تجاهل سؤالها يفقد نافذة وحيدة لحفظ خصوبة قبل علاج سام.' },
      { en: 'Correct — discuss fertility preservation before treatment begins, while options still exist.', ar: 'صحيح — ناقش حفظ خصوبة قبل بدء علاج بينما خيارات ما زالت موجودة.' },
      { en: 'Delaying until after chemotherapy may leave permanent infertility without options.', ar: 'تأخير لبعد علاج كيميائي قد يترك عقماً دائماً دون خيارات حفظ.' },
    ],
  },
  'q-L09-040-12': {
    vignette: { en: 'Waking drenched in sweat worries a patient newly diagnosed with lymphoma.', ar: 'استيقاظ غارق عرقاً يقلق مريضاً مشخصاً حديثاً بليمفوما عقدية منتشرة بالجسم.' },
    optionRationales: [
      { en: 'Dismissing drenching sweats misses a staging symptom needing clinical reporting.', ar: 'رفض تعرق غزير يفوت عرض تصنيف مرحلي يحتاج إبلاغاً سريرياً موثقاً.' },
      { en: 'Anxiety sweats differ from drenching night sweats soaking bedclothes repeatedly.', ar: 'تعرق قلق يختلف تعرقاً ليلياً غزيراً ينقع ملابس سرير بشكل متكرر.' },
      { en: 'The bed does not explain fever, weight loss and lymphadenopathy together.', ar: 'سرير لا يفسر حمى وفقدان وزن واعتلال عقد معاً مجتمعة سريرياً.' },
      { en: 'Correct — drenching night sweats are a B symptom and must be reported.', ar: 'صحيح — تعرق ليلي غزير عرض ب ويجب إبلاغه فريقاً معالجاً دائماً.' },
    ],
  },
  // quiz-NV-L09-041 — HIV and AIDS: Assessment, Treatment and Nursing Care
  'q-L09-041-01': {
    vignette: { en: 'Immune cells are progressively destroyed years after untreated viral infection.', ar: 'خلايا مناعة تدمر تدريجياً سنوات بعد عدوى فيروسية غير معالجة مزمنة.' },
    optionRationales: [
      { en: 'Red blood cells carry oxygen and are not HIV\'s target.', ar: 'خلايا حمراء تحمل أكسجين وليست هدف فيروس نقص مناعة بشرية أساسياً.' },
      { en: 'Correct — HIV infects and destroys CD4 T lymphocytes, crippling cell-mediated immunity.', ar: 'صحيح — فيروس يصيب ويدمر لمفاويات ت مساعدة معطلاً مناعة خلوية تدريجياً.' },
      { en: 'Platelets support clotting and are not the primary infected cell.', ar: 'صفائح تدعم تخثراً وليست خلية مصابة أساسية بفيروس نقص مناعة.' },
      { en: 'Neurons can suffer indirectly, but lymphocytes are the main target.', ar: 'عصبونات قد تعاني غير مباشر لكن لمفاويات هدف رئيسي للفيروس نفسه.' },
    ],
  },
  'q-L09-041-02': {
    vignette: { en: 'A family worries about sharing meals with an HIV-positive relative.', ar: 'عائلة تقلق مشاركة وجبات مع قريب إيجابي فيروس نقص مناعة بشرية.' },
    optionRationales: [
      { en: 'Unprotected sex transmits HIV through semen and vaginal fluid exposure.', ar: 'جنس غير محمي ينقل فيروساً عبر تعرض سائل منوي ومهبلي مباشر.' },
      { en: 'Needle sharing transfers infected blood directly between people who inject.', ar: 'مشاركة إبر تنقل دماً مصاباً مباشرة بين أشخاص يحقنون مخدرات وريدياً.' },
      { en: 'Correct — sharing food or hugging does not transmit HIV between people.', ar: 'صحيح — مشاركة طعام أو عناق لا تنقل فيروساً بين أشخاص أبداً.' },
      { en: 'Mother-to-child transmission can occur in pregnancy, birth or breastfeeding periods.', ar: 'انتقال أم لطفل قد يحدث حملاً وولادة أو فترات رضاعة طبيعية.' },
    ],
  },
  'q-L09-041-03': {
    vignette: { en: 'Immune status monitoring guides prophylaxis decisions in HIV clinic follow-up.', ar: 'مراقبة حالة مناعة توجه قرارات وقاية بمتابعة عيادة فيروس نقص مناعة.' },
    optionRationales: [
      { en: 'Haemoglobin measures anaemia, not helper T cell immune reserve remaining.', ar: 'هيموغلوبين يقيس فقر دم لا احتياطي مناعة خلية ت مساعدة متبقياً.' },
      { en: 'INR measures clotting pathway function, unrelated to HIV immune staging.', ar: 'نسبة طبيعية دولية تقيس وظيفة مسار تخثر لا تصنيف مناعة فيروس.' },
      { en: 'CRP only shows inflammation generally, not specific immune cell depletion.', ar: 'بروتين تفاعلي يظهر التهاباً عموماً لا استنزاف خلية مناعة محدداً دقيقاً.' },
      { en: 'Correct — CD4 count quantifies immune health and opportunistic infection risk level.', ar: 'صحيح — عدد خلايا مساعدة يقيس صحة مناعة ومستوى خطر عدوى انتهازية.' },
    ],
  },
  'q-L09-041-04': {
    vignette: { en: 'Severe breathlessness with dry cough occurs at very low CD4 counts.', ar: 'ضيق نفس شديد بسعال جاف يحدث أعداد خلايا مساعدة منخفضة جداً.' },
    optionRationales: [
      { en: 'Correct — Pneumocystis pneumonia is an AIDS-defining opportunistic infection in profound immunosuppression.', ar: 'صحيح — التهاب رئة متكيسة عدوى انتهازية معرفة إيدز بكبت مناعة عميق.' },
      { en: 'Common cold affects immunocompetent people and never defines AIDS stage.', ar: 'نزلة برد شائعة تؤثر أكفاء مناعة ولا تعرّف مرحلة إيدز أبداً.' },
      { en: 'Strep throat is ordinary bacterial pharyngitis, not an AIDS-defining illness.', ar: 'التهاب حلق عقدي التهاب بلعوم بكتيري عادي لا مرض معرف إيدز.' },
      { en: 'Athlete foot is superficial fungal infection seen without immune collapse.', ar: 'قدم رياضي عدوى فطرية سطحية ترى دون انهيار مناعة جهازية شديد.' },
    ],
  },
  'q-L09-041-05': {
    vignette: { en: 'Daily antiretroviral tablets are discussed at every HIV clinic visit.', ar: 'أقراص مضاد فيروسات يومية تُناقش كل زيارة عيادة فيروس نقص مناعة.' },
    optionRationales: [
      { en: 'ART suppresses but does not instantly cure established HIV infection.', ar: 'علاج مضاد فيروسات يكبت لكن لا يشفي فوراً عدوى فيروس راسخة.' },
      { en: 'Correct — adherence suppresses viral load and prevents drug resistance emerging.', ar: 'صحيح — التزام يكبت حملاً فيروسياً ويمنع ظهور مقاومة دواء تدريجياً خطيراً.' },
      { en: 'Cost reduction is not the clinical reason adherence matters most.', ar: 'خفض كلفة ليس سبباً سريرياً التزام يهم أكثر لصحة مريض.' },
      { en: 'Monitoring continues despite adherence to confirm suppression and detect toxicity.', ar: 'مراقبة تستمر رغم التزام لتأكيد كبت وكشف سمية دواء مبكراً.' },
    ],
  },
  'q-L09-041-06': {
    vignette: { en: 'Prophylactic antibiotic is prescribed when immune counts fall very low.', ar: 'مضاد وقائي يوصف عندما أعداد مناعة تنخفض جداً لدى مريض فيروس.' },
    optionRationales: [
      { en: 'Cotrimoxazole is an antibiotic combination, not primarily a painkiller medicine.', ar: 'كوتريموكسازول مزيج مضاد حيوي لا دواء مسكن ألم أساساً بأي حال.' },
      { en: 'It has antibacterial action, not direct antiviral activity against HIV.', ar: 'له فعل مضاد بكتيريا لا نشاط مضاد فيروس مباشر ضد فيروس.' },
      { en: 'Correct — cotrimoxazole prophylaxis prevents Pneumocystis pneumonia when CD4 is low.', ar: 'صحيح — وقاية كوتريموكسازول تمنع التهاب رئة متكيسة عندما خلايا مساعدة منخفضة.' },
      { en: 'A vaccine trains immunity; cotrimoxazole is taken as antimicrobial prophylaxis instead.', ar: 'لقاح يدرب مناعة وكوتريموكسازول يؤخذ وقاية مضاد ميكروبات بدلاً منه يومياً.' },
    ],
  },
  'q-L09-041-07': {
    vignette: { en: 'Viral load results return undetectable on effective antiretroviral therapy now.', ar: 'نتائج حمل فيروسي تعود غير قابلة كشف بعلاج مضاد فيروسات فعال الآن.' },
    optionRationales: [
      { en: 'Undetectable means suppressed, not eradicated from latent cellular reservoirs bodywide.', ar: 'غير قابل كشف يعني مكبوتاً لا مستأصلاً مخازن خلوية كامنة بالجسم.' },
      { en: 'Stopping treatment lets viral load rebound and resistance risk return.', ar: 'إيقاف علاج يتيح حملاً فيروسياً يرتد وخطر مقاومة يعود سريعاً مجدداً.' },
      { en: 'Monitoring still confirms sustained suppression and checks drug side effects.', ar: 'مراقبة ما زالت تؤكد كبتاً مستمراً وتفحص آثار دواء جانبية دورياً.' },
      { en: 'Correct — sustained undetectable viral load means sexual transmission risk is effectively zero.', ar: 'صحيح — حمل فيروسي غير قابل كشف مستمر يعني خطر انتقال جنسي صفراً فعلياً.' },
    ],
  },
  'q-L09-041-08': {
    vignette: { en: 'A needlestick injury occurs during blood sampling on the ward.', ar: 'إصابة وخز إبرة تحدث أثناء أخذ عينة دم بجناح مستشفى مزدحم.' },
    optionRationales: [
      { en: 'Correct — wash, report and assess urgently for post-exposure prophylaxis need.', ar: 'صحيح — اغسل وأبلغ وقيّم عاجلاً حاجة وقاية بعد تعرض مهني محتمل.' },
      { en: 'Ignoring exposure misses the time-critical window for preventive antiretroviral therapy.', ar: 'تجاهل تعرض يفوت نافذة حرجة وقت لعلاج مضاد فيروسات وقائي فعال.' },
      { en: 'Squeezing traumatises tissue and delays proper reporting and risk assessment.', ar: 'عصر يصدم نسيجاً ويؤخر إبلاغاً سليماً وتقييم خطر تعرض مهنياً.' },
      { en: 'Continuing work without assessment risks preventable HIV seroconversion after exposure.', ar: 'مواصلة عمل دون تقييم تخاطر انقلاباً مصلياً قابل منع بعد تعرض.' },
    ],
  },
  'q-L09-041-09': {
    vignette: { en: 'Blood and body fluid precautions are reviewed for all patients.', ar: 'احتياطات دم وسوائل جسم تُراجع كل مرضى بغض نظر تشخيصهم المعروف.' },
    optionRationales: [
      { en: 'Airborne precautions target tuberculosis-like spread, not routine HIV blood exposure.', ar: 'احتياطات هوائية تستهدف انتشاراً شبيه سل لا تعرض دم فيروس روتينياً.' },
      { en: 'Correct — standard precautions protect against bloodborne pathogens for every patient regardless status.', ar: 'صحيح — احتياطات قياسية تحمي ضد ممرضات دم كل مريض بغض حالة.' },
      { en: 'Droplet precautions address respiratory secretions, not HIV transmission route primarily.', ar: 'احتياطات قطيرات تعالج إفرازات تنفسية لا طريق انتقال فيروس أساساً طبياً.' },
      { en: 'No precautions exposes staff and patients to bloodborne infection risks.', ar: 'غياب احتياطات يعرض طاقماً ومرضى مخاطر عدوى منقولة دماً خطيرة.' },
    ],
  },
  'q-L09-041-10': {
    vignette: { en: 'Dry cough and breathlessness worsen with profoundly low CD4 count.', ar: 'سعال جاف وضيق نفس يتفاقمان بعدد خلايا مساعدة منخفض بعمق شديد.' },
    optionRationales: [
      { en: 'Asthma wheeze lacks this opportunistic infection context and low CD4 pattern.', ar: 'زيز ربو يفتقد سياق عدوى انتهازية ونمط خلايا مساعدة منخفض هذا.' },
      { en: 'Gout affects joints and never causes dry cough with breathlessness.', ar: 'نقرس يؤثر مفاصل ولا يسبب سعالاً جافاً بضيق نفس أبداً إطلاقاً.' },
      { en: 'Correct — suspect Pneumocystis pneumonia and seek urgent medical evaluation immediately today.', ar: 'صحيح — اشتبه التهاب رئة متكيسة واطلب تقييماً طبياً عاجلاً فوراً اليوم.' },
      { en: 'Anxiety does not explain hypoxic breathlessness at very low CD4.', ar: 'قلق لا يفسر ضيق نفس نقص أكسجة بعدد خلايا منخفض جداً.' },
    ],
  },
  'q-L09-041-11': {
    vignette: { en: 'Feeling well tempts a patient to stop antiretroviral therapy completely.', ar: 'شعور عافية يغري مريضاً إيقاف علاج مضاد فيروسات كلياً دون مشورة.' },
    optionRationales: [
      { en: 'Stopping when well allows viral rebound and immune decline returning.', ar: 'إيقاف عند عافية يتيح ارتداداً فيروسياً وتراجع مناعة عائداً تدريجياً خطيراً.' },
      { en: 'Weekly dosing underdoses therapy and breeds resistant viral strains quickly.', ar: 'جرعة أسبوعية تنقص علاجاً وتربي سلالات فيروسية مقاومة بسرعة كبيرة خطيرة.' },
      { en: 'Sharing drugs leaves both people undertreated and risks resistance transmission.', ar: 'مشاركة أدوية تترك شخصين ناقصي علاج وتخاطر انتقال مقاومة بينهما فعلياً.' },
      { en: 'Correct — continue lifelong ART to prevent resistance and disease progression returning.', ar: 'صحيح — واصل علاجاً مدى حياة لمنع مقاومة وتقدم مرض عائداً مجدداً.' },
    ],
  },
  'q-L09-041-12': {
    vignette: { en: 'Fear of family disclosure distresses a newly diagnosed HIV patient.', ar: 'خوف إفصاح عائلي يضيق مريض فيروس مشخصاً حديثاً بشكل كبير جداً.' },
    optionRationales: [
      { en: 'Correct — respect confidentiality and offer counselling to support safe disclosure choices.', ar: 'صحيح — احترم سرية واعرض مشورة لدعم خيارات إفصاح آمنة مناسبة له.' },
      { en: 'Telling family without consent breaches confidentiality and destroys therapeutic trust.', ar: 'إخبار عائلة دون موافقة ينتهك سرية ويدمر ثقة علاجية بنيت بعناية.' },
      { en: 'Ignoring fear leaves stigma and isolation unaddressed during adjustment period.', ar: 'تجاهل خوف يترك وصمة وعزلة دون معالجة أثناء فترة تكيف صعبة.' },
      { en: 'Refusing care is discriminatory and abandons a patient needing support.', ar: 'رفض رعاية تمييزي ويتخلى مريضاً يحتاج دعماً طبياً ونفسياً مستمراً شاملاً.' },
    ],
  },
};
