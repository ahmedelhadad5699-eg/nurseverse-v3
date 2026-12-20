/**
 * Phase 52 question depth, batch 52 — quiz-NV-L17-002 (Searching the
 * Literature), quiz-NV-L17-003 (Appraising Randomised Controlled
 * Trials), quiz-NV-L17-004 (Appraising Cohort and Case-Control
 * Studies), quiz-NV-L17-005 (Appraising Qualitative Research),
 * quiz-NV-L17-006 (Levels of Evidence and Evidence Hierarchies) and
 * quiz-NV-L17-007 (Systematic Reviews and Meta-Analyses).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH52_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L17-002 — Searching the Literature
  'q-L17-002-01': {
    vignette: { en: 'A nurse needs synthesised evidence on a nursing intervention.', ar: 'ممرضة تحتاج أدلة مركبة عن تدخل تمريضي.' },
    optionRationales: [
      { en: 'Newsletters report local news, not systematic review evidence.', ar: 'نشرات تبلغ أخباراً محلية، لا أدلة مراجعة منهجية.' },
      { en: 'Correct — Cochrane Library holds systematic reviews of interventions.', ar: 'صحيح — مكتبة كوكرين تحمل مراجعات منهجية تدخلات.' },
      { en: 'Textbooks lag behind current synthesised intervention evidence often.', ar: 'كتب تتخلف أدلة تدخل مركبة حالية غالباً.' },
      { en: 'Single cases cannot synthesise intervention effects across studies.', ar: 'حالات فردية لا تركّب آثار تدخل عبر دراسات.' },
    ],
  },
  'q-L17-002-02': {
    vignette: { en: 'Two concepts must both appear in retrieved papers here.', ar: 'مفهومان يجب ظهورهما معاً بأوراق مسترجعة هنا.' },
    optionRationales: [
      { en: 'Synonym broadening is OR operator work in searching.', ar: 'توسيع مرادفات عمل عامل OR بالبحث.' },
      { en: 'Correct — AND narrows by requiring both terms present.', ar: 'صحيح — AND يضيّق بتطلب مصطلحين حاضرين.' },
      { en: 'Excluding terms is NOT operator function in databases.', ar: 'استبعاد مصطلحات وظيفة عامل NOT بقواعد.' },
      { en: 'Quotation marks usually search exact phrases in databases.', ar: 'علامات اقتباس تبحث عبارات دقيقة بقواعد عادة.' },
    ],
  },
  'q-L17-002-03': {
    vignette: { en: 'Falls, falling and fallers all name one concept.', ar: 'سقوط وساقط وساقطون كلها تسمي مفهوماً واحداً.' },
    optionRationales: [
      { en: 'AND requiring every synonym would retrieve almost nothing.', ar: 'AND متطلب كل مرادف يسترجع لا شيء تقريباً.' },
      { en: 'Correct — OR combines synonyms for same concept sensitively.', ar: 'صحيح — OR يجمع مرادفات مفهوم نفسه بحساسية.' },
      { en: 'NOT excludes concepts rather than gathering synonym variants.', ar: 'NOT يستبعد مفاهيم بدلاً من جمع متغيرات مرادف.' },
      { en: 'NEAR controls word proximity, not synonym concept grouping.', ar: 'NEAR يتحكم قرب كلمات، لا تجميع مفهوم مرادف.' },
    ],
  },
  'q-L17-002-04': {
    vignette: { en: 'Authors use different words for identical clinical concepts here.', ar: 'مؤلفون يستخدمون كلمات مختلفة لمفاهيم سريرية متطابقة هنا.' },
    optionRationales: [
      { en: 'Typing length is irrelevant beside retrieval completeness achieved.', ar: 'طول كتابة غير ذي صلة بجانب اكتمال استرجاع محقق.' },
      { en: 'Correct — controlled vocabulary captures synonyms and spelling variants.', ar: 'صحيح — مفردات مضبوطة تلتقط مرادفات ومتغيرات إملاء.' },
      { en: 'Keywords still catch new terms headings miss initially.', ar: 'كلمات مفتاحية ما زالت تلتقط مصطلحات جديدة تفوتها عناوين أولاً.' },
      { en: 'Headings improve retrieval without guaranteeing relevance of results.', ar: 'عناوين تحسن استرجاعاً دون ضمان صلة نتائج.' },
    ],
  },
  'q-L17-002-05': {
    vignette: { en: 'Thousands of results flood a supposedly focused literature search.', ar: 'آلاف نتائج تغمر بحث أدبيات مفترض تركيزه.' },
    optionRationales: [
      { en: 'Narrow questions return few results, not thousands flooding.', ar: 'أسئلة ضيقة ترجع نتائج قليلة، لا آلافاً غامرة.' },
      { en: 'Correct — broad terms or wrong operators inflate results.', ar: 'صحيح — مصطلحات واسعة أو عوامل خاطئة تضخم نتائج.' },
      { en: 'Databases usually execute strategy given, however broad badly.', ar: 'قواعد تنفذ استراتيجية معطاة عادة، مهما اتسعت بسوء.' },
      { en: 'Volume signals poor precision, not usable evidence abundance.', ar: 'حجم يشير دقة ضعيفة، لا وفرة أدلة صالحة.' },
    ],
  },
  'q-L17-002-06': {
    vignette: { en: 'A search limit quietly excludes whole countries evidence base.', ar: 'حد بحث يستبعد بهدوء قاعدة أدلة دول كاملة.' },
    optionRationales: [
      { en: 'Date limits can be justified for rapidly changing fields.', ar: 'حدود تاريخ قد تُبرر لمجالات سريعة تغير.' },
      { en: 'Correct — English-only limits hide valid evidence and bias.', ar: 'صحيح — حدود إنجليزية فقط تخفي أدلة صالحة وتحيز.' },
      { en: 'Human limits appropriately exclude animal studies from clinical questions.', ar: 'حدود بشرية تستبعد دراسات حيوان مناسباً من أسئلة سريرية.' },
      { en: 'Peer review limits generally raise source quality standards.', ar: 'حدود مراجعة أقران ترفع معايير جودة مصدر عموماً.' },
    ],
  },
  'q-L17-002-07': {
    vignette: { en: 'Another searcher must reproduce this strategy exactly later on.', ar: 'باحث آخر يجب تكرار استراتيجية هذه بدقة لاحقاً.' },
    optionRationales: [
      { en: 'Final counts alone reveal nothing about strategy steps.', ar: 'أعداد نهائية وحدها لا تكشف شيئاً عن خطوات استراتيجية.' },
      { en: 'Correct — databases, dates, terms, limits and counts recorded.', ar: 'صحيح — قواعد وتواريخ ومصطلحات وحدود وأعداد مسجلة.' },
      { en: 'Opinions belong appraisal, not reproducible search strategy record.', ar: 'آراء تنتمي تقييماً، لا سجل استراتيجية بحث قابلة تكرار.' },
      { en: 'Chosen papers alone hide how evidence was found.', ar: 'أوراق مختارة وحدها تخفي كيف وُجدت أدلة.' },
    ],
  },
  'q-L17-002-08': {
    vignette: { en: 'An abstract promises a dressing dramatically reduces infection rates.', ar: 'ملخص يعد ضماداً يقلل معدلات عدوى درامياً.' },
    optionRationales: [
      { en: 'Impact factor cannot show applicability to your patients.', ar: 'عامل تأثير لا يظهر قابلية تطبيق لمرضاك.' },
      { en: 'Correct — check design, population, comparison, effect and harms.', ar: 'صحيح — افحص تصميماً وسكاناً ومقارنة وأثراً وأضراراً.' },
      { en: 'Affiliation prestige does not validate abstract claims made.', ar: 'هيبة انتماء لا تصدّق ادعاءات ملخص منجزة.' },
      { en: 'Paper length says nothing about bias or applicability.', ar: 'طول ورقة لا يقول شيئاً عن تحيز أو تطبيق.' },
    ],
  },
  'q-L17-002-09': {
    vignette: { en: 'Bedside decisions need answers within minutes, not weeks.', ar: 'قرارات سرير تحتاج إجابات بدقائق، لا أسابيع.' },
    optionRationales: [
      { en: 'Reading everything primary is impossible during clinical care.', ar: 'قراءة كل أولي مستحيلة أثناء رعاية سريرية.' },
      { en: 'Correct — synthesised sources answer point-of-care questions fastest reliably.', ar: 'صحيح — مصادر مركبة تجيب أسئلة نقطة رعاية أسرع بموثوقية.' },
      { en: 'Patients contribute preferences, not literature evidence synthesis itself.', ar: 'مرضى يساهمون تفضيلات، لا تركيب أدلة أدبيات نفسه.' },
      { en: 'Social media lacks systematic appraisal and reliability controls.', ar: 'وسائل اجتماعية تفتقر تقييماً منهجياً وضوابط موثوقية.' },
    ],
  },
  'q-L17-002-10': {
    vignette: { en: 'One root word must retrieve several ending variants together.', ar: 'جذر كلمة واحد يجب استرجاع متغيرات نهايات عدة معاً.' },
    optionRationales: [
      { en: 'Exclusion belongs NOT, never truncation symbol searching function.', ar: 'استبعاد ينتمي NOT، لا وظيفة بحث رمز اقتطاع أبداً.' },
      { en: 'Correct — truncation retrieves nurse, nurses and nursing variants.', ar: 'صحيح — اقتطاع يسترجع متغيرات ممرضة وممرضات وتمريض.' },
      { en: 'Exact phrases need quotation marks, not truncation symbols.', ar: 'عبارات دقيقة تحتاج علامات اقتباس، لا رموز اقتطاع.' },
      { en: 'Date limiting is filter function, unrelated truncation purpose.', ar: 'تحديد تاريخ وظيفة مرشح، لا علاقة له بغرض اقتطاع.' },
    ],
  },
  'q-L17-002-11': {
    vignette: { en: 'Strong evidence contradicts established unit practice this week.', ar: 'أدلة قوية تناقض ممارسة وحدة راسخة هذا الأسبوع.' },
    optionRationales: [
      { en: 'Unilateral change bypasses governance and team safety checks.', ar: 'تغيير أحادي يتجاوز حوكمة وفحوص سلامة فريق.' },
      { en: 'Correct — appraise fully, discuss team implementation planning together.', ar: 'صحيح — قيّم كاملاً وناقش تخطيط تنفيذ فريق معاً.' },
      { en: 'Established practice may be exactly what evidence refutes.', ar: 'ممارسة راسخة قد تكون بالضبط ما تدحضه أدلة.' },
      { en: 'Reporting team skips appraisal and collaborative change process.', ar: 'إبلاغ فريق يتخطى تقييماً وعملية تغيير تعاونية.' },
    ],
  },
  'q-L17-002-12': {
    vignette: { en: 'A search ends with a clear answer for practice.', ar: 'بحث ينتهي بإجابة واضحة للممارسة.' },
    optionRationales: [
      { en: 'Largest result sets usually mean poor search precision.', ar: 'أكبر مجموعات نتائج تعني دقة بحث ضعيفة عادة.' },
      { en: 'Correct — relevant synthesised evidence answering question shows effectiveness.', ar: 'صحيح — أدلة مركبة ذات صلة تجيب سؤالاً تظهر فعالية.' },
      { en: 'One database may miss relevant evidence indexed elsewhere.', ar: 'قاعدة واحدة قد تفوت أدلة ذات صلة مفهرسة في مكان آخر.' },
      { en: 'Speed alone cannot prove evidence found was best.', ar: 'سرعة وحدها لا تثبت أدلة وُجدت كانت أفضل.' },
    ],
  },
  // quiz-NV-L17-003 — Appraising Randomised Controlled Trials
  'q-L17-003-01': {
    vignette: { en: 'Participants are allocated by chance between two treatment groups.', ar: 'مشاركون يُخصصون صدفة بين مجموعتي علاج.' },
    optionRationales: [
      { en: 'Sample size is recruitment decision, not randomisation purpose.', ar: 'حجم عينة قرار توظيف، لا غرض عشوائية.' },
      { en: 'Correct — randomisation balances known and unknown confounders between groups.', ar: 'صحيح — عشوائية توازن مربكات معروفة ومجهولة بين مجموعات.' },
      { en: 'Generalisability depends representativeness, not random allocation method itself.', ar: 'قابلية تعميم تعتمد تمثيلية، لا طريقة تخصيص عشوائي نفسها.' },
      { en: 'Consent remains ethically required before randomisation ever happens.', ar: 'موافقة تبقى مطلوبة أخلاقياً قبل حدوث عشوائية أبداً.' },
    ],
  },
  'q-L17-003-02': {
    vignette: { en: 'Recruiters cannot predict the next allocation in sequence here.', ar: 'موظفون لا يتنبأون تخصيصاً تالياً بتسلسل هنا.' },
    optionRationales: [
      { en: 'Detection bias concerns outcome assessment, not allocation prediction.', ar: 'تحيز كشف يخص تقييم نتيجة، لا تنبؤ تخصيص.' },
      { en: 'Correct — allocation concealment prevents selection bias at entry.', ar: 'صحيح — إخفاء تخصيص يمنع تحيز اختيار عند دخول.' },
      { en: 'Attrition bias arises from later differential participant loss.', ar: 'تحيز استنزاف ينشأ فقد مشارك تفاضلي لاحق.' },
      { en: 'Reporting bias concerns selective outcome publication after completion.', ar: 'تحيز إبلاغ يخص نشر نتيجة انتقائي بعد إكمال.' },
    ],
  },
  'q-L17-003-03': {
    vignette: { en: 'Pain scores are judged by an assessor knowing allocation.', ar: 'درجات ألم يحكمها مقيّم يعرف تخصيصاً.' },
    optionRationales: [
      { en: 'Mortality is objective; assessor expectations cannot alter death.', ar: 'وفيات موضوعية؛ وتوقعات مقيّم لا تغير موتاً.' },
      { en: 'Correct — subjective outcomes need blinded assessors most critically.', ar: 'صحيح — نتائج ذاتية تحتاج مقيّمين معميين أحرج.' },
      { en: 'Laboratory values are measured objectively regardless assessor knowledge.', ar: 'قيم مختبر تقاس موضوعياً بغض معرفة مقيّم.' },
      { en: 'Recorded stay length is objective administrative outcome data.', ar: 'طول إقامة مسجل بيانات نتيجة إدارية موضوعية.' },
    ],
  },
  'q-L17-003-04': {
    vignette: { en: 'Relative benefit sounds huge; absolute benefit tells another story.', ar: 'فائدة نسبية تبدو ضخمة؛ وفائدة مطلقة تحكي قصة أخرى.' },
    optionRationales: [
      { en: 'Relative reduction cannot be read as absolute reduction.', ar: 'خفض نسبي لا يُقرأ خفضاً مطلقاً.' },
      { en: 'Correct — halving a small control risk yields tiny absolute gain.', ar: 'صحيح — تنصيف خطر ضابطة صغير ينتج مكسباً مطلقاً ضئيلاً.' },
      { en: 'Control risk itself is not the reduction achieved.', ar: 'خطر ضابطة نفسه ليس خفضاً محققاً.' },
      { en: 'Quarter claims confuse relative and absolute effect measures.', ar: 'ادعاءات ربع تخلط مقاييس أثر نسبية ومطلقة.' },
    ],
  },
  'q-L17-003-05': {
    vignette: { en: 'An interval crosses the line of no effect.', ar: 'فاصل ثقة يعبر خط لا أثر هنا.' },
    optionRationales: [
      { en: 'Crossing no effect prevents claiming clear effectiveness confidently.', ar: 'عبور لا أثر يمنع ادعاء فعالية واضحة بثقة.' },
      { en: 'Correct — including no effect makes result inconclusive overall.', ar: 'صحيح — شمول لا أثر يجعل نتيجة غير حاسمة إجمالاً.' },
      { en: 'Possible harm within interval does not prove harmfulness.', ar: 'ضرر محتمل داخل فاصل لا يثبت إضراراً.' },
      { en: 'Wide intervals suggest imprecision, not excessive sample size.', ar: 'فواصل واسعة تشير عدم دقة، لا حجم عينة مفرطاً.' },
    ],
  },
  'q-L17-003-06': {
    vignette: { en: 'One trial arm loses many more participants than other.', ar: 'ذراع تجربة تفقد مشاركين أكثر بكثير من أخرى.' },
    optionRationales: [
      { en: 'Randomisation sequence already happened before attrition losses occurred.', ar: 'تسلسل عشوائية حدث أصلاً قبل خسائر استنزاف.' },
      { en: 'Correct — differential attrition threatens group comparability through bias.', ar: 'صحيح — استنزاف تفاضلي يهدد قابلية مقارنة مجموعات بتحيز.' },
      { en: 'Consent process precedes follow-up losses in trial timeline.', ar: 'عملية موافقة تسبق خسائر متابعة بخط تجربة زمني.' },
      { en: 'Software cannot repair systematically missing participant outcome data.', ar: 'برمجيات لا تصلح بيانات نتيجة مشارك مفقودة منهجياً.' },
    ],
  },
  'q-L17-003-07': {
    vignette: { en: 'Registered outcomes quietly vanish from the published trial report.', ar: 'نتائج مسجلة تختفي بهدوء من تقرير تجربة منشور.' },
    optionRationales: [
      { en: 'Complete registered reporting reassures against selective reporting bias.', ar: 'إبلاغ مسجل كامل يطمئن ضد تحيز إبلاغ انتقائي.' },
      { en: 'Correct — missing prespecified outcomes suggest selective reporting bias.', ar: 'صحيح — نتائج محددة مسبقاً مفقودة تشير تحيز إبلاغ انتقائي.' },
      { en: 'Prespecified sample calculations indicate planning, not reporting bias.', ar: 'حسابات عينة محددة مسبقاً تشير تخطيطاً، لا تحيز إبلاغ.' },
      { en: 'Arm count alone reveals nothing about outcome reporting.', ar: 'عدد أذرع وحده لا يكشف شيئاً عن إبلاغ نتيجة.' },
    ],
  },
  'q-L17-003-08': {
    vignette: { en: 'Significance arrives with a trivial effect patients barely notice.', ar: 'دلالة تصل بأثر تافه يلاحظه مرضى بالكاد.' },
    optionRationales: [
      { en: 'Statistical significance never guarantees patients feel meaningful benefit.', ar: 'دلالة إحصائية لا تضمن شعور مرضى فائدة ذات معنى أبداً.' },
      { en: 'Correct — real effects may lack clinical meaningfulness entirely.', ar: 'صحيح — آثار حقيقية قد تفتقر معنى سريرياً تماماً.' },
      { en: 'Small significant effects do not invalidate study conduct.', ar: 'آثار دالة صغيرة لا تبطل إجراء دراسة.' },
      { en: 'Bias needs design evidence, not merely small effects.', ar: 'تحيز يحتاج أدلة تصميم، لا آثاراً صغيرة فقط.' },
    ],
  },
  'q-L17-003-09': {
    vignette: { en: 'Trial patients differ markedly from the nurse own patient.', ar: 'مرضى تجربة يختلفون ملحوظاً عن مريض ممرضة نفسه.' },
    optionRationales: [
      { en: 'Journal prestige cannot make results fit dissimilar patients.', ar: 'هيبة مجلة لا تجعل نتائج تناسب مرضى مختلفين.' },
      { en: 'Correct — resemblance and patient-important outcomes govern applicability decisions.', ar: 'صحيح — تشابه ونتائج مهمة مريض يحكمان قرارات تطبيق.' },
      { en: 'Famous authors do not guarantee relevant patient populations.', ar: 'مؤلفون مشهورون لا يضمنون سكان مرضى ذوي صلة.' },
      { en: 'Same country matters less than patient setting similarity.', ar: 'بلد نفسه يهم أقل من تشابه مريض وبيئة.' },
    ],
  },
  'q-L17-003-10': {
    vignette: { en: 'Non-completers stay analysed in their randomised groups regardless adherence.', ar: 'غير مكملين يبقون محللين مجموعاتهم العشوائية بغض التزام.' },
    optionRationales: [
      { en: 'Completers-only analysis breaks randomisation and invites attrition bias.', ar: 'تحليل مكملين فقط يكسر عشوائية ويدعو تحيز استنزاف.' },
      { en: 'Correct — analyse randomised groups regardless intervention completion status.', ar: 'صحيح — حلل مجموعات عشوائية بغض حالة إكمال تدخل.' },
      { en: 'Preferred groups destroy random allocation comparability protections entirely.', ar: 'مجموعات مفضلة تدمر حمايات قابلية مقارنة تخصيص عشوائي تماماً.' },
      { en: 'Excluding side effects hides harms and biases benefit.', ar: 'استبعاد آثار جانبية يخفي أضراراً ويحيز فائدة.' },
    ],
  },
  'q-L17-003-11': {
    vignette: { en: 'Benefit is reported; harms section is completely empty.', ar: 'فائدة مبلغة؛ وقسم أضرار فارغ تماماً.' },
    optionRationales: [
      { en: 'Unreported harms may mean uncollected, not truly absent.', ar: 'أضرار غير مبلغة قد تعني غير مجموعة، لا غائبة فعلاً.' },
      { en: 'Correct — verify harms collection before concluding intervention safety.', ar: 'صحيح — تحقق جمع أضرار قبل استنتاج سلامة تدخل.' },
      { en: 'Immediate application skips essential benefit-harm balance assessment entirely.', ar: 'تطبيق فوري يتخطى تقييم توازن فائدة ضرر أساسياً تماماً.' },
      { en: 'Missing harms weaken conclusions without automatically invalidating benefit.', ar: 'أضرار مفقودة تضعف استنتاجات دون إبطال فائدة تلقائياً.' },
    ],
  },
  'q-L17-003-12': {
    vignette: { en: 'Internal validity is strong; participants were highly selected.', ar: 'صدق داخلي قوي؛ ومشاركون مختارون بشدة.' },
    optionRationales: [
      { en: 'Randomisation cannot make selected samples represent everyone elsewhere.', ar: 'عشوائية لا تجعل عينات مختارة تمثل الجميع في مكان آخر.' },
      { en: 'Correct — randomisation aids internal validity; representativeness governs generalisability.', ar: 'صحيح — عشوائية تساعد صدقاً داخلياً؛ وتمثيلية تحكم قابلية تعميم.' },
      { en: 'Large selected samples remain unrepresentative despite their size.', ar: 'عينات مختارة كبيرة تبقى غير ممثلة رغم حجمها.' },
      { en: 'Both validities matter; neither dismisses the other safely.', ar: 'صدقان يهمان؛ ولا يرفض أحدهما آخر بأمان.' },
    ],
  },
  // quiz-NV-L17-004 — Appraising Cohort and Case-Control Studies
  'q-L17-004-01': {
    vignette: { en: 'Exposed and unexposed groups are followed forward for outcomes.', ar: 'مجموعات معرضة وغير معرضة تُتابع للأمام لنتائج.' },
    optionRationales: [
      { en: 'Treatment efficacy is strongest in randomised trial designs.', ar: 'فعالية علاج أقوى بتصاميم تجربة عشوائية.' },
      { en: 'Correct — cohorts suit prognosis, risk factors and harms.', ar: 'صحيح — أتراب تناسب إنذاراً وعوامل خطورة وأضراراً.' },
      { en: 'Diagnostic accuracy needs reference-standard cross-sectional study designs instead.', ar: 'دقة تشخيص تحتاج تصاميم دراسة مقطعية معيار مرجعي بدلاً.' },
      { en: 'Cost effectiveness requires economic evaluation alongside outcome measurement.', ar: 'فعالية تكلفة تتطلب تقييماً اقتصادياً بجانب قياس نتيجة.' },
    ],
  },
  'q-L17-004-02': {
    vignette: { en: 'Researchers start from outcome and look backwards at exposure.', ar: 'باحثون يبدأون نتيجة وينظرون للخلف تعرضاً.' },
    optionRationales: [
      { en: 'Starting exposed describes cohort sampling, not case-control design.', ar: 'بدء معرض يصف أخذ عينة أتراب، لا تصميم حالة ضابطة.' },
      { en: 'Correct — cases with outcome plus comparable controls selected.', ar: 'صحيح — حالات بنتيجة مع ضوابط قابلة مقارنة مختارة.' },
      { en: 'Whole-population random samples describe cross-sectional survey sampling approaches.', ar: 'عينات عشوائية سكان كاملين تصف مناهج أخذ مسح مقطعي.' },
      { en: 'Profession restriction is eligibility choice, not design definition.', ar: 'حصر مهنة خيار أهلية، لا تعريف تصميم.' },
    ],
  },
  'q-L17-004-03': {
    vignette: { en: 'Cases remember past exposures differently from healthy controls.', ar: 'حالات تتذكر تعرضات ماضية مختلفاً عن ضوابط أصحاء.' },
    optionRationales: [
      { en: 'Case-control studies are usually faster than cohort follow-up.', ar: 'دراسات حالة ضابطة أسرع عادة من متابعة أتراب.' },
      { en: 'Correct — recall bias and absolute risk estimation limit.', ar: 'صحيح — تحيز استدعاء وتقدير خطر مطلق يحدان.' },
      { en: 'Rare diseases are exactly where case-control excels efficiently.', ar: 'أمراض نادرة بالضبط حيث تتفوق حالة ضابطة بكفاءة.' },
      { en: 'Randomisation belongs trials; case-control is observational design.', ar: 'عشوائية تنتمي تجارب؛ وحالة ضابطة تصميم رصدي.' },
    ],
  },
  'q-L17-004-04': {
    vignette: { en: 'Smoking links both exposure and outcome in cohort data.', ar: 'تدخين يربط تعرضاً ونتيجة ببيانات أتراب.' },
    optionRationales: [
      { en: 'Small samples cause imprecision, not confounding distortion itself.', ar: 'عينات صغيرة تسبب عدم دقة، لا تشويه إرباك نفسه.' },
      { en: 'Correct — third factors may explain observed exposure-outcome associations.', ar: 'صحيح — عوامل ثالثة قد تفسر ارتباطات تعرض نتيجة ملاحظة.' },
      { en: 'Incorrect outcome measurement is information bias, not confounding.', ar: 'قياس نتيجة خاطئ تحيز معلومات، لا إرباك.' },
      { en: 'Long follow-up can help outcomes emerge over time.', ar: 'متابعة طويلة قد تساعد نتائج ظهوراً عبر وقت.' },
    ],
  },
  'q-L17-004-05': {
    vignette: { en: 'More exposure brings steadily more outcome across several studies.', ar: 'تعرض أكثر يجلب نتيجة أكثر باطراد عبر دراسات عدة.' },
    optionRationales: [
      { en: 'Single strong associations remain vulnerable to confounding explanations.', ar: 'ارتباطات قوية فردية تبقى عرضة تفسيرات إرباك.' },
      { en: 'Correct — consistency plus dose-response strengthens causal interpretation plausibility.', ar: 'صحيح — اتساق مع استجابة جرعة يقوي معقولية تفسير سببي.' },
      { en: 'Journal prestige cannot establish causation from observational association.', ar: 'هيبة مجلة لا تثبت سببية من ارتباط رصدي.' },
      { en: 'Significance shows non-randomness, not causal mechanism proof alone.', ar: 'دلالة تظهر عدم عشوائية، لا إثبات آلية سببية وحدها.' },
    ],
  },
  'q-L17-004-06': {
    vignette: { en: 'Historical controls came from an earlier staffing era entirely.', ar: 'ضوابط تاريخية جاءت عصر توظيف أبكر تماماً.' },
    optionRationales: [
      { en: 'Large samples cannot fix era differences between groups.', ar: 'عينات كبيرة لا تصلح فروق عصر بين مجموعات.' },
      { en: 'Correct — temporal changes besides protocol may explain differences.', ar: 'صحيح — تغييرات زمنية غير بروتوكول قد تفسر فروقاً.' },
      { en: 'Mortality is measurable in historical control comparisons routinely.', ar: 'وفيات قابلة قياس بمقارنات ضابطة تاريخية روتينياً.' },
      { en: 'Consent requirements are ethics issue, not main weakness.', ar: 'متطلبات موافقة قضية أخلاقيات، لا ضعف رئيسي.' },
    ],
  },
  'q-L17-004-07': {
    vignette: { en: 'Years of night work cannot ethically be randomised experimentally.', ar: 'سنوات عمل ليل لا تُعشّى تجريبياً أخلاقياً.' },
    optionRationales: [
      { en: 'Dressing infection effects suit randomised trial comparison designs.', ar: 'آثار عدوى ضماد تناسب تصاميم مقارنة تجربة عشوائية.' },
      { en: 'Correct — long-term night work associations need observational designs.', ar: 'صحيح — ارتباطات عمل ليل طويل تحتاج تصاميم رصدية.' },
      { en: 'Blood pressure drug effects suit randomised trials ethically.', ar: 'آثار دواء ضغط دم تناسب تجارب عشوائية أخلاقياً.' },
      { en: 'Mobilisation stay effects can be randomised in trials.', ar: 'آثار تحريك إقامة يمكن عشوائيتها بتجارب.' },
    ],
  },
  'q-L17-004-08': {
    vignette: { en: 'Sicker exposed participants vanish from follow-up disproportionately here.', ar: 'مشاركون معرضون أشد مرضاً يختفون من المتابعة بشكل غير متناسب هنا.' },
    optionRationales: [
      { en: 'Tiny losses rarely bias associations in meaningful ways.', ar: 'خسائر ضئيلة نادراً تحيز ارتباطات بطرق ذات معنى.' },
      { en: 'Correct — differential outcome-related loss biases cohort associations seriously.', ar: 'صحيح — فقد تفاضلي مرتبط نتيجة يحيز ارتباطات أتراب بشدة.' },
      { en: 'Large studies still suffer differential loss bias effects.', ar: 'دراسات كبيرة ما زالت تعاني آثار تحيز فقد تفاضلي.' },
      { en: 'Record outcomes do not prevent participants being lost.', ar: 'نتائج سجل لا تمنع فقد مشاركين.' },
    ],
  },
  'q-L17-004-09': {
    vignette: { en: 'Researchers chose equal cases and controls by design here.', ar: 'باحثون اختاروا حالات وضوابط متساوية بالتصميم هنا.' },
    optionRationales: [
      { en: 'Artificial ratios prevent direct absolute risk calculation entirely.', ar: 'نسب مصطنعة تمنع حساب خطر مطلق مباشراً تماماً.' },
      { en: 'Correct — researcher-set ratios block direct absolute risk estimation.', ar: 'صحيح — نسب يحددها باحث تمنع تقدير خطر مطلق مباشراً.' },
      { en: 'Design alone does not make absolute risks higher.', ar: 'تصميم وحده لا يجعل مخاطر مطلقة أعلى.' },
      { en: 'Odds ratios are relative measures, not absolute risk.', ar: 'نسب أرجحية مقاييس نسبية، لا خطر مطلق.' },
    ],
  },
  'q-L17-004-10': {
    vignette: { en: 'Staffing mortality evidence comes from observational ward data.', ar: 'أدلة وفيات توظيف تأتي بيانات جناح رصدية.' },
    optionRationales: [
      { en: 'Non-trial evidence still informs when trials are infeasible.', ar: 'أدلة غير تجربة ما زالت تعلم حين تجارب غير مجدية.' },
      { en: 'Correct — supportive evidence acknowledging confounding and seeking consistency.', ar: 'صحيح — أدلة داعمة تعترف إرباكاً وتبحث اتساقاً.' },
      { en: 'Association alone never proves staffing caused mortality differences.', ar: 'ارتباط وحده لا يثبت توظيفاً سبب فروق وفيات أبداً.' },
      { en: 'Population evidence guides systems, not single patient proof.', ar: 'أدلة سكان توجه أنظمة، لا إثبات مريض فردي.' },
    ],
  },
  'q-L17-004-11': {
    vignette: { en: 'Exposure is measured identically in cases and controls.', ar: 'تعرض يقاس بتطابق حالات وضوابط.' },
    optionRationales: [
      { en: 'Confounding needs adjustment; identical measurement addresses information bias.', ar: 'إرباك يحتاج تعديلاً؛ وقياس متطابق يعالج تحيز معلومات.' },
      { en: 'Correct — identical measurement prevents differential information bias distortion.', ar: 'صحيح — قياس متطابق يمنع تشويه تحيز معلومات تفاضلي.' },
      { en: 'Attrition concerns follow-up loss, not exposure measurement equality.', ar: 'استنزاف يخص فقد متابعة، لا مساواة قياس تعرض.' },
      { en: 'Random error is precision issue beyond differential measurement.', ar: 'خطأ عشوائي قضية دقة غير القياس التفاضلي.' },
    ],
  },
  'q-L17-004-12': {
    vignette: { en: 'A very rare adverse event needs efficient study design.', ar: 'حدث ضار نادر جداً يحتاج تصميم دراسة كفؤاً.' },
    optionRationales: [
      { en: 'Trials would need enormous samples capturing rare events.', ar: 'تجارب تحتاج عينات ضخمة تلتقط أحداثاً نادرة.' },
      { en: 'Correct — case-control starts from rare outcome efficiently.', ar: 'صحيح — حالة ضابطة تبدأ نتيجة نادرة بكفاءة.' },
      { en: 'Population surveys would screen vast numbers finding cases.', ar: 'مسوح سكان تفحص أعداداً ضخمة إيجاد حالات.' },
      { en: 'Single reports cannot estimate association strength or risk.', ar: 'تقارير فردية لا تقدر قوة ارتباط أو خطراً.' },
    ],
  },
  // quiz-NV-L17-005 — Appraising Qualitative Research
  'q-L17-005-01': {
    vignette: { en: 'Parents narrate their first intensive care night experiences.', ar: 'والدون يروون تجارب ليلة عناية مركزة أولى.' },
    optionRationales: [
      { en: 'Correct — describing lived experience suits qualitative study designs.', ar: 'صحيح — وصف تجربة معيشة يناسب تصاميم دراسة نوعية.' },
      { en: 'Proportions need quantitative counting in defined patient cohorts.', ar: 'نسب تحتاج عداً كمياً بأتراب مرضى معرفة.' },
      { en: 'Comparative infection effects need quantitative trial designs instead.', ar: 'آثار عدوى مقارنة تحتاج تصاميم تجربة كمية بدلاً.' },
      { en: 'Mean stay is numerical summary from quantitative data.', ar: 'متوسط إقامة ملخص عددي من بيانات كمية.' },
    ],
  },
  'q-L17-005-02': {
    vignette: { en: 'New interviews stop producing any new codes now.', ar: 'مقابلات جديدة تتوقف إنتاج أي رموز جديدة الآن.' },
    optionRationales: [
      { en: 'Triangulation corroborates across sources, methods or researchers instead.', ar: 'تثليث يؤيد عبر مصادر أو طرق أو باحثين بدلاً.' },
      { en: 'Correct — no new codes indicates data saturation reached.', ar: 'صحيح — لا رموز جديدة تشير بلوغ تشبع بيانات.' },
      { en: 'Member checking returns findings participants for comment afterwards.', ar: 'فحص أعضاء يعيد نتائج مشاركين تعليقاً بعدها.' },
      { en: 'Purposive sampling selects informative participants deliberately before collection.', ar: 'أخذ عينة قصدي يختار مشاركين مفيدين عمداً قبل جمع.' },
    ],
  },
  'q-L17-005-03': {
    vignette: { en: 'Participants review whether themes reflect their views accurately.', ar: 'مشاركون يراجعون هل موضوعات تعكس آراءهم بدقة.' },
    optionRationales: [
      { en: 'Huge samples belong quantitative prevalence, not qualitative credibility.', ar: 'عينات ضخمة تنتمي انتشاراً كمياً، لا مصداقية نوعية.' },
      { en: 'Confidence intervals quantify estimates, not theme credibility directly.', ar: 'فواصل ثقة تقيس تقديرات، لا مصداقية موضوع مباشرة.' },
      { en: 'Correct — member checking tests findings against participant views.', ar: 'صحيح — فحص أعضاء يختبر نتائج مقابل آراء مشاركين.' },
      { en: 'Researcher presence is addressed reflexively, not by removal.', ar: 'حضور باحث يعالج انعكاسياً، لا بإزالة.' },
    ],
  },
  'q-L17-005-04': {
    vignette: { en: 'A sensitive topic silences people in group settings.', ar: 'موضوع حساس يسكت أشخاصاً ببيئات مجموعة.' },
    optionRationales: [
      { en: 'Correct — sensitive topics need private individual interview safety.', ar: 'صحيح — موضوعات حساسة تحتاج أمان مقابلة فردية خصوصية.' },
      { en: 'Shared team norms are exactly focus groups strength.', ar: 'معايير فريق مشتركة بالضبط قوة مجموعات تركيز.' },
      { en: 'Familiar participants can discuss comfortably in focus groups.', ar: 'مشاركون مألوفون يناقشون براحة بمجموعات تركيز.' },
      { en: 'Recording disagreement is a focus group advantage specifically.', ar: 'تسجيل خلاف ميزة مجموعة تركيز تحديداً.' },
    ],
  },
  'q-L17-005-05': {
    vignette: { en: 'Readers judge whether findings fit their own setting.', ar: 'قراء يحكمون هل نتائج تناسب بيئتهم الخاصة.' },
    optionRationales: [
      { en: 'Statistical power belongs quantitative hypothesis testing designs instead.', ar: 'قوة إحصائية تنتمي تصاميم اختبار فرضية كمية بدلاً.' },
      { en: 'Correct — rich context description enables transferability judgements elsewhere.', ar: 'صحيح — وصف سياق غني يمكّن أحكام قابلية نقل لمكان آخر.' },
      { en: 'Theme counts cannot show context similarity to readers.', ar: 'أعداد موضوعات لا تظهر تشابه سياق لقراء.' },
      { en: 'Significance testing is quantitative, not qualitative transferability criterion.', ar: 'اختبار دلالة كمي، لا معيار قابلية نقل نوعية.' },
    ],
  },
  'q-L17-005-06': {
    vignette: { en: 'Independent coders reconcile differing transcript codes together carefully.', ar: 'مرمّزان مستقلان يوفقان رموز نصوص مختلفة معاً بحذر.' },
    optionRationales: [
      { en: 'Sampling bias concerns who entered study, not coding.', ar: 'تحيز أخذ عينة يخص من دخل دراسة، لا ترميزاً.' },
      { en: 'Recall bias concerns memory reporting, not analytic coding.', ar: 'تحيز استدعاء يخص إبلاغ ذاكرة، لا ترميزاً تحليلياً.' },
      { en: 'Correct — double coding strengthens rigour and confirmability audit trails.', ar: 'صحيح — ترميز مزدوج يقوي صرامة ومسارات تدقيق قابلية تأكيد.' },
      { en: 'Attrition bias concerns participant loss during follow-up periods.', ar: 'تحيز استنزاف يخص فقد مشارك أثناء فترات متابعة.' },
    ],
  },
  'q-L17-005-07': {
    vignette: { en: 'Well-described contexts let similar units borrow qualitative lessons.', ar: 'سياقات موصوفة جيداً تدع وحدات مشابهة تستعير دروساً نوعية.' },
    optionRationales: [
      { en: 'Sample thresholds never create statistical generalisation from qualitative.', ar: 'عتبات عينة لا تخلق تعميماً إحصائياً من نوعي أبداً.' },
      { en: 'Transferable lessons can inform similar settings beyond site.', ar: 'دروس قابلة نقل تعلم بيئات مشابهة غير الموقع.' },
      { en: 'Correct — findings transfer similar contexts with thick description.', ar: 'صحيح — نتائج تنتقل سياقات مشابهة بوصف كثيف.' },
      { en: 'P values belong quantitative inference, not qualitative transferability.', ar: 'قيم احتمالية تنتمي استدلالاً كمياً، لا قابلية نقل نوعية.' },
    ],
  },
  'q-L17-005-08': {
    vignette: { en: 'A reflexive journal tracks researcher assumptions during fieldwork.', ar: 'مجلة انعكاسية تتبع افتراضات باحثة أثناء عمل ميداني.' },
    optionRationales: [
      { en: 'Interview timing is logistics, not reflexivity main purpose.', ar: 'توقيت مقابلة لوجستيات، لا غرض انعكاسية رئيسي.' },
      { en: 'Correct — reflexivity examines researcher influence shaping collected data.', ar: 'صحيح — انعكاسية تفحص تأثير باحثة يشكل بيانات مجموعة.' },
      { en: 'Consent remains ethically required regardless reflexive journaling practices.', ar: 'موافقة تبقى مطلوبة أخلاقياً بغض ممارسات تدوين انعكاسي.' },
      { en: 'Participant quotes evidence themes; journals document researcher position.', ar: 'اقتباسات مشارك تثبت موضوعات؛ ومجلات توثق موقف باحثة.' },
    ],
  },
  'q-L17-005-09': {
    vignette: { en: 'Interviews, observations and documents corroborate one finding together.', ar: 'مقابلات وملاحظات ووثائق تؤيد نتيجة واحدة معاً.' },
    optionRationales: [
      { en: 'Statistical tests quantify; triangulation corroborates qualitative findings instead.', ar: 'اختبارات إحصائية تقيس؛ وتثليث يؤيد نتائج نوعية بدلاً.' },
      { en: 'Equal sample splits are quantitative allocation, not triangulation.', ar: 'تقسيمات عينة متساوية تخصيص كمي، لا تثليث.' },
      { en: 'Correct — multiple sources, methods or researchers corroborate findings.', ar: 'صحيح — مصادر أو طرق أو باحثون متعددون يؤيدون نتائج.' },
      { en: 'Repeated interviews alone do not constitute triangulation necessarily.', ar: 'مقابلات متكررة وحدها لا تشكل تثليثاً بالضرورة.' },
    ],
  },
  'q-L17-005-10': {
    vignette: { en: 'Themes capture why handover safety checks get skipped.', ar: 'موضوعات تلتقط لماذا تُتخطى فحوص سلامة تسليم.' },
    optionRationales: [
      { en: 'Correct — thematic interpretation with participant meaning fits qualitative.', ar: 'صحيح — تفسير موضوعي بمعنى مشارك يناسب نوعياً.' },
      { en: 'Percentage speed and significance are quantitative reporting forms.', ar: 'سرعة نسبة ودلالة أشكال إبلاغ كمية.' },
      { en: 'Odds ratios quantify association in quantitative study designs.', ar: 'نسب أرجحية تقيس ارتباطاً بتصاميم دراسة كمية.' },
      { en: 'Mean satisfaction scores summarise numerical scale data quantitatively.', ar: 'متوسطات درجات رضا تلخص بيانات مقياس عددي كمياً.' },
    ],
  },
  'q-L17-005-11': {
    vignette: { en: 'Twelve nurses in one hospital reveal strong barrier themes.', ar: 'ممرضات بمستشفى واحد يكشفن موضوعات عوائق قوية.' },
    optionRationales: [
      { en: 'Single-site themes cannot justify immediate national policy changes.', ar: 'موضوعات موقع واحد لا تبرر تغييرات سياسة وطنية فورية.' },
      { en: 'Correct — understand similar-unit barriers and plan local improvement.', ar: 'صحيح — افهم عوائق وحدة مشابهة وخطط تحسيناً محلياً.' },
      { en: 'Prevalence estimation needs representative quantitative sampling across country.', ar: 'تقدير انتشار يحتاج أخذ عينة كمياً ممثلاً عبر بلد.' },
      { en: 'Number needed treat requires comparative quantitative effect estimates.', ar: 'عدد لازم علاج يتطلب تقديرات أثر كمية مقارنة.' },
    ],
  },
  'q-L17-005-12': {
    vignette: { en: 'Coding decisions are undocumented and impossible to follow.', ar: 'قرارات ترميز غير موثقة ومستحيلة اتباع.' },
    optionRationales: [
      { en: 'Participant theme disagreement challenges credibility of findings directly.', ar: 'خلاف مشارك موضوع يتحدى مصداقية نتائج مباشرة.' },
      { en: 'Correct — undocumented process is dependability concern about followability.', ar: 'صحيح — عملية غير موثقة قلق اعتماد حول قابلية اتباع.' },
      { en: 'Excluded night staff affect transferability and sampling completeness.', ar: 'طاقم ليل مستبعد يؤثر قابلية نقل واكتمال أخذ عينة.' },
      { en: 'Researcher influence is reflexivity and confirmability territory mainly.', ar: 'تأثير باحثة مجال انعكاسية وقابلية تأكيد رئيسياً.' },
    ],
  },
  // quiz-NV-L17-006 — Levels of Evidence and Evidence Hierarchies
  'q-L17-006-01': {
    vignette: { en: 'Therapy evidence is pooled across randomised trials systematically.', ar: 'أدلة علاج تُجمّع عبر تجارب عشوائية منهجياً.' },
    optionRationales: [
      { en: 'Case series lack comparison groups and invite bias.', ar: 'سلاسل حالات تفتقر مجموعات مقارنة وتدعو تحيزاً.' },
      { en: 'Correct — systematic reviews of randomised trials top therapy hierarchy.', ar: 'صحيح — مراجعات منهجية تجارب عشوائية قمة هرم علاج.' },
      { en: 'Expert opinion sits near hierarchy bottom for therapy.', ar: 'رأي خبير يجلس قرب قاع هرم علاج.' },
      { en: 'Case-control designs answer harm better than therapy efficacy.', ar: 'تصاميم حالة ضابطة تجيب ضرراً أفضل من فعالية علاج.' },
    ],
  },
  'q-L17-006-02': {
    vignette: { en: 'Designs are ranked by protection against bias here.', ar: 'تصاميم تُرتب حماية ضد تحيز هنا.' },
    optionRationales: [
      { en: 'Journal prestige does not measure design bias protection.', ar: 'هيبة مجلة لا تقيس حماية تصميم تحيز.' },
      { en: 'Author seniority cannot strengthen a weak study design.', ar: 'أقدمية مؤلف لا تقوي تصميم دراسة ضعيفاً.' },
      { en: 'Correct — hierarchies rank bias protection for question types.', ar: 'صحيح — هرميات ترتب حماية تحيز لأنواع أسئلة.' },
      { en: 'Study cost says nothing about methodological bias strength.', ar: 'تكلفة دراسة لا تقول شيئاً عن قوة تحيز منهجية.' },
    ],
  },
  'q-L17-006-03': {
    vignette: { en: 'A rare drug harm needs feasible strong observational evidence.', ar: 'ضرر دواء نادر يحتاج أدلة رصدية قوية مجدية.' },
    optionRationales: [
      { en: 'Tiny trials cannot capture enough rare harm events.', ar: 'تجارب ضئيلة لا تلتقط أحداث ضرر نادرة كافية.' },
      { en: 'Correct — cohort or case-control designs suit rare harms.', ar: 'صحيح — تصاميم أتراب أو حالة ضابطة تناسب أضراراً نادرة.' },
      { en: 'Single reports signal possibilities without estimating association strength.', ar: 'تقارير فردية تشير إمكانات دون تقدير قوة ارتباط.' },
      { en: 'Interviews explore experience, not rare harm incidence estimation.', ar: 'مقابلات تستكشف تجربة، لا تقدير حدوث ضرر نادر.' },
    ],
  },
  'q-L17-006-04': {
    vignette: { en: 'A top-level review pools small biased trials together.', ar: 'مراجعة مستوى أعلى تجمع تجارب صغيرة متحيزة معاً.' },
    optionRationales: [
      { en: 'Level labels never guarantee conclusions from flawed trials.', ar: 'ملصقات مستوى لا تضمن استنتاجات تجارب معيبة أبداً.' },
      { en: 'Meta-analysis pools bias; it does not correct it.', ar: 'تحليل تلوي يجمع تحيزاً؛ ولا يصححه.' },
      { en: 'Correct — weak primary studies require critical review appraisal.', ar: 'صحيح — دراسات أولية ضعيفة تتطلب تقييم مراجعة نقدياً.' },
      { en: 'Reviews can still inform despite primary study limitations.', ar: 'مراجعات ما زالت تعلم رغم قيود دراسة أولية.' },
    ],
  },
  'q-L17-006-05': {
    vignette: { en: 'GRADE judges certainty across a body of evidence.', ar: 'GRADE يحكم يقيناً عبر جسم أدلة.' },
    optionRationales: [
      { en: 'Risk of bias is a core GRADE domain.', ar: 'خطر تحيز مجال GRADE أساسي.' },
      { en: 'Inconsistency between studies is a core GRADE domain.', ar: 'عدم اتساق بين دراسات مجال GRADE أساسي.' },
      { en: 'Imprecision of estimates is a core GRADE domain.', ar: 'عدم دقة تقديرات مجال GRADE أساسي.' },
      { en: 'Correct — journal impact factor is excluded from GRADE.', ar: 'صحيح — عامل تأثير مجلة مستبعد من GRADE.' },
    ],
  },
  'q-L17-006-06': {
    vignette: { en: 'A new test is compared against reference standard truth.', ar: 'اختبار جديد يقارن مقابل حقيقة معيار مرجعي.' },
    optionRationales: [
      { en: 'Correct — cross-sectional reference comparison answers diagnostic accuracy questions.', ar: 'صحيح — مقارنة مرجعية مقطعية تجيب أسئلة دقة تشخيص.' },
      { en: 'Treatment trials answer therapy after testing, not accuracy.', ar: 'تجارب علاج تجيب علاجاً بعد اختبار، لا دقة.' },
      { en: 'Positive-only series miss false negatives and true negatives.', ar: 'سلاسل إيجابية فقط تفوت سلبيات زائفة وسلبيات حقيقية.' },
      { en: 'Clinician focus groups explore views, not test accuracy.', ar: 'مجموعات تركيز سريريين تستكشف آراء، لا دقة اختبار.' },
    ],
  },
  'q-L17-006-07': {
    vignette: { en: 'Stroke recovery at home is described by survivors themselves.', ar: 'تعافي سكتة بالمنزل يصفه ناجون أنفسهم.' },
    optionRationales: [
      { en: 'Rehabilitation intensity trials answer therapy effects, not experience.', ar: 'تجارب شدة تأهيل تجيب آثار علاج، لا تجربة.' },
      { en: 'Correct — qualitative survivor studies capture lived home recovery.', ar: 'صحيح — دراسات ناجين نوعية تلتقط تعافي منزل معيشاً.' },
      { en: 'Readmission cohorts quantify risk, not felt recovery experience.', ar: 'أتراب إعادة دخول تقيس خطراً، لا تجربة تعافٍ محسوسة.' },
      { en: 'Antithrombotic guidelines recommend treatment, not describe lived experience.', ar: 'إرشادات مضاد خثار توصي علاجاً، لا تصف تجربة معيشة.' },
    ],
  },
  'q-L17-006-08': {
    vignette: { en: 'Survival is followed from a defined starting point forward.', ar: 'بقاء يُتابع من نقطة بدء معرفة للأمام.' },
    optionRationales: [
      { en: 'Correct — inception cohorts followed prospectively answer prognosis strongest.', ar: 'صحيح — أتراب بدء متابعة استباقياً تجيب إنذاراً أقوى.' },
      { en: 'One survivor report cannot estimate survival probabilities reliably.', ar: 'تقرير ناجٍ واحد لا يقدر احتمالات بقاء بموثوقية.' },
      { en: 'Nurse opinions cannot substitute followed patient outcome data.', ar: 'آراء ممرضات لا تحل محل بيانات نتيجة مريض متابعة.' },
      { en: 'Follow-up interval trials answer therapy scheduling, not prognosis.', ar: 'تجارب فاصل متابعة تجيب جدولة علاج، لا إنذاراً.' },
    ],
  },
  'q-L17-006-09': {
    vignette: { en: 'Only observational evidence exists for this clinical question.', ar: 'أدلة رصدية فقط توجد لهذا سؤال سريري.' },
    optionRationales: [
      { en: 'Best available evidence should inform decisions with appraisal.', ar: 'أفضل أدلة متاحة يجب إعلام قرارات بتقييم.' },
      { en: 'Correct — lower evidence is best available absent higher.', ar: 'صحيح — أدلة أدنى أفضل متاحة غياب أعلى.' },
      { en: 'Poor trials may be weaker; always is too absolute.', ar: 'تجارب ضعيفة قد تكون أضعف؛ ودائماً مطلق جداً.' },
      { en: 'Guidelines need review before lower evidence replaces them.', ar: 'إرشادات تحتاج مراجعة قبل استبدال أدلة أدنى إياها.' },
    ],
  },
  'q-L17-006-10': {
    vignette: { en: 'A randomised label tempts uncritical acceptance of findings.', ar: 'ملصق عشوائي يغري قبولاً غير نقدي نتائج.' },
    optionRationales: [
      { en: 'Randomisation leaves attrition, detection and reporting biases possible.', ar: 'عشوائية تترك تحيزات استنزاف وكشف وإبلاغ محتملة.' },
      { en: 'Correct — trials still need bias, precision, applicability appraisal.', ar: 'صحيح — تجارب ما زالت تحتاج تقييم تحيز ودقة وتطبيق.' },
      { en: 'Trials generally outrank case reports for therapy questions.', ar: 'تجارب تتفوق تقارير حالات عموماً لأسئلة علاج.' },
      { en: 'Meta-analyses also require appraisal of included study quality.', ar: 'تحليلات تلوية تتطلب أيضاً تقييم جودة دراسة مشمولة.' },
    ],
  },
  'q-L17-006-11': {
    vignette: { en: 'One pairing forces lived experience into trial design.', ar: 'إقران واحد يفرض تجربة معيشة بتصميم تجربة.' },
    optionRationales: [
      { en: 'Therapy with randomised trials is correctly matched pairing.', ar: 'علاج مع تجارب عشوائية إقران مطابق صحيح.' },
      { en: 'Common exposure harm with cohorts is correctly matched.', ar: 'ضرر تعرض شائع مع أتراب مطابق صحيح.' },
      { en: 'Diagnostic accuracy with reference cross-section is correctly matched.', ar: 'دقة تشخيص مع مقطع مرجعي مطابق صحيح.' },
      { en: 'Correct — lived dying experience needs qualitative, not randomised design.', ar: 'صحيح — تجربة موت معيشة تحتاج نوعياً، لا تصميماً عشوائياً.' },
    ],
  },
  'q-L17-006-12': {
    vignette: { en: 'Same-level studies differ greatly in bias and directness.', ar: 'دراسات مستوى نفسه تختلف كثيراً تحيزاً ومباشرة.' },
    optionRationales: [
      { en: 'Correct — quality and directness vary within evidence levels.', ar: 'صحيح — جودة ومباشرة تختلفان داخل مستويات أدلة.' },
      { en: 'Publication volume does not invalidate hierarchy judgement needs.', ar: 'حجم نشر لا يبطل حاجات حكم هرمية.' },
      { en: 'Statistics literacy can be taught; judgement remains essential.', ar: 'محو أمية إحصاء يمكن تعليمه؛ وحكم يبقى أساسياً.' },
      { en: 'Guideline disagreement is not main mechanical hierarchy flaw.', ar: 'خلاف إرشادات ليس عيب هرمية ميكانيكية رئيسياً.' },
    ],
  },
  // quiz-NV-L17-007 — Systematic Reviews and Meta-Analyses
  'q-L17-007-01': {
    vignette: { en: 'A protocol pre-specifies search and screening before reviewing begins.', ar: 'بروتوكول يحدد مسبقاً بحثاً وفحصاً قبل بدء مراجعة.' },
    optionRationales: [
      { en: 'Author seniority does not define systematic review methodology.', ar: 'أقدمية مؤلف لا تعرّف منهجية مراجعة منهجية.' },
      { en: 'Correct — pre-specified reproducible protocol distinguishes systematic reviews clearly.', ar: 'صحيح — بروتوكول قابل تكرار محدد مسبقاً يميز مراجعات منهجية بوضوح.' },
      { en: 'Systematic reviews may synthesise narratively without pooling data.', ar: 'مراجعات منهجية قد تركّب سردياً دون تجميع بيانات.' },
      { en: 'Journal impact cannot convert narrative into systematic methodology.', ar: 'تأثير مجلة لا يحول سردياً لمنهجية منهجية.' },
    ],
  },
  'q-L17-007-02': {
    vignette: { en: 'Study points align above one pooled diamond shape.', ar: 'نقاط دراسة تصطف فوق شكل معين مجمع واحد.' },
    optionRationales: [
      { en: 'Correct — pooled estimates appear as diamonds on forest plots.', ar: 'صحيح — تقديرات مجمعة تظهر معينات بمخططات غابة.' },
      { en: 'Circles or points represent individual studies, not pooled.', ar: 'دوائر أو نقاط تمثل دراسات فردية، لا مجمعاً.' },
      { en: 'Horizontal lines show confidence intervals around study estimates.', ar: 'خطوط أفقية تظهر فواصل ثقة حول تقديرات دراسة.' },
      { en: 'Funnel shapes belong publication bias plots, not forest.', ar: 'أشكال قمع تنتمي مخططات تحيز نشر، لا غابة.' },
    ],
  },
  'q-L17-007-03': {
    vignette: { en: 'Study effects scatter far beyond chance variation expected.', ar: 'آثار دراسة تتناثر بعيداً عن تباين صدفة متوقع.' },
    optionRationales: [
      { en: 'High heterogeneity undermines precision claims about pooled effects.', ar: 'عدم تجانس عالٍ يقوض ادعاءات دقة آثار مجمعة.' },
      { en: 'Correct — high I squared indicates substantial between-study heterogeneity.', ar: 'صحيح — I مربع عالٍ يشير عدم تجانس جوهري بين دراسات.' },
      { en: 'Heterogeneity statistics do not prove publication bias absent.', ar: 'إحصاءات عدم تجانس لا تثبت غياب تحيز نشر.' },
      { en: 'Percentage describes variation proportion, not included study count.', ar: 'نسبة تصف حصة تباين، لا عدد دراسة مشمولة.' },
    ],
  },
  'q-L17-007-04': {
    vignette: { en: 'Small negative studies seem missing from funnel plot.', ar: 'دراسات سلبية صغيرة تبدو مفقودة مخطط قمع.' },
    optionRationales: [
      { en: 'Correct — asymmetry suggests publication bias or small-study effects.', ar: 'صحيح — عدم تماثل يشير تحيز نشر أو آثار دراسة صغيرة.' },
      { en: 'Randomisation failure is trial conduct issue, not funnel asymmetry.', ar: 'فشل عشوائية قضية إجراء تجربة، لا عدم تماثل قمع.' },
      { en: 'Follow-up loss is attrition bias within primary studies.', ar: 'فقد متابعة تحيز استنزاف داخل دراسات أولية.' },
      { en: 'Blinding adequacy needs risk-of-bias assessment, not funnel shape.', ar: 'كفاية تعمية تحتاج تقييم خطر تحيز، لا شكل قمع.' },
    ],
  },
  'q-L17-007-05': {
    vignette: { en: 'Studies measure unrelated constructs with no shared outcome.', ar: 'دراسات تقيس بنى غير مرتبطة بلا نتيجة مشتركة.' },
    optionRationales: [
      { en: 'Different sample sizes affect weighting, not pooling legitimacy.', ar: 'أحجام عينة مختلفة تؤثر وزناً، لا مشروعية تجميع.' },
      { en: 'Different countries can strengthen generalisability of pooled evidence.', ar: 'دول مختلفة قد تقوي قابلية تعميم أدلة مجمعة.' },
      { en: 'Correct — incomparable constructs make pooling results clinically meaningless.', ar: 'صحيح — بنى غير قابلة مقارنة تجعل تجميع نتائج بلا معنى سريرياً.' },
      { en: 'Wide intervals reflect imprecision handled through statistical weighting.', ar: 'فواصل واسعة تعكس عدم دقة تعالج وزناً إحصائياً.' },
    ],
  },
  'q-L17-007-06': {
    vignette: { en: 'A surrogate outcome shows nothing about mortality or hypoglycaemia.', ar: 'نتيجة بديلة لا تظهر شيئاً عن وفيات أو نقص سكر.' },
    optionRationales: [
      { en: 'Unmeasured patient outcomes prevent declaring no clinical benefit.', ar: 'نتائج مريض غير مقاسة تمنع إعلان لا فائدة سريرية.' },
      { en: 'Correct — unassessed important outcomes leave benefit harm uncertain.', ar: 'صحيح — نتائج مهمة غير مقيمة تترك فائدة ضرراً غير مؤكدين.' },
      { en: 'Surrogate stability cannot prove mortality remains unaffected safely.', ar: 'استقرار بديل لا يثبت بقاء وفيات دون تأثر بأمان.' },
      { en: 'Missing outcomes limit conclusions without automatically invalidating review.', ar: 'نتائج مفقودة تحد استنتاجات دون إبطال مراجعة تلقائياً.' },
    ],
  },
  'q-L17-007-07': {
    vignette: { en: 'An older review may miss several newer trials.', ar: 'مراجعة أقدم قد تفوت تجارب أحدث عدة.' },
    optionRationales: [
      { en: 'Page count reveals nothing about evidence currency status.', ar: 'عدد صفحات لا يكشف شيئاً عن حالة حداثة أدلة.' },
      { en: 'Correct — last search date shows evidence currency clearly.', ar: 'صحيح — تاريخ بحث أخير يظهر حداثة أدلة بوضوح.' },
      { en: 'Author country does not determine review evidence freshness.', ar: 'بلد مؤلف لا يحدد طزاجة أدلة مراجعة.' },
      { en: 'Introduction references cannot substitute updated systematic searching process.', ar: 'مراجع مقدمة لا تحل محل عملية بحث منهجي محدث.' },
    ],
  },
  'q-L17-007-08': {
    vignette: { en: 'Two reviews contradict each other on identical clinical question.', ar: 'مراجعتان تتناقضان سؤالاً سريرياً متطابقاً.' },
    optionRationales: [
      { en: 'Author counts cannot explain differing review conclusions reliably.', ar: 'أعداد مؤلف لا تفسر استنتاجات مراجعة مختلفة بموثوقية.' },
      { en: 'Correct — compare eligibility, search dates and bias judgements.', ar: 'صحيح — قارن أهلية وتواريخ بحث وأحكام تحيز.' },
      { en: 'Averaging pooled estimates ignores why reviews differed methodologically.', ar: 'متوسط تقديرات مجمعة يتجاهل لماذا اختلفت مراجعات منهجياً.' },
      { en: 'Journal specialty does not settle contradictory evidence conclusions.', ar: 'تخصص مجلة لا يحسم استنتاجات أدلة متناقضة.' },
    ],
  },
  'q-L17-007-09': {
    vignette: { en: 'High-bias studies are removed and pooling repeated again.', ar: 'دراسات تحيز عالٍ تُزال وتجميع يتكرر مجدداً.' },
    optionRationales: [
      { en: 'Sensitivity analysis cannot enlarge primary trial sample sizes.', ar: 'تحليل حساسية لا يكبر أحجام عينة تجربة أولية.' },
      { en: 'Correct — sensitivity analysis tests robustness excluding high-bias studies.', ar: 'صحيح — تحليل حساسية يختبر متانة مستبعداً دراسات تحيز عالٍ.' },
      { en: 'Cost assessment needs economic data, not sensitivity re-pooling.', ar: 'تقييم تكلفة يحتاج بيانات اقتصادية، لا إعادة تجميع حساسية.' },
      { en: 'Blinding is risk-of-bias item, not sensitivity purpose.', ar: 'تعمية بند خطر تحيز، لا غرض حساسية.' },
    ],
  },
  'q-L17-007-10': {
    vignette: { en: 'All eligible trials are synthesised with consistency examined.', ar: 'كل تجارب مؤهلة تُركّب مع فحص اتساق.' },
    optionRationales: [
      { en: 'Recency alone cannot outweigh whole evidence body synthesis.', ar: 'حداثة وحدها لا تفوق تركيب جسم أدلة كامل.' },
      { en: 'Correct — synthesising eligible trials and consistency strengthens preference.', ar: 'صحيح — تركيب تجارب مؤهلة واتساق يقوي تفضيلاً.' },
      { en: 'Participant totals matter less than completeness and consistency.', ar: 'مجاميع مشارك تهم أقل من اكتمال واتساق.' },
      { en: 'Statistical simplicity is not main reason preferring reviews.', ar: 'بساطة إحصائية ليست سبباً رئيسياً تفضيل مراجعات.' },
    ],
  },
  'q-L17-007-11': {
    vignette: { en: 'Days alive out of hospital matter directly to patients.', ar: 'أيام حية خارج مستشفى تهم مرضى مباشرة.' },
    optionRationales: [
      { en: 'Creatinine concentration is laboratory surrogate, not experienced outcome.', ar: 'تركيز كرياتينين بديل مختبر، لا نتيجة مختبرة.' },
      { en: 'Correct — days alive out hospital is patient-important outcome.', ar: 'صحيح — أيام حية خارج مستشفى نتيجة مهمة مريض.' },
      { en: 'Inflammatory marker levels are surrogates patients never feel.', ar: 'مستويات علامة التهاب بدائل لا يشعرها مرضى أبداً.' },
      { en: 'Imaging ejection fraction is surrogate, not lived outcome.', ar: 'كسر قذف تصوير بديل، لا نتيجة معيشة.' },
    ],
  },
  'q-L17-007-12': {
    vignette: { en: 'Protocol registration makes planned outcomes publicly visible beforehand.', ar: 'تسجيل بروتوكول يجعل نتائج مخططة ظاهرة علناً مسبقاً.' },
    optionRationales: [
      { en: 'Registration cannot guarantee positive findings will emerge eventually.', ar: 'تسجيل لا يضمن ظهور نتائج إيجابية أخيراً.' },
      { en: 'Correct — registration reduces selective outcome and analysis reporting.', ar: 'صحيح — تسجيل يقلل إبلاغ نتيجة وتحليل انتقائياً.' },
      { en: 'Bias assessment remains essential despite registered review protocol.', ar: 'تقييم تحيز يبقى أساسياً رغم بروتوكول مراجعة مسجل.' },
      { en: 'Duplicate screening still protects against selection errors occurring.', ar: 'فحص مزدوج ما زال يحمي أخطاء اختيار حادثة.' },
    ],
  },
};
