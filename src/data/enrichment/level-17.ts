// Phase 13 enrichment — Level 17 (Evidence-Based Practice, Informatics,
// Nursing Education). Case studies only, per docs/audit-phase13/gaps-level-17.json.
// English first, Arabic underneath. Study material awaiting human clinical review.
import type { EnrichmentMap } from './types';

export const LEVEL_17_ENRICHMENT: EnrichmentMap = {
  'NV-L17-001': {
    caseStudy: {
      patient: 'A nurse on a surgical ward wonders whether early mobilisation after bowel surgery speeds recovery for her older patients, and wants to search the evidence before the next ward meeting.',
      patientAr: 'ممرضة في قسم جراحة تتساءل عما إذا كان التحريك المبكر بعد جراحة الأمعاء يسرّع تعافي مرضاها كبار السن، وتريد البحث في الأدلة قبل اجتماع القسم القادم.',
      vitals: [
        { label: 'Setting', labelAr: 'المكان', value: 'Surgical ward, post-operative day 1 patients' },
        { label: 'Question type', labelAr: 'نوع السؤال', value: 'Foreground: a specific decision' },
        { label: 'Decision needed', labelAr: 'القرار المطلوب', value: 'Mobilise on day 1 or follow usual timing' },
      ],
      reasoningEn: 'A vague worry cannot be searched. The nurse must separate the background knowledge she can get from a textbook (what early mobilisation is) from the foreground decision (does it help these patients), then name the population, intervention, comparison and an outcome that matters to patients before searching.',
      reasoningAr: 'القلق الغامض لا يمكن البحث عنه. يجب أن تفصل الممرضة بين المعرفة الخلفية التي تجدها في كتاب (ما هو التحريك المبكر) وبين قرار الواجهة (هل يفيد هؤلاء المرضى)، ثم تحدد الفئة والتدخل والمقارنة ونتيجة تهم المرضى قبل البحث.',
      steps: [
        { en: 'State the background question and answer it from a textbook first: what early mobilisation involves and why it is proposed.', ar: 'صِغ سؤال الخلفية وأجب عنه من كتاب أولاً: ما الذي يشمله التحريك المبكر ولماذا يُقترح.' },
        { en: 'Define the population precisely: older adults after bowel surgery on this ward, not surgical patients in general.', ar: 'حدّد الفئة بدقة: كبار السن بعد جراحة الأمعاء في هذا القسم، لا مرضى الجراحة عموماً.' },
        { en: 'Name the intervention and the comparison: mobilisation on the first post-operative day versus the ward usual timing.', ar: 'سمِّ التدخل والمقارنة: التحريك في اليوم الأول بعد الجراحة مقابل التوقيت المعتاد في القسم.' },
        { en: 'Choose outcomes that matter to patients, such as time to independent walking and complications, not only staff convenience.', ar: 'اختر نتائج تهم المرضى، مثل الوقت حتى المشي المستقل والمضاعفات، لا راحة الطاقم فقط.' },
        { en: 'Write the full PICO question down and use its terms as the starting point for the literature search.', ar: 'اكتب سؤال PICO كاملاً واستخدم مصطلحاته نقطة بداية للبحث في الأدبيات.' },
      ],
      mistakes: [
        { en: 'Searching with a broad phrase like mobilisation benefits, which returns unmanageable and irrelevant results.', ar: 'البحث بعبارة واسعة مثل فوائد التحريك، ما يعيد نتائج كثيرة غير ذات صلة.' },
        { en: 'Leaving out the comparison, so studies with no control group look as convincing as trials.', ar: 'حذف المقارنة، فتبدو الدراسات بلا مجموعة ضابطة مقنعة مثل التجارب.' },
        { en: 'Picking an outcome patients do not care about and missing the one that would change the decision.', ar: 'اختيار نتيجة لا تهم المرضى وإغفال النتيجة التي تغيّر القرار.' },
      ],
      escalate: [
        { en: 'The question is really about an individual patient who is deteriorating: assess and escalate clinically first, search later.', ar: 'السؤال في الحقيقة عن مريض بعينه يتدهور: قيّم وصعّد سريرياً أولاً، وابحث لاحقاً.' },
        { en: 'The proposed change conflicts with the current guideline or surgeon protocol: raise it through governance, do not change practice alone.', ar: 'التغيير المقترح يتعارض مع الدليل الحالي أو بروتوكول الجرّاح: ارفعه عبر الحوكمة ولا تغيّر الممارسة وحدك.' },
        { en: 'No evidence can be found and the decision is high risk: involve the practice development lead or librarian.', ar: 'لا توجد أدلة والقرار عالي الخطورة: أشرك مسؤول تطوير الممارسة أو أمين المكتبة.' },
      ],
      selfCheck: [
        { q: 'Which part of this case is a background question?', qAr: 'أي جزء من هذه الحالة سؤال خلفية؟', a: 'What early mobilisation involves; it is general knowledge answered from textbooks.', aAr: 'ما الذي يشمله التحريك المبكر؛ فهي معرفة عامة تُجاب من الكتب.' },
        { q: 'Why must the population be described precisely?', qAr: 'لماذا يجب وصف الفئة بدقة؟', a: 'So the studies found match the patients the decision will affect, making the evidence applicable.', aAr: 'حتى تطابق الدراسات المرضى الذين سيؤثر فيهم القرار، فتكون الأدلة قابلة للتطبيق.' },
      ],
    },
  },
  'NV-L17-002': {
    caseStudy: {
      patient: 'A nurse has a clear PICO question about pressure injury prevention with repositioning schedules and must find the best evidence in the hour before her shift ends.',
      patientAr: 'لدى ممرضة سؤال PICO واضح عن الوقاية من إصابات الضغط بجداول تغيير الوضعية، ويجب أن تجد أفضل الأدلة في الساعة المتبقية من ورديتها.',
      vitals: [
        { label: 'Time available', labelAr: 'الوقت المتاح', value: 'About one hour' },
        { label: 'Question type', labelAr: 'نوع السؤال', value: 'Therapy / prevention' },
        { label: 'Sources to try first', labelAr: 'المصادر الأولى', value: 'Cochrane and JBI reviews, then guidelines' },
      ],
      reasoningEn: 'Starting at the top of the evidence hierarchy saves time: a systematic review or guideline may already answer the question. If she must search primary studies, combining keywords with subject headings and Boolean operators keeps the search both sensitive and manageable, and recording the strategy makes it repeatable.',
      reasoningAr: 'البدء من قمة هرم الأدلة يوفّر الوقت: فقد تجيب مراجعة منهجية أو دليل إرشادي عن السؤال أصلاً. وإذا بحثت في الدراسات الأولية، فإن الجمع بين الكلمات المفتاحية والعناوين الموضوعية وعوامل بول يجعل البحث حساساً وقابلاً للإدارة، وتسجيل الاستراتيجية يجعله قابلاً للتكرار.',
      steps: [
        { en: 'Search Cochrane and JBI for a systematic review on repositioning and pressure injury prevention first.', ar: 'ابحث أولاً في Cochrane وJBI عن مراجعة منهجية حول تغيير الوضعية والوقاية من إصابات الضغط.' },
        { en: 'Check current guidelines from bodies such as WHO, NICE or the professional association for a ready recommendation.', ar: 'تحقق من الأدلة الإرشادية الحالية من جهات مثل منظمة الصحة العالمية وNICE أو الجمعية المهنية بحثاً عن توصية جاهزة.' },
        { en: 'If primary studies are needed, search PubMed and CINAHL using subject headings plus keywords to catch synonyms.', ar: 'إذا احتجت دراسات أولية، ابحث في PubMed وCINAHL بالعناوين الموضوعية مع الكلمات المفتاحية لالتقاط المرادفات.' },
        { en: 'Combine concepts with AND to narrow, synonyms with OR to broaden, and use NOT only with great caution.', ar: 'اجمع المفاهيم بـ AND للتضييق، والمرادفات بـ OR للتوسيع، واستخدم NOT بحذر شديد فقط.' },
        { en: 'Record databases, terms and dates so the search can be repeated, checked and updated.', ar: 'سجّل قواعد البيانات والمصطلحات والتواريخ حتى يمكن تكرار البحث والتحقق منه وتحديثه.' },
      ],
      mistakes: [
        { en: 'Starting with a general web search and using the first opinion piece that appears.', ar: 'البدء ببحث عام على الويب واستخدام أول مقال رأي يظهر.' },
        { en: 'Using NOT casually and silently excluding relevant studies that mention the excluded term.', ar: 'استخدام NOT بلا حذر فيستبعد بصمت دراسات ذات صلة تذكر المصطلح المستبعد.' },
        { en: 'Searching one database with one keyword and concluding that no evidence exists.', ar: 'البحث في قاعدة واحدة بكلمة واحدة ثم الاستنتاج أنه لا توجد أدلة.' },
      ],
      escalate: [
        { en: 'Results conflict with the unit protocol: take the evidence to the practice lead rather than changing care alone.', ar: 'النتائج تتعارض مع بروتوكول القسم: اعرض الأدلة على مسؤول الممارسة بدل تغيير الرعاية وحدك.' },
        { en: 'The search returns nothing usable for a high-risk decision: ask the health librarian to review the strategy.', ar: 'البحث لا يعيد شيئاً مفيداً لقرار عالي الخطورة: اطلب من أمين المكتبة الصحية مراجعة الاستراتيجية.' },
        { en: 'A patient needs an immediate decision now: follow the current protocol and search afterwards.', ar: 'مريض يحتاج قراراً فورياً الآن: اتبع البروتوكول الحالي وابحث بعد ذلك.' },
      ],
      selfCheck: [
        { q: 'Why search reviews and guidelines before primary studies?', qAr: 'لماذا نبحث في المراجعات والأدلة قبل الدراسات الأولية؟', a: 'They sit higher in the hierarchy and may already synthesise the primary studies into an answer.', aAr: 'لأنها أعلى في الهرم وقد تكون جمعت الدراسات الأولية أصلاً في إجابة واحدة.' },
        { q: 'What does OR do in a search?', qAr: 'ماذا يفعل OR في البحث؟', a: 'It broadens the search by accepting any of the synonyms joined by OR.', aAr: 'يوسّع البحث بقبول أي من المرادفات المربوطة بـ OR.' },
      ],
    },
  },
  'NV-L17-003': {
    caseStudy: {
      patient: 'A nurse reads a trial claiming a new dressing heals leg ulcers faster. The groups were formed by alternating weeks, many patients dropped out, and neither patients nor assessors were blinded.',
      patientAr: 'تقرأ ممرضة تجربة تدّعي أن ضمادة جديدة تشفي قرح الساق أسرع. تكوّنت المجموعتان بالتناوب أسبوعياً، وانسحب مرضى كثيرون، ولم يُعمَّ المرضى ولا المقيّمون.',
      vitals: [
        { label: 'Allocation', labelAr: 'التوزيع', value: 'Alternating weeks, predictable' },
        { label: 'Blinding', labelAr: 'التعمية', value: 'None' },
        { label: 'Dropouts', labelAr: 'المنسحبون', value: 'Many, reasons unclear' },
      ],
      reasoningEn: 'Randomisation only protects against bias when allocation is truly by chance and concealed, so groups start alike in known and unknown ways. Predictable allocation, no blinding and unexplained attrition each open a door to bias, so the headline claim deserves scepticism until these are examined.',
      reasoningAr: 'العشوائية تحمي من التحيز فقط عندما يكون التوزيع بالصدفة فعلاً ومخفياً، فتبدأ المجموعتان متشابهتين في العوامل المعروفة والمجهولة. والتوزيع المتوقع وغياب التعمية والانسحاب غير المفسَّر يفتح كل منها باباً للتحيز، لذا يستحق الادعاء الرئيسي الشك حتى تُفحص هذه النقاط.',
      steps: [
        { en: 'Check how the random sequence was generated and whether allocation was concealed from recruiters.', ar: 'تحقق من كيفية توليد التسلسل العشوائي وما إذا كان التوزيع مخفياً عن المجندين.' },
        { en: 'Compare the groups at baseline to see whether randomisation actually balanced prognosis.', ar: 'قارن المجموعتين عند البداية لترى ما إذا كانت العشوائية وازنت التوقعات فعلاً.' },
        { en: 'Ask who was blinded; unblinded outcome assessment can inflate apparent benefit.', ar: 'اسأل من عُمّي؛ فتقييم النتائج بلا تعمية قد يضخّم الفائدة الظاهرة.' },
        { en: 'Follow the dropouts: how many left each group, why, and were they analysed in their original groups?', ar: 'تتبّع المنسحبين: كم غادر كل مجموعة ولماذا، وهل حُلّلوا ضمن مجموعاتهم الأصلية؟' },
        { en: 'Judge whether your patient resembles the trial patients before applying the result.', ar: 'احكم ما إذا كان مريضك يشبه مرضى التجربة قبل تطبيق النتيجة.' },
      ],
      mistakes: [
        { en: 'Calling alternating allocation randomisation; it is predictable and open to selection bias.', ar: 'تسمية التوزيع المتناوب عشوائية؛ فهو متوقع ومفتوح لتحيز الاختيار.' },
        { en: 'Confusing randomisation with random sampling; one balances groups, the other selects participants.', ar: 'الخلط بين العشوائية والمعاينة العشوائية؛ فالأولى توازن المجموعات والثانية تختار المشاركين.' },
        { en: 'Reading only the abstract conclusion and ignoring attrition and blinding.', ar: 'قراءة خلاصة الملخص فقط وتجاهل الانسحاب والتعمية.' },
      ],
      escalate: [
        { en: 'A product representative pressures the ward to adopt the dressing on this evidence: refer to the procurement and evidence review process.', ar: 'مندوب منتج يضغط على القسم لاعتماد الضمادة بناء على هذه الأدلة: أحل الأمر إلى عملية الشراء ومراجعة الأدلة.' },
        { en: 'Your patient is deteriorating on the current dressing: escalate clinically regardless of the trial debate.', ar: 'مريضك يتدهور مع الضمادة الحالية: صعّد سريرياً بغض النظر عن جدل التجربة.' },
        { en: 'The trial reports harm signals the abstract omits: raise with the practice lead before any use.', ar: 'التجربة تذكر إشارات ضرر يخفيها الملخص: ارفع الأمر لمسؤول الممارسة قبل أي استخدام.' },
      ],
      selfCheck: [
        { q: 'What does allocation concealment protect against?', qAr: 'ممّ يحمي إخفاء التوزيع؟', a: 'Selection bias: recruiters cannot steer particular patients into a preferred group.', aAr: 'من تحيز الاختيار: فلا يستطيع المجندون توجيه مرضى معينين إلى مجموعة مفضلة.' },
        { q: 'Why do dropouts threaten a trial result?', qAr: 'لماذا يهدد المنسحبون نتيجة التجربة؟', a: 'If leaving is related to outcome or group, the remaining patients no longer represent the randomised comparison.', aAr: 'إذا ارتبط الانسحاب بالنتيجة أو المجموعة، فالمرضى الباقون لا يمثلون المقارنة العشوائية الأصلية.' },
      ],
    },
  },
  'NV-L17-004': {
    caseStudy: {
      patient: 'A nurse reviews two papers about night-shift work and nurse burnout: one follows new graduates for years, the other compares burned-out nurses with colleagues and asks about past rosters.',
      patientAr: 'تراجع ممرضة ورقتين عن العمل الليلي واحتراق الممرضين: إحداهما تتابع الخريجين الجدد لسنوات، والأخرى تقارن الممرضين المحترقين بزملائهم وتسأل عن جداول الماضي.',
      vitals: [
        { label: 'Study A', labelAr: 'الدراسة أ', value: 'Cohort: exposure first, outcomes later' },
        { label: 'Study B', labelAr: 'الدراسة ب', value: 'Case-control: outcome first, look back' },
        { label: 'Shared weakness', labelAr: 'نقطة الضعف المشتركة', value: 'Confounding' },
      ],
      reasoningEn: 'The cohort follows exposure forward, so it can show sequence and absolute risk, but people who choose night shifts differ in other ways, so confounding limits causal claims. The case-control design is efficient for studying an outcome that has already occurred, yet recalled rosters invite recall bias and it cannot give absolute risk.',
      reasoningAr: 'دراسة الأتراب تتابع التعرض إلى الأمام، فتُظهر التسلسل والخطر المطلق، لكن من يختارون الورديات الليلية يختلفون في جوانب أخرى، فيحدّ الالتباس من الادعاءات السببية. أما دراسة الحالة والشاهد ففعالة لدراسة نتيجة حدثت أصلاً، لكن تذكّر الجداول يدعو لتحيز الاستدعاء ولا تعطي خطراً مطلقاً.',
      steps: [
        { en: 'Identify the direction of each design: forward from exposure, or backward from outcome.', ar: 'حدّد اتجاه كل تصميم: إلى الأمام من التعرض، أم إلى الخلف من النتيجة.' },
        { en: 'Ask how exposure and outcome were measured, and whether records beat memory.', ar: 'اسأل كيف قيس التعرض والنتيجة، وما إذا كانت السجلات أفضل من الذاكرة.' },
        { en: 'List likely confounders, such as age, unit workload and caring responsibilities, and check adjustment.', ar: 'اذكر عوامل الالتباس المحتملة، مثل العمر وعبء القسم ومسؤوليات الرعاية، وتحقق من الضبط الإحصائي.' },
        { en: 'Use the cohort for prognosis and absolute risk; use the case-control for efficient exploration of associations.', ar: 'استخدم دراسة الأتراب للتوقعات والخطر المطلق، ودراسة الحالة والشاهد لاستكشاف الارتباطات بكفاءة.' },
        { en: 'State conclusions as association unless the design and adjustment justify stronger language.', ar: 'عبّر عن الاستنتاجات كـارتباط ما لم يبرر التصميم والضبط لغة أقوى.' },
      ],
      mistakes: [
        { en: 'Claiming night shifts cause burnout from an observational association alone.', ar: 'ادعاء أن الورديات الليلية تسبب الاحتراق من ارتباط رصدي وحده.' },
        { en: 'Quoting absolute risk from a case-control study, which the design cannot produce.', ar: 'ذكر خطر مطلق من دراسة حالة وشاهد، وهو ما لا يستطيع التصميم إنتاجه.' },
        { en: 'Ignoring recall bias when burned-out nurses remember rosters differently from colleagues.', ar: 'تجاهل تحيز الاستدعاء عندما يتذكر الممرضون المحترقون الجداول بشكل مختلف عن زملائهم.' },
      ],
      escalate: [
        { en: 'A colleague shows signs of severe burnout now: support and refer through occupational health, do not wait for research.', ar: 'زميل تظهر عليه علامات احتراق شديد الآن: ادعمه وأحله عبر الصحة المهنية ولا تنتظر البحث.' },
        { en: 'Managers propose roster changes based on weak evidence: ask for a proper appraisal and pilot evaluation.', ar: 'الإدارة تقترح تغيير الجداول بناء على أدلة ضعيفة: اطلب تقييماً سليماً وتجربة تقييمية.' },
        { en: 'Unsafe staffing is the real driver in the data: escalate through governance channels.', ar: 'نقص التوظيف غير الآمن هو المحرك الحقيقي في البيانات: صعّد عبر قنوات الحوكمة.' },
      ],
      selfCheck: [
        { q: 'Which design suits a rare outcome, and why?', qAr: 'أي تصميم يناسب نتيجة نادرة ولماذا؟', a: 'Case-control, because it starts with people who already have the outcome instead of following huge numbers.', aAr: 'الحالة والشاهد، لأنه يبدأ بمن لديهم النتيجة أصلاً بدل متابعة أعداد ضخمة.' },
        { q: 'What limits causal inference in both designs?', qAr: 'ما الذي يحدّ من الاستنتاج السببي في التصميمين؟', a: 'Confounding: groups differ in ways other than the exposure that also affect the outcome.', aAr: 'الالتباس: فالمجموعات تختلف في جوانب غير التعرض تؤثر أيضاً في النتيجة.' },
      ],
    },
  },
  'NV-L17-005': {
    caseStudy: {
      patient: 'A nurse reads interview research about why patients with heart failure skip their daily weights, and wonders whether the findings should change her discharge teaching.',
      patientAr: 'تقرأ ممرضة بحثاً بالمقابلات عن سبب تخطي مرضى قصور القلب لوزنهم اليومي، وتتساءل ما إذا كانت النتائج يجب أن تغيّر تعليمها عند الخروج.',
      vitals: [
        { label: 'Method', labelAr: 'الطريقة', value: 'Semi-structured interviews' },
        { label: 'Sample', labelAr: 'العينة', value: 'Small, purposefully chosen' },
        { label: 'Output', labelAr: 'المخرجات', value: 'Themes with exemplar quotes' },
      ],
      reasoningEn: 'Qualitative research explores meaning and experience, so a small purposeful sample is a strength for depth, not a flaw. The nurse should judge trustworthiness and whether the context resembles her patients, because findings transfer to similar settings rather than generalise statistically.',
      reasoningAr: 'البحث النوعي يستكشف المعنى والتجربة، لذا فالعينة الصغيرة المقصودة قوة من أجل العمق لا عيب. ويجب أن تحكم الممرضة على الجدارة بالثقة وما إذا كان السياق يشبه مرضاها، لأن النتائج تنتقل إلى بيئات مشابهة ولا تُعمَّم إحصائياً.',
      steps: [
        { en: 'Check the question fits the method: experience and reasons suit interviews; frequency would not.', ar: 'تحقق أن السؤال يناسب الطريقة: التجربة والأسباب تناسب المقابلات، أما التكرار فلا.' },
        { en: 'See how participants were chosen and whether different viewpoints were deliberately sought.', ar: 'انظر كيف اختير المشاركون وما إذا بُحث عن وجهات نظر مختلفة عمداً.' },
        { en: 'Look for reflexivity: the researcher is the instrument, so their position should be declared.', ar: 'ابحث عن الانعكاسية: فالباحث هو الأداة، لذا يجب إعلان موقعه.' },
        { en: 'Judge whether themes are supported by quotes and whether contrary cases are discussed.', ar: 'احكم ما إذا كانت الموضوعات مدعومة باقتباسات وما إذا نوقشت الحالات المخالفة.' },
        { en: 'Decide transferability by comparing the study setting and patients with your own.', ar: 'قرّر قابلية النقل بمقارنة بيئة الدراسة ومرضاها بمرضاك.' },
      ],
      mistakes: [
        { en: 'Dismissing the study because the sample is small, when depth was the purpose.', ar: 'رفض الدراسة لأن العينة صغيرة، بينما كان العمق هو الهدف.' },
        { en: 'Quoting a theme as a percentage of all heart failure patients.', ar: 'ذكر موضوع كنسبة مئوية من جميع مرضى قصور القلب.' },
        { en: 'Treating one vivid quote as proof without checking the analysis behind it.', ar: 'اعتبار اقتباس حي واحد دليلاً دون فحص التحليل خلفه.' },
      ],
      escalate: [
        { en: 'Interviews reveal patients cannot afford scales or medicines: escalate the access problem, not just the teaching.', ar: 'المقابلات تكشف أن المرضى لا يستطيعون شراء موازين أو أدوية: صعّد مشكلة الوصول لا التعليم فقط.' },
        { en: 'A patient describes stopping treatment because of distress: respond clinically and involve the team.', ar: 'مريض يصف إيقاف العلاج بسبب الضيق: استجب سريرياً وأشرك الفريق.' },
        { en: 'Findings suggest unsafe discharge practice locally: raise through quality governance.', ar: 'النتائج تشير إلى ممارسة خروج غير آمنة محلياً: ارفعها عبر حوكمة الجودة.' },
      ],
      selfCheck: [
        { q: 'Why is a small purposeful sample appropriate here?', qAr: 'لماذا تناسب العينة الصغيرة المقصودة هنا؟', a: 'The aim is depth of understanding of experience, not estimating frequency in a population.', aAr: 'لأن الهدف عمق فهم التجربة لا تقدير التكرار في مجتمع.' },
        { q: 'What replaces statistical generalisation in qualitative work?', qAr: 'ما الذي يحل محل التعميم الإحصائي في العمل النوعي؟', a: 'Transferability: the reader judges similarity between the study context and their own setting.', aAr: 'قابلية النقل: فالقارئ يحكم على التشابه بين سياق الدراسة وبيئته.' },
      ],
    },
  },
  'NV-L17-006': {
    caseStudy: {
      patient: 'Two nurses debate a falls-prevention change: one cites a single small trial, the other a systematic review, and a third colleague quotes a famous professor opinion from a conference.',
      patientAr: 'تتناقش ممرضتان حول تغيير للوقاية من السقوط: إحداهما تستشهد بتجربة صغيرة واحدة، والأخرى بمراجعة منهجية، وزميلة ثالثة تنقل رأي أستاذ مشهور من مؤتمر.',
      vitals: [
        { label: 'Question type', labelAr: 'نوع السؤال', value: 'Therapy / prevention' },
        { label: 'Strongest source', labelAr: 'أقوى مصدر', value: 'Systematic review of trials' },
        { label: 'Weakest source', labelAr: 'أضعف مصدر', value: 'Expert opinion alone' },
      ],
      reasoningEn: 'For a therapy question, designs are ranked by protection against bias, not by the prestige of the author or journal. A systematic review of randomised trials sits at the top, but it is only as strong as the studies inside it, so the team should search high first yet still appraise what they find.',
      reasoningAr: 'في سؤال علاجي، تُرتَّب التصاميم بحسب الحماية من التحيز لا مكانة المؤلف أو المجلة. والمراجعة المنهجية للتجارب العشوائية في القمة، لكنها بقوة الدراسات داخلها فقط، لذا يبحث الفريق في الأعلى أولاً مع تقييم ما يجده.',
      steps: [
        { en: 'Name the question type first, because the hierarchy depends on what is being asked.', ar: 'سمِّ نوع السؤال أولاً، لأن الهرم يعتمد على ما يُسأل عنه.' },
        { en: 'Place each source: systematic review, single trial, observational study, expert opinion.', ar: 'ضع كل مصدر في مكانه: مراجعة منهجية، تجربة واحدة، دراسة رصدية، رأي خبير.' },
        { en: 'Appraise the review itself: weak included studies weaken the whole review.', ar: 'قيّم المراجعة نفسها: فالدراسات الضعيفة المشمولة تضعف المراجعة كلها.' },
        { en: 'Use the best available evidence even if it is not top-tier, and say so honestly.', ar: 'استخدم أفضل الأدلة المتاحة حتى لو لم تكن من القمة، وقل ذلك بصراحة.' },
        { en: 'Record the reasoning so the decision can be revisited when better evidence appears.', ar: 'سجّل التعليل حتى يمكن مراجعة القرار عند ظهور أدلة أفضل.' },
      ],
      mistakes: [
        { en: 'Ranking evidence by journal fame or speaker reputation instead of design.', ar: 'ترتيب الأدلة بشهرة المجلة أو سمعة المتحدث بدل التصميم.' },
        { en: 'Assuming any systematic review automatically beats a well-conducted single trial.', ar: 'افتراض أن أي مراجعة منهجية تتفوق تلقائياً على تجربة واحدة جيدة الإجراء.' },
        { en: 'Refusing to act because no top-tier evidence exists, when patients need a decision now.', ar: 'رفض التصرف لعدم وجود أدلة من القمة، بينما يحتاج المرضى قراراً الآن.' },
      ],
      escalate: [
        { en: 'Falls are happening now on the unit: apply current policy and escalate the pattern, do not wait for the debate.', ar: 'السقوط يحدث الآن في القسم: طبّق السياسة الحالية وصعّد النمط ولا تنتظر الجدل.' },
        { en: 'The change would alter staffing or equipment budgets: take the appraisal to management.', ar: 'التغيير سيؤثر في ميزانيات التوظيف أو المعدات: اعرض التقييم على الإدارة.' },
        { en: 'Sources genuinely conflict at the same level: seek librarian or practice-development help.', ar: 'المصادر تتعارض فعلاً في المستوى نفسه: اطلب مساعدة أمين المكتبة أو تطوير الممارسة.' },
      ],
      selfCheck: [
        { q: 'What does the hierarchy rank?', qAr: 'ماذا يرتّب الهرم؟', a: 'Study designs by their protection against bias for a given question type.', aAr: 'تصاميم الدراسات بحسب حمايتها من التحيز لنوع سؤال معين.' },
        { q: 'When can a systematic review be weak?', qAr: 'متى يمكن أن تكون المراجعة المنهجية ضعيفة؟', a: 'When the studies inside it are biased or poor quality; pooling does not fix weak inputs.', aAr: 'عندما تكون الدراسات داخلها متحيزة أو رديئة الجودة؛ فالتجميع لا يصلح مدخلات ضعيفة.' },
      ],
    },
  },
  'NV-L17-007': {
    caseStudy: {
      patient: 'A nurse finds a systematic review of exercise programmes after stroke. The forest plot shows studies pointing in different directions and the pooled diamond crosses the line of no effect.',
      patientAr: 'تجد ممرضة مراجعة منهجية لبرامج التمرين بعد السكتة. يُظهر مخطط الغابة دراسات تشير في اتجاهات مختلفة والماسة المجمّعة تعبر خط انعدام التأثير.',
      vitals: [
        { label: 'Review type', labelAr: 'نوع المراجعة', value: 'Systematic review with meta-analysis' },
        { label: 'Forest plot', labelAr: 'مخطط الغابة', value: 'Studies disagree; diamond crosses no effect' },
        { label: 'Key checks', labelAr: 'الفحوص الأساسية', value: 'Protocol, heterogeneity, publication bias' },
      ],
      reasoningEn: 'A review earns trust through a pre-published protocol, duplicate screening and risk-of-bias appraisal, making it repeatable unlike a narrative review. Pooling raises precision only when studies are similar enough; wide disagreement signals heterogeneity, and a diamond crossing no effect means benefit is unproven, not disproven.',
      reasoningAr: 'تكسب المراجعة الثقة ببروتوكول منشور مسبقاً وفرز مزدوج وتقييم خطر التحيز، فتكون قابلة للتكرار بخلاف المراجعة السردية. والتجميع يرفع الدقة فقط عندما تتشابه الدراسات بما يكفي؛ والاختلاف الواسع يشير إلى عدم التجانس، والماسة العابرة لخط انعدام التأثير تعني أن الفائدة غير مثبتة لا منفية.',
      steps: [
        { en: 'Check for a pre-published protocol fixing the question, sources and eligibility criteria.', ar: 'تحقق من بروتوكول منشور مسبقاً يثبّت السؤال والمصادر ومعايير الأهلية.' },
        { en: 'Confirm independent duplicate screening and risk-of-bias appraisal of included studies.', ar: 'تأكد من الفرز المزدوج المستقل وتقييم خطر التحيز في الدراسات المشمولة.' },
        { en: 'Read the forest plot study by study before looking at the pooled diamond.', ar: 'اقرأ مخطط الغابة دراسة دراسة قبل النظر إلى الماسة المجمّعة.' },
        { en: 'Ask whether populations, interventions and outcomes were similar enough to combine.', ar: 'اسأل ما إذا كانت الفئات والتدخلات والنتائج متشابهة بما يكفي للجمع.' },
        { en: 'Consider publication bias: small negative studies may be missing from the plot.', ar: 'فكّر في تحيز النشر: فقد تغيب دراسات سلبية صغيرة عن المخطط.' },
      ],
      mistakes: [
        { en: 'Treating the pooled number as truth while ignoring that studies strongly disagree.', ar: 'اعتبار الرقم المجمّع حقيقة مع تجاهل اختلاف الدراسات الشديد.' },
        { en: 'Calling a narrative review systematic because it contains many references.', ar: 'تسمية مراجعة سردية منهجية لأنها تحتوي مراجع كثيرة.' },
        { en: 'Concluding exercise is useless when the interval includes both benefit and no effect.', ar: 'الاستنتاج أن التمرين عديم الفائدة بينما يشمل المجال الفائدة وانعدام التأثير معاً.' },
      ],
      escalate: [
        { en: 'Your patient cannot participate safely today: escalate the clinical issue, not the literature question.', ar: 'مريضك لا يستطيع المشاركة بأمان اليوم: صعّد المشكلة السريرية لا سؤال الأدبيات.' },
        { en: 'The review would change a funded service: take the appraisal to the service lead.', ar: 'المراجعة ستغيّر خدمة ممولة: اعرض التقييم على مسؤول الخدمة.' },
        { en: 'A newer review contradicts this one: ask the librarian which is current before acting.', ar: 'مراجعة أحدث تناقض هذه: اسأل أمين المكتبة أيهما الحالي قبل التصرف.' },
      ],
      selfCheck: [
        { q: 'What makes a review systematic rather than narrative?', qAr: 'ما الذي يجعل المراجعة منهجية لا سردية؟', a: 'A pre-set protocol, comprehensive search, explicit eligibility, duplicate screening and bias appraisal, so it is repeatable.', aAr: 'بروتوكول محدد مسبقاً وبحث شامل وأهلية صريحة وفرز مزدوج وتقييم تحيز، فتكون قابلة للتكرار.' },
        { q: 'What does the diamond crossing no effect mean?', qAr: 'ماذا يعني عبور الماسة خط انعدام التأثير؟', a: 'The pooled data are consistent with no benefit; benefit is not established.', aAr: 'البيانات المجمّعة متوافقة مع انعدام الفائدة؛ فالفائدة غير مثبتة.' },
      ],
    },
  },
  'NV-L17-008': {
    caseStudy: {
      patient: 'A unit adopts an evidence-based oral care bundle for ventilated patients, but three months later audits show it is done on only some shifts, especially at night.',
      patientAr: 'يعتمد قسم حزمة عناية بالفم مبنية على الأدلة لمرضى التنفس الصناعي، لكن بعد ثلاثة أشهر تُظهر التدقيقات أنها تُنفَّذ في بعض الورديات فقط، خاصة ليلاً.',
      vitals: [
        { label: 'Intervention', labelAr: 'التدخل', value: 'Oral care bundle, ventilated patients' },
        { label: 'Audit finding', labelAr: 'نتيجة التدقيق', value: 'Done inconsistently, worst at night' },
        { label: 'Likely cause', labelAr: 'السبب المرجح', value: 'System and workflow, not knowledge' },
      ],
      reasoningEn: 'Uptake failures are usually system failures, not knowledge failures, so more lectures will not fix a night-shift workflow problem. The team should adapt delivery to local staffing and supplies while keeping the active ingredient of the bundle, then test small changes with PDSA cycles and audit feedback.',
      reasoningAr: 'إخفاقات التبنّي عادة إخفاقات نظام لا معرفة، لذا لن تصلح محاضرات إضافية مشكلة سير عمل في الوردية الليلية. يجب أن يكيّف الفريق التنفيذ مع التوظيف والإمدادات المحلية مع الحفاظ على المكوّن الفعّال للحزمة، ثم يختبر تغييرات صغيرة بدورات PDSA وتغذية راجعة من التدقيق.',
      steps: [
        { en: 'Ask night staff what blocks the bundle: supplies, timing, staffing or unclear ownership.', ar: 'اسأل طاقم الليل عما يعيق الحزمة: الإمدادات أو التوقيت أو التوظيف أو غموض المسؤولية.' },
        { en: 'Adapt delivery, such as stocking kits at the bedside, while keeping the active ingredient unchanged.', ar: 'كيّف التنفيذ، مثل وضع العدد بجانب السرير، مع إبقاء المكوّن الفعّال دون تغيير.' },
        { en: 'Use champions, reminders and checklists built into the existing workflow.', ar: 'استخدم مناصرين وتذكيرات وقوائم تحقق مدمجة في سير العمل القائم.' },
        { en: 'Test the change small with a PDSA cycle on one shift before spreading it.', ar: 'اختبر التغيير على نطاق صغير بدورة PDSA في وردية واحدة قبل تعميمه.' },
        { en: 'Feed audit results back to the unit and document the adaptation and its rationale.', ar: 'أعد نتائج التدقيق إلى القسم ووثّق التكييف ومبرراته.' },
      ],
      mistakes: [
        { en: 'Blaming nurses and repeating education when the barrier is supplies or workflow.', ar: 'لوم الممرضين وتكرار التعليم بينما العائق هو الإمدادات أو سير العمل.' },
        { en: 'Adapting away the active ingredient and keeping only the paperwork.', ar: 'تكييف المكوّن الفعّال بعيداً والإبقاء على الأوراق فقط.' },
        { en: 'Launching unit-wide without a small test, so problems scale up too.', ar: 'الإطلاق على القسم كله دون اختبار صغير، فتكبر المشاكل أيضاً.' },
      ],
      escalate: [
        { en: 'Staffing levels make the bundle unsafe to deliver: escalate staffing through management.', ar: 'مستويات التوظيف تجعل تنفيذ الحزمة غير آمن: صعّد التوظيف عبر الإدارة.' },
        { en: 'A patient shows signs of ventilator-associated harm now: escalate clinically at once.', ar: 'مريض تظهر عليه علامات ضرر مرتبط بجهاز التنفس الآن: صعّد سريرياً فوراً.' },
        { en: 'Supplies repeatedly run out despite local fixes: escalate to procurement with audit data.', ar: 'الإمدادات تنفد مراراً رغم الحلول المحلية: صعّد إلى المشتريات مع بيانات التدقيق.' },
      ],
      selfCheck: [
        { q: 'Why do uptake failures usually need system fixes?', qAr: 'لماذا تحتاج إخفاقات التبنّي عادة إصلاحات نظام؟', a: 'Staff often know what to do; workflow, supplies and ownership block them from doing it reliably.', aAr: 'الطاقم غالباً يعرف ما يجب فعله؛ فسير العمل والإمدادات والمسؤولية تعيق التنفيذ الموثوق.' },
        { q: 'What must adaptation preserve?', qAr: 'ما الذي يجب أن يحافظ عليه التكييف؟', a: 'The active ingredient that produces the benefit; only the delivery around it should change.', aAr: 'المكوّن الفعّال الذي ينتج الفائدة؛ ويتغير التنفيذ حوله فقط.' },
      ],
    },
  },
  'NV-L17-009': {
    caseStudy: {
      patient: 'A nurse must decide about a preventive treatment for a patient who dislikes taking medicines. The guideline recommendation is conditional, and the patient asks what she should do.',
      patientAr: 'يجب أن تقرر ممرضة بشأن علاج وقائي لمريضة لا تحب تناول الأدوية. توصية الدليل مشروطة، والمريضة تسأل عما يجب أن تفعله.',
      vitals: [
        { label: 'Recommendation', labelAr: 'التوصية', value: 'Conditional, not strong' },
        { label: 'Patient values', labelAr: 'قيم المريضة', value: 'Dislikes daily medicines' },
        { label: 'Certainty', labelAr: 'اليقين', value: 'Graded separately from strength' },
      ],
      reasoningEn: 'Certainty of evidence and strength of recommendation are graded separately. A conditional recommendation means benefits and harms are closely balanced or values differ, so the right action is a discussion with the patient, while a strong recommendation would mean benefits clearly outweigh harms for most patients.',
      reasoningAr: 'يُدرَّج يقين الأدلة وقوة التوصية بشكل منفصل. والتوصية المشروطة تعني أن الفوائد والأضرار متقاربة أو القيم تختلف، فالتصرف الصحيح نقاش مع المريضة، بينما التوصية القوية تعني أن الفوائد تفوق الأضرار بوضوح لمعظم المرضى.',
      steps: [
        { en: 'Check how the guideline was made: systematic review and a multidisciplinary panel.', ar: 'تحقق كيف صُنع الدليل: مراجعة منهجية ولجنة متعددة التخصصات.' },
        { en: 'Read the certainty grade and the strength of recommendation as two separate judgements.', ar: 'اقرأ درجة اليقين وقوة التوصية كحكمين منفصلين.' },
        { en: 'For a conditional recommendation, explore what matters to this patient before deciding.', ar: 'في التوصية المشروطة، استكشف ما يهم هذه المريضة قبل القرار.' },
        { en: 'Distinguish the guideline recommendation from the unit protocol that specifies local steps.', ar: 'ميّز بين توصية الدليل وبروتوكول القسم الذي يحدد الخطوات المحلية.' },
        { en: 'Document the shared decision and what would trigger review.', ar: 'وثّق القرار المشترك وما الذي سيستدعي المراجعة.' },
      ],
      mistakes: [
        { en: 'Treating a conditional recommendation as an order that overrides patient values.', ar: 'اعتبار التوصية المشروطة أمراً يتجاوز قيم المريضة.' },
        { en: 'Assuming strong recommendation means high-certainty evidence; they are graded separately.', ar: 'افتراض أن التوصية القوية تعني أدلة عالية اليقين؛ فهما يُدرَّجان منفصلين.' },
        { en: 'Ignoring declared conflicts of interest in the guideline panel.', ar: 'تجاهل تضارب المصالح المعلن في لجنة الدليل.' },
      ],
      escalate: [
        { en: 'The patient decision conflicts with a mandatory safety protocol: involve the prescriber and document.', ar: 'قرار المريضة يتعارض مع بروتوكول سلامة إلزامي: أشرك الواصف ووثّق.' },
        { en: 'The guideline is outdated or a newer version exists: check before applying it.', ar: 'الدليل قديم أو توجد نسخة أحدث: تحقق قبل تطبيقه.' },
        { en: 'The patient lacks capacity for this decision: follow capacity and best-interests processes.', ar: 'المريضة تفتقر الأهلية لهذا القرار: اتبع عمليات الأهلية والمصلحة الفضلى.' },
      ],
      selfCheck: [
        { q: 'What does a conditional recommendation require at the bedside?', qAr: 'ماذا تتطلب التوصية المشروطة عند السرير؟', a: 'A discussion of benefits, harms and the patient values, because the right choice varies between patients.', aAr: 'نقاشاً حول الفوائد والأضرار وقيم المريضة، لأن الخيار الصحيح يختلف بين المرضى.' },
        { q: 'How do a guideline and a protocol differ?', qAr: 'كيف يختلف الدليل عن البروتوكول؟', a: 'The guideline recommends; the protocol specifies the steps a unit will follow.', aAr: 'الدليل يوصي، والبروتوكول يحدد الخطوات التي سيتبعها القسم.' },
      ],
    },
  },
  'NV-L17-010': {
    caseStudy: {
      patient: 'A unit wants to reduce missed care. One nurse proposes counting how often tasks are missed; another wants to interview nurses about why it happens. The manager asks which study to fund.',
      patientAr: 'يريد قسم تقليل الرعاية الفائتة. تقترح ممرضة عدّ مرات فوات المهام، وأخرى تريد مقابلة الممرضين عن سبب حدوثه. والمديرة تسأل أي دراسة تموّل.',
      vitals: [
        { label: 'Question 1', labelAr: 'السؤال الأول', value: 'How often: quantitative' },
        { label: 'Question 2', labelAr: 'السؤال الثاني', value: 'Why and how it feels: qualitative' },
        { label: 'Best answer', labelAr: 'أفضل إجابة', value: 'Mixed methods may serve both' },
      ],
      reasoningEn: 'The two approaches answer different kinds of question: quantitative work measures and compares with numbers, qualitative work explores meaning through words and observation. Counting missed tasks without understanding reasons, or hearing reasons without knowing scale, leaves the manager half-blind; mixing methods can give both.',
      reasoningAr: 'المنهجان يجيبان عن نوعين مختلفين من الأسئلة: العمل الكمي يقيس ويقارن بالأرقام، والعمل النوعي يستكشف المعنى بالكلمات والملاحظة. وعدّ المهام الفائتة دون فهم الأسباب، أو سماع الأسباب دون معرفة الحجم، يترك المديرة نصف عمياء؛ ومزج الطرق يعطي الاثنين.',
      steps: [
        { en: 'State the decision the study must inform before choosing a method.', ar: 'حدّد القرار الذي يجب أن تخدمه الدراسة قبل اختيار الطريقة.' },
        { en: 'Use quantitative counting to size the problem and compare shifts or units.', ar: 'استخدم العدّ الكمي لتحديد حجم المشكلة ومقارنة الورديات أو الأقسام.' },
        { en: 'Use interviews or observation to learn reasons, workarounds and moral distress.', ar: 'استخدم المقابلات أو الملاحظة لمعرفة الأسباب والحلول الالتفافية والضيق الأخلاقي.' },
        { en: 'Plan how the two strands will be integrated, not just run side by side.', ar: 'خطط لكيفية دمج المسارين لا تشغيلهما جنباً إلى جنب فقط.' },
        { en: 'Report numbers with intervals and themes with quotes, each judged by its own standards.', ar: 'اعرض الأرقام بمجالات والموضوعات باقتباسات، ويُحكم على كل بمعاييره.' },
      ],
      mistakes: [
        { en: 'Treating statistical significance as clinical importance when reading the counts.', ar: 'اعتبار الدلالة الإحصائية أهمية سريرية عند قراءة الأعداد.' },
        { en: 'Asking interviewees to estimate percentages and treating answers as measurements.', ar: 'سؤال المقابَلين تقدير نسب مئوية واعتبار الإجابات قياسات.' },
        { en: 'Choosing the method by habit or fashion instead of by the question.', ar: 'اختيار الطريقة بالعادة أو الموضة بدل السؤال.' },
      ],
      escalate: [
        { en: 'Missed care is harming patients today: escalate staffing and safety now, study in parallel.', ar: 'الرعاية الفائتة تضر المرضى اليوم: صعّد التوظيف والسلامة الآن وادرس بالتوازي.' },
        { en: 'Staff fear blame from the study: involve governance and guarantee anonymous reporting.', ar: 'الطاقم يخشى اللوم من الدراسة: أشرك الحوكمة واضمن الإبلاغ المجهول.' },
        { en: 'Results will be used to cut posts: demand proper appraisal before decisions.', ar: 'النتائج ستُستخدم لقطع وظائف: طالب بتقييم سليم قبل القرارات.' },
      ],
      selfCheck: [
        { q: 'Which approach answers how often, and which answers why?', qAr: 'أي منهج يجيب كم مرة وأي يجيب لماذا؟', a: 'Quantitative measures frequency; qualitative explores reasons and meaning.', aAr: 'الكمي يقيس التكرار، والنوعي يستكشف الأسباب والمعنى.' },
        { q: 'Why mix methods here?', qAr: 'لماذا نمزج الطرق هنا؟', a: 'The manager needs both the scale of missed care and the reasons behind it to act well.', aAr: 'المديرة تحتاج حجم الرعاية الفائتة والأسباب خلفها معاً للتصرف جيداً.' },
      ],
    },
  },
  'NV-L17-011': {
    caseStudy: {
      patient: 'A nurse reads that a new falls intervention was statistically significant in a huge study, but the confidence interval for the benefit is very narrow and close to no effect.',
      patientAr: 'تقرأ ممرضة أن تدخلاً جديداً للسقوط كان دالاً إحصائياً في دراسة ضخمة، لكن مجال الثقة للفائدة ضيق جداً وقريب من انعدام التأثير.',
      vitals: [
        { label: 'P value', labelAr: 'قيمة p', value: 'Small: data unlikely under no effect' },
        { label: 'Confidence interval', labelAr: 'مجال الثقة', value: 'Narrow, close to no effect' },
        { label: 'Interpretation', labelAr: 'التفسير', value: 'Precise but possibly trivial benefit' },
      ],
      reasoningEn: 'A p value is the probability of data like these if there were truly no effect; it is not the probability the null is true, and huge samples make tiny effects significant. The confidence interval shows both precision and size: narrow and near no effect means a precisely estimated small benefit, which may not justify cost or effort.',
      reasoningAr: 'قيمة p هي احتمال بيانات كهذه لو لم يوجد تأثير فعلاً؛ وليست احتمال صحة فرضية العدم، والعينات الضخمة تجعل التأثيرات الضئيلة دالة. ومجال الثقة يُظهر الدقة والحجم معاً: ضيق وقريب من انعدام التأثير يعني فائدة صغيرة مقدّرة بدقة، قد لا تبرر التكلفة أو الجهد.',
      steps: [
        { en: 'Read the effect size first, then the interval, then the p value.', ar: 'اقرأ حجم التأثير أولاً ثم المجال ثم قيمة p.' },
        { en: 'Check the interval width for precision and its position for size of benefit.', ar: 'افحص عرض المجال للدقة وموضعه لحجم الفائدة.' },
        { en: 'Ask whether the whole interval lies above a benefit patients would notice.', ar: 'اسأل ما إذا كان المجال كله فوق فائدة يلاحظها المرضى.' },
        { en: 'Prefer absolute measures and number needed to treat over relative risk alone.', ar: 'فضّل المقاييس المطلقة وعدد اللازم علاجهم على الخطر النسبي وحده.' },
        { en: 'Weigh the small benefit against cost, burden and harms before recommending adoption.', ar: 'وازن الفائدة الصغيرة مقابل التكلفة والعبء والأضرار قبل التوصية بالاعتماد.' },
      ],
      mistakes: [
        { en: 'Saying significant means important; it only addresses chance under the null.', ar: 'القول إن الدال يعني المهم؛ فهو يعالج الصدفة تحت فرضية العدم فقط.' },
        { en: 'Reading the p value as the probability the treatment works.', ar: 'قراءة قيمة p كاحتمال أن العلاج يعمل.' },
        { en: 'Ignoring an interval that crosses no effect and claiming proven benefit.', ar: 'تجاهل مجال يعبر انعدام التأثير وادعاء فائدة مثبتة.' },
      ],
      escalate: [
        { en: 'A vendor uses significance claims to sell the product: refer to evidence review before purchase.', ar: 'بائع يستخدم ادعاءات الدلالة لبيع المنتج: أحل إلى مراجعة الأدلة قبل الشراء.' },
        { en: 'Falls risk for a specific patient is high now: act on assessment, not study statistics.', ar: 'خطر سقوط مريض معين عالٍ الآن: تصرف بناء على التقييم لا إحصاءات الدراسة.' },
        { en: 'Numbers in the report contradict each other: ask a statistician or librarian to check.', ar: 'الأرقام في التقرير متناقضة: اطلب من إحصائي أو أمين مكتبة التحقق.' },
      ],
      selfCheck: [
        { q: 'What does a small p value actually say?', qAr: 'ماذا تقول قيمة p الصغيرة فعلاً؟', a: 'Data this extreme would be unlikely if there were truly no effect; it says nothing about effect size.', aAr: 'بيانات بهذا التطرف غير مرجحة لو لم يوجد تأثير فعلاً؛ ولا تقول شيئاً عن حجم التأثير.' },
        { q: 'Why read the confidence interval?', qAr: 'لماذا نقرأ مجال الثقة؟', a: 'Its width shows precision and its position shows how large the effect plausibly is.', aAr: 'عرضه يُظهر الدقة وموضعه يُظهر الحجم المرجح للتأثير.' },
      ],
    },
  },
  'NV-L17-012': {
    caseStudy: {
      patient: 'A nurse researcher wants to recruit her own patients with dementia into a study of a new care routine, and plans to ask families to sign quickly during a busy clinic.',
      patientAr: 'تريد ممرضة باحثة تجنيد مرضاها المصابين بالخرف في دراسة روتين رعاية جديد، وتخطط أن تطلب من العائلات التوقيع سريعاً أثناء عيادة مزدحمة.',
      vitals: [
        { label: 'Population', labelAr: 'الفئة', value: 'Patients with dementia: vulnerable' },
        { label: 'Recruiter', labelAr: 'المجنِّدة', value: 'Their own nurse: dependency risk' },
        { label: 'Consent plan', labelAr: 'خطة الموافقة', value: 'Quick signature in busy clinic' },
      ],
      reasoningEn: 'Real informed consent needs capacity, information and voluntariness together. Recruiting patients who depend on the researcher threatens voluntariness, dementia requires capacity assessment and safeguards, and a rushed signature is not informed consent. Autonomy, beneficence, non-maleficence and justice all apply, with ethics review before anyone is approached.',
      reasoningAr: 'الموافقة المستنيرة الحقيقية تحتاج الأهلية والمعلومات والطوعية معاً. وتجنيد مرضى يعتمدون على الباحثة يهدد الطوعية، والخرف يتطلب تقييم أهلية وضمانات، والتوقيع المتعجل ليس موافقة مستنيرة. وتنطبق الاستقلالية والإحسان وعدم الإضرار والعدالة، مع مراجعة أخلاقية قبل مقاربة أي شخص.',
      steps: [
        { en: 'Obtain ethics approval before recruiting anyone, with safeguards for vulnerable participants.', ar: 'احصل على موافقة أخلاقية قبل تجنيد أي شخص، مع ضمانات للمشاركين الضعفاء.' },
        { en: 'Separate roles: someone not responsible for the patient care should invite participation.', ar: 'افصل الأدوار: شخص غير مسؤول عن رعاية المريض يدعو للمشاركة.' },
        { en: 'Assess capacity for this decision and involve appropriate representatives where required.', ar: 'قيّم الأهلية لهذا القرار وأشرك الممثلين المناسبين عند الحاجة.' },
        { en: 'Disclose purpose, risks, benefits, alternatives, data use and the right to withdraw without penalty.', ar: 'افصح عن الهدف والمخاطر والفوائد والبدائل واستخدام البيانات وحق الانسحاب دون عقوبة.' },
        { en: 'Give time to decide away from the busy clinic and check understanding, not just signature.', ar: 'أعطِ وقتاً للقرار بعيداً عن العيادة المزدحمة وتحقق من الفهم لا التوقيع فقط.' },
      ],
      mistakes: [
        { en: 'Treating a signed form as consent when information and voluntariness were absent.', ar: 'اعتبار نموذج موقع موافقة بينما غابت المعلومات والطوعية.' },
        { en: 'Recruiting dependent patients who may fear care will suffer if they refuse.', ar: 'تجنيد مرضى معتمدين قد يخشون تضرر الرعاية إن رفضوا.' },
        { en: 'Selecting only convenient participants and calling it fair selection.', ar: 'اختيار المشاركين المريحين فقط وتسميته اختياراً عادلاً.' },
      ],
      escalate: [
        { en: 'Pressure to start before ethics approval: stop and escalate to the research governance office.', ar: 'ضغط للبدء قبل الموافقة الأخلاقية: توقف وصعّد إلى مكتب حوكمة البحث.' },
        { en: 'A participant shows distress or wishes to withdraw: stop their participation and support them.', ar: 'مشارك يظهر ضيقاً أو يرغب بالانسحاب: أوقف مشاركته وادعمه.' },
        { en: 'Suspected fabrication or falsification of data: report through research misconduct channels.', ar: 'اشتباه في تلفيق أو تزوير بيانات: أبلغ عبر قنوات سوء السلوك البحثي.' },
      ],
      selfCheck: [
        { q: 'What three elements make consent real?', qAr: 'ما العناصر الثلاثة التي تجعل الموافقة حقيقية؟', a: 'Capacity, adequate information and voluntariness, all present together.', aAr: 'الأهلية والمعلومات الكافية والطوعية، مجتمعة كلها.' },
        { q: 'Why should the treating nurse not recruit her own patients?', qAr: 'لماذا لا تجنّد الممرضة المعالجة مرضاها؟', a: 'Dependency can make refusal feel unsafe, undermining voluntariness.', aAr: 'لأن الاعتماد قد يجعل الرفض يبدو غير آمن، فيقوّض الطوعية.' },
      ],
    },
  },
  'NV-L17-013': {
    caseStudy: {
      patient: 'A patient arrives in the emergency department unable to speak. The electronic record shows a drug allergy from a previous admission, but a copied-forward note also lists a medicine stopped long ago.',
      patientAr: 'يصل مريض إلى الطوارئ غير قادر على الكلام. يُظهر السجل الإلكتروني حساسية دوائية من دخول سابق، لكن ملاحظة منسوخة تذكر أيضاً دواء أُوقف منذ زمن.',
      vitals: [
        { label: 'Blood pressure', labelAr: 'ضغط الدم', value: '142/84 mmHg' },
        { label: 'Heart rate', labelAr: 'نبض القلب', value: '96/min' },
        { label: 'Record alert', labelAr: 'تنبيه السجل', value: 'Allergy flagged; old medicine copied forward' },
      ],
      reasoningEn: 'One record across encounters is a safety gain: structured allergy data and decision support can prevent a harmful prescription for a patient who cannot speak. But copy-forward creates new risk, carrying stale information that looks current. The nurse must verify the record against the patient, family and medicines brought in.',
      reasoningAr: 'سجل واحد عبر الزيارات مكسب سلامة: فبيانات الحساسية المنظمة ودعم القرار قد يمنعان وصفاً ضاراً لمريض لا يستطيع الكلام. لكن النسخ إلى الأمام يخلق خطراً جديداً بحمل معلومات قديمة تبدو حالية. يجب أن تتحقق الممرضة من السجل مقابل المريض والعائلة والأدوية المحضرة.',
      steps: [
        { en: 'Read the allergy banner and structured allergy field before any medicine is prepared.', ar: 'اقرأ شريط الحساسية وحقل الحساسية المنظم قبل تحضير أي دواء.' },
        { en: 'Reconcile the medicine list with what the family brought and what was actually being taken.', ar: 'طابق قائمة الأدوية مع ما أحضرته العائلة وما كان يُتناول فعلاً.' },
        { en: 'Flag the copied-forward stopped medicine for correction so it does not drive orders.', ar: 'علّم الدواء الموقوف المنسوخ للتصحيح حتى لا يقود الأوامر.' },
        { en: 'Use barcode administration to link drug, patient and nurse at giving.', ar: 'استخدم الإعطاء بالباركود لربط الدواء والمريض والممرضة عند الإعطاء.' },
        { en: 'Document verification steps; the record is also the legal account of care.', ar: 'وثّق خطوات التحقق؛ فالسجل أيضاً هو الحساب القانوني للرعاية.' },
      ],
      mistakes: [
        { en: 'Trusting copied-forward text as if it were freshly assessed.', ar: 'الثقة بالنص المنسوخ كأنه قُيّم حديثاً.' },
        { en: 'Overriding an allergy alert without checking why it fired.', ar: 'تجاوز تنبيه حساسية دون فحص سبب ظهوره.' },
        { en: 'Charting under a shared login so actions cannot be attributed.', ar: 'التسجيل بدخول مشترك فلا يمكن نسبة الأفعال.' },
      ],
      escalate: [
        { en: 'An order conflicts with the recorded allergy: stop, do not give, and contact the prescriber.', ar: 'أمر يتعارض مع الحساسية المسجلة: توقف ولا تعطِ واتصل بالواصف.' },
        { en: 'The record appears to belong to another patient: halt and escalate to informatics and management.', ar: 'السجل يبدو لمريض آخر: توقف وصعّد إلى المعلوماتية والإدارة.' },
        { en: 'System downtime removes allergy checking: follow downtime procedure and double-check manually.', ar: 'توقف النظام يزيل فحص الحساسية: اتبع إجراء التوقف وتحقق يدوياً مرتين.' },
      ],
      selfCheck: [
        { q: 'Name one safety gain and one new risk of the electronic record.', qAr: 'اذكر مكسب سلامة وخطراً جديداً للسجل الإلكتروني.', a: 'Gain: structured allergy data and interaction alerts. Risk: copy-forward carrying stale information as if current.', aAr: 'المكسب: بيانات حساسية منظمة وتنبيهات تفاعل. الخطر: النسخ إلى الأمام يحمل معلومات قديمة كأنها حالية.' },
        { q: 'What does barcode administration link?', qAr: 'ماذا يربط الإعطاء بالباركود؟', a: 'The drug, the patient and the nurse giving it, checking identity against the order.', aAr: 'الدواء والمريض والممرضة المعطية، مع فحص الهوية مقابل الأمر.' },
      ],
    },
  },
  'NV-L17-014': {
    caseStudy: {
      patient: 'A night nurse hands over a patient whose chart says settled overnight, but the patient was in fact restless, received extra analgesia and had a falling urine output that nobody recorded.',
      patientAr: 'تسلّم ممرضة ليل مريضاً يقول سجله إنه هادئ طوال الليل، لكنه كان في الحقيقة قلقاً وتلقى مسكناً إضافياً وانخفض إخراج بوله دون أن يسجل أحد.',
      vitals: [
        { label: 'Chart entry', labelAr: 'قيد السجل', value: 'Settled overnight (only entry)' },
        { label: 'Actual events', labelAr: 'الأحداث الفعلية', value: 'Restlessness, extra analgesia given' },
        { label: 'Missing data', labelAr: 'البيانات المفقودة', value: 'Urine output trend not recorded' },
      ],
      reasoningEn: 'Documentation communicates, supports decisions, evidences care and forms the legal record; undocumented care is hard to prove and invisible trends cannot trigger help. A defensible note shows assessment, action, response and plan, written for a reader who has never met the patient.',
      reasoningAr: 'التوثيق يتواصل ويدعم القرارات ويثبت الرعاية ويشكّل السجل القانوني؛ والرعاية غير الموثقة يصعب إثباتها والاتجاهات غير المرئية لا تستدعي المساعدة. والملاحظة القابلة للدفاع تُظهر التقييم والفعل والاستجابة والخطة، مكتوبة لقارئ لم يقابل المريض أبداً.',
      steps: [
        { en: 'Assess the patient now and record objective findings with times.', ar: 'قيّم المريض الآن وسجّل النتائج الموضوعية مع الأوقات.' },
        { en: 'Use a clear format such as SOAP or focus charting: data, action, response.', ar: 'استخدم صيغة واضحة مثل SOAP أو التسجيل المركز: البيانات والفعل والاستجابة.' },
        { en: 'Record the analgesia given, its effect, and the urine output measured.', ar: 'سجّل المسكن المعطى وتأثيره وإخراج البول المقاس.' },
        { en: 'Add a late entry honestly labelled with the actual time of events, never backdate silently.', ar: 'أضف قيداً متأخراً موسوماً بصدق بوقت الأحداث الفعلي، ولا تؤرخ رجعياً بصمت أبداً.' },
        { en: 'Hand over the trend and the plan, not only the latest single value.', ar: 'سلّم الاتجاه والخطة لا أحدث قيمة مفردة فقط.' },
      ],
      mistakes: [
        { en: 'Writing vague settled when assessment findings tell a different story.', ar: 'كتابة هادئ غامضة بينما نتائج التقييم تحكي قصة مختلفة.' },
        { en: 'Recording the action but not the patient response to it.', ar: 'تسجيل الفعل دون استجابة المريض له.' },
        { en: 'Copying a previous note forward so yesterday assessment masquerades as today.', ar: 'نسخ ملاحظة سابقة إلى الأمام فيتنكر تقييم الأمس كتقييم اليوم.' },
      ],
      escalate: [
        { en: 'Falling urine output with restlessness: escalate for medical review now.', ar: 'انخفاض إخراج البول مع القلق: صعّد للمراجعة الطبية الآن.' },
        { en: 'You discover records were altered: report through governance, do not amend them yourself.', ar: 'تكتشف تعديل سجلات: أبلغ عبر الحوكمة ولا تعدّلها بنفسك.' },
        { en: 'Workload repeatedly prevents contemporaneous notes: escalate the system problem.', ar: 'عبء العمل يمنع مراراً الملاحظات المعاصرة: صعّد مشكلة النظام.' },
      ],
      selfCheck: [
        { q: 'What four elements should every note show?', qAr: 'ما العناصر الأربعة التي يجب أن تُظهرها كل ملاحظة؟', a: 'Assessment, action, response and plan.', aAr: 'التقييم والفعل والاستجابة والخطة.' },
        { q: 'Why is undocumented care a problem beyond paperwork?', qAr: 'لماذا الرعاية غير الموثقة مشكلة تتجاوز الأوراق؟', a: 'The next clinician cannot see trends or decisions, and the care is hard to prove legally.', aAr: 'لا يستطيع الطبيب التالي رؤية الاتجاهات أو القرارات، ويصعب إثبات الرعاية قانونياً.' },
      ],
    },
  },
  'NV-L17-015': {
    caseStudy: {
      patient: 'A nurse prescribing support system fires so many low-value alerts that staff override almost all of them, including, one day, an alert about a serious drug interaction.',
      patientAr: 'يطلق نظام دعم وصف تنبيهات كثيرة منخفضة القيمة فيتجاوزها الطاقم كلها تقريباً، بما فيها يوماً تنبيه عن تفاعل دوائي خطير.',
      vitals: [
        { label: 'Alert volume', labelAr: 'حجم التنبيهات', value: 'High, mostly low value' },
        { label: 'Staff behaviour', labelAr: 'سلوك الطاقم', value: 'Routine overriding' },
        { label: 'Missed alert', labelAr: 'التنبيه الفائت', value: 'Serious interaction' },
      ],
      reasoningEn: 'Clinical decision support is any tool delivering patient-specific knowledge at decision time, from alerts to order sets and checklists. Interruptive alerts must be reserved for high-risk, time-critical issues; when everything interrupts, nothing is heard, and alert fatigue becomes the hazard.',
      reasoningAr: 'دعم القرار السريري أي أداة تقدم معرفة خاصة بالمريض وقت القرار، من التنبيهات إلى مجموعات الأوامر وقوائم التحقق. ويجب حجز التنبيهات المقاطعة للقضايا عالية الخطورة والحساسة للوقت؛ فعندما يقاطع كل شيء لا يُسمع شيء، ويصبح إجهاد التنبيهات هو الخطر.',
      steps: [
        { en: 'Stop and review the serious interaction alert for this patient before giving anything.', ar: 'توقف وراجع تنبيه التفاعل الخطير لهذا المريض قبل إعطاء أي شيء.' },
        { en: 'Use order sets that make the safe path the default rather than relying on alerts alone.', ar: 'استخدم مجموعات أوامر تجعل المسار الآمن هو الافتراضي بدل الاعتماد على التنبيهات وحدها.' },
        { en: 'Report alert fatigue with examples through informatics governance.', ar: 'أبلغ عن إجهاد التنبيهات بأمثلة عبر حوكمة المعلوماتية.' },
        { en: 'Distinguish passive support, which waits to be found, from active interruptive alerts.', ar: 'ميّز الدعم السلبي الذي ينتظر أن يُوجد عن التنبيهات النشطة المقاطعة.' },
        { en: 'Document any override reason honestly so patterns can be audited.', ar: 'وثّق سبب أي تجاوز بصدق حتى يمكن تدقيق الأنماط.' },
      ],
      mistakes: [
        { en: 'Overriding alerts by reflex without reading which patient and drug they concern.', ar: 'تجاوز التنبيهات بالعادة دون قراءة أي مريض ودواء تخص.' },
        { en: 'Assuming decision support replaces clinical judgement; it supports, not decides.', ar: 'افتراض أن دعم القرار يحل محل الحكم السريري؛ فهو يدعم ولا يقرر.' },
        { en: 'Turning off alerts locally without governance, removing protection for everyone.', ar: 'إيقاف التنبيهات محلياً دون حوكمة، فيزيل الحماية عن الجميع.' },
      ],
      escalate: [
        { en: 'A serious interaction may already have been given: escalate to prescriber and pharmacist immediately.', ar: 'ربما أُعطي تفاعل خطير أصلاً: صعّد إلى الواصف والصيدلي فوراً.' },
        { en: 'Override rates suggest system-wide fatigue: escalate to medication safety committee.', ar: 'معدلات التجاوز تشير إلى إجهاد على مستوى النظام: صعّد إلى لجنة سلامة الأدوية.' },
        { en: 'An alert is plainly wrong for many patients: report it rather than teaching workarounds.', ar: 'تنبيه خاطئ بوضوح لمرضى كثيرين: أبلغ عنه بدل تعليم الحلول الالتفافية.' },
      ],
      selfCheck: [
        { q: 'Which issues deserve interruptive alerts?', qAr: 'أي قضايا تستحق تنبيهات مقاطعة؟', a: 'High-risk, time-critical issues only; the rest should be passive or built into defaults.', aAr: 'القضايا عالية الخطورة والحساسة للوقت فقط؛ والباقي سلبي أو مدمج في الافتراضيات.' },
        { q: 'How do order sets improve safety?', qAr: 'كيف تحسّن مجموعات الأوامر السلامة؟', a: 'They shape behaviour by making the safe path the default choice.', aAr: 'تشكّل السلوك بجعل المسار الآمن هو الخيار الافتراضي.' },
      ],
    },
  },
  'NV-L17-016': {
    caseStudy: {
      patient: 'A nurse runs a video follow-up for a patient with a leg wound at home. The picture is poor, a relative is listening off-camera, and the patient mentions new calf pain.',
      patientAr: 'تجري ممرضة متابعة بالفيديو لمريض لديه جرح ساق في المنزل. الصورة رديئة، وقريب يستمع خارج الكاميرا، والمريض يذكر ألماً جديداً في السمانة.',
      vitals: [
        { label: 'Modality', labelAr: 'الوسيلة', value: 'Video visit, poor connection' },
        { label: 'New symptom', labelAr: 'عرض جديد', value: 'Calf pain reported' },
        { label: 'Privacy', labelAr: 'الخصوصية', value: 'Relative present, not yet acknowledged' },
      ],
      reasoningEn: 'Choosing the modality is a clinical decision: video allows visual assessment but not palpation or auscultation, and new calf pain may need hands-on examination. The nurse must confirm identity and location for emergencies, check who is present, and set expectations that in-person review may be required.',
      reasoningAr: 'اختيار الوسيلة قرار سريري: فالفيديو يسمح بالتقييم البصري لا الجس أو التسمع، وألم السمانة الجديد قد يحتاج فحصاً مباشراً. يجب أن تؤكد الممرضة الهوية والموقع للطوارئ، وتتحقق ممن حاضر، وتضع توقعات أن المراجعة الحضورية قد تلزم.',
      steps: [
        { en: 'Confirm two identifiers and the patient physical location in case of emergency.', ar: 'أكّد معرفين وموقع المريض الفعلي تحسباً للطوارئ.' },
        { en: 'Ask who else is present and whether the patient consents to them hearing.', ar: 'اسأل من حاضر أيضاً وما إذا كان المريض يوافق على سماعهم.' },
        { en: 'Assess what video can show, and name what it cannot: palpation, temperature, odour.', ar: 'قيّم ما يمكن أن يُظهره الفيديو وسمِّ ما لا يستطيع: الجس والحرارة والرائحة.' },
        { en: 'Treat new calf pain as a reason to arrange in-person assessment promptly.', ar: 'عامل ألم السمانة الجديد كسبب لترتيب تقييم حضوري سريعاً.' },
        { en: 'Document modality, limitations, who was present and the safety-net advice given.', ar: 'وثّق الوسيلة والقيود ومن كان حاضراً ونصيحة شبكة الأمان المعطاة.' },
      ],
      mistakes: [
        { en: 'Reassuring about calf pain from a poor video image alone.', ar: 'الطمأنة بشأن ألم السمانة من صورة فيديو رديئة وحدها.' },
        { en: 'Discussing sensitive matters without checking who is listening.', ar: 'مناقشة أمور حساسة دون التحقق ممن يستمع.' },
        { en: 'Forgetting to record the patient location, delaying emergency help if needed.', ar: 'نسيان تسجيل موقع المريض، فيتأخر عون الطوارئ عند الحاجة.' },
      ],
      escalate: [
        { en: 'Symptoms suggest a possible clot or infection: escalate for same-day in-person review.', ar: 'الأعراض تشير إلى جلطة أو عدوى محتملة: صعّد لمراجعة حضورية في اليوم نفسه.' },
        { en: 'The patient becomes acutely unwell on camera: direct emergency services to the confirmed location.', ar: 'المريض يصبح مريضاً بشدة على الكاميرا: وجّه خدمات الطوارئ إلى الموقع المؤكد.' },
        { en: 'No private space or connectivity for safe telehealth: offer an alternative appointment type.', ar: 'لا مكان خاص أو اتصال لصحة عن بعد آمنة: اعرض نوع موعد بديلاً.' },
      ],
      selfCheck: [
        { q: 'Why confirm physical location at a virtual visit?', qAr: 'لماذا نؤكد الموقع الفعلي في زيارة افتراضية؟', a: 'So emergency help can be sent to the right place if the patient deteriorates.', aAr: 'حتى يمكن إرسال عون الطوارئ إلى المكان الصحيح إن تدهور المريض.' },
        { q: 'What can video not assess?', qAr: 'ما الذي لا يستطيع الفيديو تقييمه؟', a: 'Palpation, auscultation, temperature and odour; choosing modality is a clinical decision.', aAr: 'الجس والتسمع والحرارة والرائحة؛ واختيار الوسيلة قرار سريري.' },
      ],
    },
  },
  'NV-L17-017': {
    caseStudy: {
      patient: 'A nurse receives an urgent email asking her to log in and verify her password. On the ward, a shared computer sits unlocked showing another patient record, and a colleague asks her to look up a celebrity admission out of curiosity.',
      patientAr: 'تتلقى ممرضة بريداً عاجلاً يطلب تسجيل الدخول والتحقق من كلمة المرور. وفي القسم حاسوب مشترك غير مقفل يُظهر سجل مريض آخر، وزميلة تطلب منها الاطلاع على دخول مشهور بدافع الفضول.',
      vitals: [
        { label: 'Threat 1', labelAr: 'التهديد الأول', value: 'Phishing email for credentials' },
        { label: 'Threat 2', labelAr: 'التهديد الثاني', value: 'Unlocked screen, shared login' },
        { label: 'Threat 3', labelAr: 'التهديد الثالث', value: 'Curiosity access request' },
      ],
      reasoningEn: 'Health records reveal sensitive diagnoses and confidentiality continues after discharge and after changing jobs. Staff are the most common entry point for attacks: phishing steals credentials, shared logins remove accountability, and access is only ever for care of that patient, never curiosity or a colleague request.',
      reasoningAr: 'السجلات الصحية تكشف تشخيصات حساسة والسرية تستمر بعد الخروج وبعد تغيير الوظيفة. والطاقم هو نقطة الدخول الأكثر شيوعاً للهجمات: فالتصيد يسرق بيانات الدخول، والدخول المشترك يزيل المساءلة، والوصول فقط لرعاية ذلك المريض أبداً للفضول أو طلب زميل.',
      steps: [
        { en: 'Do not click or enter credentials; report the phishing email through the security channel.', ar: 'لا تنقر ولا تدخل بيانات؛ أبلغ عن بريد التصيد عبر قناة الأمان.' },
        { en: 'Lock the unattended screen and log in only with your own credentials.', ar: 'اقفل الشاشة المتروكة وسجّل دخولك ببياناتك فقط.' },
        { en: 'Refuse the curiosity lookup and explain access is for care of that patient only.', ar: 'ارفض الاطلاع بدافع الفضول واشرح أن الوصول لرعاية ذلك المريض فقط.' },
        { en: 'Check who can see screens and printed records in shared areas.', ar: 'تحقق ممن يستطيع رؤية الشاشات والسجلات المطبوعة في الأماكن المشتركة.' },
        { en: 'Know the breach-reporting route before you need it.', ar: 'اعرف طريق الإبلاغ عن الخروقات قبل أن تحتاجه.' },
      ],
      mistakes: [
        { en: 'Entering a password from an email link because the message looked urgent and official.', ar: 'إدخال كلمة مرور من رابط بريد لأن الرسالة بدت عاجلة ورسمية.' },
        { en: 'Sharing a login to save time, destroying accountability for every action.', ar: 'مشاركة دخول لتوفير الوقت، فيدمر المساءلة عن كل فعل.' },
        { en: 'Viewing a record for a colleague or family member who is not your patient.', ar: 'مشاهدة سجل لزميل أو قريب ليس مريضك.' },
      ],
      escalate: [
        { en: 'Credentials may have been entered: change password and notify security immediately.', ar: 'ربما أُدخلت البيانات: غيّر كلمة المرور وأخطر الأمان فوراً.' },
        { en: 'Ransomware or locked systems appear: stop, disconnect per policy and escalate at once.', ar: 'تظهر برمجيات فدية أو أنظمة مقفلة: توقف وافصل وفق السياسة وصعّد فوراً.' },
        { en: 'A breach of patient data is suspected: report through the formal breach process the same day.', ar: 'اشتباه في خرق بيانات مرضى: أبلغ عبر عملية الخرق الرسمية في اليوم نفسه.' },
      ],
      selfCheck: [
        { q: 'When is record access legitimate?', qAr: 'متى يكون الوصول إلى السجل مشروعاً؟', a: 'Only for the care of that patient; never curiosity or a colleague request.', aAr: 'فقط لرعاية ذلك المريض؛ أبداً للفضول أو طلب زميل.' },
        { q: 'Why are shared logins dangerous?', qAr: 'لماذا الدخول المشترك خطير؟', a: 'They remove accountability: actions cannot be attributed to a person.', aAr: 'يزيل المساءلة: فلا يمكن نسبة الأفعال إلى شخص.' },
      ],
    },
  },
  'NV-L17-018': {
    caseStudy: {
      patient: 'A patient transfers from another hospital. The receiving team can see a scanned discharge letter as free text, but allergies and medicines are not coded, so no alerts fire in the new system.',
      patientAr: 'يُنقل مريض من مستشفى آخر. يستطيع الفريق المستقبِل رؤية خطاب خروج ممسوح كنص حر، لكن الحساسية والأدوية غير مرمّزة، فلا تعمل تنبيهات في النظام الجديد.',
      vitals: [
        { label: 'External data', labelAr: 'البيانات الخارجية', value: 'Scanned letter, free text only' },
        { label: 'Coded data', labelAr: 'البيانات المرمّزة', value: 'Allergies and medicines not coded' },
        { label: 'Risk', labelAr: 'الخطر', value: 'No decision-support alerts' },
      ],
      reasoningEn: 'Health information exchange moves records across organisations for continuity, reducing duplicate tests and missed allergies, but interoperability needs shared structure, coding and secure transport. Coded data carry meaning the receiving system can act on; free text does not trigger alerts, so the nurse must reconcile manually.',
      reasoningAr: 'تبادل المعلومات الصحية ينقل السجلات عبر المنظمات للاستمرارية، فيقلل الفحوص المكررة والحساسية الفائتة، لكن التشغيل البيني يحتاج بنية وترميزاً ونقلاً آمناً مشتركين. والبيانات المرمّزة تحمل معنى يستطيع النظام المستقبِل التصرف بناء عليه؛ والنص الحر لا يطلق تنبيهات، لذا يجب أن تطابق الممرضة يدوياً.',
      steps: [
        { en: 'Read the external letter fully rather than assuming the system has absorbed it.', ar: 'اقرأ الخطاب الخارجي كاملاً بدل افتراض أن النظام استوعبه.' },
        { en: 'Enter allergies and medicines as coded data in the receiving record.', ar: 'أدخل الحساسية والأدوية كبيانات مرمّزة في السجل المستقبِل.' },
        { en: 'Reconcile medicines with the patient and the sending team where unclear.', ar: 'طابق الأدوية مع المريض والفريق المرسل عند الغموض.' },
        { en: 'Check consent and permitted-exchange rules before requesting more external data.', ar: 'تحقق من قواعد الموافقة والتبادل المسموح قبل طلب بيانات خارجية إضافية.' },
        { en: 'Note the source and date of external information so its freshness is visible.', ar: 'دوّن مصدر المعلومات الخارجية وتاريخها حتى تظهر حداثتها.' },
      ],
      mistakes: [
        { en: 'Assuming no alert means no allergy, when data arrived only as free text.', ar: 'افتراض أن غياب التنبيه يعني غياب الحساسية، بينما وصلت البيانات نصاً حراً فقط.' },
        { en: 'Repeating tests already done elsewhere because external results were not checked.', ar: 'تكرار فحوص أُجريت في مكان آخر لأن النتائج الخارجية لم تُفحص.' },
        { en: 'Sharing records beyond permitted exchange because it feels helpful.', ar: 'مشاركة السجلات خارج التبادل المسموح لأنه يبدو مفيداً.' },
      ],
      escalate: [
        { en: 'Critical allergy information is missing and treatment is urgent: contact the sending hospital directly.', ar: 'معلومات حساسية حرجة مفقودة والعلاج عاجل: اتصل بالمستشفى المرسل مباشرة.' },
        { en: 'External data contradict the patient account: escalate to prescriber before acting.', ar: 'البيانات الخارجية تناقض رواية المريض: صعّد إلى الواصف قبل التصرف.' },
        { en: 'Exchange failures recur for transfers: report to informatics with examples.', ar: 'إخفاقات التبادل تتكرر في النقل: أبلغ المعلوماتية بأمثلة.' },
      ],
      selfCheck: [
        { q: 'Why does free text fail to trigger alerts?', qAr: 'لماذا لا يطلق النص الحر التنبيهات؟', a: 'Receiving systems act on coded, structured data; free text carries no machine-readable meaning.', aAr: 'الأنظمة المستقبِلة تتصرف بناء على بيانات مرمّزة منظمة؛ والنص الحر لا يحمل معنى مقروءاً آلياً.' },
        { q: 'What does interoperability require?', qAr: 'ماذا يتطلب التشغيل البيني؟', a: 'Shared structure, coding and secure transport between systems.', aAr: 'بنية وترميزاً ونقلاً آمناً مشتركين بين الأنظمة.' },
      ],
    },
  },
  'NV-L17-019': {
    caseStudy: {
      patient: 'A patient with hypertension shows the nurse a phone app that logs blood pressure and promises to predict stroke risk. He asks whether he should rely on it and share his readings.',
      patientAr: 'يُري مريض بارتفاع ضغط الدم الممرضة تطبيق هاتف يسجل ضغط الدم ويعد بالتنبؤ بخطر السكتة. ويسأل ما إذا كان يجب أن يعتمد عليه ويشارك قراءاته.',
      vitals: [
        { label: 'Blood pressure today', labelAr: 'ضغط الدم اليوم', value: '148/88 mmHg, clinic measure' },
        { label: 'App claims', labelAr: 'ادعاءات التطبيق', value: 'Logging plus stroke prediction' },
        { label: 'Unknowns', labelAr: 'المجهولات', value: 'Evidence, privacy, regulation' },
      ],
      reasoningEn: 'Apps support reminders, logging, education and self-management, and their value comes from helping an intended behaviour happen. But prediction claims need outcome evidence, clinician involvement and regulatory clearance, and the privacy policy decides where readings go. Burden without visible benefit leads to abandonment.',
      reasoningAr: 'التطبيقات تدعم التذكيرات والتسجيل والتعليم والإدارة الذاتية، وقيمتها من مساعدة سلوك مقصود على الحدوث. لكن ادعاءات التنبؤ تحتاج أدلة نتائج ومشاركة سريرية وترخيصاً تنظيمياً، وسياسة الخصوصية تقرر أين تذهب القراءات. والعبء دون فائدة ظاهرة يؤدي إلى الهجر.',
      steps: [
        { en: 'Ask what behaviour the app is meant to support: measuring, taking medicines, or attending review.', ar: 'اسأل ما السلوك الذي يدعمه التطبيق: القياس أم تناول الأدوية أم حضور المراجعة.' },
        { en: 'Look for outcome evidence and clinician involvement behind the prediction claim.', ar: 'ابحث عن أدلة نتائج ومشاركة سريرية خلف ادعاء التنبؤ.' },
        { en: 'Read the privacy policy together: where data go and who receives them.', ar: 'اقرآ سياسة الخصوصية معاً: أين تذهب البيانات ومن يتلقاها.' },
        { en: 'Agree how readings will be reviewed in clinic and what symptoms override the app.', ar: 'اتفقا كيف ستُراجع القراءات في العيادة وما الأعراض التي تتجاوز التطبيق.' },
        { en: 'Review after a trial period whether the app helps or merely adds burden.', ar: 'راجعا بعد فترة تجربة ما إذا كان التطبيق يساعد أم يضيف عبئاً فقط.' },
      ],
      mistakes: [
        { en: 'Recommending an app because it exists and looks polished, without evidence.', ar: 'التوصية بتطبيق لأنه موجود ويبدو مصقولاً، دون أدلة.' },
        { en: 'Letting app predictions replace clinical assessment and safety-net advice.', ar: 'ترك تنبؤات التطبيق تحل محل التقييم السريري ونصيحة شبكة الأمان.' },
        { en: 'Ignoring data sharing terms the patient never read.', ar: 'تجاهل شروط مشاركة البيانات التي لم يقرأها المريض أبداً.' },
      ],
      escalate: [
        { en: 'Readings or symptoms suggest danger now: escalate clinically, whatever the app says.', ar: 'القراءات أو الأعراض تشير إلى خطر الآن: صعّد سريرياً مهما قال التطبيق.' },
        { en: 'The app gives dangerous advice: report it through local digital governance.', ar: 'التطبيق يعطي نصيحة خطيرة: أبلغ عبر حوكمة الرقمية المحلية.' },
        { en: 'Patient data appear to have been shared unexpectedly: advise on privacy rights and reporting.', ar: 'يبدو أن بيانات المريض شُوركت بشكل غير متوقع: انصح بشأن حقوق الخصوصية والإبلاغ.' },
      ],
      selfCheck: [
        { q: 'How should a nurse judge a health app?', qAr: 'كيف تحكم الممرضة على تطبيق صحي؟', a: 'By outcome evidence, clinician involvement, regulatory clearance for claims and its privacy policy.', aAr: 'بأدلة النتائج والمشاركة السريرية والترخيص التنظيمي للادعاءات وسياسة الخصوصية.' },
        { q: 'Why are apps abandoned?', qAr: 'لماذا تُهجر التطبيقات؟', a: 'They add burden without visible benefit to the intended behaviour.', aAr: 'لأنها تضيف عبئاً دون فائدة ظاهرة للسلوك المقصود.' },
      ],
    },
  },
  'NV-L17-020': {
    caseStudy: {
      patient: 'An ambient AI scribe drafts a clinic note from a consultation. The draft is fluent but states the patient denies chest pain, when in fact chest pain was the main complaint and was never denied.',
      patientAr: 'يحرر كاتب ذكاء اصطناعي محيطي مسودة ملاحظة عيادة من استشارة. المسودة سلسة لكنها تقول إن المريض ينفي ألم الصدر، بينما كان ألم الصدر الشكوى الرئيسية ولم يُنفَ أبداً.',
      vitals: [
        { label: 'Tool', labelAr: 'الأداة', value: 'Ambient scribing draft' },
        { label: 'Error type', labelAr: 'نوع الخطأ', value: 'Fabricated denial of main symptom' },
        { label: 'Accountability', labelAr: 'المساءلة', value: 'The signing nurse' },
      ],
      reasoningEn: 'These tools generate output from patterns, not from understanding the patient, so fluent text can contain characteristic failures such as invented negatives. The product is a draft requiring verification; benefit depends on review and edit, and the nurse who signs remains accountable for every line.',
      reasoningAr: 'هذه الأدوات تولّد مخرجات من أنماط لا من فهم المريض، لذا قد يحتوي النص السلس إخفاقات مميزة مثل نفي مختلق. والمنتج مسودة تتطلب التحقق؛ والفائدة تعتمد على المراجعة والتحرير، والممرضة الموقعة تبقى مساءلة عن كل سطر.',
      steps: [
        { en: 'Read the whole draft against your memory and notes of the consultation before signing.', ar: 'اقرأ المسودة كلها مقابل ذاكرتك وملاحظاتك عن الاستشارة قبل التوقيع.' },
        { en: 'Check negatives, allergies, medicines and the plan with particular care.', ar: 'افحص النفي والحساسية والأدوية والخطة بعناية خاصة.' },
        { en: 'Correct the fabricated denial and record the actual chest pain history.', ar: 'صحّح النفي المختلق وسجّل تاريخ ألم الصدر الفعلي.' },
        { en: 'Measure honestly whether checking time still leaves a net benefit.', ar: 'قِس بصدق ما إذا كان وقت الفحص يترك فائدة صافية.' },
        { en: 'Report repeated error patterns to informatics governance.', ar: 'أبلغ عن أنماط الخطأ المتكررة إلى حوكمة المعلوماتية.' },
      ],
      mistakes: [
        { en: 'Signing fluent drafts unread because they usually look right.', ar: 'توقيع مسودات سلسة دون قراءة لأنها تبدو صحيحة عادة.' },
        { en: 'Blaming the tool after signing; accountability stays with the clinician.', ar: 'لوم الأداة بعد التوقيع؛ فالمساءلة تبقى على السريري.' },
        { en: 'Letting summarisation drop uncertainty that the next clinician needs.', ar: 'ترك التلخيص يحذف عدم يقين يحتاجه السريري التالي.' },
      ],
      escalate: [
        { en: 'The chest pain itself needs assessment now: escalate clinically before documentation.', ar: 'ألم الصدر نفسه يحتاج تقييماً الآن: صعّد سريرياً قبل التوثيق.' },
        { en: 'Errors reach signed records: follow record-correction and incident processes.', ar: 'الأخطاء تصل إلى سجلات موقعة: اتبع عمليات تصحيح السجل والحوادث.' },
        { en: 'Consent for recording is unclear: stop and clarify with the patient and policy.', ar: 'الموافقة على التسجيل غير واضحة: توقف ووضّح مع المريض والسياسة.' },
      ],
      selfCheck: [
        { q: 'Why can AI drafts be fluently wrong?', qAr: 'لماذا يمكن أن تكون مسودات الذكاء الاصطناعي خاطئة بسلاسة؟', a: 'Output is generated from patterns, not understanding, so plausible text may invent facts.', aAr: 'المخرجات مولّدة من أنماط لا فهم، لذا قد يختلق النص المعقول حقائق.' },
        { q: 'Who is accountable for a signed AI-drafted note?', qAr: 'من المساءل عن ملاحظة موقعة حررها الذكاء الاصطناعي؟', a: 'The clinician who reviewed and signed it.', aAr: 'السريري الذي راجعها ووقّعها.' },
      ],
    },
  },
  'NV-L17-021': {
    caseStudy: {
      patient: 'A hospital pilots a falls-prediction dashboard on two wards. Falls fall during the pilot, but staffing also increased and a new rounding routine began at the same time.',
      patientAr: 'يجرّب مستشفى لوحة تنبؤ بالسقوط في قسمين. ينخفض السقوط أثناء التجربة، لكن التوظيف ازداد أيضاً وبدأ روتين مرور جديد في الوقت نفسه.',
      vitals: [
        { label: 'Technology', labelAr: 'التقنية', value: 'Falls-prediction dashboard' },
        { label: 'Design', labelAr: 'التصميم', value: 'Before and after, two wards' },
        { label: 'Confounders', labelAr: 'عوامل الالتباس', value: 'Staffing rise and new rounding' },
      ],
      reasoningEn: 'Evaluation covers technical, clinical, human-factors, economic and organisational dimensions, and reliability is not clinical benefit. A before-and-after design is confounded by simultaneous changes, so the dashboard cannot claim the fall reduction; a stepped-wedge rollout would let sites act as their own control.',
      reasoningAr: 'التقييم يشمل أبعاداً تقنية وسريرية وبشرية واقتصادية وتنظيمية، والموثوقية ليست فائدة سريرية. وتصميم قبل وبعد ملتبس بتغييرات متزامنة، لذا لا تستطيع اللوحة ادعاء انخفاض السقوط؛ وإطلاق متدرج على مراحل يجعل المواقع ضابطة لنفسها.',
      steps: [
        { en: 'Define outcomes in advance: falls, alarm burden, staff time and patient experience.', ar: 'حدّد النتائج مسبقاً: السقوط وعبء الإنذار ووقت الطاقم وتجربة المريض.' },
        { en: 'List simultaneous changes that could explain results besides the technology.', ar: 'اذكر التغييرات المتزامنة التي قد تفسر النتائج غير التقنية.' },
        { en: 'Include training, support and maintenance in the true cost.', ar: 'اشمل التدريب والدعم والصيانة في التكلفة الحقيقية.' },
        { en: 'Prefer randomised or stepped-wedge designs for a stronger causal answer.', ar: 'فضّل التصاميم العشوائية أو المتدرجة لإجابة سببية أقوى.' },
        { en: 'Plan the lifecycle: updates, monitoring drift and exit if benefit is absent.', ar: 'خطط لدورة الحياة: التحديثات ومراقبة الانحراف والخروج إن غابت الفائدة.' },
      ],
      mistakes: [
        { en: 'Crediting the dashboard for improvements caused by staffing and rounding.', ar: 'نسب التحسن للوحة بينما سببه التوظيف والمرور.' },
        { en: 'Judging success by uptime and logins instead of patient outcomes.', ar: 'الحكم على النجاح بوقت التشغيل وتسجيلات الدخول بدل نتائج المرضى.' },
        { en: 'Counting licence cost only and ignoring training and support.', ar: 'حساب تكلفة الترخيص فقط وتجاهل التدريب والدعم.' },
      ],
      escalate: [
        { en: 'Alarm burden is distracting staff from care: escalate to the pilot governance group.', ar: 'عبء الإنذار يشتت الطاقم عن الرعاية: صعّد إلى مجموعة حوكمة التجربة.' },
        { en: 'A fall with harm occurs during the pilot: follow incident process regardless of evaluation.', ar: 'يحدث سقوط بضرر أثناء التجربة: اتبع عملية الحوادث بغض النظر عن التقييم.' },
        { en: 'Vendor demands rollout before evaluation ends: refer to procurement governance.', ar: 'البائع يطالب بالإطلاق قبل انتهاء التقييم: أحل إلى حوكمة المشتريات.' },
      ],
      selfCheck: [
        { q: 'Why is before-and-after weak here?', qAr: 'لماذا تصميم قبل وبعد ضعيف هنا؟', a: 'Simultaneous changes confound it; improvement cannot be attributed to the technology.', aAr: 'التغييرات المتزامنة تلبسه؛ فلا يمكن نسبة التحسن إلى التقنية.' },
        { q: 'What does stepped-wedge add?', qAr: 'ماذا يضيف التصميم المتدرج؟', a: 'Sites start at different times and act as their own control, strengthening causal inference.', aAr: 'تبدأ المواقع في أوقات مختلفة وتعمل ضابطة لنفسها، فيقوى الاستنتاج السببي.' },
      ],
    },
  },
  'NV-L17-022': {
    caseStudy: {
      patient: 'On a busy medication round the scanner is slow and a wristband barcode is unreadable. A nurse considers scanning a spare barcode taped to the trolley to keep the round moving.',
      patientAr: 'في جولة أدوية مزدحمة الماسح بطيء وباركود سوار غير مقروء. تفكر ممرضة في مسح باركود احتياطي ملصق على العربة لمواصلة الجولة.',
      vitals: [
        { label: 'System problem', labelAr: 'مشكلة النظام', value: 'Slow scanner, unreadable wristband' },
        { label: 'Tempting workaround', labelAr: 'الحل الالتفافي المغري', value: 'Scanning a stored barcode' },
        { label: 'Check at stake', labelAr: 'الفحص المهدد', value: 'Right patient verification' },
      ],
      reasoningEn: 'Barcode administration scans wristband and medication to check identity, order, dose, route and time, but it confirms data matching, not appropriateness, and never replaces judgement. Workarounds such as stored barcodes, late scanning and pre-documenting signal a system problem that must be reported, not normalised.',
      reasoningAr: 'الإعطاء بالباركود يمسح السوار والدواء لفحص الهوية والأمر والجرعة والطريق والوقت، لكنه يؤكد مطابقة البيانات لا الملاءمة، ولا يحل أبداً محل الحكم. والحلول الالتفافية مثل الباركود المخزن والمسح المتأخر والتوثيق المسبق تشير إلى مشكلة نظام يجب الإبلاغ عنها لا تطبيعها.',
      steps: [
        { en: 'Replace the unreadable wristband after verifying identity with two identifiers.', ar: 'استبدل السوار غير المقروء بعد التحقق من الهوية بمعرفين.' },
        { en: 'Scan wristband and medication at the bedside before giving, every time.', ar: 'امسح السوار والدواء عند السرير قبل الإعطاء في كل مرة.' },
        { en: 'Still apply clinical judgement: right patient, drug, dose, route, time and indication.', ar: 'طبّق الحكم السريري رغم ذلك: المريض والدواء والجرعة والطريق والوقت والداعي الصحيح.' },
        { en: 'For smart pumps, use the drug library and respond to dose-error alerts by checking, not silencing.', ar: 'للمضخات الذكية، استخدم مكتبة الأدوية واستجب لتنبيهات خطأ الجرعة بالفحص لا الإسكات.' },
        { en: 'Report slow scanners and unreadable bands as system defects with examples.', ar: 'أبلغ عن الماسحات البطيئة والأساور غير المقروءة كعيوب نظام مع أمثلة.' },
      ],
      mistakes: [
        { en: 'Scanning a stored barcode, which verifies nothing about the patient in the bed.', ar: 'مسح باركود مخزن، وهو لا يتحقق من شيء عن المريض في السرير.' },
        { en: 'Pre-documenting administration before the medicine is actually given.', ar: 'التوثيق المسبق للإعطاء قبل إعطاء الدواء فعلاً.' },
        { en: 'Assuming a successful scan means the prescription itself is appropriate.', ar: 'افتراض أن المسح الناجح يعني أن الوصفة نفسها ملائمة.' },
      ],
      escalate: [
        { en: 'A scan mismatch stops you: do not override; resolve with pharmacy or prescriber.', ar: 'عدم تطابق المسح يوقفك: لا تتجاوز؛ حلّه مع الصيدلية أو الواصف.' },
        { en: 'Workarounds are routine on the unit: escalate to medication safety leadership.', ar: 'الحلول الالتفافية روتينية في القسم: صعّد إلى قيادة سلامة الأدوية.' },
        { en: 'A pump alert suggests a dangerous rate: stop and verify before infusing.', ar: 'تنبيه مضخة يشير إلى معدل خطير: توقف وتحقق قبل التسريب.' },
      ],
      selfCheck: [
        { q: 'What does a successful scan actually confirm?', qAr: 'ماذا يؤكد المسح الناجح فعلاً؟', a: 'That scanned data match the order; not that the prescription is clinically appropriate.', aAr: 'أن البيانات الممسوحة تطابق الأمر؛ لا أن الوصفة ملائمة سريرياً.' },
        { q: 'What does a workaround signal?', qAr: 'إلى ماذا يشير الحل الالتفافي؟', a: 'A system problem to report and fix, not a shortcut to normalise.', aAr: 'إلى مشكلة نظام تُبلَّغ وتُصلح، لا اختصار يُطبَّع.' },
      ],
    },
  },
  'NV-L17-023': {
    caseStudy: {
      patient: 'A ward dashboard shows pressure injuries doubled this month. The nurse manager is alarmed, but admissions also doubled and the count rose from one case to two.',
      patientAr: 'تُظهر لوحة قسم أن إصابات الضغط تضاعفت هذا الشهر. مديرة التمريض قلقة، لكن الدخول تضاعف أيضاً والعدد ارتفع من حالة إلى حالتين.',
      vitals: [
        { label: 'Count', labelAr: 'العدد', value: 'From 1 case to 2 cases' },
        { label: 'Denominator', labelAr: 'المقام', value: 'Admissions also doubled' },
        { label: 'Display needed', labelAr: 'العرض المطلوب', value: 'Rate over time, run chart' },
      ],
      reasoningEn: 'A dashboard earns its place only if it changes a decision. Rates are for comparison and counts for burden, and the denominator must be checked before comparing. A single month is noise; run or control charts show whether change is real, while patient-level lists turn aggregate data into a to-do list.',
      reasoningAr: 'اللوحة تستحق مكانها فقط إن غيّرت قراراً. والمعدلات للمقارنة والأعداد للعبء، ويجب فحص المقام قبل المقارنة. والشهر الواحد ضجيج؛ ومخططات التشغيل أو الضبط تُظهر ما إذا كان التغيير حقيقياً، بينما قوائم مستوى المريض تحوّل البيانات المجمعة إلى قائمة مهام.',
      steps: [
        { en: 'Check the denominator: admissions, patient-days and case mix this month.', ar: 'افحص المقام: الدخول وأيام المرضى ومزيج الحالات هذا الشهر.' },
        { en: 'Convert to a rate for comparison and keep the count for workload burden.', ar: 'حوّل إلى معدل للمقارنة وأبقِ العدد لعبء العمل.' },
        { en: 'Plot several months on a run chart before calling it a trend.', ar: 'ارسم أشهراً عدة على مخطط تشغيل قبل تسميته اتجاهاً.' },
        { en: 'Use the patient-level list to find who needs skin review today.', ar: 'استخدم قائمة مستوى المريض لمعرفة من يحتاج مراجعة جلد اليوم.' },
        { en: 'Agree what decision the dashboard will change and who owns it.', ar: 'اتفق على القرار الذي ستغيّره اللوحة ومن يملكه.' },
      ],
      mistakes: [
        { en: 'Reacting to a doubled percentage built on one extra case.', ar: 'التفاعل مع نسبة مضاعفة مبنية على حالة إضافية واحدة.' },
        { en: 'Comparing units by counts without denominators or case mix.', ar: 'مقارنة الأقسام بالأعداد دون مقامات أو مزيج حالات.' },
        { en: 'Displaying data nobody acts on, month after month.', ar: 'عرض بيانات لا يتصرف بناء عليها أحد شهراً بعد شهر.' },
      ],
      escalate: [
        { en: 'A run chart shows sustained special-cause rise: escalate to quality governance.', ar: 'مخطط التشغيل يُظهر ارتفاعاً مستمراً بسبب خاص: صعّد إلى حوكمة الجودة.' },
        { en: 'Individual patients on the list are deteriorating: act clinically today.', ar: 'مرضى أفراد في القائمة يتدهورون: تصرف سريرياً اليوم.' },
        { en: 'Data definitions differ between units: escalate to informatics before comparing.', ar: 'تعريفات البيانات تختلف بين الأقسام: صعّد إلى المعلوماتية قبل المقارنة.' },
      ],
      selfCheck: [
        { q: 'Rates or counts: which for comparison?', qAr: 'المعدلات أم الأعداد: أيهما للمقارنة؟', a: 'Rates for comparison; counts describe burden of work.', aAr: 'المعدلات للمقارنة؛ والأعداد تصف عبء العمل.' },
        { q: 'Why distrust a single month?', qAr: 'لماذا لا نثق بشهر واحد؟', a: 'Small numbers swing widely; a single month is noise without a run chart.', aAr: 'الأعداد الصغيرة تتأرجح كثيراً؛ والشهر الواحد ضجيج دون مخطط تشغيل.' },
      ],
    },
  },
  'NV-L17-024': {
    caseStudy: {
      patient: 'A preceptor must teach a new graduate insulin administration. The graduate can recite the theory, hesitates with the pen device, and feels anxious about harming a patient.',
      patientAr: 'يجب أن تعلّم مشرفة خريجة جديدة إعطاء الأنسولين. الخريجة تستطيع تسميع النظرية، وتتردد مع قلم الحقن، وتشعر بالقلق من إيذاء مريض.',
      vitals: [
        { label: 'Cognitive domain', labelAr: 'المجال المعرفي', value: 'Theory sound' },
        { label: 'Psychomotor domain', labelAr: 'المجال النفسي الحركي', value: 'Device handling hesitant' },
        { label: 'Affective domain', labelAr: 'المجال الوجداني', value: 'Anxious about harm' },
      ],
      reasoningEn: 'Adults bring experience and want relevance, so explaining why it matters comes before how. Learning spans three domains: cognitive knowledge assessed by questions, psychomotor skill assessed by observed performance, and affective attitudes assessed over time. Each needs a different teaching and assessment approach.',
      reasoningAr: 'البالغون يحملون خبرة ويريدون الصلة، لذا شرح لماذا يهم يأتي قبل كيف. والتعلم يمتد عبر ثلاثة مجالات: معرفة معرفية تُقيَّم بالأسئلة، ومهارة نفسية حركية تُقيَّم بالأداء الملاحظ، واتجاهات وجدانية تُقيَّم عبر الزمن. وكل يحتاج مقاربة تعليم وتقييم مختلفة.',
      steps: [
        { en: 'Connect the session to a real patient problem the graduate already cares about.', ar: 'اربط الجلسة بمشكلة مريض حقيقية تهتم بها الخريجة أصلاً.' },
        { en: 'Check cognitive understanding with case questions, not recitation alone.', ar: 'افحص الفهم المعرفي بأسئلة حالات لا بالتسميع وحده.' },
        { en: 'Practise the device on a trainer, then observe performance with a patient.', ar: 'تدرّب على الجهاز على نموذج، ثم لاحظ الأداء مع مريض.' },
        { en: 'Name the anxiety, normalise it, and agree supervision until confidence is earned.', ar: 'سمِّ القلق وطبّعه واتفق على إشراف حتى تُكتسب الثقة.' },
        { en: 'Assess each domain by its proper method and record progress separately.', ar: 'قيّم كل مجال بطريقته المناسبة وسجّل التقدم منفصلاً.' },
      ],
      mistakes: [
        { en: 'Signing off skill from a theory quiz without observed performance.', ar: 'اعتماد المهارة من اختبار نظري دون أداء ملاحظ.' },
        { en: 'Teaching subject-centred content with no link to the learner patients.', ar: 'تعليم محتوى متمحور حول المادة دون صلة بمرضى المتعلمة.' },
        { en: 'Treating anxiety as weakness instead of an affective learning need.', ar: 'اعتبار القلق ضعفاً بدل حاجة تعلم وجدانية.' },
      ],
      escalate: [
        { en: 'The graduate is about to give insulin unsupervised beyond competence: intervene and supervise.', ar: 'الخريجة على وشك إعطاء أنسولين دون إشراف خارج الكفاءة: تدخّل وأشرف.' },
        { en: 'Repeated unsafe practice despite teaching: escalate through education governance.', ar: 'ممارسة غير آمنة متكررة رغم التعليم: صعّد عبر حوكمة التعليم.' },
        { en: 'A patient is harmed during learning: follow incident and disclosure processes.', ar: 'مريض يتضرر أثناء التعلم: اتبع عمليات الحوادث والإفصاح.' },
      ],
      selfCheck: [
        { q: 'How is each domain assessed?', qAr: 'كيف يُقيَّم كل مجال؟', a: 'Cognitive by questions and cases, psychomotor by observed performance, affective over time.', aAr: 'المعرفي بالأسئلة والحالات، والنفسي الحركي بالأداء الملاحظ، والوجداني عبر الزمن.' },
        { q: 'Why explain why before how with adults?', qAr: 'لماذا نشرح لماذا قبل كيف مع البالغين؟', a: 'Adults learn through experience and relevance; purpose motivates the skill.', aAr: 'البالغون يتعلمون بالخبرة والصلة؛ فالهدف يحفّز المهارة.' },
      ],
    },
  },
  'NV-L17-025': {
    caseStudy: {
      patient: 'A preceptor takes a student to assess a breathless patient. The student freezes, the patient looks frightened, and the preceptor must teach without taking over or alarming anyone.',
      patientAr: 'تأخذ مشرفة طالبة لتقييم مريض ضيق النفس. تتجمد الطالبة، ويبدو المريض خائفاً، ويجب أن تعلّم المشرفة دون استيلاء أو إخافة أحد.',
      vitals: [
        { label: 'Respiratory rate', labelAr: 'معدل التنفس', value: '24/min' },
        { label: 'Oxygen saturation', labelAr: 'تشبع الأكسجين', value: '93% on air' },
        { label: 'Learner state', labelAr: 'حالة المتعلمة', value: 'Frozen, needs graded support' },
      ],
      reasoningEn: 'Bedside teaching anchors knowledge in a real patient and models professional behaviour, but the preceptor stays accountable and intervenes for safety. Agreed objectives and graded supervision let the student reason aloud while the patient remains protected and reassured.',
      reasoningAr: 'التعليم عند السرير يرسّخ المعرفة في مريض حقيقي وينمذج السلوك المهني، لكن المشرفة تبقى مساءلة وتتدخل للسلامة. والأهداف المتفق عليها والإشراف المتدرج يسمحان للطالبة بالتفكير بصوت عالٍ بينما يبقى المريض محمياً ومطمئناً.',
      steps: [
        { en: 'Introduce the student, gain consent, and reassure the patient who is in charge.', ar: 'قدّم الطالبة واحصل على الموافقة وطمئن المريض من المسؤول.' },
        { en: 'Ask the student what she notices first, prompting reasoning rather than answers.', ar: 'اسأل الطالبة عما تلاحظه أولاً، محفزاً التفكير لا الإجابات.' },
        { en: 'Grade support: observe, prompt, then assist only as much as safety requires.', ar: 'درّج الدعم: لاحظ ووجّه ثم ساعد بقدر ما تتطلبه السلامة فقط.' },
        { en: 'Correct in private afterwards and praise specifically in front of the patient where honest.', ar: 'صحّح على انفراد بعدها وامدح تحديداً أمام المريض حيث يصدق ذلك.' },
        { en: 'Debrief briefly: what was noticed, what was missed, what to practise next.', ar: 'ناقش باختصار: ما لوحظ وما فات وما يُتدرّب عليه تالياً.' },
      ],
      mistakes: [
        { en: 'Taking over completely, teaching the student that freezing summons rescue.', ar: 'الاستيلاء الكامل، فيعلّم الطالبة أن التجمد يستدعي الإنقاذ.' },
        { en: 'Correcting sharply at the bedside and frightening the patient.', ar: 'التصحيح الحاد عند السرير وإخافة المريض.' },
        { en: 'Letting the student practise beyond agreed objectives without supervision.', ar: 'ترك الطالبة تمارس خارج الأهداف المتفق عليها دون إشراف.' },
      ],
      escalate: [
        { en: 'The patient deteriorates during teaching: stop teaching and escalate clinically.', ar: 'المريض يتدهور أثناء التعليم: أوقف التعليم وصعّد سريرياً.' },
        { en: 'The student repeatedly cannot recognise deterioration: escalate to education lead with examples.', ar: 'الطالبة مراراً لا تستطيع التعرف على التدهور: صعّد إلى مسؤول التعليم بأمثلة.' },
        { en: 'The patient withdraws consent for student involvement: respect it at once.', ar: 'المريض يسحب موافقته على مشاركة الطالبة: احترم ذلك فوراً.' },
      ],
      selfCheck: [
        { q: 'Who remains accountable during bedside teaching?', qAr: 'من يبقى مساءلاً أثناء التعليم عند السرير؟', a: 'The preceptor, who supervises in a graded way and intervenes for safety.', aAr: 'المشرفة، التي تشرف بشكل متدرج وتتدخل للسلامة.' },
        { q: 'Where should correction happen?', qAr: 'أين يجب أن يحدث التصحيح؟', a: 'In private; praise can be public, correction should protect learner and patient.', aAr: 'على انفراد؛ فالمدح يمكن أن يكون علنياً والتصحيح يحمي المتعلمة والمريض.' },
      ],
    },
  },
  'NV-L17-026': {
    caseStudy: {
      patient: 'A simulation centre plans training for deteriorating-patient recognition. Budget allows either one high-fidelity manikin scenario or repeated in-situ sessions on the actual ward with the real team.',
      patientAr: 'يخطط مركز محاكاة لتدريب التعرف على المريض المتدهور. الميزانية تسمح إما بسيناريو دمية عالي الدقة واحد أو جلسات متكررة في الموقع في القسم الفعلي مع الفريق الحقيقي.',
      vitals: [
        { label: 'Option A', labelAr: 'الخيار أ', value: 'High-fidelity manikin, centre-based' },
        { label: 'Option B', labelAr: 'الخيار ب', value: 'In-situ, real ward and team' },
        { label: 'Goal', labelAr: 'الهدف', value: 'Recognition, escalation, teamwork' },
      ],
      reasoningEn: 'Fidelity is not one thing: physical, conceptual and psychological fidelity matter differently, and higher fidelity is not automatically better learning. In-situ simulation exposes system problems in the real environment, while standardised patients suit communication and task trainers suit procedures.',
      reasoningAr: 'الدقة ليست شيئاً واحداً: فالدقة الجسدية والمفاهيمية والنفسية تهم بشكل مختلف، والدقة الأعلى ليست تعلماً أفضل تلقائياً. والمحاكاة في الموقع تكشف مشاكل النظام في البيئة الحقيقية، بينما المرضى المعياريون يناسبون التواصل ونماذج المهام تناسب الإجراءات.',
      steps: [
        { en: 'Match simulation type to the objective: recognition and teamwork favour in-situ practice.', ar: 'طابق نوع المحاكاة مع الهدف: فالتعرف والعمل الجماعي يفضّلان الممارسة في الموقع.' },
        { en: 'Ensure conceptual fidelity: the scenario must respond logically to actions taken.', ar: 'اضمن الدقة المفاهيمية: يجب أن يستجيب السيناريو منطقياً للأفعال المتخذة.' },
        { en: 'Set psychological safety rules so staff can err and learn without humiliation.', ar: 'ضع قواعد أمان نفسي حتى يستطيع الطاقم الخطأ والتعلم دون إهانة.' },
        { en: 'Run the scenario with the real escalation route, phones and equipment locations.', ar: 'شغّل السيناريو بطريق التصعيد الحقيقي والهواتف ومواقع المعدات.' },
        { en: 'Debrief for both team learning and system problems discovered.', ar: 'ناقش لتعلم الفريق ومشاكل النظام المكتشفة معاً.' },
      ],
      mistakes: [
        { en: 'Buying fidelity for its own sake while neglecting scenario logic and debriefing.', ar: 'شراء الدقة لذاتها مع إهمال منطق السيناريو والمناقشة.' },
        { en: 'Using a manikin to teach communication that needs a standardised patient.', ar: 'استخدام دمية لتعليم تواصل يحتاج مريضاً معيارياً.' },
        { en: 'Running in-situ sessions that endanger real patients through confusion.', ar: 'تشغيل جلسات في الموقع تعرّض مرضى حقيقيين للخطر بالارتباك.' },
      ],
      escalate: [
        { en: 'In-situ work reveals missing or broken emergency equipment: escalate immediately.', ar: 'العمل في الموقع يكشف معدات طوارئ مفقودة أو معطلة: صعّد فوراً.' },
        { en: 'A real emergency occurs during simulation: stop and respond to the real patient.', ar: 'تحدث طارئة حقيقية أثناء المحاكاة: توقف واستجب للمريض الحقيقي.' },
        { en: 'Staff distress after a scenario: offer support and review psychological safety.', ar: 'ضيق الطاقم بعد سيناريو: اعرض الدعم وراجع الأمان النفسي.' },
      ],
      selfCheck: [
        { q: 'Name the three kinds of fidelity.', qAr: 'اذكر أنواع الدقة الثلاثة.', a: 'Physical, conceptual and psychological fidelity.', aAr: 'الدقة الجسدية والمفاهيمية والنفسية.' },
        { q: 'What does in-situ simulation uniquely expose?', qAr: 'ماذا تكشف المحاكاة في الموقع بشكل فريد؟', a: 'System problems in the real environment: equipment, routes, roles and teamwork.', aAr: 'مشاكل النظام في البيئة الحقيقية: المعدات والطرق والأدوار والعمل الجماعي.' },
      ],
    },
  },
  'NV-L17-027': {
    caseStudy: {
      patient: 'After a simulation, a learner who missed a deteriorating patient cue sits silent and tearful. The facilitator must give honest feedback that the learner can actually use next time.',
      patientAr: 'بعد محاكاة، تجلس متعلمة فاتتها إشارة مريض متدهور صامتة دامعة. يجب أن تعطي الميسّرة تغذية راجعة صادقة تستطيع المتعلمة استخدامها فعلاً في المرة القادمة.',
      vitals: [
        { label: 'Performance', labelAr: 'الأداء', value: 'Missed deterioration cue' },
        { label: 'Learner state', labelAr: 'حالة المتعلمة', value: 'Silent, tearful' },
        { label: 'Goal', labelAr: 'الهدف', value: 'Usable feedback, not judgement' },
      ],
      reasoningEn: 'Feedback describes effect so the person can adjust; evaluation judges. Specific, timely, behaviour-focused feedback with a next step works, while praise alone and criticism without direction both fail. Ask-tell-ask and advocacy-inquiry invite the learner reasoning first.',
      reasoningAr: 'التغذية الراجعة تصف التأثير حتى يستطيع الشخص التعديل؛ والتقييم يحكم. والتغذية المحددة في وقتها المركزة على السلوك مع خطوة تالية تنجح، بينما المدح وحده والنقد دون اتجاه يفشلان. واسأل-قل-اسأل والمناصرة-الاستفسار يدعوان تفكير المتعلمة أولاً.',
      steps: [
        { en: 'Let the learner speak first: how did that feel, what were you noticing?', ar: 'دع المتعلمة تتكلم أولاً: كيف كان شعورك، وماذا كنت تلاحظين؟' },
        { en: 'Share a specific observed behaviour and its effect, using advocacy-inquiry.', ar: 'شارك سلوكاً ملاحظاً محدداً وتأثيره، مستخدماً المناصرة-الاستفسار.' },
        { en: 'Name one behaviour to repeat and one to replace next time.', ar: 'سمِّ سلوكاً يُكرَّر وآخر يُستبدل في المرة القادمة.' },
        { en: 'Agree a concrete next step and when it will be practised.', ar: 'اتفق على خطوة تالية ملموسة ومتى ستُمارَس.' },
        { en: 'Close by checking the learner state and arranging follow-up support.', ar: 'اختم بفحص حالة المتعلمة وترتيب دعم متابعة.' },
      ],
      mistakes: [
        { en: 'Delivering a verdict on the person instead of describing behaviour and effect.', ar: 'إصدار حكم على الشخص بدل وصف السلوك والتأثير.' },
        { en: 'Empty praise that leaves the missed cue unaddressed.', ar: 'مدح فارغ يترك الإشارة الفائتة دون معالجة.' },
        { en: 'Criticism with no next step the learner can act on.', ar: 'نقد دون خطوة تالية تستطيع المتعلمة التصرف بناء عليها.' },
      ],
      escalate: [
        { en: 'Distress suggests a deeper problem: offer support routes and inform the education lead with consent.', ar: 'الضيق يشير إلى مشكلة أعمق: اعرض طرق الدعم وأعلم مسؤول التعليم بالموافقة.' },
        { en: 'The same unsafe miss recurs in real practice: escalate through supervision and governance.', ar: 'الفوات غير الآمن نفسه يتكرر في الممارسة الحقيقية: صعّد عبر الإشراف والحوكمة.' },
        { en: 'Debriefing a real traumatic event needs trained support: refer appropriately.', ar: 'مناقشة حدث صادم حقيقي تحتاج دعماً مدرباً: أحل بشكل مناسب.' },
      ],
      selfCheck: [
        { q: 'How does feedback differ from evaluation?', qAr: 'كيف تختلف التغذية الراجعة عن التقييم؟', a: 'Feedback describes effect so the person can adjust; evaluation judges performance.', aAr: 'التغذية الراجعة تصف التأثير حتى يستطيع الشخص التعديل؛ والتقييم يحكم على الأداء.' },
        { q: 'What structure invites learner reasoning first?', qAr: 'ما البنية التي تدعو تفكير المتعلمة أولاً؟', a: 'Ask-tell-ask or advocacy-inquiry: learner speaks first, teacher adds observation.', aAr: 'اسأل-قل-اسأل أو المناصرة-الاستفسار: المتعلمة تتكلم أولاً والمعلمة تضيف الملاحظة.' },
      ],
    },
  },
  'NV-L17-028': {
    caseStudy: {
      patient: 'A patient with new heart failure nods through discharge teaching about daily weights, fluid and medicines, but at home cannot say what weight change should prompt a call.',
      patientAr: 'مريض بقصور قلب جديد يومئ أثناء تعليم الخروج عن الوزن اليومي والسوائل والأدوية، لكنه في المنزل لا يستطيع قول ما تغيير الوزن الذي يستدعي اتصالاً.',
      vitals: [
        { label: 'Teaching given', labelAr: 'التعليم المعطى', value: 'Weights, fluid, medicines in one session' },
        { label: 'Understanding', labelAr: 'الفهم', value: 'Nodding, no teach-back done' },
        { label: 'Risk', labelAr: 'الخطر', value: 'Delayed call when deteriorating' },
      ],
      reasoningEn: 'Health literacy is the ability to obtain, understand and use health information, including numeracy and navigation; it is not intelligence and is often hidden. Plain language, at most three key points per session, and teach-back, which tests the teaching rather than the patient, make discharge safer.',
      reasoningAr: 'الثقافة الصحية هي القدرة على الحصول على المعلومات الصحية وفهمها واستخدامها، بما فيها الحساب والتنقل؛ وليست ذكاء وغالباً مخفية. واللغة البسيطة وثلاث نقاط أساسية كحد أقصى في الجلسة وإعادة التعليم، التي تختبر التعليم لا المريض، تجعل الخروج أكثر أماناً.',
      steps: [
        { en: 'Choose three key points for this session and defer the rest.', ar: 'اختر ثلاث نقاط أساسية لهذه الجلسة وأجّل الباقي.' },
        { en: 'Use short sentences, everyday words and concrete actions with numbers written down.', ar: 'استخدم جملاً قصيرة وكلمات يومية وأفعالاً ملموسة مع كتابة الأرقام.' },
        { en: 'Teach-back: ask the patient to explain in his own words what he will do.', ar: 'إعادة التعليم: اطلب من المريض شرح ما سيفعله بكلماته.' },
        { en: 'Re-teach differently where teach-back shows gaps, without blame.', ar: 'أعد التعليم بشكل مختلف حيث تُظهر إعادة التعليم فجوات، دون لوم.' },
        { en: 'Document what was taught, teach-back result and written materials given.', ar: 'وثّق ما عُلّم ونتيجة إعادة التعليم والمواد المكتوبة المعطاة.' },
      ],
      mistakes: [
        { en: 'Covering everything at once and mistaking nodding for understanding.', ar: 'تغطية كل شيء دفعة واحدة واعتبار الإيماء فهماً.' },
        { en: 'Asking do you understand, which almost always earns a yes.', ar: 'سؤال هل تفهم، الذي يكسب نعم دائماً تقريباً.' },
        { en: 'Using jargon and unexplained numbers for weight and fluid.', ar: 'استخدام مصطلحات وأرقام غير مفسرة للوزن والسوائل.' },
      ],
      escalate: [
        { en: 'The patient cannot manage medicines safely at home: escalate for pharmacy and community support.', ar: 'المريض لا يستطيع إدارة الأدوية بأمان في المنزل: صعّد لدعم الصيدلية والمجتمع.' },
        { en: 'Language barriers block teaching: book a professional interpreter, not family.', ar: 'حواجز اللغة تعيق التعليم: احجز مترجماً مهنياً لا العائلة.' },
        { en: 'Weight is already rising with breathlessness: escalate clinically now.', ar: 'الوزن يرتفع أصلاً مع ضيق نفس: صعّد سريرياً الآن.' },
      ],
      selfCheck: [
        { q: 'What does teach-back test?', qAr: 'ماذا تختبر إعادة التعليم؟', a: 'The quality of your teaching, not the patient worth or intelligence.', aAr: 'جودة تعليمك لا قيمة المريض أو ذكاءه.' },
        { q: 'How many key points per session at most?', qAr: 'كم نقطة أساسية في الجلسة كحد أقصى؟', a: 'Three, in plain language with concrete actions.', aAr: 'ثلاث، بلغة بسيطة وأفعال ملموسة.' },
      ],
    },
  },
  'NV-L17-029': {
    caseStudy: {
      patient: 'A nurse educator is asked to run a one-hour session because wound documentation is poor. Audit shows nurses know the standard but the form has no space for wound size.',
      patientAr: 'يُطلب من ممرضة معلمة تشغيل جلسة ساعة لأن توثيق الجروح ضعيف. يُظهر التدقيق أن الممرضين يعرفون المعيار لكن النموذج لا مكان فيه لحجم الجرح.',
      vitals: [
        { label: 'Gap', labelAr: 'الفجوة', value: 'Poor wound documentation' },
        { label: 'Cause', labelAr: 'السبب', value: 'Form design, not knowledge' },
        { label: 'Time', labelAr: 'الوقت', value: 'One hour offered' },
      ],
      reasoningEn: 'Design starts with needs assessment: expected versus actual practice and its cause. Only knowledge and skill gaps are fixed by teaching; a form-design gap needs a form change. Objectives must state observable performance, conditions and standard, with method matched to objective and depth fitted to time.',
      reasoningAr: 'التصميم يبدأ بتقييم الاحتياجات: الممارسة المتوقعة مقابل الفعلية وسببها. وفجوات المعرفة والمهارة فقط تُصلح بالتعليم؛ وفجوة تصميم نموذج تحتاج تغيير نموذج. ويجب أن تذكر الأهداف أداء ملاحظاً وظروفاً ومعياراً، مع مطابقة الطريقة للهدف وعمق يناسب الوقت.',
      steps: [
        { en: 'Use audit data, incidents and learner input to define the gap precisely.', ar: 'استخدم بيانات التدقيق والحوادث ومدخلات المتعلمين لتعريف الفجوة بدقة.' },
        { en: 'Diagnose the cause before choosing teaching as the solution.', ar: 'شخّص السبب قبل اختيار التعليم حلاً.' },
        { en: 'If teaching fits, write objectives as observable performance with conditions and standard.', ar: 'إن ناسب التعليم، اكتب أهدافاً كأداء ملاحظ مع ظروف ومعيار.' },
        { en: 'Match method to objective and mix methods to hold attention within the hour.', ar: 'طابق الطريقة مع الهدف وامزج الطرق للحفاظ على الانتباه خلال الساعة.' },
        { en: 'Evaluate by re-auditing documentation, not only by satisfaction forms.', ar: 'قيّم بإعادة تدقيق التوثيق لا بنماذج الرضا فقط.' },
      ],
      mistakes: [
        { en: 'Teaching harder when the barrier is a broken form or workflow.', ar: 'التعليم بجهد أكبر بينما العائق نموذج أو سير عمل معطل.' },
        { en: 'Objectives like understand wounds, which cannot be observed or assessed.', ar: 'أهداف مثل فهم الجروح، لا يمكن ملاحظتها أو تقييمها.' },
        { en: 'Cramming depth that cannot fit the time available.', ar: 'حشر عمق لا يناسب الوقت المتاح.' },
      ],
      escalate: [
        { en: 'The form cannot be changed locally: escalate to documentation governance with audit evidence.', ar: 'النموذج لا يمكن تغييره محلياً: صعّد إلى حوكمة التوثيق مع أدلة التدقيق.' },
        { en: 'Poor documentation is hiding deteriorating wounds: escalate patient safety now.', ar: 'التوثيق الضعيف يخفي جروحاً متدهورة: صعّد سلامة المرضى الآن.' },
        { en: 'Managers insist on teaching alone: present the needs assessment and predicted outcome.', ar: 'الإدارة تصر على التعليم وحده: اعرض تقييم الاحتياجات والنتيجة المتوقعة.' },
      ],
      selfCheck: [
        { q: 'Which gaps does teaching fix?', qAr: 'أي فجوات يصلحها التعليم؟', a: 'Knowledge and skill gaps only; system gaps need system change.', aAr: 'فجوات المعرفة والمهارة فقط؛ وفجوات النظام تحتاج تغيير نظام.' },
        { q: 'What must an objective state?', qAr: 'ماذا يجب أن يذكر الهدف؟', a: 'Observable performance, the conditions and the standard expected.', aAr: 'أداء ملاحظاً والظروف والمعيار المتوقع.' },
      ],
    },
  },
  'NV-L17-030': {
    caseStudy: {
      patient: 'A student rates herself competent at catheterisation after watching videos. Her assessor must decide sign-off, but has never observed her perform the procedure with a patient.',
      patientAr: 'تقيّم طالبة نفسها كفؤة في القسطرة بعد مشاهدة فيديوهات. يجب أن تقرر مقيّمتها الاعتماد، لكنها لم تلاحظها أبداً تؤدي الإجراء مع مريض.',
      vitals: [
        { label: 'Evidence so far', labelAr: 'الأدلة حتى الآن', value: 'Videos watched, self-rating high' },
        { label: 'Missing evidence', labelAr: 'الأدلة المفقودة', value: 'Observed performance' },
        { label: 'Decision type', labelAr: 'نوع القرار', value: 'Summative sign-off' },
      ],
      reasoningEn: 'Competence integrates knowledge, skill and judgement in real practice. Formative assessment gives feedback while summative decides, and the type must be stated before starting. Self-assessment is unreliable as a competence measure; observation suits procedures, case discussion reasoning, and portfolio development.',
      reasoningAr: 'الكفاءة تدمج المعرفة والمهارة والحكم في الممارسة الحقيقية. والتقييم التكويني يعطي تغذية راجعة بينما الختامي يقرر، ويجب ذكر النوع قبل البدء. والتقييم الذاتي غير موثوق كمقياس كفاءة؛ والملاحظة تناسب الإجراءات ومناقشة الحالات التفكير والملف التطور.',
      steps: [
        { en: 'State clearly whether this is formative feedback or a summative decision.', ar: 'اذكر بوضوح ما إذا كان هذا تغذية تكوينية أم قراراً ختامياً.' },
        { en: 'Observe the full procedure with a patient against defined criteria.', ar: 'لاحظ الإجراء الكامل مع مريض مقابل معايير محددة.' },
        { en: 'Use case discussion to test reasoning about indications and complications.', ar: 'استخدم مناقشة حالة لاختبار التفكير حول الدواعي والمضاعفات.' },
        { en: 'Give specific feedback and a remediation plan if criteria are not met.', ar: 'أعطِ تغذية محددة وخطة معالجة إن لم تُستوفَ المعايير.' },
        { en: 'Record the decision, evidence and assessor so it is defensible.', ar: 'سجّل القرار والأدلة والمقيّمة حتى يكون قابلاً للدفاع.' },
      ],
      mistakes: [
        { en: 'Signing off psychomotor competence from videos and self-rating.', ar: 'اعتماد كفاءة نفسية حركية من فيديوهات وتقييم ذاتي.' },
        { en: 'Letting a formative chat silently become a summative pass.', ar: 'ترك محادثة تكوينية تصبح بصمت نجاحاً ختامياً.' },
        { en: 'Assessing different students by different unstated standards.', ar: 'تقييم طلاب مختلفين بمعايير غير مذكورة مختلفة.' },
      ],
      escalate: [
        { en: 'The student practises unsupervised before sign-off: stop and escalate to placement lead.', ar: 'الطالبة تمارس دون إشراف قبل الاعتماد: توقف وصعّد إلى مسؤول التدريب.' },
        { en: 'Pressure to pass despite unmet criteria: escalate through education governance.', ar: 'ضغط للنجاح رغم معايير غير مستوفاة: صعّد عبر حوكمة التعليم.' },
        { en: 'A patient is harmed during assessment: follow incident and disclosure processes.', ar: 'مريض يتضرر أثناء التقييم: اتبع عمليات الحوادث والإفصاح.' },
      ],
      selfCheck: [
        { q: 'Formative or summative: what is the difference?', qAr: 'التكويني أم الختامي: ما الفرق؟', a: 'Formative gives feedback for learning; summative makes a pass or fail decision.', aAr: 'التكويني يعطي تغذية للتعلم؛ والختامي يتخذ قرار نجاح أو رسوب.' },
        { q: 'Why not trust self-assessment for sign-off?', qAr: 'لماذا لا نثق بالتقييم الذاتي للاعتماد؟', a: 'It is unreliable as a competence measure; observed performance is required.', aAr: 'لأنه غير موثوق كمقياس كفاءة؛ والأداء الملاحظ مطلوب.' },
      ],
    },
  },
  'NV-L17-031': {
    caseStudy: {
      patient: 'A new graduate three months into her first post is tearful after a difficult shift, dreads nights, and quietly considers leaving nursing altogether.',
      patientAr: 'خريجة جديدة بعد ثلاثة أشهر في وظيفتها الأولى دامعة بعد وردية صعبة، تخشى الليالي، وتفكر بصمت في ترك التمريض كلياً.',
      vitals: [
        { label: 'Stage', labelAr: 'المرحلة', value: 'Three months post-registration' },
        { label: 'Signs', labelAr: 'العلامات', value: 'Tearful, dread, thoughts of leaving' },
        { label: 'Frame', labelAr: 'الإطار', value: 'Transition shock, predictable phase' },
      ],
      reasoningEn: 'Transition shock is the gap between education and full ward responsibility; the first year brings higher error rates and attrition, and it should be treated as a predictable phase, not a personal failing. Preceptor, mentor and coach roles differ, and naming the role makes each conversation understood.',
      reasoningAr: 'صدمة الانتقال هي الفجوة بين التعليم ومسؤولية القسم الكاملة؛ والسنة الأولى تحمل معدلات خطأ وانسحاب أعلى، ويجب معاملتها كمرحلة متوقعة لا فشل شخصي. وأدوار المشرفة والمرشدة والمدربة تختلف، وتسمية الدور تجعل كل محادثة مفهومة.',
      steps: [
        { en: 'Normalise transition shock explicitly and ask what feels hardest right now.', ar: 'طبّع صدمة الانتقال صراحة واسأل ما الأصعب الآن.' },
        { en: 'Use the preceptor for supervised practice and sign-off of skills.', ar: 'استخدم المشرفة للممارسة المشرفة واعتماد المهارات.' },
        { en: 'Use a mentor for longer-term support separate from assessment.', ar: 'استخدم مرشدة لدعم أطول أجلاً منفصل عن التقييم.' },
        { en: 'Use coaching questions to build her own problem-solving rather than supplying answers.', ar: 'استخدم أسئلة التدريب لبناء حلها للمشاكل بدل تقديم الإجابات.' },
        { en: 'Agree structured support: graded caseload, check-ins and clear escalation routes.', ar: 'اتفق على دعم منظم: عبء متدرج ومتابعات وطرق تصعيد واضحة.' },
      ],
      mistakes: [
        { en: 'Telling her everyone copes, so struggling means unsuitability.', ar: 'إخبارها أن الجميع يتأقلم، فالمعاناة تعني عدم الملاءمة.' },
        { en: 'Making the assessor also the confidante, so honesty feels unsafe.', ar: 'جعل المقيّمة أيضاً موضع الثقة، فتبدو الصراحة غير آمنة.' },
        { en: 'Giving a full caseload early to toughen her up.', ar: 'إعطاء عبء كامل مبكراً لتقويتها.' },
      ],
      escalate: [
        { en: 'Distress affecting safety or health: involve occupational health and manager support.', ar: 'ضيق يؤثر في السلامة أو الصحة: أشرك الصحة المهنية ودعم المديرة.' },
        { en: 'Unsafe workload for a new graduate: escalate staffing and allocation.', ar: 'عبء غير آمن لخريجة جديدة: صعّد التوظيف والتوزيع.' },
        { en: 'Thoughts of self-harm disclosed: follow urgent support pathways at once.', ar: 'إفصاح عن أفكار إيذاء ذات: اتبع طرق الدعم العاجل فوراً.' },
      ],
      selfCheck: [
        { q: 'How do preceptor and mentor differ?', qAr: 'كيف تختلف المشرفة عن المرشدة؟', a: 'The preceptor supervises and signs off; the mentor supports development over time.', aAr: 'المشرفة تشرف وتعتمد؛ والمرشدة تدعم التطور عبر الزمن.' },
        { q: 'How should transition shock be framed?', qAr: 'كيف يجب تأطير صدمة الانتقال؟', a: 'As a predictable phase of the first year, not a personal failing.', aAr: 'كمرحلة متوقعة من السنة الأولى لا فشلاً شخصياً.' },
      ],
    },
  },
  'NV-L17-032': {
    caseStudy: {
      patient: 'A nurse plans diabetes education for a community group. Previous clinic talks were poorly attended; local leaders say evenings at the community hall with food would draw families.',
      patientAr: 'تخطط ممرضة تعليم سكري لمجموعة مجتمعية. محاضرات العيادة السابقة كان حضورها ضعيفاً؛ ويقول قادة محليون إن الأمسيات في قاعة المجتمع مع طعام ستجذب العائلات.',
      vitals: [
        { label: 'Audience', labelAr: 'الجمهور', value: 'Families, mixed literacy and language' },
        { label: 'Trusted venue', labelAr: 'المكان الموثوق', value: 'Community hall, evening' },
        { label: 'Goal', labelAr: 'الهدف', value: 'Three points people can repeat' },
      ],
      reasoningEn: 'Community education starts from community priorities, not the clinician agenda, and works with trusted existing structures and local leaders. Audience, language, literacy and existing beliefs shape design, and participatory methods beat lectures for behaviour people must sustain at home.',
      reasoningAr: 'تعليم المجتمع يبدأ من أولويات المجتمع لا أجندة السريري، ويعمل مع بنى قائمة موثوقة وقادة محليين. والجمهور واللغة ومحو الأمية والمعتقدات القائمة تشكّل التصميم، والطرق التشاركية تتفوق على المحاضرات لسلوك يجب أن يستمر في المنزل.',
      steps: [
        { en: 'Ask community members and leaders what matters most and when and where to meet.', ar: 'اسأل أعضاء المجتمع والقادة ما الأهم ومتى وأين اللقاء.' },
        { en: 'Match language, literacy level and examples to the audience and their beliefs.', ar: 'طابق اللغة ومستوى القراءة والأمثلة مع الجمهور ومعتقداتهم.' },
        { en: 'Use participatory methods: cooking practice, label reading, peer discussion.', ar: 'استخدم طرقاً تشاركية: ممارسة طبخ وقراءة ملصقات ونقاش أقران.' },
        { en: 'Aim for three points people can repeat afterwards to family.', ar: 'استهدف ثلاث نقاط يستطيع الناس تكرارها بعدها للعائلة.' },
        { en: 'Plan follow-up and involve community members in evaluating reach.', ar: 'خطط للمتابعة وأشرك أعضاء المجتمع في تقييم الوصول.' },
      ],
      mistakes: [
        { en: 'Delivering the clinic lecture unchanged and blaming low attendance on apathy.', ar: 'تقديم محاضرة العيادة دون تغيير ولوم الحضور المنخفض على اللامبالاة.' },
        { en: 'Ignoring existing beliefs about food and illness instead of working with them.', ar: 'تجاهل المعتقدات القائمة عن الطعام والمرض بدل العمل معها.' },
        { en: 'Choosing a time and venue convenient for staff, not families.', ar: 'اختيار وقت ومكان مريحين للطاقم لا العائلات.' },
      ],
      escalate: [
        { en: 'Attendees reveal untreated illness or no access to medicines: connect to services.', ar: 'الحاضرون يكشفون مرضاً غير معالج أو غياب وصول للأدوية: صلهم بالخدمات.' },
        { en: 'A participant becomes unwell during the session: respond and escalate as needed.', ar: 'مشارك يمرض أثناء الجلسة: استجب وصعّد حسب الحاجة.' },
        { en: 'Misinformation in the group risks harm: correct respectfully and involve leaders.', ar: 'معلومات مضللة في المجموعة تخاطر بالضرر: صحّح باحترام وأشرك القادة.' },
      ],
      selfCheck: [
        { q: 'Where does community education start?', qAr: 'من أين يبدأ تعليم المجتمع؟', a: 'From community priorities, working with trusted structures and local leaders.', aAr: 'من أولويات المجتمع، بالعمل مع بنى موثوقة وقادة محليين.' },
        { q: 'What is the content target for a group session?', qAr: 'ما هدف محتوى جلسة جماعية؟', a: 'Three points people can repeat afterwards.', aAr: 'ثلاث نقاط يستطيع الناس تكرارها بعدها.' },
      ],
    },
  },
  'NV-L17-033': {
    caseStudy: {
      patient: 'A nurse reflects after a shift where she delayed escalating a deteriorating patient because the doctor had been dismissive earlier. Her first draft ends: I will be more careful.',
      patientAr: 'تتأمل ممرضة بعد وردية أخّرت فيها تصعيد مريض متدهور لأن الطبيب كان رافضاً سابقاً. تنتهي مسودتها الأولى: سأكون أكثر حذراً.',
      vitals: [
        { label: 'Event', labelAr: 'الحدث', value: 'Delayed escalation after dismissal' },
        { label: 'Draft conclusion', labelAr: 'خلاصة المسودة', value: 'I will be more careful' },
        { label: 'Needed', labelAr: 'المطلوب', value: 'Analysis and a specific change' },
      ],
      reasoningEn: 'Reflective practice is deliberate examination of experience to extract learning, not a diary or self-criticism; its purpose is changed future action. Models such as Gibbs cycle or what, so what, now what move from description through analysis to a specific change, and be more careful is not an action plan.',
      reasoningAr: 'الممارسة التأملية فحص متعمد للتجربة لاستخلاص التعلم، لا يوميات أو نقد ذات؛ وهدفها تغيير الفعل المستقبلي. ونماذج مثل دورة غيبس أو ماذا ثم ماذا إذن ثم ماذا الآن تنتقل من الوصف عبر التحليل إلى تغيير محدد، وسأكون أكثر حذراً ليست خطة فعل.',
      steps: [
        { en: 'Describe what happened factually, including feelings and context.', ar: 'صف ما حدث واقعياً بما فيه المشاعر والسياق.' },
        { en: 'Analyse why dismissal delayed escalation: hierarchy, confidence, alternatives.', ar: 'حلّل لماذا أخّر الرفض التصعيد: التسلسل والثقة والبدائل.' },
        { en: 'Use a model structure so reflection goes beyond description.', ar: 'استخدم بنية نموذج حتى يتجاوز التأمل الوصف.' },
        { en: 'Write a specific change: the words, route and backup she will use next time.', ar: 'اكتب تغييراً محدداً: الكلمات والطريق والبديل الذي ستستخدمه تالياً.' },
        { en: 'Review later whether the change actually happened in practice.', ar: 'راجع لاحقاً ما إذا حدث التغيير فعلاً في الممارسة.' },
      ],
      mistakes: [
        { en: 'Writing only a diary of events with no analysis or change.', ar: 'كتابة يوميات أحداث فقط دون تحليل أو تغيير.' },
        { en: 'Ending with be more careful, which changes nothing observable.', ar: 'الانتهاء بكوني أكثر حذراً، وهو لا يغيّر شيئاً ملاحظاً.' },
        { en: 'Reflecting alone on a system problem that needs team discussion.', ar: 'التأمل وحيداً في مشكلة نظام تحتاج نقاش فريق.' },
      ],
      escalate: [
        { en: 'The delay harmed the patient: follow incident and duty-of-candour processes.', ar: 'التأخير أضر المريض: اتبع عمليات الحوادث وواجب الصراحة.' },
        { en: 'Dismissive responses to escalation are a pattern: escalate through governance.', ar: 'الردود الرافضة للتصعيد نمط: صعّد عبر الحوكمة.' },
        { en: 'Reflection reveals personal distress: seek supervision and support.', ar: 'التأمل يكشف ضيقاً شخصياً: اطلب الإشراف والدعم.' },
      ],
      selfCheck: [
        { q: 'What is the purpose of reflective practice?', qAr: 'ما هدف الممارسة التأملية؟', a: 'Changed future action extracted from deliberate examination of experience.', aAr: 'تغيير الفعل المستقبلي المستخلص من فحص متعمد للتجربة.' },
        { q: 'Why is be more careful not an action plan?', qAr: 'لماذا كوني أكثر حذراً ليست خطة فعل؟', a: 'It names no specific behaviour, route or timing that can be done and reviewed.', aAr: 'لأنها لا تسمي سلوكاً أو طريقاً أو توقيتاً محدداً يمكن فعله ومراجعته.' },
      ],
    },
  },
  'NV-L17-034': {
    caseStudy: {
      patient: 'A nurse approaching revalidation has collected many certificates but cannot say how any learning changed her practice with her current patient group.',
      patientAr: 'ممرضة تقترب من إعادة الاعتماد جمعت شهادات كثيرة لكنها لا تستطيع قول كيف غيّر أي تعلم ممارستها مع مجموعة مرضاها الحالية.',
      vitals: [
        { label: 'Evidence held', labelAr: 'الأدلة المحفوظة', value: 'Certificates of attendance' },
        { label: 'Missing', labelAr: 'المفقود', value: 'Link to role, gaps and change' },
        { label: 'Requirement frame', labelAr: 'إطار المتطلب', value: 'Hours are a floor, not the purpose' },
      ],
      reasoningEn: 'Continuing professional development is planned maintenance and growth of competence after registration; required hours are a floor, not the purpose. CPD should follow role, patients and identified gaps, with activity, evidence and date named for each priority, and teaching, audit and committee work also count.',
      reasoningAr: 'التطوير المهني المستمر صيانة ونمو مخططان للكفاءة بعد التسجيل؛ والساعات المطلوبة حد أدنى لا الهدف. ويجب أن يتبع التطوير الدور والمرضى والفجوات المحددة، مع تسمية النشاط والدليل والتاريخ لكل أولوية، والتعليم والتدقيق وعمل اللجان تُحسب أيضاً.',
      steps: [
        { en: 'Compare current competence with the target role and patient group.', ar: 'قارن الكفاءة الحالية مع الدور المستهدف ومجموعة المرضى.' },
        { en: 'Name priorities from real gaps, not from available courses alone.', ar: 'سمِّ أولويات من فجوات حقيقية لا من دورات متاحة وحدها.' },
        { en: 'For each priority record activity, evidence and date.', ar: 'لكل أولوية سجّل النشاط والدليل والتاريخ.' },
        { en: 'Include teaching, audit and committee work as development where relevant.', ar: 'اشمل التعليم والتدقيق وعمل اللجان كتطوير حيث يناسب.' },
        { en: 'Write what changed in practice after each activity, not only attendance.', ar: 'اكتب ما تغيّر في الممارسة بعد كل نشاط لا الحضور فقط.' },
      ],
      mistakes: [
        { en: 'Collecting hours and certificates with no link to competence gaps.', ar: 'جمع ساعات وشهادات دون صلة بفجوات الكفاءة.' },
        { en: 'Choosing only comfortable topics and avoiding identified weaknesses.', ar: 'اختيار مواضيع مريحة فقط وتجنب نقاط ضعف محددة.' },
        { en: 'Leaving all CPD to the month before revalidation.', ar: 'ترك كل التطوير للشهر قبل إعادة الاعتماد.' },
      ],
      escalate: [
        { en: 'A competence gap affects current patient safety: escalate supervision and training now.', ar: 'فجوة كفاءة تؤثر في سلامة المرضى الحالية: صعّد الإشراف والتدريب الآن.' },
        { en: 'No study time or funding is ever released: escalate through management and appraisal.', ar: 'لا وقت دراسة أو تمويل يُمنح أبداً: صعّد عبر الإدارة والتقييم.' },
        { en: 'Revalidation evidence may be falsified by others: report through professional channels.', ar: 'أدلة إعادة اعتماد قد تُزوَّر من آخرين: أبلغ عبر القنوات المهنية.' },
      ],
      selfCheck: [
        { q: 'What are required CPD hours?', qAr: 'ما الساعات المطلوبة للتطوير المهني؟', a: 'A floor, not the purpose; development must follow role and gaps.', aAr: 'حد أدنى لا الهدف؛ ويجب أن يتبع التطوير الدور والفجوات.' },
        { q: 'What else counts as development besides courses?', qAr: 'ما الذي يُحسب تطويراً غير الدورات؟', a: 'Teaching, audit and committee work, when linked to learning and change.', aAr: 'التعليم والتدقيق وعمل اللجان، عند ربطها بالتعلم والتغيير.' },
      ],
    },
  },
  'NV-L17-035': {
    caseStudy: {
      patient: 'A nurse cares for an older patient with a new pressure injury. The record flags risk, an alert fires, and the family asks whether a special mattress really helps. She must combine evidence, tools and values.',
      patientAr: 'ترعى ممرضة مريضاً مسناً بإصابة ضغط جديدة. يعلّم السجل الخطر، ويعمل تنبيه، وتسأل العائلة ما إذا كانت مرتبة خاصة تساعد فعلاً. يجب أن تجمع الأدلة والأدوات والقيم.',
      vitals: [
        { label: 'Patient', labelAr: 'المريض', value: 'Older adult, new pressure injury' },
        { label: 'Informatics', labelAr: 'المعلوماتية', value: 'Risk flag and alert in record' },
        { label: 'Question', labelAr: 'السؤال', value: 'Does the mattress help this patient' },
      ],
      reasoningEn: 'Synthesis starts by turning uncertainty into a searchable PICO question including setting and urgency, then judging design quality and similarity to this patient. Patient-important outcomes beat surrogates, informatics tools support but do not decide, and evidence, clinical judgement and patient values combine.',
      reasoningAr: 'يبدأ التركيب بتحويل عدم اليقين إلى سؤال PICO قابل للبحث يشمل البيئة والإلحاح، ثم الحكم على جودة التصميم والتشابه مع هذا المريض. والنتائج المهمة للمريض تتفوق على البدائل، وأدوات المعلوماتية تدعم ولا تقرر، وتجتمع الأدلة والحكم السريري وقيم المريض.',
      steps: [
        { en: 'Write the PICO: population, mattress intervention, comparison and healing or comfort outcome.', ar: 'اكتب PICO: الفئة وتدخل المرتبة والمقارنة ونتيجة الشفاء أو الراحة.' },
        { en: 'Search high in the hierarchy, then judge similarity to this older patient.', ar: 'ابحث عالياً في الهرم ثم احكم على التشابه مع هذا المريض المسن.' },
        { en: 'Use the record risk flag and alert as prompts, verifying skin assessment yourself.', ar: 'استخدم علامة خطر السجل والتنبيه كمحفزات، وتحقق من تقييم الجلد بنفسك.' },
        { en: 'Discuss comfort, sleep and dignity with patient and family alongside evidence.', ar: 'ناقش الراحة والنوم والكرامة مع المريض والعائلة إلى جانب الأدلة.' },
        { en: 'Decide, document reasoning, and review whether the injury and comfort improve.', ar: 'قرّر ووثّق التعليل وراجع ما إذا تحسنت الإصابة والراحة.' },
      ],
      mistakes: [
        { en: 'Obeying the alert automatically without assessing the patient skin.', ar: 'طاعة التنبيه تلقائياً دون تقييم جلد المريض.' },
        { en: 'Citing a surrogate outcome while ignoring pain and sleep that matter to the patient.', ar: 'الاستشهاد بنتيجة بديلة مع تجاهل الألم والنوم المهمين للمريض.' },
        { en: 'Applying trial results from dissimilar patients without question.', ar: 'تطبيق نتائج تجربة من مرضى غير مشابهين دون سؤال.' },
      ],
      escalate: [
        { en: 'The injury shows infection or rapid deterioration: escalate clinically at once.', ar: 'الإصابة تُظهر عدوى أو تدهوراً سريعاً: صعّد سريرياً فوراً.' },
        { en: 'Needed equipment is unavailable: escalate through site management with risk documented.', ar: 'المعدات اللازمة غير متاحة: صعّد عبر إدارة الموقع مع توثيق الخطر.' },
        { en: 'Family and team disagree on goals of care: involve senior and palliative support.', ar: 'العائلة والفريق يختلفان على أهداف الرعاية: أشرك الدعم الأعلى والتلطيفي.' },
      ],
      selfCheck: [
        { q: 'What three things combine in the final decision?', qAr: 'ما الأشياء الثلاثة التي تجتمع في القرار النهائي؟', a: 'Best evidence, clinical judgement and patient values.', aAr: 'أفضل الأدلة والحكم السريري وقيم المريض.' },
        { q: 'Why include setting and urgency in the question?', qAr: 'لماذا نشمل البيئة والإلحاح في السؤال؟', a: 'They change what evidence is needed and how quickly it must be found.', aAr: 'لأنهما يغيّران الأدلة اللازمة وسرعة العثور عليها.' },
      ],
    },
  },
  'NV-L17-036': {
    caseStudy: {
      patient: 'In a revision session, a student must answer mixed questions: a trial claim, a confidence interval, a privacy scenario and a barcode workaround, all under time pressure.',
      patientAr: 'في جلسة مراجعة، يجب أن تجيب طالبة أسئلة مختلطة: ادعاء تجربة ومجال ثقة وسيناريو خصوصية وحل باركود التفافي، كلها تحت ضغط وقت.',
      vitals: [
        { label: 'Domains', labelAr: 'المجالات', value: 'Designs, numbers, informatics safety' },
        { label: 'Trap', labelAr: 'الفخ', value: 'Significant but trivial effect' },
        { label: 'Safety rule', labelAr: 'قاعدة السلامة', value: 'No workaround, no curiosity access' },
      ],
      reasoningEn: 'Exam synthesis rewards naming the domain first: randomisation supports causal claims, cohort shows association, case-control suits rare outcomes and cross-sectional cannot establish sequence. P values address chance, intervals show precision, and informatics safety rules, privacy, alerts and barcode checks, override convenience.',
      reasoningAr: 'تركيب الامتحان يكافئ تسمية المجال أولاً: فالعشوائية تدعم الادعاءات السببية، والأتراب تُظهر ارتباطاً، والحالة والشاهد تناسب النتائج النادرة، والمقطعية لا تستطيع إثبات التسلسل. وقيم p تعالج الصدفة، والمجالات تُظهر الدقة، وقواعد سلامة المعلوماتية والخصوصية والتنبيهات وفحوص الباركود تتجاوز الراحة.',
      steps: [
        { en: 'Identify the design and what claim it can and cannot support.', ar: 'حدّد التصميم والادعاء الذي يستطيع دعمه وما لا يستطيع.' },
        { en: 'Read effect size and confidence interval before the p value.', ar: 'اقرأ حجم التأثير ومجال الثقة قبل قيمة p.' },
        { en: 'Prefer absolute risk and number needed to treat over relative risk alone.', ar: 'فضّل الخطر المطلق وعدد اللازم علاجهم على الخطر النسبي وحده.' },
        { en: 'In informatics items, choose privacy, verification and reporting over shortcuts.', ar: 'في بنود المعلوماتية، اختر الخصوصية والتحقق والإبلاغ على الاختصارات.' },
        { en: 'Eliminate unsafe options first, then choose the safest remaining answer.', ar: 'استبعد الخيارات غير الآمنة أولاً ثم اختر الإجابة الباقية الأكثر أماناً.' },
      ],
      mistakes: [
        { en: 'Claiming causation from a cross-sectional snapshot with no sequence.', ar: 'ادعاء سببية من لقطة مقطعية دون تسلسل.' },
        { en: 'Choosing the significant result without checking interval and size.', ar: 'اختيار النتيجة الدالة دون فحص المجال والحجم.' },
        { en: 'Picking the convenient workaround in a safety scenario.', ar: 'اختيار الحل الالتفافي المريح في سيناريو سلامة.' },
      ],
      escalate: [
        { en: 'In real practice the scenario patient is unsafe now: escalate before debating evidence.', ar: 'في الممارسة الحقيقية مريض السيناريو غير آمن الآن: صعّد قبل جدل الأدلة.' },
        { en: 'A privacy breach is discovered during revision placement: report it formally.', ar: 'يُكتشف خرق خصوصية أثناء التدريب: أبلغ عنه رسمياً.' },
        { en: 'Exam anxiety is overwhelming preparation: seek student support early.', ar: 'قلق الامتحان يطغى على التحضير: اطلب دعم الطلاب مبكراً.' },
      ],
      selfCheck: [
        { q: 'Which design cannot establish sequence?', qAr: 'أي تصميم لا يستطيع إثبات التسلسل؟', a: 'Cross-sectional, because exposure and outcome are measured at one time.', aAr: 'المقطعي، لأن التعرض والنتيجة يُقاسان في وقت واحد.' },
        { q: 'What do p values and intervals each tell you?', qAr: 'ماذا تخبرك قيم p والمجالات كل على حدة؟', a: 'P values address chance under no effect; intervals show precision and plausible size.', aAr: 'قيم p تعالج الصدفة تحت انعدام التأثير؛ والمجالات تُظهر الدقة والحجم المرجح.' },
      ],
    },
  },
};
