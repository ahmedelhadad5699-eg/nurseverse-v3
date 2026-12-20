/**
 * Phase 105 question depth, batch 105 — quiz-NV-L13-016 (Healthy Ageing in the Community: Older Adults at Home), quiz-NV-L13-017 (Disaster Nursing: The Disaster Management Cycle), quiz-NV-L13-018 (Public Health Emergencies: Pandemics and Mass Casualty Response), quiz-NV-L13-019 (Environmental Health: Air, Water, Housing and Health), quiz-NV-L13-020 (Global Health Challenges: Burden, Equity and the Sustainable Development Goals), quiz-NV-L13-021 (Health Education in the Community: Planning and Delivery).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH105_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L13-016 — Healthy Ageing in the Community: Older Adults at Home
  'q-L13-016-01': {
    vignette: { en: 'An older woman with arthritis still gardens and visits friends.', ar: 'امرأة مسنة بالتهاب مفاصل ما زالت تزرع وتزور صديقات.' },
    optionRationales: [
      { en: 'Most older adults live with conditions yet age healthily.', ar: 'معظم كبار السن يعيشون بحالات لكنهم يشيخون بصحة.' },
      { en: 'Correct — functional ability enabling wellbeing defines healthy ageing best.', ar: 'صحيح — القدرة الوظيفية الممكنة للرفاه تعرف الشيخوخة الصحية أفضل.' },
      { en: 'Residence setting says nothing about function or wellbeing.', ar: 'مكان الإقامة لا يقول شيئاً عن الوظيفة أو الرفاه.' },
      { en: 'Medicines may support function; absence is not definition.', ar: 'الأدوية قد تدعم الوظيفة وغيابها ليس التعريف.' },
    ],
  },
  'q-L13-016-02': {
    vignette: { en: 'A man dresses himself but cannot manage bank payments.', ar: 'رجل يلبس نفسه لكنه لا يدير مدفوعات البنك.' },
    optionRationales: [
      { en: 'Dressing is basic self-care, an activity of daily living.', ar: 'اللبس رعاية ذاتية أساسية ونشاط حياة يومية.' },
      { en: 'Correct — money and medicines management are instrumental daily activities.', ar: 'صحيح — إدارة المال والأدوية أنشطة يومية أداتية.' },
      { en: 'Eating is basic self-care, not instrumental functioning.', ar: 'الأكل رعاية ذاتية أساسية لا أداء أداتي.' },
      { en: 'Toileting is basic self-care activity of daily living.', ar: 'استخدام المرحاض نشاط رعاية ذاتية أساسي يومي.' },
    ],
  },
  'q-L13-016-03': {
    vignette: { en: 'After one fall, a woman stops leaving her house.', ar: 'بعد سقوط واحد تتوقف امرأة عن مغادرة منزلها.' },
    optionRationales: [
      { en: 'Isolation matters, but physical deconditioning drives further falls.', ar: 'العزلة مهمة لكن فقدان اللياقة الجسدية يقود سقوطاً إضافياً.' },
      { en: 'Correct — inactivity weakens muscle and balance, raising fall risk.', ar: 'صحيح — الخمول يضعف العضلات والتوازن رافعاً خطر السقوط.' },
      { en: 'Avoidance feels safer while quietly making falls likelier.', ar: 'التجنب يبدو أكثر أماناً بينما يجعل السقوط أرجح بهدوء.' },
      { en: 'Fear-driven inactivity carries substantial, well recognised risks.', ar: 'خمول يقوده الخوف يحمل مخاطر كبيرة معروفة جيداً.' },
    ],
  },
  'q-L13-016-04': {
    vignette: { en: 'Loose rugs lie across a dim hallway at night.', ar: 'سجاد سائب يمتد عبر ممر خافت ليلاً.' },
    optionRationales: [
      { en: 'Correct — removing rugs and improving lighting cheaply prevents trips.', ar: 'صحيح — إزالة السجاد وتحسين الإضاءة يمنع التعثر بثمن زهيد.' },
      { en: 'Rebuilding stairs is costly, disruptive and rarely first.', ar: 'إعادة بناء السلالم مكلفة ومزعجة ونادراً ما تكون أولاً.' },
      { en: 'Moving house is drastic beside simple hazard removal.', ar: 'الانتقال من المنزل جذري بجانب إزالة خطر بسيطة.' },
      { en: 'Full-time care costs greatly and reduces independence unnecessarily.', ar: 'رعاية بدوام كامل تكلف كثيراً وتقلل الاستقلالية دون ضرورة.' },
    ],
  },
  'q-L13-016-05': {
    vignette: { en: 'A sedated older man stumbles to bathroom at night.', ar: 'رجل مسن مهدأ يتعثر إلى الحمام ليلاً.' },
    optionRationales: [
      { en: 'Emollients on skin do not impair balance or alertness.', ar: 'مرطبات الجلد لا تضعف التوازن أو اليقظة.' },
      { en: 'Correct — sedatives slow reactions and unsteadiness, provoking falls.', ar: 'صحيح — المهدئات تبطئ ردود الفعل وعدم الثبات مسببة سقوطاً.' },
      { en: 'Inhaled saline has no meaningful sedating fall effect.', ar: 'محلول ملحي مستنشق بلا أثر مهدئ مسبب سقوط يذكر.' },
      { en: 'Oral iron may upset stomach, not balance directly.', ar: 'حديد فموي قد يزعج المعدة لا التوازن مباشرة.' },
    ],
  },
  'q-L13-016-06': {
    vignette: { en: 'Herbal supplements sit beside prescribed tablets at home.', ar: 'مكملات عشبية بجانب أقراص موصوفة في المنزل.' },
    optionRationales: [
      { en: 'Prescribed-only review misses interactions hiding in bought products.', ar: 'مراجعة الموصوف فقط تفوت تفاعلات مختبئة بمنتجات مشتراة.' },
      { en: 'Correct — include bought products, supplements and who administers them.', ar: 'صحيح — اشمل منتجات مشتراة ومكملات ومن يعطيها فعلاً.' },
      { en: 'Other medicines still interact and cause falls, confusion.', ar: 'أدوية أخرى ما زالت تتفاعل وتسبب سقوطاً وتشوشاً.' },
      { en: 'Newest prescription alone ignores duplication across whole regimen.', ar: 'أحدث وصفة وحدها تتجاهل تكراراً عبر النظام كله.' },
    ],
  },
  'q-L13-016-07': {
    vignette: { en: 'Nobody has visited an older man for several weeks.', ar: 'لا أحد زار رجلاً مسناً منذ أسابيع عدة.' },
    optionRationales: [
      { en: 'Television ownership reveals nothing about human contact frequency.', ar: 'امتلاك تلفاز لا يكشف شيئاً عن تكرار التواصل البشري.' },
      { en: 'Correct — recent conversations and emergency contact reveal real isolation.', ar: 'صحيح — محادثات حديثة وجهة طوارئ تكشف العزلة الحقيقية.' },
      { en: 'Room count describes housing, not social connection.', ar: 'عدد الغرف يصف السكن لا الاتصال الاجتماعي.' },
      { en: 'Car ownership may coexist with profound social isolation.', ar: 'امتلاك سيارة قد يتعايش مع عزلة اجتماعية عميقة.' },
    ],
  },
  'q-L13-016-08': {
    vignette: { en: 'An exhausted wife cares for husband while managing diabetes.', ar: 'زوجة منهكة ترعى زوجها بينما تدير سكريها.' },
    optionRationales: [
      { en: 'Ignoring carer invites collapse and emergency admission both.', ar: 'تجاهل مقدمة الرعاية يدعو انهياراً ودخول طوارئ معاً.' },
      { en: 'Correct — assess carer, arrange respite and review her care.', ar: 'صحيح — قيّم مقدمة الرعاية ورتب راحة وراجع رعايتها.' },
      { en: 'Trying harder blames exhaustion instead of supporting it.', ar: 'المحاولة أكثر تلوم الإنهاك بدل دعمه.' },
      { en: 'Care home may come later, not immediate default.', ar: 'دار رعاية قد تأتي لاحقاً لا افتراض فوري.' },
    ],
  },
  'q-L13-016-09': {
    vignette: { en: 'A healthy older couple discuss future care wishes calmly.', ar: 'زوجان مسنان بصحة يناقشان رغبات رعاية مستقبلية بهدوء.' },
    optionRationales: [
      { en: 'Confused emergencies remove capacity for thoughtful preference discussion.', ar: 'طوارئ مشوشة تزيل أهلية مناقشة تفضيلات مدروسة.' },
      { en: 'Correct — planning while capacity remains honours person own preferences.', ar: 'صحيح — تخطيط أثناء بقاء الأهلية يكرم تفضيلات الشخص نفسه.' },
      { en: 'Waiting for terminal diagnosis may leave too little time.', ar: 'انتظار تشخيص نهائي قد يترك وقتاً قليلاً جداً.' },
      { en: 'Family alone cannot substitute person own expressed wishes.', ar: 'الأسرة وحدها لا تستبدل رغبات الشخص المعبر عنها.' },
    ],
  },
  'q-L13-016-10': {
    vignette: { en: 'Clothes hang loose after months of shrinking appetite.', ar: 'ملابس تتدلى فضفاضة بعد شهور شهية متناقصة.' },
    optionRationales: [
      { en: 'Supplements before assessment may mask treatable underlying cause.', ar: 'مكملات قبل التقييم قد تخفي سبباً كامناً قابلاً للعلاج.' },
      { en: 'Correct — assess swallowing, teeth, mood, medicines and food access first.', ar: 'صحيح — قيّم بلعاً وأسناناً ومزاجاً وأدوية ووصول غذاء أولاً.' },
      { en: 'Significant weight loss is never dismissed as ageing.', ar: 'فقدان وزن كبير لا يُرفض أبداً كشيخوخة.' },
      { en: 'Invasive tests follow assessment, not precede basic causes.', ar: 'فحوص غازية تتبع التقييم لا تسبق أسباباً أساسية.' },
    ],
  },
  'q-L13-016-11': {
    vignette: { en: 'Meals, nursing and companionship arrive through one coordinated plan.', ar: 'وجبات وتمريض ورفقة تصل عبر خطة منسقة واحدة.' },
    optionRationales: [
      { en: 'Annual visits cannot support daily function at home.', ar: 'زيارات سنوية لا تدعم وظيفة يومية بالمنزل.' },
      { en: 'Correct — coordinated multicomponent home care sustains independent living longest.', ar: 'صحيح — رعاية منزل منسقة متعددة المكونات تحافظ عيشاً مستقلاً أطول.' },
      { en: 'Repeated admissions decondition and separate from home supports.', ar: 'دخول متكرر يفقد اللياقة ويفصل عن دعوم المنزل.' },
      { en: 'Care home advice ignores wishes and home possibilities.', ar: 'نصيحة دار رعاية تتجاهل رغبات وإمكانيات المنزل.' },
    ],
  },
  'q-L13-016-12': {
    vignette: { en: 'Confusion, fever and burning urine began yesterday suddenly.', ar: 'تشوش وحمى وحرق بول بدأت أمس فجأة.' },
    optionRationales: [
      { en: 'Years-long gradual memory loss fits dementia pattern instead.', ar: 'فقدان ذاكرة تدريجي لسنوات يناسب نمط خرف بدلاً.' },
      { en: 'Correct — abrupt confusion with infective signs suggests delirium source.', ar: 'صحيح — تشوش مفاجئ بعلامات عدوى يوحي مصدر هذيان.' },
      { en: 'Months of word-finding difficulty suggests progressive cognitive disorder.', ar: 'شهور صعوبة إيجاد كلمات توحي اضطراب إدراك تقدمي.' },
      { en: 'Gradual hobby withdrawal fits dementia or depression course.', ar: 'انسحاب تدريجي من هوايات يناسب مسار خرف أو اكتئاب.' },
    ],
  },
  // quiz-NV-L13-017 — Disaster Nursing: The Disaster Management Cycle
  'q-L13-017-01': {
    vignette: { en: 'Flood walls rise years before any river bursts banks.', ar: 'جدران فيضان ترتفع قبل سنوات انفجار نهر ضفافه.' },
    optionRationales: [
      { en: 'Correct — mitigation reduces risk long before disaster strikes.', ar: 'صحيح — التخفيف يقلل الخطر قبل ضرب الكارثة بزمن.' },
      { en: 'Preparedness plans and rehearses response to coming events.', ar: 'الاستعداد يخطط ويتدرب استجابة لأحداث قادمة.' },
      { en: 'Response begins when disaster is actually unfolding.', ar: 'الاستجابة تبدأ عندما تتكشف الكارثة فعلياً.' },
      { en: 'Recovery rebuilds after event damage has occurred.', ar: 'التعافي يعيد بناء بعد حدوث ضرر الحدث.' },
    ],
  },
  'q-L13-017-02': {
    vignette: { en: 'Teams rehearse evacuation while stockpiles are checked monthly.', ar: 'فرق تتدرب إخلاء بينما تفحص مخزونات شهرياً.' },
    optionRationales: [
      { en: 'Mitigation would remove hazard itself, like flood defences.', ar: 'التخفيف يزيل الخطر نفسه كدفاعات فيضان.' },
      { en: 'Correct — stockpiles and exercises are classic preparedness activities.', ar: 'صحيح — مخزونات وتمارين أنشطة استعداد كلاسيكية.' },
      { en: 'Recovery follows disaster, restoring services and housing afterwards.', ar: 'التعافي يتبع الكارثة مستعيداً خدمات وسكناً بعدها.' },
      { en: 'Triage sorts casualties during mass casualty response.', ar: 'الفرز يصنف مصابين أثناء استجابة إصابات جماعية.' },
    ],
  },
  'q-L13-017-03': {
    vignette: { en: 'Displaced families queue for water in crowded temporary shelter.', ar: 'أسر نازحة تصطف للماء في ملجأ مؤقت مزدحم.' },
    optionRationales: [
      { en: 'Surgical hospitals help few beside mass preventable disease.', ar: 'مستشفيات جراحية تساعد قليلين بجانب مرض جماعي وقائي.' },
      { en: 'Correct — water, sanitation, shelter and chronic medicines prevent most deaths.', ar: 'صحيح — ماء وصرف وسكن وأدوية مزمنة تمنع معظم وفيات.' },
      { en: 'Ambulances cannot stop diarrhoea spreading through unsafe water.', ar: 'سيارات إسعاف لا توقف إسهالاً ينتشر بماء غير آمن.' },
      { en: 'Imaging serves individuals, not population survival basics first.', ar: 'تصوير يخدم أفراداً لا أساسيات بقاء سكان أولاً.' },
    ],
  },
  'q-L13-017-04': {
    vignette: { en: 'Casualties overwhelm every available team and operating theatre.', ar: 'مصابون يغمرون كل فريق متاح وغرفة عمليات.' },
    optionRationales: [
      { en: 'Severest-first regardless outcome may consume resources saving nobody.', ar: 'الأشد أولاً بغض النظر نتيجة قد يستهلك موارد دون إنقاذ أحد.' },
      { en: 'Correct — disaster triage maximises benefit across whole casualty population.', ar: 'صحيح — فرز كارثة يعظم فائدة عبر مجتمع مصابين كله.' },
      { en: 'Arrival order ignores survivability and treatment urgency differences.', ar: 'ترتيب وصول يتجاهل فروق نجاة وإلحاح علاج.' },
      { en: 'Full intensive care for all exceeds available resources.', ar: 'رعاية مركزة كاملة للجميع تتجاوز موارد متاحة.' },
    ],
  },
  'q-L13-017-05': {
    vignette: { en: 'Evacuation buses leave wheelchair users behind at kerb.', ar: 'حافلات إخلاء تترك مستخدمي كراسي متحركة عند رصيف.' },
    optionRationales: [
      { en: 'Healthy adults usually self-evacuate and demand attention effectively.', ar: 'بالغون أصحاء يخلون أنفسهم عادة ويطالبون انتباهاً بفعالية.' },
      { en: 'Correct — disability, age and documentation barriers hide these groups.', ar: 'صحيح — حواجز إعاقة وعمر ووثائق تخفي هذه المجموعات.' },
      { en: 'Managers sit inside command structures, rarely overlooked there.', ar: 'مديرون داخل هياكل قيادة نادراً ما يُغفلون هناك.' },
      { en: 'Media crews attract attention rather than lose it.', ar: 'طواقم إعلام تجذب انتباهاً بدل فقدانه.' },
    ],
  },
  'q-L13-017-06': {
    vignette: { en: 'Diarrhoea cases climb daily inside one crowded shelter.', ar: 'حالات إسهال تصعد يومياً داخل ملجأ مزدحم واحد.' },
    optionRationales: [
      { en: 'Bed counts manage capacity, not outbreak early warning.', ar: 'عد الأسرة يدير سعة لا إنذار تفشٍ مبكراً.' },
      { en: 'Correct — daily syndromic monitoring catches shelter outbreaks early enough.', ar: 'صحيح — مراقبة متلازمية يومية تلتقط تفشيات ملجأ مبكراً كفاية.' },
      { en: 'Overtime audits can wait until outbreak risk controlled.', ar: 'تدقيق عمل إضافي ينتظر حتى ضبط خطر تفشٍ.' },
      { en: 'Photographs document shelter but detect no disease trends.', ar: 'صور توثق ملجأ لكنها لا تكشف اتجاهات مرض.' },
    ],
  },
  'q-L13-017-07': {
    vignette: { en: 'A survivor wants water, news and family contact first.', ar: 'ناجٍ يريد ماء وأخباراً وتواصل أسرة أولاً.' },
    optionRationales: [
      { en: 'Formal therapy for everyone is neither needed nor feasible.', ar: 'علاج رسمي للجميع غير لازم ولا ممكن.' },
      { en: 'Correct — safety, calm, connection and practical help define it.', ar: 'صحيح — سلامة وهدوء وتواصل ومساعدة عملية تعرفه.' },
      { en: 'Forced group debriefing can worsen distress for some.', ar: 'تفريغ جماعي قسري قد يفاقم ضيق بعضهم.' },
      { en: 'Routine sedation masks distress without meeting practical needs.', ar: 'تهدئة روتينية تخفي ضيقاً دون تلبية حاجات عملية.' },
    ],
  },
  'q-L13-017-08': {
    vignette: { en: 'A nurse reports calmly knowing children are safely housed.', ar: 'تبلغ ممرضة بهدوء عالمة أطفالاً مسكنين بأمان.' },
    optionRationales: [
      { en: 'Personal preparation is readiness practice, not legal compulsion.', ar: 'استعداد شخصي ممارسة جاهزية لا إلزام قانوني.' },
      { en: 'Correct — family safety frees nurse to work effectively.', ar: 'صحيح — سلامة أسرة تحرر ممرضة للعمل بفعالية.' },
      { en: 'Overtime avoidance is irrelevant beside workforce readiness purpose.', ar: 'تجنب عمل إضافي غير مهم بجانب غرض جاهزية قوى عاملة.' },
      { en: 'Families are not reliably evacuated before staff deploy.', ar: 'أسر لا تُخلى بموثوقية قبل انتشار طاقم.' },
    ],
  },
  'q-L13-017-09': {
    vignette: { en: 'Ventilators are allocated by explicit crisis criteria publicly.', ar: 'أجهزة تنفس تخصص بمعايير أزمة صريحة علناً.' },
    optionRationales: [
      { en: 'Overwhelmed systems cannot maintain unchanged standards for everyone.', ar: 'أنظمة مغمرة لا تحافظ معايير ثابتة للجميع.' },
      { en: 'Correct — deliberate explained adjustment legitimises crisis standards of care.', ar: 'صحيح — تعديل متعمد مشروح يشرعن معايير رعاية أزمة.' },
      { en: 'Standards persist, adapted transparently rather than abandoned entirely.', ar: 'معايير تبقى مكيفة بشفافية بدل هجرها تماماً.' },
      { en: 'Crisis standards involve system leadership, ethics and communication.', ar: 'معايير أزمة تتضمن قيادة نظام وأخلاقيات وتواصلاً.' },
    ],
  },
  'q-L13-017-10': {
    vignette: { en: 'Months later, depression and uncontrolled diabetes surge locally.', ar: 'بعد شهور يرتفع اكتئاب وسكري غير مضبوط محلياً.' },
    optionRationales: [
      { en: 'Recovery workload often grows after cameras leave area.', ar: 'عبء تعافٍ ينمو غالباً بعد مغادرة كاميرات منطقة.' },
      { en: 'Correct — mental health, chronic disease and housing illness dominate recovery.', ar: 'صحيح — صحة نفسية ومرض مزمن ومرض سكن تهيمن تعافياً.' },
      { en: 'Services rebuild gradually, rarely normal immediately after disaster.', ar: 'خدمات تعاد تدريجياً نادراً طبيعية فوراً بعد كارثة.' },
      { en: 'Surgical needs fade while chronic needs keep rising.', ar: 'حاجات جراحية تتلاشى بينما مزمنة تواصل صعوداً.' },
    ],
  },
  'q-L13-017-11': {
    vignette: { en: 'Contradictory rumours spread faster than official updates hourly.', ar: 'شائعات متناقضة تنتشر أسرع من تحديثات رسمية ساعياً.' },
    optionRationales: [
      { en: 'Social rumours misdirect teams and duplicate effort dangerously.', ar: 'شائعات اجتماعية تضلل فرقاً وتكرر جهداً بخطر.' },
      { en: 'Correct — incident command briefings provide single authoritative information source.', ar: 'صحيح — إحاطات قيادة حادث توفر مصدر معلومات موثوقاً واحداً.' },
      { en: 'Corridor opinions lack verified situational awareness behind them.', ar: 'آراء ممر تفتقد وعياً ظرفياً متحققاً خلفها.' },
      { en: 'Tomorrow newspaper arrives far too late for decisions.', ar: 'صحيفة غد تصل متأخرة جداً لقرارات.' },
    ],
  },
  'q-L13-017-12': {
    vignette: { en: 'A mother needs privacy to breastfeed newborn in shelter.', ar: 'أم تحتاج خصوصية لإرضاع مولود في ملجأ.' },
    optionRationales: [
      { en: 'Separation increases infection, malnutrition and maternal distress risks.', ar: 'فصل يزيد مخاطر عدوى وسوء تغذية وضيق أم.' },
      { en: 'Correct — clean private breastfeeding space with referral protects both.', ar: 'صحيح — مساحة إرضاع نظيفة خاصة مع إحالة تحمي كليهما.' },
      { en: 'Discouraging breastfeeding removes safest infant feeding in emergencies.', ar: 'تثبيط إرضاع يزيل تغذية رضيع أكثر أماناً بطوارئ.' },
      { en: 'Grouping infants together spreads infection between vulnerable newborns.', ar: 'تجميع رضع معاً ينشر عدوى بين مواليد ضعفاء.' },
    ],
  },
  // quiz-NV-L13-018 — Public Health Emergencies: Pandemics and Mass Casualty Response
  'q-L13-018-01': {
    vignette: { en: 'Waves keep returning while nurses themselves fall ill.', ar: 'موجات تواصل عودة بينما تمرض ممرضات أنفسهن.' },
    optionRationales: [
      { en: 'Pandemics last far longer than single incidents usually.', ar: 'جوائح تدوم أطول بكثير من حوادث مفردة عادة.' },
      { en: 'Correct — prolonged waves degrading workforce define pandemic challenge.', ar: 'صحيح — موجات مطولة تضعف قوى عاملة تعرف تحدي جائحة.' },
      { en: 'Pandemics spread across systems, regions and countries widely.', ar: 'جوائح تنتشر عبر أنظمة ومناطق وبلدان واسعاً.' },
      { en: 'Planning matters more, not less, over prolonged response.', ar: 'تخطيط يهم أكثر لا أقل عبر استجابة مطولة.' },
    ],
  },
  'q-L13-018-02': {
    vignette: { en: 'Staff share stale air in a crowded waiting room.', ar: 'طاقم يشارك هواء راكداً في غرفة انتظار مزدحمة.' },
    optionRationales: [
      { en: 'Temperature checks miss infectious people without fever present.', ar: 'فحص حرارة يفوت معدين دون حمى حاضرة.' },
      { en: 'Correct — ventilation dilutes infectious particles in shared indoor air.', ar: 'صحيح — تهوية تخفف جسيمات معدية في هواء داخلي مشترك.' },
      { en: 'Pavement cleaning barely touches airborne indoor transmission risk.', ar: 'تنظيف أرصفة بالكاد يمس خطر انتقال هوائي داخلي.' },
      { en: 'Closing parks pushes people into riskier indoor crowding.', ar: 'إغلاق حدائق يدفع ناساً لازدحام داخلي أخطر.' },
    ],
  },
  'q-L13-018-03': {
    vignette: { en: 'Yesterday advice changes after stronger evidence emerges today.', ar: 'نصيحة أمس تتغير بعد ظهور دليل أقوى اليوم.' },
    optionRationales: [
      { en: 'Pretending erodes credibility when public notices change anyway.', ar: 'تظاهر يقوض مصداقية عندما يلاحظ جمهور تغييراً أصلاً.' },
      { en: 'Correct — explaining change frames revision as learning, preserving trust.', ar: 'صحيح — شرح تغيير يؤطر مراجعة تعلماً حافظاً ثقة.' },
      { en: 'Old guidance may now be demonstrably less safe.', ar: 'إرشاد قديم قد يكون الآن أقل أماناً بوضوح.' },
      { en: 'Silence invites suspicion and misinformation filling vacuum.', ar: 'صمت يدعو شكاً ومعلومات مضللة تملأ فراغاً.' },
    ],
  },
  'q-L13-018-04': {
    vignette: { en: 'Beds stand empty because exhausted nurses cannot staff them.', ar: 'أسرة فارغة لأن ممرضات منهكات لا يستطعن تشغيلها.' },
    optionRationales: [
      { en: 'Parking never treats patients during surge demand peaks.', ar: 'مواقف لا تعالج مرضى أثناء ذروات طلب مفاجئ.' },
      { en: 'Correct — protected rested staff are capacity everything else needs.', ar: 'صحيح — طاقم محمي مرتاح سعة يحتاجها كل شيء آخر.' },
      { en: 'Signage helps flow but cannot deliver clinical care.', ar: 'لافتات تساعد تدفقاً لكنها لا تقدم رعاية سريرية.' },
      { en: 'Office space does not nurse critically ill patients.', ar: 'مساحة مكتب لا تمرض مرضى حرجين.' },
    ],
  },
  'q-L13-018-05': {
    vignette: { en: 'Nurses reuse protection and skip breaks for months.', ar: 'ممرضات يعيدن استخدام حماية ويتخطين استراحات شهوراً.' },
    optionRationales: [
      { en: 'Longer shifts without breaks accelerate exhaustion and errors.', ar: 'مناوبات أطول دون استراحات تسرع إنهاكاً وأخطاء.' },
      { en: 'Correct — protection, training, rest and support preserve workforce capacity.', ar: 'صحيح — حماية وتدريب وراحة ودعم تحفظ سعة قوى عاملة.' },
      { en: 'Permanent leave cancellation burns out remaining staff faster.', ar: 'إلغاء إجازات دائم يحرق طاقماً متبقياً أسرع.' },
      { en: 'Ignoring staff illness spreads infection through clinical teams.', ar: 'تجاهل مرض طاقم ينشر عدوى عبر فرق سريرية.' },
    ],
  },
  'q-L13-018-06': {
    vignette: { en: 'Crowded dormitory workers cannot isolate or miss wages.', ar: 'عمال مهجع مزدحم لا يستطيعون عزلاً أو فقدان أجور.' },
    optionRationales: [
      { en: 'Stable housing and employment ease isolation and access.', ar: 'سكن وتوظيف مستقران يسهلان عزلاً ووصولاً.' },
      { en: 'Correct — crowding, insecure work and documents block pandemic services.', ar: 'صحيح — ازدحام وعمل غير آمن ووثائق تحجب خدمات جائحة.' },
      { en: 'Administrators sit inside system information and access channels.', ar: 'إداريون داخل قنوات معلومات نظام ووصوله.' },
      { en: 'Private insurance usually widens, not narrows, service access.', ar: 'تأمين خاص يوسع عادة وصول خدمة لا يضيقه.' },
    ],
  },
  'q-L13-018-07': {
    vignette: { en: 'Averages look fine while one ethnic group suffers heavily.', ar: 'متوسطات تبدو جيدة بينما مجموعة عرقية تعاني بشدة.' },
    optionRationales: [
      { en: 'Report length is irrelevant beside hidden inequity revealed.', ar: 'طول تقرير غير مهم بجانب لاعدالة خفية مكشوفة.' },
      { en: 'Correct — disaggregation exposes inequities aggregated data conceal completely.', ar: 'صحيح — تفصيل يكشف لاعدالات تخفيها بيانات مجمعة تماماً.' },
      { en: 'Legal duties exist, but equity action is purpose.', ar: 'واجبات قانونية موجودة لكن عمل عدالة هو غرض.' },
      { en: 'Country comparison misses within-country groups needing targeted help.', ar: 'مقارنة بلدان تفوت مجموعات داخل بلد تحتاج مساعدة مستهدفة.' },
    ],
  },
  'q-L13-018-08': {
    vignette: { en: 'Exposed contacts wait at home watching for symptoms.', ar: 'مخالطون معرضون ينتظرون بالمنزل مراقبين أعراضاً.' },
    optionRationales: [
      { en: 'Correct — quarantine restricts exposed people not yet ill.', ar: 'صحيح — حجر يقيد معرضين لم يمرضوا بعد.' },
      { en: 'Quarantine applies to any exposed contact, not staff only.', ar: 'حجر ينطبق على أي مخالط معرض لا طاقم فقط.' },
      { en: 'Legal compulsion varies; voluntariness is not defining feature.', ar: 'إلزام قانوني يختلف والتطوعية ليست سمة معرفة.' },
      { en: 'Home quarantine is usual; hospital admission unnecessary generally.', ar: 'حجر منزلي معتاد ودخول مستشفى غير لازم عموماً.' },
    ],
  },
  'q-L13-018-09': {
    vignette: { en: 'Loose cloth masks appear in a high-risk aerosol ward.', ar: 'أقنعة قماش فضفاضة تظهر في جناح رذاذ عالي خطر.' },
    optionRationales: [
      { en: 'Fit and filtration differ greatly between coverings available.', ar: 'ملاءمة وترشيح يختلفان كثيراً بين أغطية متاحة.' },
      { en: 'Correct — setting, route, fit and supply determine mask choice.', ar: 'صحيح — مكان وطريق وملاءمة وإمداد تحدد اختيار قناع.' },
      { en: 'Masks complement ventilation; neither fully replaces other measure.', ar: 'أقنعة تكمل تهوية ولا يستبدل أيهما الآخر تماماً.' },
      { en: 'Evidence supports masks reducing transmission when worn properly.', ar: 'دليل يدعم أقنعة تقلل انتقالاً عند لبسها صحيحاً.' },
    ],
  },
  'q-L13-018-10': {
    vignette: { en: 'One ventilator remains for several equally ill patients.', ar: 'جهاز تنفس واحد يبقى لمرضى عدة متساوي مرض.' },
    optionRationales: [
      { en: 'Private bedside decisions invite inconsistency and public distrust.', ar: 'قرارات سرير خاصة تدعو عدم اتساق وريبة جمهور.' },
      { en: 'Correct — open consistent reviewed criteria protect fairness and trust.', ar: 'صحيح — معايير مفتوحة متسقة مراجعة تحمي عدالة وثقة.' },
      { en: 'Arrival order ignores prognosis and benefit differences entirely.', ar: 'ترتيب وصول يتجاهل فروق مآل وفائدة تماماً.' },
      { en: 'Payment-based allocation violates equity in public emergency care.', ar: 'تخصيص بالدفع ينتهك عدالة برعاية طوارئ عامة.' },
    ],
  },
  'q-L13-018-11': {
    vignette: { en: 'Migrant workers avoid testing site near authorities offices.', ar: 'عمال مهاجرون يتجنبون موقع فحص قرب مكاتب سلطات.' },
    optionRationales: [
      { en: 'Non-attendance usually signals barriers, not indifference to health.', ar: 'عدم حضور يشير عادة حواجز لا لامبالاة صحة.' },
      { en: 'Correct — investigate barriers and take testing to them.', ar: 'صحيح — حقق حواجز وخذ فحصاً إليهم.' },
      { en: 'Reporting fears drive testing avoidance even deeper underground.', ar: 'مخاوف إبلاغ تدفع تجنب فحص أعمق تحت الأرض.' },
      { en: 'Movement restriction without access punishes rather than protects.', ar: 'تقييد حركة دون وصول يعاقب بدل حماية.' },
    ],
  },
  'q-L13-018-12': {
    vignette: { en: 'Front-line nurses see who services keep missing daily.', ar: 'ممرضات خط أمامي يرين من تفوتهم خدمات يومياً.' },
    optionRationales: [
      { en: 'Silent obedience wastes front-line knowledge system needs urgently.', ar: 'طاعة صامتة تهدر معرفة خط أمامي يحتاجها نظام بإلحاح.' },
      { en: 'Correct — reporting reality, advocacy and disaggregated data fit nursing position.', ar: 'صحيح — إبلاغ واقع ومناصرة وبيانات مفصلة تناسب موقع تمريض.' },
      { en: 'National budgets sit far beyond bedside nursing remit.', ar: 'ميزانيات وطنية بعيدة بعداً عن نطاق تمريض سريري.' },
      { en: 'Legislation is lawmakers work, informed by nursing advocacy.', ar: 'تشريع عمل مشرعين مستنير بمناصرة تمريض.' },
    ],
  },
  // quiz-NV-L13-019 — Environmental Health: Air, Water, Housing and Health
  'q-L13-019-01': {
    vignette: { en: 'Traffic fumes worsen breathing across a whole neighbourhood.', ar: 'أبخرة مرور تفاقم تنفساً عبر حي كامل.' },
    optionRationales: [
      { en: 'Correct — particles harm airways, heart and brain circulation together.', ar: 'صحيح — جسيمات تؤذي مجاري هواء وقلباً ودورة دماغ معاً.' },
      { en: 'Skin effects occur, but cardiorespiratory harm dominates evidence.', ar: 'آثار جلد تحدث لكن أذى قلب وتنفس يهيمن دليلاً.' },
      { en: 'Hearing loss links noise, not air pollution primarily.', ar: 'فقدان سمع يرتبط ضوضاء لا تلوث هواء أساساً.' },
      { en: 'Food poisoning comes from contaminated food, not air.', ar: 'تسمم غذائي من طعام ملوث لا هواء.' },
    ],
  },
  'q-L13-019-02': {
    vignette: { en: 'Wood smoke fills kitchen where baby sleeps nearby.', ar: 'دخان خشب يملأ مطبخاً ينام رضيع قربه.' },
    optionRationales: [
      { en: 'Correct — solid fuel smoke creates intense indoor particle exposure.', ar: 'صحيح — دخان وقود صلب يخلق تعرض جسيمات داخلياً شديداً.' },
      { en: 'Fresheners add chemicals but far lower particle burden.', ar: 'معطرات تضيف كيماويات لكن عبء جسيمات أقل بكثير.' },
      { en: 'Carpet colour has no respiratory exposure significance whatsoever.', ar: 'لون سجاد بلا أهمية تعرض تنفسي إطلاقاً.' },
      { en: 'Temperature matters, yet smoke exposure dominates lung risk.', ar: 'حرارة مهمة لكن تعرض دخان يهيمن خطر رئة.' },
    ],
  },
  'q-L13-019-03': {
    vignette: { en: 'Two children keep returning with diarrhoea every month.', ar: 'طفلان يواصلان عودة بإسهال كل شهر.' },
    optionRationales: [
      { en: 'Room count does not identify contaminated water exposure.', ar: 'عدد غرف لا يحدد تعرض ماء ملوث.' },
      { en: 'Correct — water source and storage reveal key exposure pathway.', ar: 'صحيح — مصدر ماء وتخزينه يكشفان مسار تعرض رئيسياً.' },
      { en: 'School liking is irrelevant to enteric infection source.', ar: 'حب مدرسة غير مهم لمصدر عدوى معوية.' },
      { en: 'Income matters generally, but water questions target cause.', ar: 'دخل يهم عموماً لكن أسئلة ماء تستهدف سبباً.' },
    ],
  },
  'q-L13-019-04': {
    vignette: { en: 'Six people share one unventilated sleeping room nightly.', ar: 'ستة أشخاص يشاركون غرفة نوم غير مهواة ليلاً.' },
    optionRationales: [
      { en: 'Correct — overcrowded shared air drives tuberculosis transmission most strongly.', ar: 'صحيح — هواء مشترك مزدحم يقود انتقال سل أقوى.' },
      { en: 'Window direction barely affects shared-air infection risk.', ar: 'اتجاه نافذة بالكاد يؤثر خطر عدوى هواء مشترك.' },
      { en: 'Floor material does not spread airborne tuberculosis between sleepers.', ar: 'مادة أرضية لا تنشر سلاً هوائياً بين نائمين.' },
      { en: 'High ceilings may dilute air, not increase risk.', ar: 'أسقف عالية قد تخفف هواء لا تزيد خطراً.' },
    ],
  },
  'q-L13-019-05': {
    vignette: { en: 'Black mould spreads behind a child bedroom wardrobe.', ar: 'عفن أسود ينتشر خلف خزانة غرفة طفل.' },
    optionRationales: [
      { en: 'Correct — damp mould worsens asthma, breathing and mood together.', ar: 'صحيح — عفن رطب يفاقم ربواً وتنفساً ومزاجاً معاً.' },
      { en: 'Vision is not principal organ harmed by damp.', ar: 'بصر ليس عضواً رئيسياً يؤذيه رطوبة.' },
      { en: 'Hearing damage links noise, not household mould exposure.', ar: 'أذى سمع يرتبط ضوضاء لا تعرض عفن منزلي.' },
      { en: 'Dental disease tracks sugar, fluoride and hygiene mainly.', ar: 'مرض أسنان يتتبع سكراً وفلوريداً ونظافة أساساً.' },
    ],
  },
  'q-L13-019-06': {
    vignette: { en: 'Treated water sits uncovered beside a dusty doorway.', ar: 'ماء معالج يجلس مكشوفاً بجانب مدخل مترب.' },
    optionRationales: [
      { en: 'Open storage invites hands, dust and insects recontaminating water.', ar: 'تخزين مفتوح يدعو أيدياً وغباراً وحشرات تعيد تلوث ماء.' },
      { en: 'Correct — treat water, then store covered in clean container.', ar: 'صحيح — عالج ماء ثم خزن مغطى بحاوية نظيفة.' },
      { en: 'Sugar sweetens taste without killing any water pathogens.', ar: 'سكر يحلي طعماً دون قتل مسببات ماء.' },
      { en: 'Freezing is impractical and unreliable household disinfection method.', ar: 'تجميد غير عملي وطريقة تطهير منزلي غير موثوقة.' },
    ],
  },
  'q-L13-019-07': {
    vignette: { en: 'Headaches cluster on streets nearest a waste site.', ar: 'صداع يتجمع بشوارع أقرب لموقع نفايات.' },
    optionRationales: [
      { en: 'Reassurance without investigation dismisses a possible exposure cluster.', ar: 'طمأنة دون تحقيق ترفض عنقود تعرض محتملاً.' },
      { en: 'Correct — record pattern and refer concern to environmental health.', ar: 'صحيح — سجل نمطاً وأحل قلقاً لصحة بيئية.' },
      { en: 'Telling residents move abandons investigation and equity alike.', ar: 'قول سكان انتقلوا يتخلى عن تحقيق وعدالة معاً.' },
      { en: 'Symptom clusters near sites are legitimate health signals.', ar: 'عناقيد أعراض قرب مواقع إشارات صحية مشروعة.' },
    ],
  },
  'q-L13-019-08': {
    vignette: { en: 'Children near old paintworks get blood lead tests.', ar: 'أطفال قرب مصانع دهان قديمة يخضعون فحوص رصاص دم.' },
    optionRationales: [
      { en: 'Banning lead paint prevents exposure before it happens.', ar: 'حظر دهان رصاص يمنع تعرضاً قبل حدوثه.' },
      { en: 'Correct — testing detects existing exposure early for interruption.', ar: 'صحيح — فحص يكشف تعرضاً موجوداً مبكراً لقطعه.' },
      { en: 'New water plants prevent exposure, primary prevention level.', ar: 'محطات ماء جديدة تمنع تعرضاً مستوى وقاية أولية.' },
      { en: 'Handwashing education prevents ingestion before exposure occurs.', ar: 'تعليم غسل يد يمنع ابتلاعاً قبل حدوث تعرض.' },
    ],
  },
  'q-L13-019-09': {
    vignette: { en: 'A vague damp complaint gets closed without repairs.', ar: 'شكوى رطوبة غامضة تغلق دون إصلاحات.' },
    optionRationales: [
      { en: 'Form filling alone never produces a repair visit.', ar: 'ملء نموذج وحده لا ينتج زيارة إصلاح أبداً.' },
      { en: 'Correct — specific verifiable conditions give repair services actionable work.', ar: 'صحيح — ظروف محددة قابلة تحقق تعطي خدمات إصلاح عملاً قابلاً تنفيذ.' },
      { en: 'Legal protection is secondary to getting home fixed.', ar: 'حماية قانونية ثانوية أمام إصلاح منزل.' },
      { en: 'Resident preference matters less than actionable repair detail.', ar: 'تفضيل ساكن يهم أقل من تفصيل إصلاح قابل تنفيذ.' },
    ],
  },
  'q-L13-019-10': {
    vignette: { en: 'Dust settles on windowsills after factory night shifts.', ar: 'غبار يستقر عتبات نوافذ بعد مناوبات مصنع ليلية.' },
    optionRationales: [
      { en: 'Dismissing reports ignores community exposure knowledge worth checking.', ar: 'رفض بلاغات يتجاهل معرفة تعرض مجتمع تستحق فحصاً.' },
      { en: 'Correct — record reports, check symptoms, refer to regulator.', ar: 'صحيح — سجل بلاغات وافحص أعراضاً وأحل لمنظم.' },
      { en: 'Closed windows reduce exposure but leave source untouched.', ar: 'نوافذ مغلقة تقلل تعرضاً وتترك مصدراً دون مساس.' },
      { en: 'Solo confrontation lacks authority and may endanger nurse.', ar: 'مواجهة منفردة تفتقد سلطة وقد تعرض ممرضة خطراً.' },
    ],
  },
  'q-L13-019-11': {
    vignette: { en: 'An older man living alone stops drinking water.', ar: 'رجل مسن يعيش وحيداً يتوقف شرب ماء.' },
    optionRationales: [
      { en: 'Healthy young adults thermoregulate and seek fluids effectively.', ar: 'بالغون شباب أصحاء ينظمون حرارة ويطلبون سوائل بفعالية.' },
      { en: 'Correct — age, isolation, heart disease and outdoor work concentrate risk.', ar: 'صحيح — عمر وعزلة ومرض قلب وعمل خارجي تركز خطراً.' },
      { en: 'Office workers usually access cooling and water readily.', ar: 'عمال مكتب يصلون تبريداً وماء بسهولة عادة.' },
      { en: 'Teenagers generally tolerate heat better than frail elders.', ar: 'مراهقون يتحملون حرارة أفضل من مسنين ضعفاء عموماً.' },
    ],
  },
  'q-L13-019-12': {
    vignette: { en: 'A poster lists twenty pollutants nobody can act on.', ar: 'ملصق يسرد عشرين ملوثاً لا يستطيع أحد التصرف بشأنها.' },
    optionRationales: [
      { en: 'Chemistry lectures overwhelm without giving doable next step.', ar: 'محاضرات كيمياء ترهق دون إعطاء خطوة تالية ممكنة.' },
      { en: 'Correct — one clear consistent action with brief reason changes behaviour.', ar: 'صحيح — فعل واضح متسق واحد بسبب موجز يغير سلوكاً.' },
      { en: 'Everything-dangerous warnings paralyse rather than guide action.', ar: 'تحذيرات كل شيء خطير تشل بدل توجيه فعل.' },
      { en: 'Blame lists offer residents no protective action today.', ar: 'قوائم لوم لا تعرض سكاناً فعلاً واقياً اليوم.' },
    ],
  },
  // quiz-NV-L13-020 — Global Health Challenges: Burden, Equity and the Sustainable Development Goals
  'q-L13-020-01': {
    vignette: { en: 'Clinics treat infections while diabetes rises in same district.', ar: 'عيادات تعالج عدوى بينما يرتفع سكري بنفس منطقة.' },
    optionRationales: [
      { en: 'Two diagnoses in one person is comorbidity, not burden described.', ar: 'تشخيصان بشخص واحد مراضة مصاحبة لا عبء موصوف.' },
      { en: 'Correct — infectious, maternal and rising chronic disease coexist together.', ar: 'صحيح — مرض معدٍ وأمومي ومزمن صاعد تتعايش معاً.' },
      { en: 'Budgets may stretch, but term describes disease pattern.', ar: 'ميزانيات قد تتمدد لكن مصطلح يصف نمط مرض.' },
      { en: 'Parallel systems are fragmentation, not double disease burden.', ar: 'أنظمة متوازية تجزئة لا عبء مرض مزدوج.' },
    ],
  },
  'q-L13-020-02': {
    vignette: { en: 'A poster shows goals for poverty, water, inequality, health.', ar: 'ملصق يعرض أهداف فقر وماء ولاعدالة وصحة.' },
    optionRationales: [
      { en: 'First goal targets poverty, which shapes health indirectly.', ar: 'هدف أول يستهدف فقراً يشكل صحة غير مباشر.' },
      { en: 'Correct — third goal is good health and wellbeing explicitly.', ar: 'صحيح — هدف ثالث صحة جيدة ورفاه صراحة.' },
      { en: 'Sixth goal covers clean water and sanitation access.', ar: 'هدف سادس يشمل ماء نظيفاً وصرفاً صحياً.' },
      { en: 'Tenth goal addresses inequality within and between countries.', ar: 'هدف عاشر يعالج لاعدالة داخل بلدان وبينها.' },
    ],
  },
  'q-L13-020-03': {
    vignette: { en: 'Patients arrive shaped by water, schooling and poverty daily.', ar: 'مرضى يصلون مشكلين بماء وتعليم وفقر يومياً.' },
    optionRationales: [
      { en: 'Goals complement guidelines; they never replace clinical evidence.', ar: 'أهداف تكمل إرشادات ولا تستبدل دليلاً سريرياً أبداً.' },
      { en: 'Correct — goals name determinants shaping patients nurses see daily.', ar: 'صحيح — أهداف تسمي محددات تشكل مرضى تراهم ممرضات يومياً.' },
      { en: 'Drug pricing sits with markets, regulators and procurement.', ar: 'تسعير دواء لدى أسواق ومنظمين ومشتريات.' },
      { en: 'Clinics implement goals locally through services and advocacy.', ar: 'عيادات تنفذ أهدافاً محلياً عبر خدمات ومناصرة.' },
    ],
  },
  'q-L13-020-04': {
    vignette: { en: 'National coverage looks high while one settlement remains unvaccinated.', ar: 'تغطية وطنية تبدو عالية بينما مستوطنة تبقى غير ملقحة.' },
    optionRationales: [
      { en: 'Average sufficiency hides who remains completely unprotected locally.', ar: 'كفاية متوسط تخفي من يبقى غير محمي تماماً محلياً.' },
      { en: 'Correct — equity asks which groups missed and why.', ar: 'صحيح — عدالة تسأل أي مجموعات فاتت ولماذا.' },
      { en: 'Vaccine cost does not reveal distribution of missed children.', ar: 'تكلفة لقاح لا تكشف توزيع أطفال فائتين.' },
      { en: 'Clinic counts ignore whether missed groups can attend.', ar: 'عد عيادات يتجاهل قدرة مجموعات فائتة حضوراً.' },
    ],
  },
  'q-L13-020-05': {
    vignette: { en: 'A clinic maps unvaccinated streets and moves outreach there.', ar: 'عيادة ترسم شوارع غير ملقحة وتنقل وصولاً هناك.' },
    optionRationales: [
      { en: 'Treaty negotiation belongs diplomats and national governments primarily.', ar: 'تفاوض معاهدات لدبلوماسيين وحكومات وطنية أساساً.' },
      { en: 'Correct — finding missed subgroups and redesigning outreach is local global health.', ar: 'صحيح — إيجاد مجموعات فائتة وإعادة تصميم وصول صحة عالمية محلية.' },
      { en: 'National tariffs are finance policy beyond clinic nursing.', ar: 'تعريفات وطنية سياسة مالية بعد تمريض عيادة.' },
      { en: 'Road building is infrastructure work, though transport matters.', ar: 'بناء طرق عمل بنية تحتية رغم أهمية نقل.' },
    ],
  },
  'q-L13-020-06': {
    vignette: { en: 'Heart disease, cancer and diabetes dominate death certificates globally.', ar: 'مرض قلب وسرطان وسكري تهيمن شهادات وفاة عالمياً.' },
    optionRationales: [
      { en: 'Correct — non-communicable diseases now cause most deaths worldwide.', ar: 'صحيح — أمراض غير معدية تسبب الآن معظم وفيات عالمياً.' },
      { en: 'Diarrhoea remains deadly locally but not global majority.', ar: 'إسهال يبقى قاتلاً محلياً لا أغلبية عالمية.' },
      { en: 'War injuries are devastating yet smaller global share.', ar: 'إصابات حرب مدمرة لكن حصة عالمية أصغر.' },
      { en: 'Malaria alone cannot account for most global deaths.', ar: 'ملاريا وحدها لا تفسر معظم وفيات عالمية.' },
    ],
  },
  'q-L13-020-07': {
    vignette: { en: 'Mothers die travelling hours to reach skilled delivery care.', ar: 'أمهات يمتن مسافرات ساعات لبلوغ رعاية ولادة ماهرة.' },
    optionRationales: [
      { en: 'Advertising cannot transport labouring women or supply water.', ar: 'إعلان لا ينقل نساء مخاض أو يورد ماء.' },
      { en: 'Correct — transport, water and girls education drive maternal outcomes.', ar: 'صحيح — نقل وماء وتعليم فتيات يقود نتائج أمومة.' },
      { en: 'Banking access helps households but not delivery delays directly.', ar: 'وصول مصرفي يساعد أسراً لا تأخيرات ولادة مباشرة.' },
      { en: 'Tourism revenue does not ensure safe timely childbirth.', ar: 'إيراد سياحة لا يضمن ولادة آمنة بوقتها.' },
    ],
  },
  'q-L13-020-08': {
    vignette: { en: 'Rich districts live far longer than poor districts nearby.', ar: 'مناطق غنية تعيش أطول بكثير من فقيرة قريبة.' },
    optionRationales: [
      { en: 'National averages conceal differences between groups completely often.', ar: 'متوسطات وطنية تخفي فروق مجموعات تماماً غالباً.' },
      { en: 'Correct — gap between worst-off and best-off expresses inequity.', ar: 'صحيح — فجوة أسوأ حالاً وأفضل حالاً تعبر لاعدالة.' },
      { en: 'Case totals say nothing about distribution between groups.', ar: 'مجاميع حالات لا تقول شيئاً عن توزيع مجموعات.' },
      { en: 'Hospital numbers ignore who can actually reach care.', ar: 'أعداد مستشفيات تتجاهل من يستطيع بلوغ رعاية فعلاً.' },
    ],
  },
  'q-L13-020-09': {
    vignette: { en: 'Hand hygiene and immunisation improve on one busy ward.', ar: 'نظافة يد وتحصين يتحسنان بجناح مزدحم واحد.' },
    optionRationales: [
      { en: 'Financing law belongs legislators, informed by nursing evidence.', ar: 'قانون تمويل لمشرعين مستنير بدليل تمريض.' },
      { en: 'Correct — infection control and immunisation are direct nursing contributions.', ar: 'صحيح — مكافحة عدوى وتحصين مساهمات تمريض مباشرة.' },
      { en: 'Exchange rates are central bank territory, not nursing.', ar: 'أسعار صرف مجال بنك مركزي لا تمريض.' },
      { en: 'Insurance scheme design exceeds point-of-care nursing scope.', ar: 'تصميم نظام تأمين يتجاوز نطاق تمريض نقطة رعاية.' },
    ],
  },
  'q-L13-020-10': {
    vignette: { en: 'No vehicle reaches labouring women in remote villages.', ar: 'لا مركبة تبلغ نساء مخاض بقرى نائية.' },
    optionRationales: [
      { en: 'Alone delivery training normalises dangerous absence of care.', ar: 'تدريب ولادة وحيدة يطبع غياب رعاية خطراً.' },
      { en: 'Correct — mapping delays and advocating transport, waiting accommodation addresses cause.', ar: 'صحيح — رسم تأخيرات ومناصرة نقل وسكن انتظار يعالج سبباً.' },
      { en: 'Universal home birth ignores complications needing facility care.', ar: 'ولادة منزل شاملة تتجاهل مضاعفات تحتاج رعاية منشأة.' },
      { en: 'Waiting abandons preventable deaths meanwhile in district.', ar: 'انتظار يتخلى عن وفيات وقائية في المنطقة في هذه الأثناء.' },
    ],
  },
  'q-L13-020-11': {
    vignette: { en: 'Nurses strengthen clinics at home and respond abroad.', ar: 'ممرضات يقوين عيادات بالوطن ويستجبن بالخارج.' },
    optionRationales: [
      { en: 'Global health includes wealthy countries inequities and preparedness.', ar: 'صحة عالمية تشمل لاعدالات بلدان غنية واستعدادها.' },
      { en: 'Correct — humanitarian, system and education work spans settings.', ar: 'صحيح — عمل إنساني ونظام وتعليم يمتد أماكن.' },
      { en: 'Nursing scope contributes without requiring medical degree qualification.', ar: 'نطاق تمريض يساهم دون اشتراط مؤهل طب.' },
      { en: 'Clinical care is central, not excluded from global health.', ar: 'رعاية سريرية محورية لا مستبعدة من صحة عالمية.' },
    ],
  },
  'q-L13-020-12': {
    vignette: { en: 'District maps reveal pockets national totals never showed.', ar: 'خرائط منطقة تكشف جيوباً لم تظهرها مجاميع وطنية.' },
    optionRationales: [
      { en: 'National totals hide exactly where gaps concentrate geographically.', ar: 'مجاميع وطنية تخفي أين تتركز فجوات جغرافياً بالضبط.' },
      { en: 'Correct — disaggregated coverage enables targeted equitable planning decisions.', ar: 'صحيح — تغطية مفصلة تمكن قرارات تخطيط عدالة مستهدفة.' },
      { en: 'Annual averages smooth away subgroup and seasonal gaps.', ar: 'متوسطات سنوية تمهد فجوات مجموعات وموسمية بعيداً.' },
      { en: 'Positive-only reporting misleads planners about unmet need.', ar: 'إبلاغ إيجابي فقط يضلل مخططين عن حاجة غير ملباة.' },
    ],
  },
  // quiz-NV-L13-021 — Health Education in the Community: Planning and Delivery
  'q-L13-021-01': {
    vignette: { en: 'A nurse asks what mothers already believe about feeding.', ar: 'تسأل ممرضة ما تؤمن به أمهات أصلاً عن إطعام.' },
    optionRationales: [
      { en: 'Slides chosen before learners known usually miss needs.', ar: 'شرائح مختارة قبل معرفة متعلمين تفوت حاجات عادة.' },
      { en: 'Correct — assessing knowledge, beliefs, capacity and barriers comes first.', ar: 'صحيح — تقييم معرفة ومعتقدات وقدرة وحواجز يأتي أولاً.' },
      { en: 'Hall booking is logistics after audience needs understood.', ar: 'حجز قاعة لوجستيات بعد فهم حاجات جمهور.' },
      { en: 'Handouts written first lock content before assessment informs.', ar: 'منشورات مكتوبة أولاً تقفل محتوى قبل إعلام تقييم.' },
    ],
  },
  'q-L13-021-02': {
    vignette: { en: 'Participants practise inhaler steps until technique looks correct.', ar: 'مشاركون يتدربون خطوات منشقة حتى تبدو تقنية صحيحة.' },
    optionRationales: [
      { en: 'Understand is internal, unobservable and therefore unmeasurable directly.', ar: 'يفهم داخلي غير قابل ملاحظة فغير قابل قياس مباشرة.' },
      { en: 'Correct — demonstrating technique is observable, behavioural and measurable.', ar: 'صحيح — عرض تقنية قابل ملاحظة وسلوكي وقابل قياس.' },
      { en: 'Learn about diet names no observable participant action.', ar: 'يتعلم عن غذاء لا يسمي فعل مشارك قابل ملاحظة.' },
      { en: 'Appreciate importance cannot be assessed reliably at end.', ar: 'يقدر أهمية لا يقيم بموثوقية بالنهاية.' },
    ],
  },
  'q-L13-021-03': {
    vignette: { en: 'Hands learn dressing changes by doing them supervised.', ar: 'أيدٍ تتعلم تغيير ضمادات بفعلها تحت إشراف.' },
    optionRationales: [
      { en: 'Lectures transmit knowledge, not motor skill competence reliably.', ar: 'محاضرات تنقل معرفة لا كفاءة مهارة حركية بموثوقية.' },
      { en: 'Correct — demonstration plus supervised practice builds practical skill safely.', ar: 'صحيح — عرض مع ممارسة مشرفة يبني مهارة عملية بأمان.' },
      { en: 'Leaflets cannot correct hand position or sequence errors.', ar: 'نشرات لا تصحح وضع يد أو أخطاء تسلسل.' },
      { en: 'Discussion explores views without rehearsing physical performance itself.', ar: 'نقاش يستكشف آراء دون تدرب أداء جسدي نفسه.' },
    ],
  },
  'q-L13-021-04': {
    vignette: { en: 'A patient shows how tablets will be organised home.', ar: 'مريض يعرض كيف ستنظم أقراص بالمنزل.' },
    optionRationales: [
      { en: 'Repeating twice still never checks learner understanding actually.', ar: 'تكرار مرتين لا يفحص فهم متعلم فعلياً أبداً.' },
      { en: 'Correct — explaining or showing back reveals gaps without blame.', ar: 'صحيح — شرح أو عرض راجع يكشف فجوات دون لوم.' },
      { en: 'Written tests measure literacy alongside understanding unfairly often.', ar: 'اختبارات مكتوبة تقيس إلماماً بجانب فهم بغير عدالة غالباً.' },
      { en: 'Polite yes answers hide misunderstanding teach-back would expose.', ar: 'نعم مهذبة تخفي سوء فهم يكشفه تعليم راجع.' },
    ],
  },
  'q-L13-021-05': {
    vignette: { en: 'Mothers miss sessions lacking childcare and bus fare.', ar: 'أمهات يفوتن جلسات تفتقد رعاية طفل وأجرة حافلة.' },
    optionRationales: [
      { en: 'Slide design matters only after people can attend.', ar: 'تصميم شرائح يهم فقط بعد قدرة ناس حضوراً.' },
      { en: 'Correct — timing, place, transport and childcare determine attendance.', ar: 'صحيح — توقيت ومكان ونقل ورعاية طفل تحدد حضوراً.' },
      { en: 'Presenter title rarely overcomes practical access barriers present.', ar: 'لقب مقدم نادراً يتغلب حواجز وصول عملية حاضرة.' },
      { en: 'Handout length is minor beside getting there itself.', ar: 'طول منشور بسيط بجانب الوصول هناك نفسه.' },
    ],
  },
  'q-L13-021-06': {
    vignette: { en: 'Healthy recipes must use market foods families afford.', ar: 'وصفات صحية يجب تستخدم أطعمة سوق تستطيع أسر تحملها.' },
    optionRationales: [
      { en: 'Biochemistry lectures do not fill plates on budgets.', ar: 'محاضرات كيمياء حيوية لا تملأ أطباقاً بميزانيات.' },
      { en: 'Correct — affordable available foods make advice actionable locally.', ar: 'صحيح — أطعمة متاحة ميسورة تجعل نصيحة قابلة تنفيذ محلياً.' },
      { en: 'Restaurant choices are irrelevant where eating out unaffordable.', ar: 'خيارات مطعم غير مهمة حيث أكل خارج غير ميسور.' },
      { en: 'Organic emphasis prices healthy eating beyond reach unnecessarily.', ar: 'تركيز عضوي يسعر أكلاً صحياً بعد متناول دون ضرورة.' },
    ],
  },
  'q-L13-021-07': {
    vignette: { en: 'Months later, community blood pressure control has improved.', ar: 'بعد شهور تحسن ضبط ضغط دم مجتمع.' },
    optionRationales: [
      { en: 'Attendance is process measure, not health change itself.', ar: 'حضور مقياس عملية لا تغير صحة نفسه.' },
      { en: 'Learning is intermediate; outcomes sit higher evaluation level.', ar: 'تعلم وسيط ونتائج بمستوى تقييم أعلى.' },
      { en: 'Correct — changed community health outcome is highest evaluation level.', ar: 'صحيح — نتيجة صحة مجتمع متغيرة أعلى مستوى تقييم.' },
      { en: 'Leaflet distribution counts outputs, never resulting health change.', ar: 'توزيع نشرات يعد مخرجات لا تغير صحة ناتجاً أبداً.' },
    ],
  },
  'q-L13-021-08': {
    vignette: { en: 'Enthusiasm fades when home environment stays unchanged afterwards.', ar: 'حماس يتلاشى عندما تبقى بيئة منزل ثابتة بعدها.' },
    optionRationales: [
      { en: 'People retain much; environment and reinforcement are issue.', ar: 'ناس يحتفظون كثيراً وبيئة وتعزيز قضية.' },
      { en: 'Correct — reinforcement, skills and supportive environment sustain behaviour change.', ar: 'صحيح — تعزيز ومهارات وبيئة داعمة تحافظ تغير سلوك.' },
      { en: 'Education works when followed by practice and support.', ar: 'تعليم يعمل عند تبعه ممارسة ودعم.' },
      { en: 'Length alone is not why behaviour relapses afterwards.', ar: 'طول وحده ليس سبب انتكاس سلوك بعدها.' },
    ],
  },
  'q-L13-021-09': {
    vignette: { en: 'Pictures show three steps for wound care home.', ar: 'صور تعرض ثلاث خطوات رعاية جرح بالمنزل.' },
    optionRationales: [
      { en: 'Dense medical text excludes low-literacy readers almost completely.', ar: 'نص طبي كثيف يستبعد قراء إلمام منخفض تماماً تقريباً.' },
      { en: 'Correct — pictures, objects and few steps remain usable.', ar: 'صحيح — صور وأشياء وخطوات قليلة تبقى قابلة استخدام.' },
      { en: 'Long checklists overwhelm memory and reading confidence together.', ar: 'قوائم طويلة ترهق ذاكرة وثقة قراءة معاً.' },
      { en: 'Web links assume devices, data and reading skills.', ar: 'روابط ويب تفترض أجهزة وبيانات ومهارات قراءة.' },
    ],
  },
  'q-L13-021-10': {
    vignette: { en: 'A trusted neighbour reminds families between nurse sessions.', ar: 'جارة موثوقة تذكر أسراً بين جلسات ممرضة.' },
    optionRationales: [
      { en: 'Collecting payments would destroy trust contact person needs.', ar: 'جمع مدفوعات يدمر ثقة يحتاجها شخص تواصل.' },
      { en: 'Correct — reminding, supporting and linking sustains change between sessions.', ar: 'صحيح — تذكير ودعم وربط يحافظ تغيراً بين جلسات.' },
      { en: 'Contact supports nurse; clinical accountability remains nursing responsibility.', ar: 'تواصل يدعم ممرضة ومساءلة سريرية تبقى مسؤولية تمريض.' },
      { en: 'Leaflet delivery wastes trusted relationship reinforcement potential greatly.', ar: 'تسليم نشرات يهدر إمكان تعزيز علاقة موثوقة كثيراً.' },
    ],
  },
  'q-L13-021-11': {
    vignette: { en: 'Lessons plus smoke-free policy change school behaviour together.', ar: 'دروس مع سياسة خالية دخان تغير سلوك مدرسة معاً.' },
    optionRationales: [
      { en: 'Promotion is broader than education component inside it.', ar: 'تعزيز أوسع من مكون تعليم داخله.' },
      { en: 'Correct — education builds capability; promotion also changes environments, policy.', ar: 'صحيح — تعليم يبني قدرة وتعزيز يغير بيئات وسياسة أيضاً.' },
      { en: 'Leaflets are one educational tool, not promotion itself.', ar: 'نشرات أداة تعليمية واحدة لا تعزيز نفسه.' },
      { en: 'Education alone rarely alters environments constraining behaviour choices.', ar: 'تعليم وحده نادراً يغير بيئات تقيد خيارات سلوك.' },
    ],
  },
  'q-L13-021-12': {
    vignette: { en: 'Next nurse repeats session using detailed previous records.', ar: 'ممرضة تالية تكرر جلسة مستخدمة سجلات سابقة مفصلة.' },
    optionRationales: [
      { en: 'Date alone cannot reproduce or improve session later.', ar: 'تاريخ وحده لا يعيد إنتاج جلسة أو يحسنها لاحقاً.' },
      { en: 'Correct — topic, objectives, method, attendance, messages, evaluation enable improvement.', ar: 'صحيح — موضوع وأهداف وطريقة وحضور ورسائل وتقييم تمكن تحسيناً.' },
      { en: 'Attendance alone omits what was taught or learned.', ar: 'حضور وحده يحذف ما عُلّم أو تُعلم.' },
      { en: 'Venue alone tells nothing about content or outcomes.', ar: 'مكان وحده لا يقول شيئاً عن محتوى أو نتائج.' },
    ],
  },
};
