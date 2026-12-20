/**
 * Phase 104 question depth, batch 104 — quiz-NV-L13-010 (Family Assessment: Genograms and Ecomaps), quiz-NV-L13-011 (Home Visiting: Assessment, Safety and Therapeutic Relationships), quiz-NV-L13-012 (School Nursing: Health Promotion for Children and Adolescents), quiz-NV-L13-013 (Occupational Health Nursing: Workplace Hazards and Prevention), quiz-NV-L13-014 (Vulnerable Populations: Caring for People Experiencing Homelessness), quiz-NV-L13-015 (Refugee and Migrant Health: Access, Trauma and Cultural Safety).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH104_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L13-010 — Family Assessment: Genograms and Ecomaps
  'q-L13-010-01': {
    vignette: { en: 'A nurse sketches three generations of one family on paper.', ar: 'ترسم ممرضة ثلاثة أجيال من أسرة واحدة على ورقة.' },
    optionRationales: [
      { en: 'Circles, not squares, are the standard symbol for female relatives.', ar: 'الدوائر لا المربعات هي الرمز القياسي للقريبات الإناث.' },
      { en: 'Correct — squares denote men and boys in genogram convention.', ar: 'صحيح — المربعات تدل على الرجال والأولاد في اصطلاح الجينوجرام.' },
      { en: 'Death is shown by crossing the person symbol diagonally.', ar: 'تُظهر الوفاة بشطب رمز الشخص بخط قطري.' },
      { en: 'Divorce is marked on the partnership line, not by shape.', ar: 'يُعلَّم الطلاق على خط الشراكة لا بشكل الرمز.' },
    ],
  },
  'q-L13-010-02': {
    vignette: { en: 'Two partners separated years ago but still co-parent their children.', ar: 'انفصل شريكان منذ سنوات لكنهما ما زالا يشاركان تربية أطفالهما.' },
    optionRationales: [
      { en: 'Twins branch from one point of origin on the diagram.', ar: 'يتفرع التوأم من نقطة أصل واحدة في الرسم.' },
      { en: 'Correct — a double slash breaks the partnership line for separation.', ar: 'صحيح — الشطبة المزدوجة تقطع خط الشراكة دلالة على الانفصال.' },
      { en: 'A child death is a crossed symbol, not a line mark.', ar: 'وفاة الطفل رمز مشطوب لا علامة على الخط.' },
      { en: 'Adoption uses a dashed or bracketed link to the child.', ar: 'يستخدم التبني رابطاً متقطعاً أو بين قوسين إلى الطفل.' },
    ],
  },
  'q-L13-010-03': {
    vignette: { en: 'A family is close internally but cut off from every service.', ar: 'أسرة متقاربة داخلياً لكنها منقطعة عن كل الخدمات.' },
    optionRationales: [
      { en: 'Blood relatives are the genogram territory, not the ecomap focus.', ar: 'الأقارب بالدم مجال الجينوجرام لا محور الإيكوماب.' },
      { en: 'Correct — the ecomap maps outside systems and each link quality.', ar: 'صحيح — يرسم الإيكوماب الأنظمة الخارجية وجودة كل رابط.' },
      { en: 'Diagnoses may be noted, but they are not its purpose.', ar: 'قد تُدوَّن التشخيصات لكنها ليست الغرض منه.' },
      { en: 'Drawing it with the family reveals their own perceived supports.', ar: 'رسمه مع الأسرة يكشف الدعم كما يدركونه هم أنفسهم.' },
    ],
  },
  'q-L13-010-04': {
    vignette: { en: 'A man learns his diabetes pattern runs strongly through his family.', ar: 'يعلم رجل أن نمط السكري يسري بقوة في أسرته.' },
    optionRationales: [
      { en: 'Long-lived grandparents are reassuring, not a reason to intensify care.', ar: 'الأجداد المعمرون مطمئنون لا سبب لتكثيف الرعاية.' },
      { en: 'Correct — close relatives with early complications raise his personal risk substantially.', ar: 'صحيح — الأقارب المقربون بمضاعفات مبكرة يرفعون خطره الشخصي كثيراً.' },
      { en: 'A cousin asthma does not change his diabetes management plan.', ar: 'ربو ابن العم لا يغير خطة تدبير السكري لديه.' },
      { en: 'A sibling abroad affects support, not his metabolic risk profile.', ar: 'الأخ في الخارج يؤثر في الدعم لا في خطر الأيض.' },
    ],
  },
  'q-L13-010-05': {
    vignette: { en: 'One line to a grandmother is drawn much bolder than others.', ar: 'يُرسم خط واحد إلى الجدة أسمك بكثير من غيره.' },
    optionRationales: [
      { en: 'Absent links are missing or marked as no connection at all.', ar: 'الروابط الغائبة مفقودة أو معلَّمة بانعدام الاتصال تماماً.' },
      { en: 'Correct — a thick line conventionally signals a strong supportive connection.', ar: 'صحيح — الخط السميك يدل اصطلاحاً على اتصال قوي داعم.' },
      { en: 'Stressful links use jagged lines in most ecomap conventions.', ar: 'الروابط المجهدة تستخدم خطوطاً متعرجة في معظم اصطلاحات الإيكوماب.' },
      { en: 'Line thickness describes quality, not how long link lasts.', ar: 'سمك الخط يصف الجودة لا مدة استمرار الرابط.' },
    ],
  },
  'q-L13-010-06': {
    vignette: { en: 'A daughter quietly manages everything for her frail father daily.', ar: 'تدير ابنة بهدوء كل شيء لوالدها الضعيف يومياً.' },
    optionRationales: [
      { en: 'An address locates the household but reveals nobody caring role.', ar: 'العنوان يحدد موقع الأسرة لكنه لا يكشف دور الرعاية.' },
      { en: 'Correct — asking who helps and how they cope uncovers hidden carers.', ar: 'صحيح — سؤال من يساعد وكيف يتحمل يكشف مقدمي الرعاية الخفيين.' },
      { en: 'Room count says nothing about who provides daily care.', ar: 'عدد الغرف لا يقول شيئاً عمن يقدم الرعاية اليومية.' },
      { en: 'Car ownership may help transport but hides the carer burden.', ar: 'امتلاك سيارة قد يساعد النقل لكنه يخفي عبء مقدم الرعاية.' },
    ],
  },
  'q-L13-010-07': {
    vignette: { en: 'A family corrects dates and adds a forgotten aunt together.', ar: 'تصحح أسرة التواريخ وتضيف عمة منسية معاً.' },
    optionRationales: [
      { en: 'Memory drawing afterwards loses corrections and family ownership of assessment.', ar: 'الرسم من الذاكرة لاحقاً يفقد التصحيحات وملكية الأسرة للتقييم.' },
      { en: 'Correct — drawing together improves accuracy and builds trust through conversation.', ar: 'صحيح — الرسم معاً يحسن الدقة ويبني الثقة عبر الحوار.' },
      { en: 'Physicians have no exclusive claim over family assessment tools.', ar: 'لا احتكار للأطباء في أدوات تقييم الأسرة.' },
      { en: 'Genograms help any family, not only inherited disease cases.', ar: 'الجينوجرام يفيد أي أسرة لا حالات المرض الوراثي فقط.' },
    ],
  },
  'q-L13-010-08': {
    vignette: { en: 'After a stroke, a wife suddenly becomes her husband carer.', ar: 'بعد سكتة دماغية تصبح زوجة فجأة مقدمة رعاية لزوجها.' },
    optionRationales: [
      { en: 'A grandchild starting school is a normal transition, rarely crisis.', ar: 'بدء حفيد المدرسة انتقال طبيعي نادراً ما يكون أزمة.' },
      { en: 'Correct — an unprepared sudden caring role commonly precipitates health crisis.', ar: 'صحيح — دور الرعاية المفاجئ غير المستعد له يثير أزمة صحية غالباً.' },
      { en: 'A nephew moving affects contact, not the couple daily functioning.', ar: 'انتقال ابن الأخ يؤثر في التواصل لا في أداء الزوجين اليومي.' },
      { en: 'A neighbour retirement barely touches the couple own roles.', ar: 'تقاعد جار بالكاد يمس أدوار الزوجين أنفسهما.' },
    ],
  },
  'q-L13-010-09': {
    vignette: { en: 'Relatives go silent when an uncle mental illness is mentioned.', ar: 'يصمت الأقارب عند ذكر المرض النفسي لعم.' },
    optionRationales: [
      { en: 'Insisting breaches consent and may close the family down completely.', ar: 'الإصرار ينتهك الموافقة وقد يغلق الأسرة تماماً.' },
      { en: 'Correct — respecting refusal preserves trust and leaves future disclosure possible.', ar: 'صحيح — احترام الرفض يحفظ الثقة ويترك الإفصاح مستقبلاً ممكناً.' },
      { en: 'Guessing fabricates clinical data and could mislead later care decisions.', ar: 'التخمين يختلق بيانات سريرية وقد يضلل قرارات رعاية لاحقة.' },
      { en: 'Ending assessment abandons a family over one sensitive topic.', ar: 'إنهاء التقييم يتخلى عن أسرة بسبب موضوع حساس واحد.' },
    ],
  },
  'q-L13-010-10': {
    vignette: { en: 'An ill carer has no service or support links at all.', ar: 'مقدمة رعاية مريضة بلا أي روابط خدمات أو دعم إطلاقاً.' },
    optionRationales: [
      { en: 'Strong extended family links are an asset to build upon.', ar: 'روابط الأسرة الممتدة القوية مورد يُبنى عليه.' },
      { en: 'Correct — no outside support plus an ill carer threatens household safety.', ar: 'صحيح — غياب الدعم الخارجي مع مرض مقدم الرعاية يهدد سلامة المنزل.' },
      { en: 'A weak club link is minor beside missing essential support.', ar: 'رابط نادٍ ضعيف أمر بسيط بجانب غياب الدعم الأساسي.' },
      { en: 'A strong faith link is protective, not an urgent problem.', ar: 'رابط الإيمان القوي واقٍ لا مشكلة عاجلة.' },
    ],
  },
  'q-L13-010-11': {
    vignette: { en: 'One family solves problems together; another avoids every difficult conversation.', ar: 'أسرة تحل المشكلات معاً وأخرى تتجنب كل حوار صعب.' },
    optionRationales: [
      { en: 'Bedrooms describe space, not how the family actually functions.', ar: 'غرف النوم تصف المساحة لا كيفية عمل الأسرة فعلياً.' },
      { en: 'Correct — communication, routines and problem solving reveal real family function.', ar: 'صحيح — التواصل والروتين وحل المشكلات تكشف وظيفة الأسرة الحقيقية.' },
      { en: 'Income matters, but alone it cannot describe family functioning.', ar: 'الدخل مهم لكنه وحده لا يصف أداء الأسرة.' },
      { en: 'Hospital distance affects access, not internal family processes.', ar: 'بعد المستشفى يؤثر في الوصول لا في العمليات الداخلية للأسرة.' },
    ],
  },
  'q-L13-010-12': {
    vignette: { en: 'A patient eats differently at home than in clinic advice.', ar: 'يأكل مريض في البيت بشكل مختلف عن نصيحة العيادة.' },
    optionRationales: [
      { en: 'Individual assessment remains essential alongside the family picture.', ar: 'يبقى التقييم الفردي أساسياً إلى جانب صورة الأسرة.' },
      { en: 'Correct — family context explains behaviour that individual assessment alone misses.', ar: 'صحيح — سياق الأسرة يفسر سلوكاً يفوته التقييم الفردي وحده.' },
      { en: 'Family assessment serves adults and older people too.', ar: 'تقييم الأسرة يخدم البالغين وكبار السن أيضاً.' },
      { en: 'Disagreement within families is itself useful assessment information.', ar: 'الخلاف داخل الأسرة نفسه معلومة تقييم مفيدة.' },
    ],
  },
  // quiz-NV-L13-011 — Home Visiting: Assessment, Safety and Therapeutic Relationships
  'q-L13-011-01': {
    vignette: { en: 'A clinic plan fails because of stairs nobody had seen.', ar: 'تفشل خطة عيادة بسبب سلالم لم يرها أحد.' },
    optionRationales: [
      { en: 'Home visits usually take longer, not less time overall.', ar: 'الزيارات المنزلية تستغرق عادة وقتاً أطول لا أقل إجمالاً.' },
      { en: 'Correct — seeing home environment and routines changes realistic care planning.', ar: 'صحيح — رؤية بيئة المنزل وروتينه تغير تخطيط رعاية واقعياً.' },
      { en: 'Documentation duties remain exactly the same after home visits.', ar: 'واجبات التوثيق تبقى نفسها تماماً بعد الزيارات المنزلية.' },
      { en: 'Consent is still required before entering someone home.', ar: 'الموافقة ما زالت مطلوبة قبل دخول منزل شخص.' },
    ],
  },
  'q-L13-011-02': {
    vignette: { en: 'A nurse prepares for a first visit to an unfamiliar street.', ar: 'تستعد ممرضة لزيارة أولى في شارع غير مألوف.' },
    optionRationales: [
      { en: 'Unannounced arrival undermines consent and may find nobody home.', ar: 'الوصول دون إعلان يقوض الموافقة وقد لا يجد أحداً بالمنزل.' },
      { en: 'Correct — referral, agreed purpose and route planning make visits safe.', ar: 'صحيح — الإحالة والغرض المتفق وتخطيط الطريق تجعل الزيارات آمنة.' },
      { en: 'Bringing everyone overwhelms the household and wastes scarce team time.', ar: 'إحضار الجميع يرهق الأسرة ويهدر وقت الفريق الشحيح.' },
      { en: 'Referrals contain risks and history the nurse needs beforehand.', ar: 'تحتوي الإحالات مخاطر وتاريخاً تحتاجه الممرضة مسبقاً.' },
    ],
  },
  'q-L13-011-03': {
    vignette: { en: 'An agitated intoxicated stranger opens the door shouting loudly.', ar: 'يفتح غريب مخمور منفعل الباب وهو يصرخ بصوت عالٍ.' },
    optionRationales: [
      { en: 'Entering alone risks assault and yields an unreliable assessment anyway.', ar: 'الدخول وحيدة يخاطر بالاعتداء وينتج تقييماً غير موثوق أصلاً.' },
      { en: 'Correct — withdraw calmly, contact office and reschedule with support present.', ar: 'صحيح — انسحب بهدوء واتصل بالمكتب وأعد الجدولة بدعم حاضر.' },
      { en: 'Arguing escalates agitation and endangers nurse and patient alike.', ar: 'الجدال يصعد الانفعال ويعرض الممرضة والمريض للخطر معاً.' },
      { en: 'This was a safety withdrawal, not a patient refusal.', ar: 'كان هذا انسحاباً للسلامة لا رفضاً من المريض.' },
    ],
  },
  'q-L13-011-04': {
    vignette: { en: 'A nurse works alone across scattered rural homes all day.', ar: 'تعمل ممرضة وحيدة عبر منازل ريفية متفرقة طوال اليوم.' },
    optionRationales: [
      { en: 'Secrecy leaves nobody able to raise alarm if missing.', ar: 'السرية تترك لا أحد قادراً على إطلاق إنذار عند الغياب.' },
      { en: 'Correct — shared route and check-in time protect lone home visitors.', ar: 'صحيح — مشاركة الطريق ووقت الاطمئنان تحمي زائري المنازل المنفردين.' },
      { en: 'Darkness increases hazards and disturbs households without safety benefit.', ar: 'الظلام يزيد المخاطر ويزعج الأسر دون فائدة سلامة.' },
      { en: 'A phone is essential for emergencies and checking in.', ar: 'الهاتف أساسي للطوارئ وللاطمئنان على السلامة.' },
    ],
  },
  'q-L13-011-05': {
    vignette: { en: 'A nurse wants to check food and stored medicines inside.', ar: 'تريد ممرضة فحص الطعام والأدوية المخزنة بالداخل.' },
    optionRationales: [
      { en: 'Searching uninvited violates dignity, privacy and guest boundaries badly.', ar: 'التفتيش دون دعوة ينتهك الكرامة والخصوصية وحدود الضيف بشدة.' },
      { en: 'Correct — asking permission gathers information while respecting the home.', ar: 'صحيح — طلب الإذن يجمع المعلومات مع احترام المنزل.' },
      { en: 'Criticising housekeeping shames people and damages therapeutic trust quickly.', ar: 'انتقاد تدبير المنزل يخجل الناس ويدمر الثقة العلاجية سريعاً.' },
      { en: 'Rearranging furniture without agreement overrides the person own choices.', ar: 'إعادة ترتيب الأثاث دون اتفاق تتجاوز خيارات الشخص نفسه.' },
    ],
  },
  'q-L13-011-06': {
    vignette: { en: 'A cupboard holds sealed boxes from many past prescriptions.', ar: 'يحتوي دولاب علباً مغلقة من وصفات ماضية كثيرة.' },
    optionRationales: [
      { en: 'A tidy kitchen says nothing about medicines actually taken.', ar: 'المطبخ المرتب لا يقول شيئاً عن الأدوية المأخوذة فعلياً.' },
      { en: 'Correct — unopened and expired supplies directly suggest doses are missed.', ar: 'صحيح — الإمدادات غير المفتوحة والمنتهية توحي مباشرة بفوات جرعات.' },
      { en: 'A pet presence has no bearing on medication adherence.', ar: 'وجود حيوان أليف لا علاقة له بالالتزام بالأدوية.' },
      { en: 'A television on reveals nothing about medicine taking behaviour.', ar: 'التلفاز المشغل لا يكشف شيئاً عن سلوك أخذ الدواء.' },
    ],
  },
  'q-L13-011-07': {
    vignette: { en: 'Finger-shaped bruises appear on an older woman upper arm.', ar: 'تظهر كدمات على شكل أصابع على ذراع امرأة مسنة العليا.' },
    optionRationales: [
      { en: 'Accepting a fall story may leave ongoing abuse hidden.', ar: 'قبول قصة السقوط قد يترك إساءة مستمرة خفية.' },
      { en: 'Correct — private questioning and safeguarding procedures protect possible abuse victims.', ar: 'صحيح — السؤال على انفراد وإجراءات الحماية تحمي ضحايا إساءة محتملين.' },
      { en: 'Confronting family publicly may provoke retaliation after nurse leaves.', ar: 'مواجهة الأسرة علناً قد تثير انتقاماً بعد مغادرة الممرضة.' },
      { en: 'Stopping visits removes the very contact that could help.', ar: 'إيقاف الزيارات يزيل التواصل نفسه الذي قد يساعد.' },
    ],
  },
  'q-L13-011-08': {
    vignette: { en: 'A family struggles to remember everything agreed during visit.', ar: 'تكافح أسرة لتذكر كل ما اتُّفق عليه أثناء الزيارة.' },
    optionRationales: [
      { en: 'Promising everything creates expectations services may not meet.', ar: 'الوعد بكل شيء يخلق توقعات قد لا تلبيها الخدمات.' },
      { en: 'Correct — a written summary and next date prevent confusion later.', ar: 'صحيح — ملخص مكتوب وتاريخ تالٍ يمنعان الالتباس لاحقاً.' },
      { en: 'Rushing goodbye signals the family concerns matter little.', ar: 'الوداع المتعجل يشير أن اهتمامات الأسرة قليلة الأهمية.' },
      { en: 'Relying on memory shifts responsibility onto an already burdened family.', ar: 'الاعتماد على الذاكرة ينقل المسؤولية إلى أسرة مثقلة أصلاً.' },
    ],
  },
  'q-L13-011-09': {
    vignette: { en: 'The fridge is empty and money runs out this week.', ar: 'الثلاجة فارغة والمال ينفد هذا الأسبوع.' },
    optionRationales: [
      { en: 'Diet advice is meaningless when there is no food.', ar: 'نصيحة الغذاء بلا معنى عندما لا يوجد طعام.' },
      { en: 'Correct — urgent food and social support referral addresses immediate need.', ar: 'صحيح — إحالة عاجلة للغذاء والدعم الاجتماعي تعالج الحاجة الفورية.' },
      { en: 'Eating less worsens nutrition and ignores the material cause.', ar: 'الأكل الأقل يفاقم التغذية ويتجاهل السبب المادي.' },
      { en: 'Waiting months leaves hunger and health risks unaddressed meanwhile.', ar: 'الانتظار شهوراً يترك الجوع والمخاطر الصحية دون معالجة.' },
    ],
  },
  'q-L13-011-10': {
    vignette: { en: 'A patient insists every tablet is taken exactly as prescribed.', ar: 'يصر مريض أن كل قرص يؤخذ كما وُصف تماماً.' },
    optionRationales: [
      { en: 'One clinic question invites socially desirable answers, not evidence.', ar: 'سؤال عيادة واحد يدعو إجابات مرغوبة اجتماعياً لا دليلاً.' },
      { en: 'Correct — inspecting supplies and daily routine gives concrete adherence evidence.', ar: 'صحيح — فحص الإمدادات والروتين اليومي يعطي دليل التزام ملموساً.' },
      { en: 'Prescription records show supply, not whether tablets were swallowed.', ar: 'سجلات الوصفات تظهر الإمداد لا ابتلاع الأقراص فعلاً.' },
      { en: 'Family reports help but may share the same blind spots.', ar: 'تقارير الأسرة تساعد لكنها قد تشارك نقاط العمى نفسها.' },
    ],
  },
  'q-L13-011-11': {
    vignette: { en: 'A man wants his daughter absent during personal care discussion.', ar: 'يريد رجل غياب ابنته أثناء مناقشة الرعاية الشخصية.' },
    optionRationales: [
      { en: 'Staff convenience overriding choice erodes consent and dignity.', ar: 'تجاوز راحة الطاقم للاختيار يقوض الموافقة والكرامة.' },
      { en: 'Correct — agreeing time, purpose and attendees protects autonomy at home.', ar: 'صحيح — الاتفاق على الوقت والغرض والحاضرين يحمي الاستقلالية بالمنزل.' },
      { en: 'Relatives answering silences the person whose home it is.', ar: 'إجابة الأقارب تُسكت الشخص صاحب المنزل نفسه.' },
      { en: 'Goals set without asking rarely match what person values.', ar: 'أهداف توضع دون سؤال نادراً ما تطابق قيم الشخص.' },
    ],
  },
  'q-L13-011-12': {
    vignette: { en: 'A promised referral surfaces two weeks late, still unsent.', ar: 'تظهر إحالة موعودة متأخرة أسبوعين وما زالت غير مرسلة.' },
    optionRationales: [
      { en: 'Silence lets harm continue and trust erode when discovered.', ar: 'الصمت يترك الضرر يستمر والثقة تتآكل عند الاكتشاف.' },
      { en: 'Correct — acknowledge, send and confirm referral, then document honestly.', ar: 'صحيح — اعترف وأرسل الإحالة وأكدها ثم وثّق بصدق.' },
      { en: 'Blaming colleagues looks evasive and solves nothing for patient.', ar: 'لوم الزملاء يبدو تهرباً ولا يحل شيئاً للمريض.' },
      { en: 'False attendance records corrupt the record and blame patient.', ar: 'سجلات الحضور الزائفة تفسد السجل وتلوم المريض.' },
    ],
  },
  // quiz-NV-L13-012 — School Nursing: Health Promotion for Children and Adolescents
  'q-L13-012-01': {
    vignette: { en: 'A nurse changes canteen policy for a whole school.', ar: 'تغير ممرضة سياسة المقصف لمدرسة بأكملها.' },
    optionRationales: [
      { en: 'Treating sick individuals is only one part of role.', ar: 'علاج الأفراد المرضى جزء واحد فقط من الدور.' },
      { en: 'Correct — policies and environments protect every child, defining population focus.', ar: 'صحيح — السياسات والبيئات تحمي كل طفل معرفة التركيز السكاني.' },
      { en: 'Examination periods are a tiny slice of school health.', ar: 'فترات الامتحانات شريحة ضئيلة من صحة المدرسة.' },
      { en: 'School nurses complement, never replace, family medical care.', ar: 'ممرضات المدرسة يكملن الرعاية الطبية الأسرية ولا يستبدلنها أبداً.' },
    ],
  },
  'q-L13-012-02': {
    vignette: { en: 'A child wheezes during football while staff search for instructions.', ar: 'يصفّر طفل أثناء كرة القدم بينما يبحث الطاقم عن تعليمات.' },
    optionRationales: [
      { en: 'A drawer plan nobody reads cannot guide an emergency.', ar: 'خطة درج لا يقرأها أحد لا توجه طارئاً.' },
      { en: 'Correct — agreed written plans known by staff enable prompt action.', ar: 'صحيح — خطط مكتوبة متفق عليها يعرفها الطاقم تمكن تصرفاً فورياً.' },
      { en: 'Listing medicines without steps leaves staff guessing under pressure.', ar: 'سرد الأدوية دون خطوات يترك الطاقم يخمن تحت الضغط.' },
      { en: 'Admission is too late to discover plan is outdated.', ar: 'الدخول للمستشفى متأخر جداً لاكتشاف قدم الخطة.' },
    ],
  },
  'q-L13-012-03': {
    vignette: { en: 'Staff hesitate over a trainer device during a drill.', ar: 'يتردد الطاقم أمام جهاز تدريب أثناء تمرين.' },
    optionRationales: [
      { en: 'Paperwork records training; practice is what builds usable skill.', ar: 'الأوراق تسجل التدريب والممارسة تبني مهارة قابلة للاستخدام.' },
      { en: 'Correct — rehearsed hands act faster and correctly during real anaphylaxis.', ar: 'صحيح — الأيدي المتدربة تتصرف أسرع وبصحة أثناء التأق الحقيقي.' },
      { en: 'Trainer cost is irrelevant beside confident emergency response.', ar: 'تكلفة جهاز التدريب غير مهمة بجانب استجابة طارئة واثقة.' },
      { en: 'Practice supports staff; it does not replace nurse expertise.', ar: 'الممارسة تدعم الطاقم ولا تستبدل خبرة الممرضة.' },
    ],
  },
  'q-L13-012-04': {
    vignette: { en: 'Spots appear on a child whose teacher is pregnant.', ar: 'تظهر بقع على طفل معلمته حامل.' },
    optionRationales: [
      { en: 'Many harmless rashes need no exclusion from school.', ar: 'طفح كثير غير ضار لا يحتاج استبعاداً من المدرسة.' },
      { en: 'Correct — chickenpox spreads readily and endangers some vulnerable contacts.', ar: 'صحيح — جدري الماء ينتشر بسهولة ويعرض بعض المخالطين الضعفاء للخطر.' },
      { en: 'Concentration difficulty is not the infection control reason.', ar: 'صعوبة التركيز ليست سبب مكافحة العدوى.' },
      { en: 'Reporting duties do not themselves justify excluding child.', ar: 'واجبات الإبلاغ لا تبرر بذاتها استبعاد الطفل.' },
    ],
  },
  'q-L13-012-05': {
    vignette: { en: 'Records reveal several children missing scheduled vaccine doses.', ar: 'تكشف السجلات أطفالاً عدة فاتتهم جرعات لقاح مجدولة.' },
    optionRationales: [
      { en: 'Posters raise awareness but identify no individual missing doses.', ar: 'الملصقات ترفع الوعي لكنها لا تحدد جرعات فردية فائتة.' },
      { en: 'Correct — yearly record review finds and follows up missed doses.', ar: 'صحيح — مراجعة السجلات سنوياً تجد الجرعات الفائتة وتتابعها.' },
      { en: 'New students only misses gaps among existing pupils.', ar: 'الطلاب الجدد فقط يفوت فجوات بين التلاميذ الحاليين.' },
      { en: 'Waiting for parents leaves unprotected children unnoticed longer.', ar: 'انتظار الوالدين يترك أطفالاً غير محميين دون ملاحظة أطول.' },
    ],
  },
  'q-L13-012-06': {
    vignette: { en: 'A teenager shows bruises and begs for total secrecy.', ar: 'تُظهر مراهقة كدمات وتتوسل سرية تامة.' },
    optionRationales: [
      { en: 'Promising secrecy is dishonest and leaves child unprotected.', ar: 'الوعد بالسرية غير صادق ويترك الطفلة دون حماية.' },
      { en: 'Correct — listen, record objectively and trigger safeguarding procedure immediately.', ar: 'صحيح — استمع وسجل بموضوعية وفعّل إجراء الحماية فوراً.' },
      { en: 'Confronting parents may increase danger and destroy evidence.', ar: 'مواجهة الوالدين قد تزيد الخطر وتدمر الأدلة.' },
      { en: 'Waiting risks further harm before anyone intervenes protectively.', ar: 'الانتظار يخاطر بمزيد أذى قبل تدخل حمائي.' },
    ],
  },
  'q-L13-012-07': {
    vignette: { en: 'Parents pressure school over a mildly unwell child.', ar: 'يضغط والدون على المدرسة بشأن طفل متوعك قليلاً.' },
    optionRationales: [
      { en: 'A runny nose alone rarely warrants exclusion anywhere.', ar: 'سيلان الأنف وحده نادراً ما يستوجب الاستبعاد.' },
      { en: 'Correct — national condition lists and periods ensure consistent decisions.', ar: 'صحيح — قوائم الحالات والفترات الوطنية تضمن قرارات متسقة.' },
      { en: 'Well siblings usually attend unless guidance says otherwise.', ar: 'الأشقاء الأصحاء يحضرون عادة ما لم تقل الإرشادات غير ذلك.' },
      { en: 'Never excluding spreads infections that guidance would contain.', ar: 'عدم الاستبعاد أبداً ينشر عدوى كانت الإرشادات ستحتويها.' },
    ],
  },
  'q-L13-012-08': {
    vignette: { en: 'A hungry child repeatedly takes classmates lunch food.', ar: 'طفل جائع يأخذ طعام غداء زملائه مراراً.' },
    optionRationales: [
      { en: 'Punishing hunger hides its cause and shames child.', ar: 'معاقبة الجوع تخفي سببه وتخجل الطفل.' },
      { en: 'Correct — assess food insecurity and safeguarding, then link support.', ar: 'صحيح — قيّم انعدام الأمن الغذائي والحماية ثم اربط الدعم.' },
      { en: 'Class sharing is unreliable and singles child out publicly.', ar: 'مشاركة الفصل غير موثوقة وتميز الطفل علناً.' },
      { en: 'Waiting leaves hunger and possible neglect unaddressed meanwhile.', ar: 'الانتظار يترك الجوع وإهمالاً محتملاً دون معالجة.' },
    ],
  },
  'q-L13-012-09': {
    vignette: { en: 'An adolescent asks whether parents will hear everything.', ar: 'يسأل مراهق هل سيسمع الوالدان كل شيء.' },
    optionRationales: [
      { en: 'Automatic parental reporting deters adolescents seeking help early.', ar: 'الإبلاغ التلقائي للوالدين يردع المراهقين عن طلب المساعدة مبكراً.' },
      { en: 'Correct — private time with explained confidentiality limits builds trust.', ar: 'صحيح — وقت خاص مع شرح حدود السرية يبني الثقة.' },
      { en: 'Shared class files expose sensitive disclosures to many eyes.', ar: 'ملفات الفصل المشتركة تعرض إفصاحات حساسة لعيون كثيرة.' },
      { en: 'Requiring parents blocks confidential access adolescents may need.', ar: 'اشتراط الوالدين يمنع وصولاً سرياً قد يحتاجه المراهقون.' },
    ],
  },
  'q-L13-012-10': {
    vignette: { en: 'Most playground fractures happen at one climbing frame.', ar: 'معظم كسور الملعب تحدث عند إطار تسلق واحد.' },
    optionRationales: [
      { en: 'Banning play briefly changes nothing when play resumes.', ar: 'حظر اللعب مؤقتاً لا يغير شيئاً عند استئنافه.' },
      { en: 'Correct — analysing patterns targets supervision, surfaces or rules effectively.', ar: 'صحيح — تحليل الأنماط يستهدف الإشراف أو الأسطح أو القواعد بفعالية.' },
      { en: 'Faster treatment helps injured children but prevents none.', ar: 'العلاج الأسرع يساعد المصابين لكنه لا يمنع إصابة.' },
      { en: 'A letter alone rarely changes the hazardous environment.', ar: 'رسالة وحدها نادراً ما تغير البيئة الخطرة.' },
    ],
  },
  'q-L13-012-11': {
    vignette: { en: 'Three classmates develop identical rashes within one week.', ar: 'يصاب ثلاثة زملاء بطفح متماثل خلال أسبوع واحد.' },
    optionRationales: [
      { en: 'Waiting lets a possible outbreak spread through class.', ar: 'الانتظار يترك تفشياً محتملاً ينتشر في الفصل.' },
      { en: 'Correct — assess cluster, check guidance and notify public health.', ar: 'صحيح — قيّم العنقود وراجع الإرشادات وأبلغ الصحة العامة.' },
      { en: 'Closing school immediately is disproportionate before assessment occurs.', ar: 'إغلاق المدرسة فوراً غير متناسب قبل حدوث التقييم.' },
      { en: 'Dismissing pattern falsely reassures and delays needed action.', ar: 'تجاهل النمط يطمئن زيفاً ويؤخر تصرفاً لازماً.' },
    ],
  },
  'q-L13-012-12': {
    vignette: { en: 'Pupils can recite facts yet behaviour stays unchanged.', ar: 'يستطيع التلاميذ سرد الحقائق لكن السلوك يبقى دون تغيير.' },
    optionRationales: [
      { en: 'Knowledge alone seldom overcomes habits, peers and environment.', ar: 'المعرفة وحدها نادراً ما تتغلب على العادات والأقران والبيئة.' },
      { en: 'Correct — skills practice plus supportive environment converts knowledge into behaviour.', ar: 'صحيح — ممارسة المهارات مع بيئة داعمة تحول المعرفة سلوكاً.' },
      { en: 'Examinations measure recall, not healthier daily choices.', ar: 'الامتحانات تقيس التذكر لا خيارات يومية أصح.' },
      { en: 'Parents reinforce or undermine school messages at home.', ar: 'الوالدان يعززان رسائل المدرسة أو يقوضانها بالمنزل.' },
    ],
  },
  // quiz-NV-L13-013 — Occupational Health Nursing: Workplace Hazards and Prevention
  'q-L13-013-01': {
    vignette: { en: 'A factory nurse redesigns workstations before injuries occur.', ar: 'تعيد ممرضة مصنع تصميم محطات العمل قبل حدوث الإصابات.' },
    optionRationales: [
      { en: 'Treating injuries alone misses prevention defining this specialty.', ar: 'علاج الإصابات وحده يفوت الوقاية المعرفة لهذا التخصص.' },
      { en: 'Correct — preventing work harm and supporting fitness define role.', ar: 'صحيح — منع أذى العمل ودعم اللياقة يعرفان الدور.' },
      { en: 'Payroll administration belongs to human resources, not nursing.', ar: 'إدارة الرواتب للموارد البشرية لا للتمريض.' },
      { en: 'Emergency care is only one occasional part here.', ar: 'الرعاية الطارئة جزء عرضي واحد فقط هنا.' },
    ],
  },
  'q-L13-013-02': {
    vignette: { en: 'A toxic solvent could be replaced by safer material.', ar: 'يمكن استبدال مذيب سام بمادة أكثر أماناً.' },
    optionRationales: [
      { en: 'Protective equipment depends on behaviour and fit every time.', ar: 'معدات الوقاية تعتمد على السلوك والملاءمة كل مرة.' },
      { en: 'Correct — eliminating or substituting hazard removes risk at source.', ar: 'صحيح — إزالة الخطر أو استبداله يزيل الخطر من المصدر.' },
      { en: 'Training helps but cannot make hazard disappear itself.', ar: 'التدريب يساعد لكنه لا يجعل الخطر يختفي بنفسه.' },
      { en: 'Signs warn people yet leave exposure fully present.', ar: 'اللافتات تحذر الناس وتترك التعرض حاضراً تماماً.' },
    ],
  },
  'q-L13-013-03': {
    vignette: { en: 'Tired night staff keep removing uncomfortable respirator masks.', ar: 'طاقم ليلي متعب يواصل خلع أقنعة تنفس غير مريحة.' },
    optionRationales: [
      { en: 'Cost rarely explains its lowest place in hierarchy.', ar: 'التكلفة نادراً ما تفسر مكانه الأدنى في التسلسل.' },
      { en: 'Correct — protective equipment fails whenever use lapses under pressure.', ar: 'صحيح — معدات الوقاية تفشل متى تراجع الاستخدام تحت الضغط.' },
      { en: 'Discomfort contributes, but reliability is the core issue.', ar: 'عدم الراحة يساهم لكن الموثوقية هي القضية الجوهرية.' },
      { en: 'Legality varies; dependence on behaviour is universal weakness.', ar: 'القانونية تختلف والاعتماد على السلوك ضعف شامل.' },
    ],
  },
  'q-L13-013-04': {
    vignette: { en: 'Yearly hearing tests show gradual threshold shifts in workers.', ar: 'تظهر اختبارات سمع سنوية تحولات عتبة تدريجية لدى العمال.' },
    optionRationales: [
      { en: 'Serial testing continues beyond any pre-employment baseline check.', ar: 'الاختبار المتسلسل يستمر بعد أي فحص أساسي قبل التوظيف.' },
      { en: 'Correct — surveillance audiometry detects early hearing loss before symptoms.', ar: 'صحيح — قياس السمع للمراقبة يكشف فقدان سمع مبكراً قبل الأعراض.' },
      { en: 'Testing detects loss; it does not treat deafness.', ar: 'الاختبار يكشف الفقدان ولا يعالج الصمم.' },
      { en: 'Noise meters measure workplace sound, not worker hearing.', ar: 'مقاييس الضوضاء تقيس صوت مكان العمل لا سمع العامل.' },
    ],
  },
  'q-L13-013-05': {
    vignette: { en: 'Receptionists face daily abuse with no managerial backing.', ar: 'يواجه موظفو الاستقبال إساءة يومية دون دعم إداري.' },
    optionRationales: [
      { en: 'Loud noise is a physical hazard to hearing.', ar: 'الضوضاء العالية خطر فيزيائي على السمع.' },
      { en: 'Correct — unsupported repeated abuse is a psychosocial workplace hazard.', ar: 'صحيح — الإساءة المتكررة دون دعم خطر نفسي اجتماعي بالعمل.' },
      { en: 'Solvent vapour is a chemical exposure hazard instead.', ar: 'بخار المذيب خطر تعرض كيميائي بدلاً من ذلك.' },
      { en: 'Manual lifting is an ergonomic musculoskeletal hazard instead.', ar: 'الرفع اليدوي خطر عضلي هيكلي مريح بدلاً من ذلك.' },
    ],
  },
  'q-L13-013-06': {
    vignette: { en: 'Ventilation is broken, so masks are handed out instead.', ar: 'التهوية معطلة فتوزع الأقنعة بدلاً من ذلك.' },
    optionRationales: [
      { en: 'Masks are weakest control, not most reliable one.', ar: 'الأقنعة أضعف ضابط لا الأكثر موثوقية.' },
      { en: 'Correct — substitution or ventilation should precede relying on masks.', ar: 'صحيح — الاستبدال أو التهوية يجب أن يسبقا الاعتماد على الأقنعة.' },
      { en: 'More training cannot compensate for uncontrolled solvent vapour.', ar: 'تدريب أكثر لا يعوض بخار مذيب غير مضبوط.' },
      { en: 'Ignoring exposure leaves workers inhaling harmful vapour daily.', ar: 'تجاهل التعرض يترك العمال يستنشقون بخاراً ضاراً يومياً.' },
    ],
  },
  'q-L13-013-07': {
    vignette: { en: 'A retired worker develops disease decades after exposure ended.', ar: 'يصاب عامل متقاعد بمرض بعد عقود من انتهاء التعرض.' },
    optionRationales: [
      { en: 'Many occupational diseases have very long latency periods.', ar: 'أمراض مهنية كثيرة لها فترات كمون طويلة جداً.' },
      { en: 'Correct — old exposure records prove work link years later.', ar: 'صحيح — سجلات التعرض القديمة تثبت صلة العمل بعد سنوات.' },
      { en: 'Compensation claims often depend precisely on such records.', ar: 'مطالبات التعويض تعتمد غالباً على هذه السجلات بالذات.' },
      { en: 'Several occupational diseases cause irreversible permanent damage.', ar: 'أمراض مهنية عدة تسبب ضرراً دائماً لا رجعة فيه.' },
    ],
  },
  'q-L13-013-08': {
    vignette: { en: 'A warehouse worker fears returning after back injury.', ar: 'يخشى عامل مستودع العودة بعد إصابة ظهر.' },
    optionRationales: [
      { en: 'Waiting for zero pain prolongs absence and deconditioning.', ar: 'انتظار انعدام الألم يطيل الغياب وفقدان اللياقة.' },
      { en: 'Correct — graded modified duties restore function while protecting healing.', ar: 'صحيح — مهام معدلة متدرجة تستعيد الوظيفة مع حماية الشفاء.' },
      { en: 'Full duties immediately risk reinjury and setback badly.', ar: 'المهام الكاملة فوراً تخاطر بإعادة إصابة وانتكاس شديد.' },
      { en: 'Early retirement wastes recovery potential and worker livelihood.', ar: 'التقاعد المبكر يهدر إمكانية التعافي ومعيشة العامل.' },
    ],
  },
  'q-L13-013-09': {
    vignette: { en: 'A manager demands to know exactly what is wrong.', ar: 'يطالب مدير بمعرفة ما الخطأ بالضبط.' },
    optionRationales: [
      { en: 'Full diagnosis disclosure breaches worker medical confidentiality unnecessarily.', ar: 'كشف التشخيص الكامل ينتهك سرية العامل الطبية دون ضرورة.' },
      { en: 'Correct — functional restrictions let manager plan safely without diagnosis.', ar: 'صحيح — القيود الوظيفية تتيح للمدير التخطيط بأمان دون تشخيص.' },
      { en: 'Refusing all contact leaves unsafe duties unplanned entirely.', ar: 'رفض كل تواصل يترك مهام غير آمنة دون تخطيط تماماً.' },
      { en: 'Pressuring worker to broadcast details violates privacy rights.', ar: 'ضغط العامل لإذاعة التفاصيل ينتهك حقوق الخصوصية.' },
    ],
  },
  'q-L13-013-10': {
    vignette: { en: 'Night emergencies involve rushed injections and sharps disposal.', ar: 'طوارئ الليل تتضمن حقناً متعجلة والتخلص من أدوات حادة.' },
    optionRationales: [
      { en: 'Administrative staff rarely handle used needles during work.', ar: 'الطاقم الإداري نادراً ما يتعامل مع إبر مستعملة بالعمل.' },
      { en: 'Correct — invasive procedures plus fatigue concentrate needlestick risk greatly.', ar: 'صحيح — الإجراءات الغازية مع الإرهاق تركز خطر وخز الإبر كثيراً.' },
      { en: 'Kitchen sharps differ from blood-contaminated needle exposure risk.', ar: 'أدوات المطبخ الحادة تختلف عن خطر إبر ملوثة بالدم.' },
      { en: 'Security work seldom involves clinical sharps handling routinely.', ar: 'عمل الأمن نادراً ما يتضمن مناولة أدوات سريرية حادة روتينياً.' },
    ],
  },
  'q-L13-013-11': {
    vignette: { en: 'A nurse feels a used needle prick her thumb.', ar: 'تشعر ممرضة بإبرة مستعملة توخز إبهامها.' },
    optionRationales: [
      { en: 'Forms matter later; immediate washing and assessment come first.', ar: 'النماذج مهمة لاحقاً والغسل والتقييم الفوريان أولاً.' },
      { en: 'Correct — wash promptly and report for urgent post-exposure assessment.', ar: 'صحيح — اغسل فوراً وأبلغ لتقييم عاجل بعد التعرض.' },
      { en: 'Waiting for symptoms misses time-critical prophylaxis decision window.', ar: 'انتظار الأعراض يفوت نافذة قرار وقاية حرجة زمنياً.' },
      { en: 'Self-prescribed antibiotics do not address viral exposure risk.', ar: 'مضادات حيوية ذاتية لا تعالج خطر تعرض فيروسي.' },
    ],
  },
  'q-L13-013-12': {
    vignette: { en: 'Hoists exist but are stored far from busy bays.', ar: 'الرافعات موجودة لكنها مخزنة بعيداً عن أجنحة مزدحمة.' },
    optionRationales: [
      { en: 'Technique training alone collapses under time pressure daily.', ar: 'تدريب التقنية وحده ينهار تحت ضغط الوقت يومياً.' },
      { en: 'Correct — accessible equipment plus organised work ensures consistent use.', ar: 'صحيح — معدات متاحة مع عمل منظم تضمن استخداماً متسقاً.' },
      { en: 'Strength hiring discriminates and still leaves unsafe loads.', ar: 'توظيف الأقوياء تمييزي ويترك أحمالاً غير آمنة.' },
      { en: 'Asking help depends on staffing that may not exist.', ar: 'طلب المساعدة يعتمد على طاقم قد لا يوجد.' },
    ],
  },
  // quiz-NV-L13-014 — Vulnerable Populations: Caring for People Experiencing Homelessness
  'q-L13-014-01': {
    vignette: { en: 'A man loses housing, income and clinic access together.', ar: 'يفقد رجل السكن والدخل والوصول للعيادة معاً.' },
    optionRationales: [
      { en: 'Vulnerability shifts when conditions change; it is not fixed.', ar: 'الهشاشة تتغير بتغير الظروف وليست ثابتة.' },
      { en: 'Correct — social and economic conditions produce vulnerability services can reduce.', ar: 'صحيح — الظروف الاجتماعية والاقتصادية تنتج هشاشة تستطيع الخدمات تقليلها.' },
      { en: 'Choice is constrained by poverty, discrimination and housing loss.', ar: 'الاختيار مقيد بالفقر والتمييز وفقدان السكن.' },
      { en: 'Genetics cannot explain access barriers or exposure patterns.', ar: 'الوراثة لا تفسر حواجز الوصول أو أنماط التعرض.' },
    ],
  },
  'q-L13-014-02': {
    vignette: { en: 'A crowded shelter reports a persistent coughing resident nightly.', ar: 'يبلغ ملجأ مزدحم عن مقيم يسعل باستمرار ليلاً.' },
    optionRationales: [
      { en: 'Correct — crowding and poor ventilation favour tuberculosis transmission in shelters.', ar: 'صحيح — الازدحام وسوء التهوية يفضلان انتقال السل في الملاجئ.' },
      { en: 'Type 1 diabetes is autoimmune, not shelter-acquired infection.', ar: 'سكري النوع الأول مناعي ذاتي لا عدوى مكتسبة بالملجأ.' },
      { en: 'Haemophilia is inherited, unrelated to crowded sleeping conditions.', ar: 'الهيموفيليا وراثية لا علاقة لها بظروف نوم مزدحمة.' },
      { en: 'Colour blindness is genetic and not transmitted between residents.', ar: 'عمى الألوان وراثي ولا ينتقل بين المقيمين.' },
    ],
  },
  'q-L13-014-03': {
    vignette: { en: 'A swollen foul foot needs care; no address exists.', ar: 'قدم متورمة كريهة تحتاج رعاية ولا عنوان موجوداً.' },
    optionRationales: [
      { en: 'Refusing care lets foot infection deepen toward bone.', ar: 'رفض الرعاية يترك عدوى القدم تتعمق نحو العظم.' },
      { en: 'Correct — treat now and record a findable contact location instead.', ar: 'صحيح — عالج الآن وسجل موقع تواصل يمكن الوصول إليه بدلاً.' },
      { en: 'Antibiotics alone without assessment miss abscess or ischaemia.', ar: 'مضادات حيوية وحدها دون تقييم تفوت خراجاً أو نقص تروية.' },
      { en: 'Referring away delays urgent foot assessment and treatment.', ar: 'الإحالة بعيداً تؤخر تقييم القدم العاجل وعلاجها.' },
    ],
  },
  'q-L13-014-04': {
    vignette: { en: 'A woman expects every promised appointment to vanish again.', ar: 'تتوقع امرأة اختفاء كل موعد موعود مجدداً.' },
    optionRationales: [
      { en: 'Changing staff forces retelling and prevents relationship forming.', ar: 'تغيير الطاقم يفرض إعادة السرد ويمنع تشكل علاقة.' },
      { en: 'Correct — same nurse, place, time and kept promises rebuild trust.', ar: 'صحيح — الممرضة والمكان والوقت أنفسهم والوعود المحفوظة تعيد بناء الثقة.' },
      { en: 'Long questionnaires first feel interrogating before help offered.', ar: 'استبيانات طويلة أولاً تبدو استجواباً قبل عرض المساعدة.' },
      { en: 'Sobriety conditions exclude people needing care most urgently.', ar: 'شروط الإقلاع تستبعد المحتاجين رعاية بأشد إلحاح.' },
    ],
  },
  'q-L13-014-05': {
    vignette: { en: 'A man still drinking receives keys to stable housing.', ar: 'رجل ما زال يشرب يتسلم مفاتيح سكن مستقر.' },
    optionRationales: [
      { en: 'Requiring sobriety first is the opposite model entirely.', ar: 'اشتراط الإقلاع أولاً هو النموذج المعاكس تماماً.' },
      { en: 'Correct — stable housing first makes treatment engagement realistically possible.', ar: 'صحيح — السكن المستقر أولاً يجعل الانخراط بالعلاج ممكناً واقعياً.' },
      { en: 'Employment conditions exclude many people with greatest need.', ar: 'شروط التوظيف تستبعد كثيرين ذوي الحاجة الأعظم.' },
      { en: 'Temporary shelter without tenancy lacks stability housing first provides.', ar: 'ملجأ مؤقت دون إيجار يفتقد استقرار السكن أولاً.' },
    ],
  },
  'q-L13-014-06': {
    vignette: { en: 'A small blister worsens because walking never stops.', ar: 'بثرة صغيرة تسوء لأن المشي لا يتوقف أبداً.' },
    optionRationales: [
      { en: 'Shoe size is incidental beside infection risk present.', ar: 'مقاس الحذاء عرضي بجانب خطر العدوى الحاضر.' },
      { en: 'Correct — no rest or clean socks turns minor injuries serious.', ar: 'صحيح — غياب الراحة والجوارب النظيفة يحول إصابات بسيطة خطيرة.' },
      { en: 'No law makes outreach foot checks the priority.', ar: 'لا قانون يجعل فحص القدم الميداني الأولوية.' },
      { en: 'Circulation matters, but infection progression drives urgency here.', ar: 'الدورة الدموية مهمة لكن تقدم العدوى يقود الإلحاح هنا.' },
    ],
  },
  'q-L13-014-07': {
    vignette: { en: 'Outreach meets a man sleeping rough for first time.', ar: 'يقابل فريق ميداني رجلاً ينام بالعراء أول مرة.' },
    optionRationales: [
      { en: 'Insurance questions feel bureaucratic before immediate needs addressed.', ar: 'أسئلة التأمين تبدو بيروقراطية قبل معالجة حاجات فورية.' },
      { en: 'Correct — tonight sleeping place and greatest need guide help.', ar: 'صحيح — مكان نوم الليلة والحاجة الأعظم يوجهان المساعدة.' },
      { en: 'Asking home address ignores his current homelessness reality.', ar: 'سؤال عنوان المنزل يتجاهل واقع تشرده الحالي.' },
      { en: 'Family doctor details matter less than tonight safety.', ar: 'تفاصيل طبيب الأسرة أقل أهمية من سلامة الليلة.' },
    ],
  },
  'q-L13-014-08': {
    vignette: { en: 'An infected wound needs dressing despite ongoing drinking.', ar: 'جرح مصاب يحتاج تضميداً رغم الشرب المستمر.' },
    optionRationales: [
      { en: 'Refusal punishes dependence and risks worsening wound infection.', ar: 'الرفض يعاقب الاعتماد ويخاطر بتفاقم عدوى الجرح.' },
      { en: 'Correct — dress now; offer addiction support without conditionality attached.', ar: 'صحيح — ضمّد الآن واعرض دعم الإدمان دون شرطية.' },
      { en: 'Contracts as gatekeeping delay straightforward necessary wound care.', ar: 'العقود كبوابة تؤخر رعاية جرح ضرورية مباشرة.' },
      { en: 'A leaflet cannot clean or protect infected wound.', ar: 'نشرة لا تستطيع تنظيف جرح مصاب أو حمايته.' },
    ],
  },
  'q-L13-014-09': {
    vignette: { en: 'Treatable infections keep killing people sleeping rough young.', ar: 'عدوى قابلة للعلاج تواصل قتل النائمين بالعراء شباباً.' },
    optionRationales: [
      { en: 'Mortality is markedly higher, not equal to population.', ar: 'الوفيات أعلى بكثير لا مساوية للسكان.' },
      { en: 'Correct — life expectancy falls by decades from treatable causes.', ar: 'صحيح — العمر المتوقع ينخفض عقوداً لأسباب قابلة للعلاج.' },
      { en: 'Outdoor living exposes people to cold, violence, infection.', ar: 'العيش بالخارج يعرض الناس للبرد والعنف والعدوى.' },
      { en: 'Mortality studies measure this gap clearly and consistently.', ar: 'دراسات الوفيات تقيس هذه الفجوة بوضوح واتساق.' },
    ],
  },
  'q-L13-014-10': {
    vignette: { en: 'Follow-up fails because nobody knows where man sleeps.', ar: 'تفشل المتابعة لأن لا أحد يعرف أين ينام الرجل.' },
    optionRationales: [
      { en: 'Blank fields and closed files abandon follow-up entirely.', ar: 'حقول فارغة وملفات مغلقة تتخلى عن المتابعة تماماً.' },
      { en: 'Correct — recording findable contact location enables real follow-up.', ar: 'صحيح — تسجيل موقع تواصل قابل للوصول يمكن متابعة حقيقية.' },
      { en: 'Hospital address finds nobody when results arrive later.', ar: 'عنوان المستشفى لا يجد أحداً عند وصول النتائج لاحقاً.' },
      { en: 'False addresses corrupt records and misdirect future care.', ar: 'عناوين زائفة تفسد السجلات وتضلل رعاية مستقبلية.' },
    ],
  },
  'q-L13-014-11': {
    vignette: { en: 'Emergency visits drop when drop-in clinic opens nearby.', ar: 'تنخفض زيارات الطوارئ عند افتتاح عيادة مفتوحة قريبة.' },
    optionRationales: [
      { en: 'Online booking excludes people without phones or documents.', ar: 'الحجز الإلكتروني يستبعد من بلا هواتف أو وثائق.' },
      { en: 'Correct — low-barrier consistent outreach treats problems before crisis.', ar: 'صحيح — وصول ميداني متسق منخفض الحواجز يعالج المشكلات قبل الأزمة.' },
      { en: 'Office hours miss crises arising evenings and weekends.', ar: 'ساعات المكتب تفوت أزمات تنشأ مساء وعطلات.' },
      { en: 'Doctor-only referral adds barrier this group struggles crossing.', ar: 'إحالة الطبيب فقط تضيف حاجزاً تكافح هذه المجموعة عبوره.' },
    ],
  },
  'q-L13-014-12': {
    vignette: { en: 'A plan collapses when shelter place is lost overnight.', ar: 'تنهار خطة عند فقدان مكان الملجأ ليلاً.' },
    optionRationales: [
      { en: 'Unstable circumstances routinely disrupt even well-made plans.', ar: 'ظروف غير مستقرة تعطل روتينياً حتى خططاً محكمة.' },
      { en: 'Correct — short realistic plans revised often sustain engagement.', ar: 'صحيح — خطط قصيرة واقعية تراجع غالباً تحافظ على الانخراط.' },
      { en: 'Many return when services remain welcoming and consistent.', ar: 'كثيرون يعودون عندما تبقى الخدمات مرحبة ومتسقة.' },
      { en: 'Housing, food and trust matter alongside any medication.', ar: 'السكن والغذاء والثقة مهمة بجانب أي دواء.' },
    ],
  },
  // quiz-NV-L13-015 — Refugee and Migrant Health: Access, Trauma and Cultural Safety
  'q-L13-015-01': {
    vignette: { en: 'Two migrants with different statuses ask about clinic rights.', ar: 'مهاجران بوضعين مختلفين يسألان عن حقوق العيادة.' },
    optionRationales: [
      { en: 'Status categories create different entitlements in most systems.', ar: 'فئات الوضع تخلق استحقاقات مختلفة في معظم الأنظمة.' },
      { en: 'Correct — entitlement varies by status and country; emergencies usually covered.', ar: 'صحيح — الاستحقاق يختلف بالوضع والبلد والطوارئ مغطاة عادة.' },
      { en: 'Emergency care commonly remains available without documentation.', ar: 'رعاية الطوارئ تبقى متاحة عادة دون وثائق.' },
      { en: 'Preventive entitlements extend beyond refugees in many systems.', ar: 'استحقاقات وقائية تمتد بعد اللاجئين في أنظمة كثيرة.' },
    ],
  },
  'q-L13-015-02': {
    vignette: { en: 'A newly arrived refugee feels well but needs screening.', ar: 'لاجئ وصل حديثاً يشعر بخير لكنه يحتاج فحصاً.' },
    optionRationales: [
      { en: 'Correct — guidance screening covers tuberculosis, blood-borne viruses and parasites.', ar: 'صحيح — فحص الإرشادات يشمل السل وفيروسات الدم والطفيليات.' },
      { en: 'Influenza alone misses silent chronic infections needing treatment.', ar: 'الإنفلونزا وحدها تفوت عدوى مزمنة صامتة تحتاج علاجاً.' },
      { en: 'Sexual infections are only part of recommended screening.', ar: 'العدوى الجنسية جزء فقط من الفحص الموصى به.' },
      { en: 'Many screened infections are asymptomatic yet transmissible, treatable.', ar: 'عدوى مفحوصة كثيرة بلا أعراض لكنها معدية وقابلة للعلاج.' },
    ],
  },
  'q-L13-015-03': {
    vignette: { en: 'A child is asked to interpret mother gynaecology symptoms.', ar: 'يُطلب من طفل ترجمة أعراض نسائية لأمه.' },
    optionRationales: [
      { en: 'Children must never interpret sensitive clinical information.', ar: 'يجب ألا يترجم الأطفال معلومات سريرية حساسة أبداً.' },
      { en: 'Correct — trained interpreters and direct address preserve accuracy, dignity.', ar: 'صحيح — مترجمون مدربون ومخاطبة مباشرة يحفظان الدقة والكرامة.' },
      { en: 'Neighbours risk errors, embarrassment and confidentiality breaches.', ar: 'الجيران يخاطرون بأخطاء وإحراج وانتهاكات سرية.' },
      { en: 'Third-person talk excludes patient from her own consultation.', ar: 'كلام الغائب يستبعد المريضة من استشارتها نفسها.' },
    ],
  },
  'q-L13-015-04': {
    vignette: { en: 'Closing examination door triggers visible panic in patient.', ar: 'إغلاق باب الفحص يثير ذعراً واضحاً لدى مريضة.' },
    optionRationales: [
      { en: 'Policy insistence ignores trauma response unfolding right now.', ar: 'إصرار السياسة يتجاهل استجابة صدمة تتكشف الآن.' },
      { en: 'Correct — explanation plus chaperone or door alternatives restore control.', ar: 'صحيح — شرح مع مرافقة أو بدائل باب يستعيد السيطرة.' },
      { en: 'Continuing silently may retraumatise and destroy trust completely.', ar: 'الاستمرار صامتاً قد يعيد الصدمة ويدمر الثقة تماماً.' },
      { en: 'Permanent cancellation abandons needed examination without exploring options.', ar: 'إلغاء دائم يتخلى عن فحص لازم دون استكشاف خيارات.' },
    ],
  },
  'q-L13-015-05': {
    vignette: { en: 'Registration desk demands residency papers before booking appointment.', ar: 'مكتب التسجيل يطالب أوراق إقامة قبل حجز موعد.' },
    optionRationales: [
      { en: 'Language is practical barrier solved by interpreter services.', ar: 'اللغة حاجز عملي تحله خدمات الترجمة.' },
      { en: 'Correct — document requirements are rules needing policy solutions.', ar: 'صحيح — متطلبات الوثائق قواعد تحتاج حلول سياسات.' },
      { en: 'Distance is practical, addressed by transport or outreach.', ar: 'المسافة عملية تعالج بالنقل أو الوصول الميداني.' },
      { en: 'Working hours clash practically, solved by flexible clinics.', ar: 'ساعات العمل تتعارض عملياً وتحل بعيادات مرنة.' },
    ],
  },
  'q-L13-015-06': {
    vignette: { en: 'A refugee reports headaches, exhaustion and broken sleep nightly.', ar: 'يبلغ لاجئ صداعاً وإنهاكاً ونوماً متقطعاً ليلاً.' },
    optionRationales: [
      { en: 'Psychological language may be unavailable or stigmatised culturally.', ar: 'لغة نفسية قد تكون غير متاحة أو موصومة ثقافياً.' },
      { en: 'Correct — distress commonly presents through physical symptoms first.', ar: 'صحيح — الضيق يظهر عادة عبر أعراض جسدية أولاً.' },
      { en: 'Infection must be excluded, not assumed as explanation.', ar: 'يجب استبعاد العدوى لا افتراضها تفسيراً.' },
      { en: 'Adults show these presentations, not children only.', ar: 'البالغون يظهرون هذه العروض لا الأطفال فقط.' },
    ],
  },
  'q-L13-015-07': {
    vignette: { en: 'A family moves cities for third time this year.', ar: 'تنتقل أسرة مدناً للمرة الثالثة هذا العام.' },
    optionRationales: [
      { en: 'Clinic-held records stay behind when family moves on.', ar: 'سجلات العيادة تبقى خلفاً عند انتقال الأسرة.' },
      { en: 'Correct — portable summary in their language preserves continuity anywhere.', ar: 'صحيح — ملخص محمول بلغتهم يحفظ الاستمرارية في أي مكان.' },
      { en: 'Memory fails under stress and across language barriers.', ar: 'الذاكرة تخفق تحت الضغط وعبر حواجز اللغة.' },
      { en: 'Far appointments assume stability this family lacks currently.', ar: 'مواعيد بعيدة تفترض استقراراً تفتقده هذه الأسرة حالياً.' },
    ],
  },
  'q-L13-015-08': {
    vignette: { en: 'A patient feels judged whenever she attends clinic.', ar: 'تشعر مريضة بالحكم عليها كلما حضرت العيادة.' },
    optionRationales: [
      { en: 'Greetings alone cannot dismantle discrimination or power imbalance.', ar: 'تحيات وحدها لا تفكك تمييزاً أو اختلال قوة.' },
      { en: 'Correct — recipient experience of respect defines cultural safety.', ar: 'صحيح — تجربة المتلقي للاحترام تعرف السلامة الثقافية.' },
      { en: 'Identical treatment ignores differing needs, languages and beliefs.', ar: 'معاملة متماثلة تتجاهل حاجات ولغات ومعتقدات مختلفة.' },
      { en: 'Demanding patient adaptation shifts burden onto less powerful.', ar: 'مطالبة المريضة بالتكيف تنقل العبء للأقل قوة.' },
    ],
  },
  'q-L13-015-09': {
    vignette: { en: 'A man whispers fear of immigration authorities finding him.', ar: 'يهمس رجل خوفاً من عثور سلطات الهجرة عليه.' },
    optionRationales: [
      { en: 'Avoiding topic leaves fear blocking care entirely unaddressed.', ar: 'تجنب الموضوع يترك خوفاً يحجب الرعاية دون معالجة.' },
      { en: 'Correct — clear explanation of sharing and confidentiality limits reassures honestly.', ar: 'صحيح — شرح واضح للمشاركة وحدود السرية يطمئن بصدق.' },
      { en: 'Total secrecy promises may break under legal duties.', ar: 'وعود سرية تامة قد تنكسر أمام واجبات قانونية.' },
      { en: 'Refusing treatment punishes fear and worsens health.', ar: 'رفض العلاج يعاقب الخوف ويفاقم الصحة.' },
    ],
  },
  'q-L13-015-10': {
    vignette: { en: 'A newly arrived child has tooth pain, missing vaccines.', ar: 'طفل وصل حديثاً لديه ألم أسنان ولقاحات فائتة.' },
    optionRationales: [
      { en: 'Correct — interrupted schedules leave immunisation and dental needs missed.', ar: 'صحيح — جداول منقطعة تترك حاجات تحصين وأسنان فائتة.' },
      { en: 'Colour vision rarely tops urgent newcomer health needs.', ar: 'رؤية الألوان نادراً ما تتصدر حاجات وافد عاجلة.' },
      { en: 'Height is measured routinely within broader assessment.', ar: 'الطول يقاس روتينياً ضمن تقييم أوسع.' },
      { en: 'High-tone hearing alone misses commoner preventable problems.', ar: 'سمع النغمات العالية وحده يفوت مشكلات وقائية أشيع.' },
    ],
  },
  'q-L13-015-11': {
    vignette: { en: 'Relatives keep summarising instead of translating patient words.', ar: 'الأقارب يواصلون التلخيص بدل ترجمة كلمات المريض.' },
    optionRationales: [
      { en: 'Relatives filter, err and breach confidentiality too often.', ar: 'الأقارب يرشحون ويخطئون وينتهكون السرية كثيراً جداً.' },
      { en: 'Correct — trained interpreters at every contact reliably bridge language.', ar: 'صحيح — مترجمون مدربون في كل تواصل يجسرون اللغة بموثوقية.' },
      { en: 'Local-language leaflets are unreadable to those needing help.', ar: 'نشرات بلغة محلية غير مقروءة لمن يحتاجون مساعدة.' },
      { en: 'Volume and speed never create shared language understanding.', ar: 'الصوت والسرعة لا يخلقان فهم لغة مشتركة أبداً.' },
    ],
  },
  'q-L13-015-12': {
    vignette: { en: 'An undocumented woman fears registering for antenatal care.', ar: 'امرأة دون وثائق تخشى التسجيل لرعاية الحمل.' },
    optionRationales: [
      { en: 'Sending her away risks unmonitored pregnancy complications developing.', ar: 'إبعادها يخاطر بمضاعفات حمل غير مراقبة تتطور.' },
      { en: 'Correct — check document-free care and link registration advice services.', ar: 'صحيح — تحقق من رعاية دون وثائق واربط خدمات مشورة التسجيل.' },
      { en: 'False identity creates clinical and legal harm later.', ar: 'هوية زائفة تخلق أذى سريرياً وقانونياً لاحقاً.' },
      { en: 'Advising departure abandons her and solves nothing.', ar: 'نصح المغادرة يتخلى عنها ولا يحل شيئاً.' },
    ],
  },
};
