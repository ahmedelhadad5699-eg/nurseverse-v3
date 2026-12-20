/**
 * Phase 135 question depth, batch 135 — quiz-NV-L05-021 (Applying Heat and Cold Therapy — Practice Questions), quiz-NV-L05-022 (Wound Assessment and Classification — Practice Questions), quiz-NV-L05-023 (Performing a Sterile Dressing Change — Practice Questions), quiz-NV-L05-024 (Suture and Staple Care and Removal — Practice Questions), quiz-NV-L05-025 (Collecting a Urine Specimen — Practice Questions), quiz-NV-L05-026 (Collecting Stool and Sputum Specimens — Practice Questions).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH135_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L05-021 — Applying Heat and Cold Therapy — Practice Questions
  'q-L05-021-01': {
    vignette: { en: 'Footballer twists ankle this morning and swelling rises quickly.', ar: 'لاعب كرة يلوي كاحله هذا الصباح والتورم يرتفع بسرعة واضحة.' },
    optionRationales: [
      { en: 'chronic stiff joint usually benefits from heat increasing flow', ar: 'مفصل متيبس مزمن يستفيد عادة من حرارة تزيد تدفق الدم' },
      { en: 'Correct — fresh swollen injury needs cold limiting swelling and pain', ar: 'صحيح — إصابة حديثة متورمة تحتاج برودة تحد تورم وألم منطقة مصابة' },
      { en: 'healed wound needs no cold application for swelling', ar: 'جرح ملتئم لا يحتاج تطبيق برودة لعلاج تورم غير موجود' },
      { en: 'long-standing muscle tightness relaxes better with applied heat', ar: 'شد عضلي طويل الأمد يسترخي أفضل بحرارة مطبقة على منطقة' },
    ],
  },
  'q-L05-021-02': {
    vignette: { en: 'Older patient has chronic stiff knee without recent injury.', ar: 'مريض مسن لديه ركبة متيبسة مزمنة دون إصابة حديثة بالساق.' },
    optionRationales: [
      { en: 'new sprain needs cold first to limit swelling', ar: 'التواء جديد يحتاج برودة أولا للحد من تورم الأنسجة المصابة' },
      { en: 'bleeding wound heat may increase blood flow and bleeding', ar: 'حرارة جرح نازف قد تزيد تدفق دم ونزيف منطقة جرح' },
      { en: 'Correct — chronic pain and stiffness respond to heat relaxing muscle', ar: 'صحيح — ألم وتيبس مزمنان يستجيبان لحرارة ترخي عضلات منطقة مؤلمة' },
      { en: 'acute inflammation heat can worsen swelling and throbbing', ar: 'التهاب حاد حرارة قد تزيد تورمه وخفقان ألم منطقة ملتهبة' },
    ],
  },
  'q-L05-021-03': {
    vignette: { en: 'Nurse sets timer before applying pack to painful shoulder.', ar: 'ممرضة تضبط مؤقتا قبل وضع كمادة على كتف مؤلم للمريض.' },
    optionRationales: [
      { en: 'longer application adds skin injury without extra therapeutic benefit', ar: 'تطبيق أطول يضيف إصابة جلد دون فائدة علاجية إضافية للمريض' },
      { en: 'two hours risks burn or cold injury to skin', ar: 'ساعتان تخاطران بحرق أو إصابة برودة لجلد مريض حساس' },
      { en: 'patient request alone ignores safe time limit and sensation', ar: 'طلب مريض وحده يتجاهل حد وقت آمن وإحساس جلد منطقة' },
      { en: 'Correct — short timed application with skin checks is usual practice', ar: 'صحيح — تطبيق قصير مؤقت مع فحص جلد ممارسة معتادة وآمنة نسبيا' },
    ],
  },
  'q-L05-021-04': {
    vignette: { en: 'Student reaches pack directly toward patient bare forearm skin.', ar: 'طالب يمد كمادة مباشرة نحو جلد ساعد مريض عار تماما.' },
    optionRationales: [
      { en: 'Correct — barrier always protects skin from burn and cold injury', ar: 'صحيح — حاجز دائما يحمي جلد من حرق وإصابة برودة مباشرة مؤذية' },
      { en: 'heat only rule leaves cold injury risk unaddressed completely', ar: 'قاعدة حرارة فقط تترك خطر إصابة برودة دون معالجة إطلاقا' },
      { en: 'cold only rule leaves thermal burn risk unaddressed completely', ar: 'قاعدة برودة فقط تترك خطر حرق حراري دون معالجة إطلاقا' },
      { en: 'younger skin also burns; age does not remove barrier', ar: 'جلد أصغر يحترق أيضا والعمر لا يلغي حاجة حاجز واق' },
    ],
  },
  'q-L05-021-05': {
    vignette: { en: 'Diabetic patient cannot feel feet due peripheral neuropathy damage.', ar: 'مريض سكري لا يشعر بقدميه بسبب تلف اعتلال أعصاب طرفية.' },
    optionRationales: [
      { en: 'stiff shoulder with sensation may receive supervised heat', ar: 'كتف متيبس مع إحساس قد يتلقى حرارة مراقبة بعناية مناسبة' },
      { en: 'Correct — no foot sensation means burn develops before warning felt', ar: 'صحيح — غياب إحساس قدم يعني حرقا يتطور قبل شعور تحذير بالألم' },
      { en: 'chronic back pain with sensation is typical heat indication', ar: 'ألم ظهر مزمن مع إحساس داع نموذجي لحرارة علاجية مراقبة' },
      { en: 'healed scar alone does not forbid careful heat use', ar: 'ندبة ملتئمة وحدها لا تمنع استخدام حرارة بحذر ومراقبة جلد' },
    ],
  },
  'q-L05-021-06': {
    vignette: { en: 'Patient sprained ankle today and requests hot pack now.', ar: 'مريض التواء كاحله اليوم ويطلب كمادة ساخنة الآن لتخفيف ألم.' },
    optionRationales: [
      { en: 'hot pack now increases swelling in acute ankle injury', ar: 'كمادة ساخنة الآن تزيد تورم إصابة كاحل حادة حديثة الوقوع' },
      { en: 'heat and cold together give neither clear therapeutic effect', ar: 'حرارة وبرودة معا لا تعطيان أثرا علاجيا واضحا للإصابة الحادة' },
      { en: 'Correct — explain cold suits acute swelling and apply with barrier', ar: 'صحيح — اشرح برودة تناسب تورم حاد وضعها مع حاجز واق للجلد' },
      { en: 'refusal without explanation leaves patient uninformed and dissatisfied', ar: 'رفض دون شرح يترك مريض غير مطلع وغير راض عن رعاية' },
    ],
  },
  'q-L05-021-07': {
    vignette: { en: 'Skin blisters under heat pack during supervised therapy session.', ar: 'جلد يتقرح بفقاعات تحت كمادة حرارة أثناء جلسة علاج مراقبة.' },
    optionRationales: [
      { en: 'continuing cooler still injures already burned blistered skin tissue', ar: 'متابعة أبرد ما تزال تؤذي نسيج جلد محروق متقرح فعلا' },
      { en: 'extra cloth continuing heat worsens burn depth and pain', ar: 'قماش إضافي مع متابعة حرارة يزيد عمق حرق وألم مريض' },
      { en: 'covering and checking later delays burn assessment and reporting', ar: 'تغطية وفحص لاحق يؤخران تقييم حرق وإبلاغ فريق رعاية' },
      { en: 'Correct — stop immediately, remove pack, assess burn and report it', ar: 'صحيح — أوقف فورا وأزل كمادة وقيم حرقا وأبلغ عنه للفريق' },
    ],
  },
  'q-L05-021-08': {
    vignette: { en: 'Nurse asks pain rating before pack and after removal.', ar: 'ممرضة تسأل تقييم ألم قبل كمادة وبعد إزالتها عن جلد.' },
    optionRationales: [
      { en: 'Correct — before-and-after scores show whether application actually helped pain', ar: 'صحيح — درجات قبل وبعد تظهر هل ساعد تطبيق ألم مريض فعلا' },
      { en: 'stock control does not need patient pain score records', ar: 'ضبط مخزون لا يحتاج سجلات درجة ألم مريض علاجية إطلاقا' },
      { en: 'pain score never replaces inspecting skin for injury', ar: 'درجة ألم لا تستبدل أبدا فحص جلد بحثا عن إصابة' },
      { en: 'cooperation documentation misses treatment effect on pain itself', ar: 'توثيق تعاون يفوت أثر علاج على ألم مريض نفسه أساسا' },
    ],
  },
  'q-L05-021-09': {
    vignette: { en: 'Patient fingers turn white and painful in cold weather.', ar: 'أصابع مريض تبيض وتؤلم في طقس بارد خارج المستشفى شتاء.' },
    optionRationales: [
      { en: 'sprained wrist is standard cold indication with barrier protection', ar: 'رسغ ملتوي داع قياسي لبرودة مع حماية حاجز جلدي مناسب' },
      { en: 'Correct — Raynaud phenomenon causes exaggerated vasospasm and cold injury', ar: 'صحيح — ظاهرة رينود تسبب تشنج أوعية مبالغا وإصابة برودة بالأصابع الحساسة' },
      { en: 'headache alone does not create special cold-application caution', ar: 'صداع وحده لا يخلق حذرا خاصا بتطبيق برودة علاجية موضعية' },
      { en: 'bruise commonly receives cold to limit swelling early', ar: 'كدمة تتلقى عادة برودة للحد من تورم مبكر بأنسجة مصابة' },
    ],
  },
  'q-L05-021-10': {
    vignette: { en: 'Diabetic foot ulcer patient asks hot bottle for cold feet.', ar: 'مريض قرحة قدم سكرية يطلب قارورة ساخنة لقدمين باردتين ليلا.' },
    optionRationales: [
      { en: 'towel wrapping still risks burn with neuropathy present', ar: 'لف منشفة ما يزال يخاطر بحرق مع اعتلال أعصاب موجود' },
      { en: 'short duration still unsafe where sensation and circulation poor', ar: 'مدة قصيرة ما تزال غير آمنة حيث إحساس ودورة ضعيفان' },
      { en: 'Correct — refuse heat, explain burn risk, offer socks and reviews', ar: 'صحيح — ارفض حرارة واشرح خطر حرق واعرض جوارب ومراجعات مناسبة' },
      { en: 'heat pad carries same burn danger near diabetic ulcer', ar: 'وسادة حرارة تحمل نفس خطر حرق قرب قرحة قدم سكرية' },
    ],
  },
  'q-L05-021-11': {
    vignette: { en: 'Postoperative knee pain returns repeatedly needing ice pack applications.', ar: 'ألم ركبة بعد جراحة يعود مرارا يحتاج كمادات ثلج متكررة اليوم.' },
    optionRationales: [
      { en: 'indefinite repetition without review may hide uncontrolled swelling', ar: 'تكرار لأجل غير مسمى دون مراجعة قد يخفي تورما غير مضبوط' },
      { en: 'night heat may increase postoperative swelling and throbbing pain', ar: 'حرارة ليل قد تزيد تورم ما بعد جراحة وألم خافق بالركبة' },
      { en: 'stopping all cold removes useful adjunct without assessment', ar: 'إيقاف كل برودة يزيل مساعدا مفيدا دون تقييم حالة ركبة' },
      { en: 'Correct — continue safely checking skin, request analgesia and swelling review', ar: 'صحيح — تابع بأمان فاحصا جلدا واطلب مراجعة مسكن وتورم ركبة' },
    ],
  },
  'q-L05-021-12': {
    vignette: { en: 'Older patient thin skin needs pack for painful hand.', ar: 'مريض مسن جلد رقيق يحتاج كمادة ليد مؤلمة متيبسة صباحا.' },
    optionRationales: [
      { en: 'Correct — cloth barrier, timer, frequent skin checks and supervision together', ar: 'صحيح — حاجز قماش ومؤقت وفحص جلد متكرر وإشراف معا لحماية' },
      { en: 'direct skin pack risks injury despite timer being set', ar: 'كمادة جلد مباشرة تخاطر بإصابة رغم ضبط مؤقت علاجي قصير' },
      { en: 'extra blankets trap heat and increase burn risk', ar: 'بطانيات إضافية تحبس حرارة وتزيد خطر حرق جلد رقيق حساس' },
      { en: 'prolonged cold application risks cold injury to thin skin', ar: 'تطبيق برودة مطول يخاطر بإصابة برودة لجلد رقيق لدى مسن' },
    ],
  },
  // quiz-NV-L05-022 — Wound Assessment and Classification — Practice Questions
  'q-L05-022-01': {
    vignette: { en: 'Nurse hands wound description to colleague taking over care.', ar: 'ممرضة تسلم وصف جرح لزميلة تتولى رعاية مريض بعدها مباشرة.' },
    optionRationales: [
      { en: 'dressing colour tells nothing about wound bed condition', ar: 'لون ضمادة لا يخبر شيئا عن حالة قاع جرح مريض' },
      { en: 'patient age alone cannot picture wound for clinician', ar: 'عمر مريض وحده لا يصور جرحا لطبيب أو ممرضة لاحقة' },
      { en: 'Correct — cause, depth and wound bed let clinician picture wound', ar: 'صحيح — سبب وعمق وقاع جرح يمكنان طبيبا تصور جرح بدقة سريرية' },
      { en: 'staple count describes closure, not wound tissue itself', ar: 'عدد دبابيس يصف إغلاقا لا نسيج جرح مريض نفسه أساسا' },
    ],
  },
  'q-L05-022-02': {
    vignette: { en: 'Clinic list includes ulcers, incisions, lacerations and fresh burns.', ar: 'قائمة عيادة تشمل قرحا وشقوقا وتمزقات وحروقا حديثة لمرضى مختلفين.' },
    optionRationales: [
      { en: 'yesterday surgical incision is acute healing wound expected', ar: 'شق جراحي أمس جرح حاد ملتئم متوقع بمسار طبيعي' },
      { en: 'fresh laceration is acute injury, not stalled chronic wound', ar: 'تمزق حديث إصابة حادة ليست جرحا مزمنا متوقف الالتئام' },
      { en: 'burn from today is acute wound needing initial care', ar: 'حرق اليوم جرح حاد يحتاج رعاية أولية وتقييم عمق حرق' },
      { en: 'Correct — diabetic foot ulcer stalls on perfusion and pressure causes', ar: 'صحيح — قرحة قدم سكرية تتوقف لأسباب تروية وضغط مستمر على قدم' },
    ],
  },
  'q-L05-022-03': {
    vignette: { en: 'Nurse measures leg ulcer before applying new dressing today.', ar: 'ممرضة تقيس قرحة ساق قبل وضع ضمادة جديدة اليوم بالعيادة.' },
    optionRationales: [
      { en: 'Correct — record centimetres for length, width and depth consistently', ar: 'صحيح — سجل سنتيمترات لطول وعرض وعمق بطريقة ثابتة كل مرة' },
      { en: 'approximate words cannot show change over successive weeks', ar: 'كلمات تقريبية لا تظهر تغيرا عبر أسابيع متتالية لالتئام جرح' },
      { en: 'dressing count reflects exudate, not wound dimensions themselves', ar: 'عدد ضمادات يعكس إفرازا لا أبعاد جرح مريض نفسها بدقة' },
      { en: 'patient estimate is unreliable for tracking healing progress', ar: 'تقدير مريض غير موثوق لتتبع تقدم التئام جرحه عبر زيارات' },
    ],
  },
  'q-L05-022-04': {
    vignette: { en: 'Wound review shows spreading redness, pain and thick exudate.', ar: 'مراجعة جرح تظهر احمرارا منتشرا وألما وإفرازا سميكا حول حوافه.' },
    optionRationales: [
      { en: 'clean pink bed suggests healthy granulation, not infection', ar: 'قاع وردي نظيف يوحي بنسيج حبيبي صحي لا عدوى جرح' },
      { en: 'Correct — spreading redness, increasing pain and thick exudate suggest infection', ar: 'صحيح — احمرار منتشر وألم متزايد وإفراز سميك توحي بعدوى جرح نشطة' },
      { en: 'healed scar has closed skin without inflammatory signs', ar: 'ندبة ملتئمة جلد مغلق دون علامات التهاب نشط حولها حاليا' },
      { en: 'mild edge itching alone commonly accompanies normal healing', ar: 'حكة حافة خفيفة وحدها ترافق عادة التئاما طبيعيا لجرح مغلق' },
    ],
  },
  'q-L05-022-05': {
    vignette: { en: 'Leg ulcer unchanged after three weeks of same dressing.', ar: 'قرحة ساق لم تتغير بعد ثلاثة أسابيع من نفس ضمادة علاجية.' },
    optionRationales: [
      { en: 'continuing same dressing repeats plan already failing wound', ar: 'متابعة نفس ضمادة تكرر خطة فشلت فعلا بعلاج جرح مريض' },
      { en: 'frequency increase alone ignores perfusion, nutrition and pressure factors', ar: 'زيادة تكرار وحدها تتجاهل عوامل تروية وتغذية وضغط مؤثرة بالالتئام' },
      { en: 'Correct — request wound plan review and factors delaying healing assessment', ar: 'صحيح — اطلب مراجعة خطة جرح وعوامل تأخير التئام وتقييمها شاملا' },
      { en: 'strong antiseptic may damage healing tissue and stall progress', ar: 'مطهر قوي قد يتلف نسيجا ملتئما ويوقف تقدم شفاء جرح' },
    ],
  },
  'q-L05-022-06': {
    vignette: { en: 'Malnourished patient poor leg circulation has slow-healing ulcer wound.', ar: 'مريض سوء تغذية دورة ساق ضعيفة لديه قرحة بطيئة الالتئام جدا.' },
    optionRationales: [
      { en: 'healed fracture does not deprive wound oxygen or protein', ar: 'كسر ملتئم لا يحرم جرحا أكسجين أو بروتين لبناء نسيج' },
      { en: 'recent haircut has no bearing on tissue repair', ar: 'قص شعر حديث لا علاقة له بإصلاح نسيج جرح مريض' },
      { en: 'wearing glasses does not impair perfusion or nutrition', ar: 'لبس نظارة لا يضعف تروية أو تغذية لازمة لالتئام جرح' },
      { en: 'Correct — poor perfusion and malnutrition starve repair oxygen and protein', ar: 'صحيح — تروية ضعيفة وسوء تغذية يحرمان إصلاح أكسجين وبروتين بناء' },
    ],
  },
  'q-L05-022-07': {
    vignette: { en: 'Nurse wants wound photograph for specialist review next week.', ar: 'ممرضة تريد صورة جرح لمراجعة أخصائي الأسبوع المقبل بالعيادة الخارجية.' },
    optionRationales: [
      { en: 'Correct — photograph only with consent and according to policy route', ar: 'صحيح — صور فقط بموافقة ووفق طريق سياسة معتمد لحفظ صور حساسة' },
      { en: 'nurse judgement alone ignores consent and sensitive data rules', ar: 'حكم ممرضة وحده يتجاهل موافقة وقواعد بيانات حساسة للصور الطبية' },
      { en: 'family request does not replace patient consent requirements', ar: 'طلب أسرة لا يستبدل متطلبات موافقة مريض على تصوير جرحه' },
      { en: 'never photographing loses useful specialist review documentation option', ar: 'عدم تصوير أبدا يفقد خيار توثيق مفيد لمراجعة أخصائي جروح' },
    ],
  },
  'q-L05-022-08': {
    vignette: { en: 'Handover note describes ulcer size, base and exudate type.', ar: 'ملاحظة تسليم تصف حجم قرحة وقاعدتها ونوع إفرازها بدقة سريرية.' },
    optionRationales: [
      { en: 'looks better is subjective without measurements for comparison', ar: 'يبدو أفضل ذاتي دون قياسات لمقارنة تقدم جرح عبر زيارات' },
      { en: 'Correct — measured shallow ulcer, sloughy base and moderate serous exudate', ar: 'صحيح — قرحة سطحية مقاسة وقاعدة نخرية رطبة وإفراز مصلي متوسط الكمية' },
      { en: 'dressing changed records task, not wound condition itself', ar: 'تغيير ضمادة يسجل مهمة لا حالة جرح مريض نفسها سريريا' },
      { en: 'wound okay gives next clinician nothing to compare', ar: 'جرح جيد لا يعطي طبيبا تاليا شيئا لمقارنة تقدم التئام' },
    ],
  },
  'q-L05-022-09': {
    vignette: { en: 'Student reaches strong antiseptic not listed in wound plan.', ar: 'طالب يمد يده لمطهر قوي غير مدرج بخطة جرح مريض.' },
    optionRationales: [
      { en: 'cost is not main reason antiseptic choice matters', ar: 'تكلفة ليست سببا رئيسيا لأهمية اختيار مطهر مناسب لجرح' },
      { en: 'antiseptics can work; issue is tissue toxicity balance', ar: 'مطهرات قد تعمل والقضية توازن سمية نسيج مقابل فائدة علاجية' },
      { en: 'Correct — many antiseptics damage healing tissue; choice belongs plan', ar: 'صحيح — مطهرات كثيرة تتلف نسيجا ملتئما واختيارها يخص خطة علاج جرح' },
      { en: 'doctor application requirement is not stated safety reason', ar: 'اشتراط تطبيق طبيب ليس سبب سلامة مذكورا لاختيار مطهر جرح' },
    ],
  },
  'q-L05-022-10': {
    vignette: { en: 'Older leg ulcer patient newly confused, exudate green smelling.', ar: 'مريض قرحة ساق مسن مشوش حديثا وإفراز أخضر ذو رائحة جديدة.' },
    optionRationales: [
      { en: 'waiting tomorrow risks sepsis progression in confused older patient', ar: 'انتظار غد يخاطر بتقدم إنتان لدى مريض مسن مشوش حديثا' },
      { en: 'dressing frequency alone does not assess systemic infection', ar: 'تكرار ضمادة وحده لا يقيم عدوى جهازية لدى مريض مشوش' },
      { en: 'assuming dementia dismisses acute change suggesting systemic infection', ar: 'افتراض خرف يتجاهل تغيرا حادا يوحي بعدوى جهازية خطيرة محتملة' },
      { en: 'Correct — treat possible systemic infection and escalate urgently for review', ar: 'صحيح — عامل كعدوى جهازية محتملة وصعد عاجلا لمراجعة طبية فورية شاملة' },
    ],
  },
  'q-L05-022-11': {
    vignette: { en: 'Heel wound base covered by black hard dry tissue.', ar: 'قاعدة جرح كعب مغطاة بنسيج أسود صلب جاف تماما حول حوافه.' },
    optionRationales: [
      { en: 'Correct — black hard tissue is necrosis possibly needing specialist debridement', ar: 'صحيح — نسيج أسود صلب نخر قد يحتاج تنضيرا من أخصائي جروح' },
      { en: 'normal healing tissue is pink, moist and granulating', ar: 'نسيج التئام طبيعي وردي رطب وحبيبي لا أسود صلب' },
      { en: 'dressing stain would not form hard tissue base', ar: 'بقعة ضمادة لن تشكل قاعدة نسيج صلبة بقاع جرح كعب' },
      { en: 'granulation tissue is red and bumpy, not black', ar: 'نسيج حبيبي أحمر ومتعرج ليس أسود صلبا جافا بالجرح' },
    ],
  },
  'q-L05-022-12': {
    vignette: { en: 'Diabetic foot ulcer patient walks barefoot around ward daily.', ar: 'مريض قرحة قدم سكرية يمشي حافي القدمين حول عنبر يوميا.' },
    optionRationales: [
      { en: 'daily antiseptic soaks may damage tissue, ignore pressure', ar: 'نقع مطهر يومي قد يتلف نسيجا ويتجاهل ضغط قدم مستمر' },
      { en: 'Correct — offloading, glycaemic control, infection monitoring and specialist review together', ar: 'صحيح — تخفيف ضغط وضبط سكر ومراقبة عدوى ومراجعة أخصائي معا بانتظام' },
      { en: 'wet dressing only ignores pressure, glucose and infection', ar: 'ضمادة رطبة فقط تتجاهل ضغطا وسكرا وعدوى قرحة قدم سكرية' },
      { en: 'bed rest without offloading still pressures heel and ulcer', ar: 'راحة سرير دون تخفيف ضغط ما تزال تضغط كعبا وقرحة' },
    ],
  },
  // quiz-NV-L05-023 — Performing a Sterile Dressing Change — Practice Questions
  'q-L05-023-01': {
    vignette: { en: 'New abdominal incision dressing due first postoperative day review.', ar: 'ضمادة شق بطن جديد مستحقة أول يوم بعد جراحة للمراجعة السريرية.' },
    optionRationales: [
      { en: 'chronic granulating ulcer follows its planned clean technique', ar: 'قرحة حبيبية مزمنة تتبع تقنية نظيفة مخططة بخطة رعايتها الخاصة' },
      { en: 'healed scar needs no dressing or sterile technique', ar: 'ندبة ملتئمة لا تحتاج ضمادة أو تقنية معقمة لتغطيتها إطلاقا' },
      { en: 'intact skin is barrier itself, no wound dressing needed', ar: 'جلد سليم حاجز نفسه ولا يحتاج ضمادة جرح لتغطيته أصلا' },
      { en: 'Correct — new surgical incision risks introduced organisms, needs sterile technique', ar: 'صحيح — شق جراحي جديد يخاطر بكائنات مدخلة ويحتاج تقنية معقمة صارمة' },
    ],
  },
  'q-L05-023-02': {
    vignette: { en: 'Sterile field opened on trolley beside patient bed curtain.', ar: 'مجال معقم فتح على عربة بجوار ستارة سرير مريض بالعنبر.' },
    optionRationales: [
      { en: 'Correct — below waist or unattended field leaves sterile zone view', ar: 'صحيح — أسفل خصر أو مجال مهمل يغادر رؤية منطقة معقمة آمنة' },
      { en: 'covering with drape can protect field when policy allows', ar: 'تغطية بستارة قد تحمي مجالا عندما تسمح سياسة مكافحة عدوى' },
      { en: 'dropping packaged items into field is accepted sterile technique', ar: 'إسقاط أدوات مغلفة بمجال تقنية معقمة مقبولة عند تنفيذها صحيحا' },
      { en: 'single-patient use is exactly how sterile field intended', ar: 'استخدام مريض واحد بالضبط قصد مجال معقم بكل إجراء سريري' },
    ],
  },
  'q-L05-023-03': {
    vignette: { en: 'Nurse cleans new incision with single-use sterile swabs carefully.', ar: 'ممرضة تنظف شقا جديدا بمسحات معقمة أحادية استخدام بعناية شديدة.' },
    optionRationales: [
      { en: 'outside toward centre drags skin organisms into incision', ar: 'خارج نحو مركز يجر كائنات جلد إلى داخل شق جراحي' },
      { en: 'Correct — clean centre outward, discarding each swab after single pass', ar: 'صحيح — نظف مركزا للخارج وتخلص كل مسحة بعد مرور واحد فقط' },
      { en: 'circular scrub reuses swab across contaminated and clean areas', ar: 'فرك دائري يعيد مسحة عبر مناطق ملوثة ونظيفة معا بالجرح' },
      { en: 'dry swab only may not clean exudate from incision', ar: 'مسحة جافة فقط قد لا تنظف إفرازا من شق جراحي حديث' },
    ],
  },
  'q-L05-023-04': {
    vignette: { en: 'Forceps tip may have brushed non-sterile trolley edge unnoticed.', ar: 'طرف ملقط قد لامس حافة عربة غير معقمة دون ملاحظة أحد.' },
    optionRationales: [
      { en: 'looking clean does not prove sterility after possible contact', ar: 'مظهر نظيف لا يثبت تعقيما بعد ملامسة محتملة لسطح ملوث' },
      { en: 'alcohol wipe does not restore instrument sterility reliably enough', ar: 'مسح كحول لا يعيد تعقيم أداة بموثوقية كافية لإجراء معقم' },
      { en: 'Correct — treat uncertain item as contaminated and replace it immediately', ar: 'صحيح — عامل أداة غير مؤكدة كملوثة واستبدلها فورا قبل استخدامها بالجرح' },
      { en: 'wound edge use still introduces possible organisms into tissue', ar: 'استخدام حافة جرح ما يزال يدخل كائنات محتملة لنسيج مريض' },
    ],
  },
  'q-L05-023-05': {
    vignette: { en: 'Old saturated dressing removed before sterile field is opened.', ar: 'ضمادة قديمة مشبعة أزيلت قبل فتح مجال معقم جديد للمريض.' },
    optionRationales: [
      { en: 'bare hands contact heavily contaminated dressing and wound exudate', ar: 'يدان عاريتان تلامسان ضمادة ملوثة بشدة وإفراز جرح مريض' },
      { en: 'sterile field placement contaminates everything prepared for dressing', ar: 'وضع بمجال معقم يلوث كل شيء معد لضمادة جديدة نظيفة' },
      { en: 'keeping old dressing spreads contamination and serves no purpose', ar: 'حفظ ضمادة قديمة ينشر تلوثا ولا يخدم غرضا سريريا مفيدا' },
      { en: 'Correct — gloves on, dispose dressing without touching clean items', ar: 'صحيح — قفازات لبس وتخلص ضمادة دون لمس أدوات نظيفة معدة للجرح' },
    ],
  },
  'q-L05-023-06': {
    vignette: { en: 'Deep wound cavity packed after surgical debridement this morning.', ar: 'تجويف جرح عميق حشي بعد تنضير جراحي هذا الصباح بالمستشفى.' },
    optionRationales: [
      { en: 'Correct — pack loosely so exudate drains and cavity heals upward', ar: 'صحيح — احش برخاوة ليصرف إفراز ويلتئم تجويف من قاعدة لأعلى تدريجيا' },
      { en: 'tight packing traps exudate and causes pressure tissue damage', ar: 'حشو ضيق يحبس إفرازا ويسبب تلف نسيج بضغط داخل تجويف' },
      { en: 'no packing may let surface close over infected cavity', ar: 'غياب حشو قد يغلق سطحا فوق تجويف مصاب بعدوى محتبسة' },
      { en: 'dry gauze only may adhere and traumatise healing tissue', ar: 'شاش جاف فقط قد يلتصق ويؤذي نسيجا ملتئما عند إزالته لاحقا' },
    ],
  },
  'q-L05-023-07': {
    vignette: { en: 'Dressing saturated within hours despite three-day planned change interval.', ar: 'ضمادة تشبعت خلال ساعات رغم فاصل تغيير مخطط ثلاثة أيام كاملة.' },
    optionRationales: [
      { en: 'quiet change hides excess exudate signalling wound change', ar: 'تغيير هادئ يخفي إفرازا زائدا يشير لتغير حالة جرح مريض' },
      { en: 'Correct — report saturation and request dressing and exudate review', ar: 'صحيح — أبلغ تشبعا واطلب مراجعة ضمادة وإفراز جرح من فريق متخصص' },
      { en: 'extra padding alone masks problem and risks skin maceration', ar: 'حشوة إضافية وحدها تخفي مشكلة وتخاطر بنقع جلد حول جرح' },
      { en: 'leaving saturated dressing risks leakage, odour and infection', ar: 'ترك ضمادة مشبعة يخاطر بتسرب ورائحة وعدوى جرح مريض مفتوح' },
    ],
  },
  'q-L05-023-08': {
    vignette: { en: 'Nurse adds swabs to sterile field from sealed packaging.', ar: 'ممرضة تضيف مسحات لمجال معقم من تغليف محكم الإغلاق معقم.' },
    optionRationales: [
      { en: 'hand-carried swab contacts skin flora before reaching field', ar: 'مسحة محمولة يدويا تلامس فلورا جلد قبل وصول مجال معقم' },
      { en: 'unwrapped trolley instrument is not sterile for field', ar: 'أداة عربة غير مغلفة ليست معقمة لمجال إجراء جراحي نظيف' },
      { en: 'Correct — packaged swab dropped from wrapper avoids contact contamination', ar: 'صحيح — مسحة مغلفة مسقطة من غلاف تتجنب تلوث ملامسة أسطح خارجية' },
      { en: 'bottle touching field contaminates sterile surface beneath it', ar: 'قارورة تلامس مجالا تلوث سطحا معقما تحتها مباشرة أثناء إجراء' },
    ],
  },
  'q-L05-023-09': {
    vignette: { en: 'Handover asks which dressing product was used yesterday afternoon.', ar: 'تسليم يسأل أي منتج ضمادة استخدم بعد ظهر أمس للمريض.' },
    optionRationales: [
      { en: 'stock ordering is secondary to continuity and evaluation', ar: 'طلب مخزون ثانوي بجانب استمرارية وتقييم فعالية ضمادة جرح مريض' },
      { en: 'recording product is necessary for consistent wound plan', ar: 'تسجيل منتج ضروري لخطة جرح ثابتة قابلة لتقييم نتائجها سريريا' },
      { en: 'billing patient is not clinical reason for recording', ar: 'فوترة مريض ليست سببا سريريا لتسجيل منتج ضمادة مستخدمة بجرحه' },
      { en: 'Correct — same product next change lets plan effectiveness be evaluated', ar: 'صحيح — نفس منتج تغيير تال يمكن تقييم فعالية خطة علاج جرح' },
    ],
  },
  'q-L05-023-10': {
    vignette: { en: 'Immunosuppressed steroid patient small leg wound needs dressing change.', ar: 'مريض ستيرويد مثبط مناعة جرح ساق صغير يحتاج تغيير ضمادة اليوم.' },
    optionRationales: [
      { en: 'Correct — full sterile technique because immunosuppression raises infection risk greatly', ar: 'صحيح — تقنية معقمة كاملة لأن تثبيط مناعة يرفع خطر عدوى كثيرا' },
      { en: 'small wound size does not cancel immunosuppression infection risk', ar: 'حجم جرح صغير لا يلغي خطر عدوى تثبيط مناعة مريض' },
      { en: 'skipping dressing leaves wound exposed to environmental organisms', ar: 'تخطي ضمادة يترك جرحا معرضا لكائنات بيئية محيطة بمريض مثبط' },
      { en: 'tap water cleaning introduces organisms to vulnerable wound', ar: 'تنظيف ماء صنبور يدخل كائنات لجرح ضعيف مناعة مريض معرض' },
    ],
  },
  'q-L05-023-11': {
    vignette: { en: 'Nurse sneezes toward open sterile field during dressing change.', ar: 'ممرضة تعطس نحو مجال معقم مفتوح أثناء تغيير ضمادة جرح مريض.' },
    optionRationales: [
      { en: 'finishing quickly hides droplet contamination already reaching field', ar: 'إنهاء سريع يخفي تلوث قطرات وصل مجالا معقما فعلا قبلها' },
      { en: 'Correct — stop, treat field contaminated, restart with fresh supplies', ar: 'صحيح — توقف وعامل مجالا كملوث وابدأ مجددا بمستلزمات جديدة معقمة' },
      { en: 'saline wipe cannot restore sterility after droplet contamination', ar: 'مسح محلول ملحي لا يعيد تعقيما بعد تلوث قطرات عطس' },
      { en: 'covering and continuing traps contamination inside dressing procedure', ar: 'تغطية ومتابعة تحبس تلوثا داخل إجراء ضمادة جرح مريض' },
    ],
  },
  'q-L05-023-12': {
    vignette: { en: 'Wound drain exits beside incision needing sterile dressing change.', ar: 'مصرف جرح يخرج بجوار شق يحتاج تغيير ضمادة معقمة بعناية.' },
    optionRationales: [
      { en: 'drain inward cleaning drags drain-site organisms toward wound', ar: 'تنظيف مصرف للداخل يجر كائنات موضع مصرف نحو جرح مفتوح' },
      { en: 'daily antiseptic irrigation not ordered may damage tissue', ar: 'ري مطهر يومي غير موصوف قد يتلف نسيجا ملتئما حول مصرف' },
      { en: 'Correct — sterile technique, clean wound outward toward drain, secure drain', ar: 'صحيح — تقنية معقمة ونظف جرحا للخارج نحو مصرف وثبت مصرفا جيدا' },
      { en: 'open air exposure invites contamination and dries wound', ar: 'تعرض هواء مفتوح يدعو تلوثا ويجفف جرحا يحتاج بيئة رطبة' },
    ],
  },
  // quiz-NV-L05-024 — Suture and Staple Care and Removal — Practice Questions
  'q-L05-024-01': {
    vignette: { en: 'Suture removal day arrives and nurse checks written order.', ar: 'يوم إزالة غرز يصل وممرضة تفحص أمرا مكتوبا بملف مريض.' },
    optionRationales: [
      { en: 'Correct — written order plus healed-looking wound govern safe removal', ar: 'صحيح — أمر مكتوب مع جرح يبدو ملتئما يحكمان إزالة آمنة للغرز' },
      { en: 'patient permission alone does not authorise suture removal timing', ar: 'إذن مريض وحده لا يصرح بتوقيت إزالة غرز جرحه جراحيا' },
      { en: 'colleague presence helpful but not governing removal requirement', ar: 'حضور زميلة مفيد لكنه ليس متطلبا حاكما لإزالة غرز' },
      { en: 'dressing trolley equipment does not decide wound readiness', ar: 'معدات عربة ضمادة لا تقرر جاهزية جرح لإزالة غرز دعمه' },
    ],
  },
  'q-L05-024-02': {
    vignette: { en: 'Nurse removes facial suture with sterile scissors and forceps.', ar: 'ممرضة تزيل غرزة وجه بمقص وملقط معقمين بعناية شديدة جدا.' },
    optionRationales: [
      { en: 'middle thread cut leaves knot and segments behind', ar: 'قطع خيط وسط يترك عقدة وأجزاء خلفه داخل جلد وجه' },
      { en: 'Correct — cut close skin one side knot, pull thread other side', ar: 'صحيح — اقطع قرب جلد جانب عقدة واسحب خيطا جانب آخر للخارج' },
      { en: 'cutting knot itself may leave buried thread fragment behind', ar: 'قطع عقدة نفسها قد يترك جزء خيط مدفونا خلفه بالجلد' },
      { en: 'scissors through wound traumatises healing edges and introduces organisms', ar: 'مقص عبر جرح يؤذي حواف ملتئمة ويدخل كائنات لنسيج مفتوح' },
    ],
  },
  'q-L05-024-03': {
    vignette: { en: 'Knee incision stretches whenever patient bends leg during physiotherapy.', ar: 'شق ركبة يتمدد كلما ثنى مريض ساقه أثناء علاج طبيعي يومي.' },
    optionRationales: [
      { en: 'small facial wound has little tension compared joint wound', ar: 'جرح وجه صغير شد قليل مقارنة جرح مفصل متحرك باستمرار' },
      { en: 'healed scar already closed and not at dehiscence risk', ar: 'ندبة ملتئمة مغلقة فعلا وليست بخطر انفصال حواف جرح حديث' },
      { en: 'Correct — joint wound under tension and movement risks dehiscence', ar: 'صحيح — جرح مفصل تحت شد وحركة يخاطر بانفصال حوافه الملتئمة حديثا' },
      { en: 'forearm wound usually less tension than moving joint incision', ar: 'جرح ساعد عادة شد أقل من شق مفصل متحرك باستمرار يوميا' },
    ],
  },
  'q-L05-024-04': {
    vignette: { en: 'Last abdominal staple removed and nurse inspects incision line.', ar: 'آخر دبوس بطن أزيل وممرضة تفحص خط شق جراحي بعناية.' },
    optionRationales: [
      { en: 'tight bandage may hide separation and impair skin perfusion', ar: 'ضمادة ضيقة قد تخفي انفصالا وتضعف تروية جلد حول شق' },
      { en: 'open wound without advice leaves warning signs unknown', ar: 'جرح مفتوح دون نصيحة يترك علامات تحذير مجهولة لمريض خارج' },
      { en: 'recording nothing loses staple count and wound condition', ar: 'عدم تسجيل شيء يفقد عدد دبابيس وحالة جرح عند إزالة' },
      { en: 'Correct — check wound and count sharps for safe disposal', ar: 'صحيح — افحص جرحا وعد أدوات حادة لتخلص آمن منها بعد إزالة' },
    ],
  },
  'q-L05-024-05': {
    vignette: { en: 'Incision red with discharge on suture removal due date.', ar: 'شق أحمر مع إفراز بتاريخ استحقاق إزالة غرز جراحية لمريض.' },
    optionRationales: [
      { en: 'Correct — do not remove; report red discharging wound for review', ar: 'صحيح — لا تزل وأبلغ جرحا أحمر مفرزا لمراجعة طبية عاجلة مناسبة' },
      { en: 'removing anyway withdraws support from infected unhealed wound', ar: 'إزالة رغم ذلك تسحب دعما من جرح مصاب غير ملتئم تماما' },
      { en: 'removing half still weakens infected wound closure support', ar: 'إزالة نصف ما تزال تضعف دعم إغلاق جرح مصاب بعدوى' },
      { en: 'cleaning does not make infected wound ready removal', ar: 'تنظيف لا يجعل جرحا مصابا جاهزا لإزالة غرز دعمه الجراحي' },
    ],
  },
  'q-L05-024-06': {
    vignette: { en: 'Long incision alternate sutures removed first during clinic review.', ar: 'غرز شق طويل متناوبة أزيلت أولا أثناء مراجعة عيادة جراحية خارجية.' },
    optionRationales: [
      { en: 'speed is not reason; wound strength testing matters', ar: 'سرعة ليست سببا واختبار قوة جرح يهم قبل إزالة كاملة' },
      { en: 'Correct — alternate removal checks wound holds before removing rest', ar: 'صحيح — إزالة متناوبة تفحص تماسك جرح قبل إزالة باقي غرز دعمه' },
      { en: 'pain reduction alone does not explain staged removal', ar: 'تقليل ألم وحده لا يفسر إزالة مرحلية لغرز شق طويل' },
      { en: 'remaining sutures are not automatically absorbable thread type', ar: 'غرز باقية ليست تلقائيا نوع خيط قابل امتصاص بالجسم داخليا' },
    ],
  },
  'q-L05-024-07': {
    vignette: { en: 'Steroid-treated malnourished patient incision healing slowly after surgery.', ar: 'مريض ستيرويد سوء تغذية شقه يلتئم ببطء بعد جراحة حديثة كبرى.' },
    optionRationales: [
      { en: 'healthy young adult usually heals within standard timeframe', ar: 'بالغ شاب صحي يلتئم عادة ضمن إطار زمني قياسي متوقع' },
      { en: 'healed scar no longer has sutures needing longer retention', ar: 'ندبة ملتئمة لم يعد لديها غرز تحتاج بقاء أطول بالجلد' },
      { en: 'Correct — long-term steroids and poor nutrition impair collagen wound strength', ar: 'صحيح — ستيرويد طويل وسوء تغذية يضعفان كولاجين وقوة جرح ملتئم حديثا' },
      { en: 'common cold alone does not delay suture removal significantly', ar: 'نزلة برد وحدها لا تؤخر إزالة غرز بشكل مهم سريريا' },
    ],
  },
  'q-L05-024-08': {
    vignette: { en: 'Patient leaving clinic after suture removal asks wound advice.', ar: 'مريض يغادر عيادة بعد إزالة غرز يسأل نصيحة عناية جرحه الملتئم.' },
    optionRationales: [
      { en: 'wound can still reopen; absolute reassurance is false', ar: 'جرح قد يعيد فتح وتطمين مطلق غير صحيح طبيا لمريض' },
      { en: 'daily scrubbing traumatises newly closed wound edges unnecessarily', ar: 'فرك يومي يؤذي حواف جرح مغلق حديثا دون داع سريري حقيقي' },
      { en: 'month covering unnecessary for healed closed wound generally', ar: 'تغطية شهر غير ضرورية لجرح ملتئم مغلق عموما بعد إزالة' },
      { en: 'Correct — report separation, discharge, fever or increasing wound pain', ar: 'صحيح — أبلغ انفصالا أو إفرازا أو حمى أو ألم جرح متزايدا' },
    ],
  },
  'q-L05-024-09': {
    vignette: { en: 'Nurse documents suture removal before patient leaves treatment room.', ar: 'ممرضة توثق إزالة غرز قبل مغادرة مريض غرفة علاج بالعيادة.' },
    optionRationales: [
      { en: 'Correct — number removed, wound appearance, tolerance and advice given', ar: 'صحيح — عدد مزال ومظهر جرح وتحمل مريض ونصيحة مقدمة له موثقة' },
      { en: 'time only cannot show wound condition at removal', ar: 'وقت فقط لا يظهر حالة جرح عند إزالة غرز دعمه' },
      { en: 'fine-looking wound still needs baseline removal record documented', ar: 'جرح حسن مظهر ما يزال يحتاج سجل إزالة أساسيا موثقا بالملف' },
      { en: 'patient opinion alone omits count, appearance and advice', ar: 'رأي مريض وحده يحذف عددا ومظهرا ونصيحة مقدمة بعد إزالة' },
    ],
  },
  'q-L05-024-10': {
    vignette: { en: 'Abdominal wound opens showing bowel after suture removal today.', ar: 'جرح بطن ينفتح مظهرا أمعاء بعد إزالة غرز اليوم بالعيادة.' },
    optionRationales: [
      { en: 'pushing bowel back injures tissue and introduces contamination', ar: 'دفع أمعاء للداخل يؤذي نسيجا ويدخل تلوثا لتجويف بطن مفتوح' },
      { en: 'Correct — sterile saline-soaked dressing, keep still, escalate surgical emergency', ar: 'صحيح — ضمادة معقمة مبللة ملحية وابق ثابتا وصعد طارئ جراحي فورا' },
      { en: 'tight binder compresses exposed bowel and worsens injury', ar: 'حزام ضيق يضغط أمعاء مكشوفة ويزيد إصابتها وخطر نقص ترويتها' },
      { en: 'drink before emergency surgery risks aspiration under anaesthesia', ar: 'شراب قبل جراحة طارئة يخاطر بشفط تحت تخدير عام لاحق' },
    ],
  },
  'q-L05-024-11': {
    vignette: { en: 'Staple remover missing from trolley on removal due day.', ar: 'مزيل دبابيس مفقود من عربة بيوم استحقاق إزالة دبابيس جرح.' },
    optionRationales: [
      { en: 'scissors levering staples tears tissue and risks sharps injury', ar: 'رفع دبابيس بمقص يمزق نسيجا ويخاطر بإصابة أدوات حادة للطاقم' },
      { en: 'forceps improvisation bends staples and damages healing wound edges', ar: 'ارتجال ملقط يثني دبابيس ويتلف حواف جرح ملتئمة حديثا بعد جراحة' },
      { en: 'Correct — obtain correct staple remover rather than improvising with scissors', ar: 'صحيح — احصل مزيل دبابيس صحيحا بدل ارتجال بمقص غير مناسب للأداة' },
      { en: 'indefinite delay without telling anyone risks embedded staples', ar: 'تأخير غير محدد دون إخبار أحد يخاطر بدبابيس مغروسة بالجلد' },
    ],
  },
  'q-L05-024-12': {
    vignette: { en: 'Wound reopens days after removal and record is reviewed.', ar: 'جرح يعيد فتح بعد أيام إزالة ويراجع سجل مريض الطبي بدقة.' },
    optionRationales: [
      { en: 'sutures removed alone shows no wound condition detail', ar: 'غرز أزيلت وحدها لا تظهر تفاصيل حالة جرح عندها إطلاقا' },
      { en: 'wound reviewed vague without count, appearance or advice', ar: 'جرح روجع غامض دون عدد أو مظهر أو نصيحة مقدمة' },
      { en: 'no concerns is opinion without observable wound facts', ar: 'لا مخاوف رأي دون حقائق جرح قابلة ملاحظة وتوثيق سريري' },
      { en: 'Correct — count, appearance, technique and advice protect patient record', ar: 'صحيح — عدد ومظهر وتقنية ونصيحة تحمي سجل مريض عند إعادة فتح' },
    ],
  },
  // quiz-NV-L05-025 — Collecting a Urine Specimen — Practice Questions
  'q-L05-025-01': {
    vignette: { en: 'Patient with dysuria collects urine sample for culture testing.', ar: 'مريض عسر تبول يجمع عينة بول لاختبار مزرعة مخبرية بالمستشفى.' },
    optionRationales: [
      { en: 'day-long collection measures total excretion, not midstream culture', ar: 'جمع يوم كامل يقيس إخراجا كليا لا مزرعة منتصف تبول' },
      { en: 'Correct — midstream sample diagnoses urinary infection with minimal skin contamination', ar: 'صحيح — عينة منتصف تبول تشخص عدوى بولية بأقل تلوث جلدي ممكن' },
      { en: 'glucose-only check wastes culture opportunity for dysuria cause', ar: 'فحص جلوكوز فقط يهدر فرصة مزرعة لسبب عسر تبول مريض' },
      { en: 'sample collection does not replace catheter drainage indication', ar: 'جمع عينة لا يستبدل داعي تصريف قسطرة بولية عند انسداد' },
    ],
  },
  'q-L05-025-02': {
    vignette: { en: 'Catheterised febrile patient needs urine specimen for laboratory culture.', ar: 'مريض مقسطر محموم يحتاج عينة بول لمزرعة مخبرية عاجلة اليوم بالعنبر.' },
    optionRationales: [
      { en: 'drainage bag urine is old reservoir of organisms', ar: 'بول كيس تصريف خزان قديم كائنات لا يمثل مثانة حاليا' },
      { en: 'tubing below bag contains stagnant contaminated urine column', ar: 'أنبوب أسفل كيس يحتوي عمود بول راكد ملوث بكائنات خارجية' },
      { en: 'Correct — sampling port with sterile syringe gives fresh bladder urine', ar: 'صحيح — منفذ أخذ عينة بحقنة معقمة يعطي بول مثانة حديثا نظيفا' },
      { en: 'urine meter floor collects old urine and sediment', ar: 'أرضية مقياس بول تجمع بولا قديما ورواسب ملوثة بالمخرج السفلي' },
    ],
  },
  'q-L05-025-03': {
    vignette: { en: 'Urine pot filled at bedside before porter transport arrives.', ar: 'وعاء بول ملئ بجانب سرير قبل وصول نقل عينات للمختبر.' },
    optionRationales: [
      { en: 'labelling at laboratory risks swapping unidentified patient samples', ar: 'وسم بمختبر يخاطر بتبديل عينات مرضى غير معرفة أثناء نقل' },
      { en: 'after shift labelling invites memory errors and sample mix-ups', ar: 'وسم بعد وردية يدعو أخطاء ذاكرة وخلط عينات مرضى متشابهة' },
      { en: 'ward name only cannot identify which patient sample', ar: 'اسم عنبر فقط لا يعرف عينة أي مريض بالمختبر المركزي' },
      { en: 'Correct — label bedside with patient details, time and specimen type', ar: 'صحيح — اوسم بجانب سرير بتفاصيل مريض ووقت ونوع عينة مأخوذة' },
    ],
  },
  'q-L05-025-04': {
    vignette: { en: 'Day-long urine collection starts after patient empties bladder fully.', ar: 'جمع بول يوم كامل يبدأ بعد إفراغ مريض مثانته بالكامل صباحا.' },
    optionRationales: [
      { en: 'Correct — discard first void and record exact collection start time', ar: 'صحيح — تخلص أول تبول وسجل وقت بدء جمع دقيق بملف مريض' },
      { en: 'keeping first void includes urine formed before collection period', ar: 'حفظ أول تبول يشمل بولا تكون قبل فترة جمع محددة' },
      { en: 'separate sending breaks total collection volume and timing accuracy', ar: 'إرسال منفصل يكسر حجم جمع كلي ودقة توقيت فترة قياس' },
      { en: 'volume-only use wastes timed collection purpose and analysis', ar: 'استخدام حجم فقط يهدر غرض جمع مؤقت وتحليل مخبري مطلوب' },
    ],
  },
  'q-L05-025-05': {
    vignette: { en: 'Urine specimen left warm on ward before laboratory transport.', ar: 'عينة بول تركت دافئة بعنبر قبل نقلها لمختبر تحاليل مركزي.' },
    optionRationales: [
      { en: 'drying out is not main problem inside sealed container', ar: 'جفاف ليس مشكلة رئيسية داخل وعاء محكم إغلاق عينة بول' },
      { en: 'Correct — organisms multiply room temperature and distort culture result', ar: 'صحيح — كائنات تتكاثر حرارة غرفة وتشوه نتيجة مزرعة بول مخبرية' },
      { en: 'colour change minor beside bacterial overgrowth altering counts', ar: 'تغير لون ثانوي بجانب نمو بكتيري زائد يغير عد كائنات' },
      { en: 'container leakage possible but not reason prompt dispatch', ar: 'تسرب وعاء محتمل لكنه ليس سبب إرسال عاجل لعينة بول' },
    ],
  },
  'q-L05-025-06': {
    vignette: { en: 'Antibiotic infusion running when urine culture becomes due today.', ar: 'تسريب مضاد حيوي جار عندما تستحق مزرعة بول اليوم لمريض محموم.' },
    optionRationales: [
      { en: 'waiting silently delays diagnosis and team may miss result', ar: 'انتظار صامت يؤخر تشخيصا وقد يفوت فريق نتيجة مزرعة مهمة' },
      { en: 'bag sample is colonised old urine, misleading culture', ar: 'عينة كيس بول قديم مستعمر ومزرعة مضللة لتشخيص عدوى حالية' },
      { en: 'Correct — collect as ordered and document antibiotics currently running', ar: 'صحيح — اجمع كما أمر ووثق مضادات حيوية جارية وقت أخذ عينة' },
      { en: 'refusing collection loses diagnostic information team requested urgently', ar: 'رفض جمع يفقد معلومات تشخيصية طلبها فريق بشكل عاجل لمريض' },
    ],
  },
  'q-L05-025-07': {
    vignette: { en: 'Midstream sample report shows mixed growth suggesting contamination occurred.', ar: 'تقرير عينة منتصف تبول يظهر نموا مختلطا يوحي بتلوث حدث أثناء جمع.' },
    optionRationales: [
      { en: 'hand washing prevents contamination, does not cause mixed growth', ar: 'غسل يدين يمنع تلوثا ولا يسبب نموا مختلطا بعينة بول' },
      { en: 'front-to-back cleaning reduces perineal flora entering sample container', ar: 'تنظيف أمام لخلف يقلل فلورا عجان تدخل وعاء عينة بول' },
      { en: 'sterile container protects sample from environmental organism contamination', ar: 'وعاء معقم يحمي عينة من تلوث كائنات بيئية خارجية محيطة' },
      { en: 'Correct — touching lid inside or rim introduces skin flora directly', ar: 'صحيح — لمس داخل غطاء أو حافة يدخل فلورا جلد مباشرة لعينة' },
    ],
  },
  'q-L05-025-08': {
    vignette: { en: 'Patient unable to produce midstream urine sample this morning.', ar: 'مريض غير قادر إنتاج عينة بول منتصف تبول هذا الصباح بالعنبر.' },
    optionRationales: [
      { en: 'Correct — check ordered alternative such as catheter sample, support hydration', ar: 'صحيح — افحص بديلا مأمورا كعينة قسطرة وادعم ترطيب مريض بأمان سريري' },
      { en: 'bag urine old colonised and never substitutes fresh sample', ar: 'بول كيس قديم مستعمر ولا يستبدل أبدا عينة حديثة نظيفة' },
      { en: 'empty container gives laboratory nothing to culture or analyse', ar: 'وعاء فارغ لا يعطي مختبرا شيئا لمزرعة أو تحليل بول' },
      { en: 'waiting days delays infection diagnosis and treatment decisions', ar: 'انتظار أيام يؤخر تشخيص عدوى وقرارات علاج مريض محموم بالعنبر' },
    ],
  },
  'q-L05-025-09': {
    vignette: { en: 'Laboratory total excretion test requires every void during collection.', ar: 'اختبار إخراج كلي مخبري يتطلب كل تبول أثناء فترة جمع محددة.' },
    optionRationales: [
      { en: 'midstream sample is single portion, missing voids irrelevant', ar: 'عينة منتصف تبول جزء واحد وتبولات مفقودة غير ذات صلة' },
      { en: 'Correct — day-long collection total invalidated by one missing void', ar: 'صحيح — جمع يوم كامل يبطل بتبول واحد مفقود من مجموع فترة' },
      { en: 'catheter sample is single fresh specimen from sampling port', ar: 'عينة قسطرة عينة حديثة واحدة من منفذ أخذ عينات معقم' },
      { en: 'dipstick test uses small sample, not total collection', ar: 'اختبار شريط يستخدم عينة صغيرة لا جمعا كليا ليوم كامل' },
    ],
  },
  'q-L05-025-10': {
    vignette: { en: 'Collection ends soon and patient voids shortly before finish.', ar: 'جمع ينتهي قريبا ومريض يبول قبل انتهاء فترة جمع بقليل جدا.' },
    optionRationales: [
      { en: 'discarding final void underestimates total timed urine excretion', ar: 'تخلص تبول أخير يقلل تقدير إخراج بول مؤقت كلي للمريض' },
      { en: 'sending immediately before end misses final included void', ar: 'إرسال فورا قبل نهاية يفوت تبولا أخيرا مشمولا بفترة جمع' },
      { en: 'Correct — include void before end time, send at collection finish', ar: 'صحيح — اشمل تبولا قبل وقت نهاية وأرسل عند انتهاء جمع محدد' },
      { en: 'restarting collection burdens patient without clinical need whatsoever', ar: 'إعادة جمع تثقل مريضا دون حاجة سريرية إطلاقا لتحليل مطلوب' },
    ],
  },
  'q-L05-025-11': {
    vignette: { en: 'Catheter patient fever and cloudy urine during night observations.', ar: 'مريض قسطرة حمى وبول عكر أثناء ملاحظات ليلية بعنبر مستشفى.' },
    optionRationales: [
      { en: 'bag change and observation may miss catheter-associated infection', ar: 'تغيير كيس وملاحظة قد يفوتان عدوى مرتبطة بقسطرة بولية خطيرة' },
      { en: 'bag sample misleading because organisms colonise drainage reservoir', ar: 'عينة كيس مضللة لأن كائنات تستعمر خزان تصريف بول قديم' },
      { en: 'catheter removal without order may cause retention harm', ar: 'إزالة قسطرة دون أمر قد تسبب ضرر احتباس بول لمريض' },
      { en: 'Correct — port specimen and escalate possible catheter-associated infection promptly', ar: 'صحيح — عينة منفذ وصعد عدوى مرتبطة بقسطرة محتملة بسرعة لفريق علاجي' },
    ],
  },
  'q-L05-025-12': {
    vignette: { en: 'Laboratory rejects specimens with wrong containers and missing labels.', ar: 'مختبر يرفض عينات بأوعية خاطئة وملصقات مفقودة من عنابر مستشفى مختلفة.' },
    optionRationales: [
      { en: 'Correct — correct container, bedside label, prompt transport and required volume', ar: 'صحيح — وعاء صحيح وملصق سرير ونقل سريع وحجم مطلوب لعينة مقبولة' },
      { en: 'next shift sending delays culture and organism overgrowth', ar: 'إرسال وردية تالية يؤخر مزرعة ويزيد نمو كائنات بعينة بول' },
      { en: 'any clean pot may contain preservative or contamination residues', ar: 'أي وعاء نظيف قد يحتوي مادة حافظة أو بقايا تلوث مخبرية' },
      { en: 'labelling after transport risks unidentified sample rejection entirely', ar: 'وسم بعد نقل يخاطر برفض عينة غير معرفة تماما بالمختبر' },
    ],
  },
  // quiz-NV-L05-026 — Collecting Stool and Sputum Specimens — Practice Questions
  'q-L05-026-01': {
    vignette: { en: 'Diarrhoea patient stool sample requested for toxin laboratory testing.', ar: 'عينة براز مريض إسهال مطلوبة لاختبار سموم مخبري بمستشفى اليوم.' },
    optionRationales: [
      { en: 'formed sample may not contain detectable toxin amount', ar: 'عينة متماسكة قد لا تحتوي كمية سم قابلة كشف مخبريا' },
      { en: 'rectal swab not always substitute for stool toxin test', ar: 'مسحة مستقيم ليست دائما بديل اختبار سم براز سائل مريض' },
      { en: 'Correct — unformed liquid stool contains toxin laboratory can detect', ar: 'صحيح — براز سائل غير متماسك يحتوي سما يستطيع مختبر كشفه بدقة' },
      { en: 'urine mixing dilutes and contaminates stool toxin specimen', ar: 'خلط بول يخفف ويلوث عينة سم براز مريض إسهال سائل' },
    ],
  },
  'q-L05-026-02': {
    vignette: { en: 'Pneumonia patient coughs thick green sputum into specimen pot.', ar: 'مريض التهاب رئة يسعل بلغم سميك أخضر بوعاء عينة مخبرية نظيف.' },
    optionRationales: [
      { en: 'watery saliva represents mouth, not lower airway infection', ar: 'لعاب مائي يمثل فما لا عدوى مجرى هواء سفلي رئوي' },
      { en: 'mouth rinse is water, not sputum from lungs', ar: 'غسول فم ماء ليس بلغما من رئتي مريض مصاب بالتهاب' },
      { en: 'nasal swab samples nose, not deep cough sputum', ar: 'مسحة أنف تأخذ أنفا لا بلغم سعال عميق من رئة' },
      { en: 'Correct — thick purulent deep-cough sputum represents lower airway secretions', ar: 'صحيح — بلغم سعال عميق سميك صديدي يمثل إفرازات مجرى هواء سفلي' },
    ],
  },
  'q-L05-026-03': {
    vignette: { en: 'Patient rinses mouth before deep cough sputum collection attempt.', ar: 'مريض يغسل فمه قبل محاولة جمع بلغم سعال عميق بوعاء معقم.' },
    optionRationales: [
      { en: 'Correct — water rinse reduces oral contamination of sputum specimen', ar: 'صحيح — غسل ماء يقلل تلوث فموي لعينة بلغم مريض رئوي مصاب' },
      { en: 'breakfast adds food debris and oral flora contamination', ar: 'إفطار يضيف بقايا طعام وتلوث فلورا فموية لعينة بلغم مجمعة' },
      { en: 'lying flat weakens cough and risks aspiration during collection', ar: 'استلقاء مسطح يضعف سعالا ويخاطر بشفط أثناء جمع عينة بلغم' },
      { en: 'milk coats mouth and contaminates sputum specimen quality', ar: 'حليب يغطي فما ويلوث جودة عينة بلغم مريض مصاب بالتهاب' },
    ],
  },
  'q-L05-026-04': {
    vignette: { en: 'Stool pot contaminated by urine and toilet paper pieces.', ar: 'وعاء براز ملوث ببول وقطع ورق مرحاض أثناء جمع عينة مخبرية.' },
    optionRationales: [
      { en: 'lid spoon is designed collection tool, not contaminant', ar: 'ملعقة غطاء أداة جمع مصممة ليست ملوثا لعينة براز مريض' },
      { en: 'Correct — urine and toilet paper interfere and contaminate stool test', ar: 'صحيح — بول وورق مرحاض يتداخلان ويلوثان اختبار براز مخبري مطلوب تشخيصيا' },
      { en: 'collection container itself is required sterile specimen receptacle', ar: 'وعاء جمع نفسه مستقبل عينة معقم مطلوب لحفظ براز مريض' },
      { en: 'gloves protect staff and do not contaminate sample', ar: 'قفازات تحمي طاقما ولا تلوث عينة براز عند استخدامها صحيحا' },
    ],
  },
  'q-L05-026-05': {
    vignette: { en: 'Diarrhoea patient needs stool sample and skin protection today.', ar: 'مريض إسهال يحتاج عينة براز وحماية جلد اليوم بعنبر عزل.' },
    optionRationales: [
      { en: 'waiting formed stool misses toxin in liquid diarrhoea', ar: 'انتظار براز متماسك يفوت سما بإسهال سائل مريض مصاب بعدوى' },
      { en: 'bed sheet collection contaminated by skin and environment organisms', ar: 'جمع ملاءة سرير ملوث بكائنات جلد وبيئة محيطة بمريض إسهال' },
      { en: 'Correct — clean hat collection, skin protection and prompt laboratory dispatch', ar: 'صحيح — جمع قبعة نظيفة وحماية جلد وإرسال مخبري سريع لعينة براز' },
      { en: 'keeping until morning degrades organism and delays diagnosis', ar: 'حفظ حتى صباح يفسد كائنا ويؤخر تشخيص عدوى مريض إسهال' },
    ],
  },
  'q-L05-026-06': {
    vignette: { en: 'Patient asked sputum produces only clear saliva repeatedly today.', ar: 'مريض طلب بلغم ينتج لعابا صافيا فقط مرارا اليوم بعنبر تنفسي.' },
    optionRationales: [
      { en: 'sending saliva misleads laboratory about lower airway organisms', ar: 'إرسال لعاب يضلل مختبرا عن كائنات مجرى هواء سفلي رئوي' },
      { en: 'water given then sent is not sputum specimen', ar: 'ماء يعطى ثم يرسل ليس عينة بلغم من رئة مريض' },
      { en: 'abandoning test loses pneumonia organism identification opportunity entirely', ar: 'تخلي اختبار يفقد فرصة تعرف كائن التهاب رئة تماما للمريض' },
      { en: 'Correct — reteach deep cough technique, consider ordered induced specimen', ar: 'صحيح — أعد تعليم تقنية سعال عميق وفكر بعينة مستحثة مأمورة طبيا' },
    ],
  },
  'q-L05-026-07': {
    vignette: { en: 'Antibiotics due soon and sputum culture not yet collected.', ar: 'مضادات حيوية مستحقة قريبا ومزرعة بلغم لم تجمع بعد لمريض التهاب رئة.' },
    optionRationales: [
      { en: 'Correct — antibiotics reduce organism load and may sterilise culture sample', ar: 'صحيح — مضادات تقلل حمل كائنات وقد تعقم عينة مزرعة بلغم مريض' },
      { en: 'colour change minor beside losing organism growth diagnosis', ar: 'تغير لون ثانوي بجانب فقد نمو كائن وتشخيص عدوى رئوية' },
      { en: 'ease for patient does not explain pre-antibiotic timing', ar: 'سهولة مريض لا تفسر توقيت قبل مضاد حيوي لجمع بلغم' },
      { en: 'paperwork avoidance irrelevant to culture yield before treatment', ar: 'تجنب أوراق غير مرتبط بعائد مزرعة قبل بدء علاج مضاد' },
    ],
  },
  'q-L05-026-08': {
    vignette: { en: 'Laboratory instructions specify warm transport for particular parasite specimen.', ar: 'تعليمات مختبر تحدد نقلا دافئا لعينة طفيليات معينة من مريض مشتبه.' },
    optionRationales: [
      { en: 'all urine samples do not require warm transport conditions', ar: 'كل عينات بول لا تتطلب ظروف نقل دافئة لمختبر تحاليل' },
      { en: 'Correct — some swabs and parasite specimens need warmth per laboratory', ar: 'صحيح — بعض مسحات وعينات طفيليات تحتاج دفئا وفق تعليمات مختبر مختص' },
      { en: 'all sputum samples are not routinely kept warm', ar: 'كل عينات بلغم لا تحفظ دافئة روتينيا أثناء نقل مخبري' },
      { en: 'all stool samples do not share same transport temperature', ar: 'كل عينات براز لا تشارك نفس حرارة نقل لمختبر تحاليل مركزي' },
    ],
  },
  'q-L05-026-09': {
    vignette: { en: 'Stool container filled at bedside during diarrhoea care round.', ar: 'وعاء براز ملئ بجانب سرير أثناء جولة رعاية إسهال مريض معزول.' },
    optionRationales: [
      { en: 'lab labelling risks unidentified sample swapping during transport', ar: 'وسم مختبر يخاطر بتبديل عينة غير معرفة أثناء نقلها للمختبر' },
      { en: 'unlabelled container with form can be separated easily', ar: 'وعاء غير موسوم مع نموذج قد ينفصل عنه بسهولة أثناء نقل' },
      { en: 'Correct — label bedside with time and patient identification details', ar: 'صحيح — اوسم بجانب سرير بوقت وتفاصيل تعريف مريض صاحب عينة براز' },
      { en: 'bag-only details lost if container removed for testing', ar: 'تفاصيل كيس فقط تفقد إذا أزيل وعاء لاختبار مخبري داخلي' },
    ],
  },
  'q-L05-026-10': {
    vignette: { en: 'Dry cough tuberculosis suspect cannot produce sputum specimen today.', ar: 'مشتبه سل سعال جاف لا يستطيع إنتاج عينة بلغم اليوم بغرفة عزل.' },
    optionRationales: [
      { en: 'saliva sent as sputum gives false reassuring laboratory result', ar: 'لعاب يرسل كبلغم يعطي نتيجة مخبرية مطمئنة كاذبة لمريض سل' },
      { en: 'waiting week delays tuberculosis diagnosis and isolation decisions', ar: 'انتظار أسبوع يؤخر تشخيص سل وقرارات عزل مريض معدي محتمل' },
      { en: 'antibiotics without specimen may mask organism and resistance', ar: 'مضادات دون عينة قد تخفي كائنا ومقاومة أدوية لاحقة بالعلاج' },
      { en: 'Correct — report inability, request induced sputum or ordered alternative', ar: 'صحيح — أبلغ عدم قدرة واطلب بلغم مستحث أو بديلا مأمورا طبيا' },
    ],
  },
  'q-L05-026-11': {
    vignette: { en: 'Toxin stool specimen sat room temperature for six hours.', ar: 'عينة براز سموم جلست حرارة غرفة ست ساعات قبل نقل مخبري.' },
    optionRationales: [
      { en: 'Correct — inform laboratory; delayed toxin degradation may require repeat', ar: 'صحيح — أعلم مختبرا وتدهور سم متأخر قد يتطلب إعادة عينة براز' },
      { en: 'normal sending risks false negative toxin result misleading team', ar: 'إرسال طبيعي يخاطر بنتيجة سم سلبية كاذبة تضلل فريق علاج' },
      { en: 'late refrigeration cannot restore degraded toxin already lost', ar: 'تبريد متأخر لا يستعيد سما متدهورا فقد فعلا بعينة براز' },
      { en: 'silent discarding delays repeat collection and infection control', ar: 'تخلص صامت يؤخر إعادة جمع ومكافحة عدوى عنبر مريض إسهال' },
    ],
  },
  'q-L05-026-12': {
    vignette: { en: 'Nurse collects diarrhoea specimen wearing apron and gloves today.', ar: 'ممرضة تجمع عينة إسهال مرتدية مئزرا وقفازات اليوم بغرفة عزل مريض.' },
    optionRationales: [
      { en: 'gloves only leave clothing exposed to stool splash contamination', ar: 'قفازات فقط تترك ملابس معرضة لتلوث تناثر براز مريض إسهال' },
      { en: 'Correct — gloves, apron, hand hygiene and contaminated equipment handling together', ar: 'صحيح — قفازات ومئزر ونظافة يد ومعاملة معدات كملوثة معا لحماية طاقم' },
      { en: 'hand hygiene only leaves hands and clothing directly exposed', ar: 'نظافة يد فقط تترك يدين وملابس معرضة مباشرة لبراز مريض' },
      { en: 'mask for all specimens ignores contact and splash routes', ar: 'قناع كل عينات يتجاهل طرق تلامس وتناثر براز مريض إسهال' },
    ],
  },
};
