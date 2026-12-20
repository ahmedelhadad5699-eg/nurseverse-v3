/**
 * Phase 96 question depth, batch 96 — quiz-NV-L12-002 (Therapeutic Communication: Skills and Techniques), quiz-NV-L12-003 (The Mental Status Examination: A Structured Approach), quiz-NV-L12-004 (Anxiety Disorders: Assessment and Nursing Care), quiz-NV-L12-005 (Panic Disorder and Phobias: Recognition and Interventions), quiz-NV-L12-006 (Obsessive-Compulsive Disorder: Understanding and Care), quiz-NV-L12-007 (Depression: Assessment, Care and Suicide Awareness).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH96_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L12-002 — Therapeutic Communication: Skills and Techniques
  'q-L12-002-01': {
    vignette: { en: 'A nurse begins assessment with a newly admitted anxious patient.', ar: 'تبدأ ممرضة تقييماً مع مريض قلق دخل حديثاً لجناح نفسي.' },
    optionRationales: [
      { en: 'Yes-or-no answers define closed questions that limit patient storytelling exploration.', ar: 'إجابات نعم أو لا تعرف أسئلة مغلقة تحد استكشاف سرد مريض.' },
      { en: 'Asking for a number gives rating data, not open narrative.', ar: 'طلب رقم يعطي بيانات تقييم لا سرداً مفتوحاً لقصة مريض.' },
      { en: 'Correct — open questions invite patients to tell story in own words.', ar: 'صحيح — أسئلة مفتوحة تدعو مرضى سرد قصة بكلماتهم الخاصة بحرية.' },
      { en: 'Suggesting answer leads patient and biases assessment information obtained clinically.', ar: 'اقتراح إجابة يقود مريضاً ويحيز معلومات تقييم محصلة سريرياً بشدة.' },
    ],
  },
  'q-L12-002-02': {
    vignette: { en: 'A patient says she feels completely alone on the ward.', ar: 'تقول مريضة تشعر وحيدة كلياً على جناح نفسي مزدحم اليوم.' },
    optionRationales: [
      { en: 'Advice-giving directs patient rather than mirroring feeling for exploration together.', ar: 'إعطاء نصيحة يوجه مريضاً بدل عكس شعور لاستكشاف مشترك علاجي.' },
      { en: 'Changing subject avoids feeling and signals discomfort with patient emotion.', ar: 'تغيير موضوع يتجنب شعوراً ويشير انزعاجاً من عاطفة مريض معبرة.' },
      { en: 'Own story shifts focus from patient experience to nurse experience.', ar: 'قصة ذاتية تنقل تركيزاً من تجربة مريض لتجربة ممرضة معالجة.' },
      { en: 'Correct — reflection returns patient feeling or words for deeper exploration.', ar: 'صحيح — عكس يعيد شعور مريض أو كلماته لاستكشاف أعمق علاجياً.' },
    ],
  },
  'q-L12-002-03': {
    vignette: { en: 'A frightened patient awaits biopsy results due tomorrow morning anxiously.', ar: 'ينتظر مريض خائف نتائج خزعة مستحقة صباح غد بقلق شديد.' },
    optionRationales: [
      { en: 'Correct — false reassurance dismisses fear and closes conversation down prematurely.', ar: 'صحيح — طمأنة زائفة ترفض خوفاً وتغلق محادثة مبكراً قبل استكشافه.' },
      { en: 'Empty promises erode trust when outcomes cannot be guaranteed honestly.', ar: 'وعود فارغة تنخر ثقة عندما نتائج لا تضمن بصدق أبداً.' },
      { en: 'Dismissing fear discourages disclosure rather than encouraging honest emotional sharing.', ar: 'رفض خوف يثبط كشفاً بدل تشجيع مشاركة عاطفية صادقة آمنة.' },
      { en: 'Helpfulness depends on exploring feeling, not guaranteeing unknown outcomes falsely.', ar: 'فائدة تعتمد استكشاف شعور لا ضمان نتائج مجهولة زيفاً أبداً.' },
    ],
  },
  'q-L12-002-04': {
    vignette: { en: 'Medication adherence is explored after a recent relapse at home.', ar: 'يستكشف التزام دواء بعد انتكاس حديث بمنزل مريض نفسي مزمن.' },
    optionRationales: [
      { en: 'What happened next invites narrative without assigning blame to patient.', ar: 'ماذا حدث بعد يدعو سرداً دون إسناد لوم لمريض معالج أبداً.' },
      { en: 'Correct — why questions sound accusatory and force defensive justification responses.', ar: 'صحيح — أسئلة لماذا تبدو اتهامية وتجبر استجابات تبرير دفاعية متوترة.' },
      { en: 'How are you feeling opens emotional exploration without blame attached.', ar: 'كيف تشعر يفتح استكشافاً عاطفياً دون لوم ملحق بالمريض أبداً.' },
      { en: 'Tell me more encourages elaboration and signals genuine nurse interest.', ar: 'أخبرني أكثر يشجع تفصيلاً ويشير اهتمام ممرضة صادقاً بمريضها المعالج.' },
    ],
  },
  'q-L12-002-05': {
    vignette: { en: 'An interview room is arranged before a mental state assessment.', ar: 'ترتب غرفة مقابلة قبل تقييم حالة عقلية لمريض نفسي جديد.' },
    optionRationales: [
      { en: 'Standing over patient feels threatening and emphasises power imbalance strongly.', ar: 'وقوف فوق مريض يبدو مهدداً ويبرز اختلال قوة بشدة علاجياً.' },
      { en: 'Screen barriers block eye contact, rapport and nonverbal cue reading.', ar: 'حواجز شاشة تمنع تواصل عين وألفة وقراءة إشارات غير لفظية.' },
      { en: 'Correct — same-level seating with open posture reduces threat and anxiety.', ar: 'صحيح — جلوس بمستوى نفسه بوضعية مفتوحة يقلل تهديداً وقلق مريض.' },
      { en: 'Walking away signals disinterest and ends therapeutic engagement before starting.', ar: 'مشي بعيداً يشير عدم اهتمام وينهي مشاركة علاجية قبل بدئها.' },
    ],
  },
  'q-L12-002-06': {
    vignette: { en: 'A withdrawn patient sits silently in the day room corner.', ar: 'يجلس مريض منسحب صامتاً بركن غرفة نهارية بجناح نفسي هادئ.' },
    optionRationales: [
      { en: 'Filling silence with advice overwhelms and pressures a withdrawn patient.', ar: 'ملء صمت بنصيحة يرهق ويضغط مريضاً منسحباً هشاً عاطفياً بشدة.' },
      { en: 'Leaving immediately confirms abandonment fears and prevents trust slowly forming.', ar: 'مغادرة فورية تؤكد مخاوف هجر وتمنع ثقة تتشكل ببطء علاجياً.' },
      { en: 'Many closed questions interrogate rather than invite gentle patient engagement.', ar: 'أسئلة مغلقة كثيرة تستجوب بدل دعوة مشاركة مريض لطيفة متدرجة.' },
      { en: 'Correct — quiet presence without pressure builds safety at patient pace.', ar: 'صحيح — حضور هادئ دون ضغط يبني أماناً بوتيرة مريض الخاصة.' },
    ],
  },
  'q-L12-002-07': {
    vignette: { en: 'A patient shouts about delayed leave in the ward corridor.', ar: 'يصرخ مريض حول إجازة مؤجلة بممر جناح نفسي مزدحم صباحاً.' },
    optionRationales: [
      { en: 'Correct — lower voice, acknowledge feeling and set clear behaviour limits.', ar: 'صحيح — اخفض صوتاً وأقر شعوراً وضع حدود سلوك واضحة آمنة.' },
      { en: 'Matching volume escalates arousal and models aggression back to patient.', ar: 'مطابقة حجم تصعد استثارة وتجسد عدواناً عائداً لمريض غاضب متوتر.' },
      { en: 'Ignoring anger leaves feeling unacknowledged and behaviour boundaries completely unclear.', ar: 'تجاهل غضب يترك شعوراً غير مقر وحدود سلوك غير واضحة.' },
      { en: 'Threatening discharge is punitive, coercive and destroys therapeutic trust rapidly.', ar: 'تهديد خروج عقابي قسري ويدمر ثقة علاجية بسرعة كبيرة جداً.' },
    ],
  },
  'q-L12-002-08': {
    vignette: { en: 'A diagnosis is explained to a patient with limited literacy.', ar: 'يشرح تشخيص لمريض بمحو أمية محدودة بعيادة صحة نفسية مجتمعية.' },
    optionRationales: [
      { en: 'Accuracy without comprehension fails patient understanding and informed consent entirely.', ar: 'دقة دون فهم تفشل فهم مريض وموافقة مستنيرة كلياً علاجياً.' },
      { en: 'Correct — jargon confuses patients and creates distancing power imbalance barriers.', ar: 'صحيح — مصطلحات تربك مرضى وتخلق حواجز اختلال قوة مبعدة علاجياً.' },
      { en: 'Jargon creates repeated questions and misunderstanding, wasting more time overall.', ar: 'مصطلحات تخلق أسئلة متكررة وسوء فهم مهدرة وقتاً أكثر إجمالاً.' },
      { en: 'Displaying expertise serves nurse ego, not patient understanding or trust.', ar: 'إظهار خبرة يخدم غرور ممرضة لا فهم مريض أو ثقته.' },
    ],
  },
  'q-L12-002-09': {
    vignette: { en: 'A patient hesitates while describing painful childhood memories aloud slowly.', ar: 'يتردد مريض وصف ذكريات طفولة مؤلمة بصوت عالٍ ببطء شديد.' },
    optionRationales: [
      { en: 'Comfortable silence gives thinking space and often deepens patient disclosure.', ar: 'صمت مريح يعطي مساحة تفكير وغالباً يعمق كشف مريض علاجياً.' },
      { en: 'Open questions invite fuller stories and encourage disclosure safely together.', ar: 'أسئلة مفتوحة تدعو قصصاً أكمل وتشجع كشفاً بأمان معاً علاجياً.' },
      { en: 'Correct — interrupting and finishing sentences signals impatience and shuts disclosure.', ar: 'صحيح — مقاطعة وإنهاء جمل يشيران نفاد صبر ويغلقان كشف مريض.' },
      { en: 'Summarising shows listening and invites correction, supporting further disclosure safely.', ar: 'تلخيص يظهر إصغاء ويدعو تصحيحاً داعماً كشفاً إضافياً بأمان علاجي.' },
    ],
  },
  'q-L12-002-10': {
    vignette: { en: 'A hopeless patient says nobody can help him any more.', ar: 'يقول مريض يائس لا أحد يستطيع مساعدته بعد الآن أبداً.' },
    optionRationales: [
      { en: 'Reflection would return hopelessness feeling, not counter it with reassurance.', ar: 'عكس سيعيد شعور يأس لا يقابله بطمأنة سريعة رافضة لمشاعره.' },
      { en: 'Clarification asks meaning; this reply asserts safety instead of exploring.', ar: 'توضيح يسأل معنى وهذا رد يؤكد أماناً بدل استكشاف شعور.' },
      { en: 'Summarising condenses patient content; this reply adds nurse reassurance instead.', ar: 'تلخيص يكثف محتوى مريض وهذا رد يضيف طمأنة ممرضة بدلاً.' },
      { en: 'Correct — false reassurance minimises hopelessness and closes conversation down.', ar: 'صحيح — طمأنة زائفة تصغر يأساً وتغلق محادثة قبل استكشافه علاجياً.' },
    ],
  },
  'q-L12-002-11': {
    vignette: { en: 'A suspicious patient watches staff whispering near the nursing station.', ar: 'يراقب مريض مرتاب طاقماً يهمس قرب محطة تمريض بجناح نفسي.' },
    optionRationales: [
      { en: 'Correct — consistency, explained actions and open speech reduce suspiciousness significantly.', ar: 'صحيح — اتساق وإجراءات مشروحة وكلام مفتوح يقلل ارتياباً بصورة معتبرة.' },
      { en: 'Whispering back confirms fears of secret plotting against the patient.', ar: 'همس عائد يؤكد مخاوف تآمر سري ضد مريض مرتاب خائف.' },
      { en: 'Ignoring patient fuels paranoia and prevents trust or safety assessment.', ar: 'تجاهل مريض يغذي ارتياباً ويمنع ثقة أو تقييم سلامة علاجياً.' },
      { en: 'Changing subject evades concern and leaves suspicious interpretation unchallenged entirely.', ar: 'تغيير موضوع يتفادى قلقاً ويترك تفسيراً مرتاباً دون تحدي كلياً.' },
    ],
  },
  'q-L12-002-12': {
    vignette: { en: 'A patient begins crying while describing a recent bereavement loss.', ar: 'يبدأ مريض بكاء وصف فقد حداد حديث بجلسة علاجية هادئة.' },
    optionRationales: [
      { en: 'Telling them not to cry invalidates grief and suppresses expression.', ar: 'قول لا تبكِ يبطل حزناً ويكبت تعبيراً عاطفياً صحياً طبيعياً.' },
      { en: 'Correct — stay, allow silence and acknowledge feeling without rushing.', ar: 'صحيح — ابقَ واسمح صمتاً وأقر شعوراً دون استعجال مريض باكٍ.' },
      { en: 'Leaving quickly abandons patient at moment of greatest emotional vulnerability.', ar: 'مغادرة سريعة تهجر مريضاً بلحظة أعظم هشاشة عاطفية لديه علاجياً.' },
      { en: 'Immediate advice bypasses emotion and feels dismissive to grieving patient.', ar: 'نصيحة فورية تتجاوز عاطفة وتبدو رافضة لمريض حزين متألم بشدة.' },
    ],
  },
  // quiz-NV-L12-003 — The Mental Status Examination: A Structured Approach
  'q-L12-003-01': {
    vignette: { en: 'A structured assessment is documented after a first psychiatric interview.', ar: 'يوثق تقييم منظم بعد مقابلة نفسية أولى مع مريض جديد.' },
    optionRationales: [
      { en: 'Personality testing measures traits over time, not current mental state.', ar: 'فحص شخصية يقيس سمات عبر وقت لا حالة عقلية حالية.' },
      { en: 'Examination describes findings; diagnosis integrates history, course and investigations together.', ar: 'فحص يصف نتائج وتشخيص يدمج تاريخاً ومساراً وفحوصات معاً سريرياً.' },
      { en: 'Blood tests investigate physical causes, not observed mental state description.', ar: 'فحوصات دم تحقق أسباباً جسدية لا وصف حالة عقلية ملاحظة.' },
      { en: 'Correct — structured observed description of mental state at this moment.', ar: 'صحيح — وصف ملاحظ منظم لحالة عقلية بهذه اللحظة الحالية تحديداً.' },
    ],
  },
  'q-L12-003-02': {
    vignette: { en: 'A patient describes feeling empty inside for several weeks now.', ar: 'يصف مريض شعوراً بفراغ داخلي منذ أسابيع عدة حتى الآن.' },
    optionRationales: [
      { en: 'Correct — mood is subjective feeling reported in patient own words.', ar: 'صحيح — مزاج شعور ذاتي مبلغ بكلمات مريض الخاصة عنه مباشرة.' },
      { en: 'Observed expression defines affect, the objective counterpart to reported mood.', ar: 'تعبير ملاحظ يعرف وجداناً مقابلاً موضوعياً لمزاج مبلغ ذاتياً من مريض.' },
      { en: 'Delusion is fixed false belief, a thought content disorder instead.', ar: 'وهم معتقد خاطئ ثابت اضطراب محتوى فكر بدلاً من مزاج.' },
      { en: 'Memory testing assesses cognition, separate from subjective mood reporting entirely.', ar: 'فحص ذاكرة يقيم إدراكاً منفصلاً عن إبلاغ مزاج ذاتي كلياً.' },
    ],
  },
  'q-L12-003-03': {
    vignette: { en: 'A nurse notes tearfulness and restricted facial expression during interview.', ar: 'تلاحظ ممرضة دمعاً وتعبير وجه مقيداً أثناء مقابلة نفسية علاجية.' },
    optionRationales: [
      { en: 'Patient words report mood; affect is observed by clinician directly.', ar: 'كلمات مريض تبلغ مزاجاً ووجدان يلاحظه سريري مباشرة أثناء مقابلة.' },
      { en: 'Correct — affect is observed emotional expression during the clinical interview.', ar: 'صحيح — وجدان تعبير عاطفي ملاحظ أثناء مقابلة سريرية مع مريض.' },
      { en: 'Thought disorder concerns form or content of thinking, not expression.', ar: 'اضطراب فكر يخص شكل أو محتوى تفكير لا تعبيراً عاطفياً.' },
      { en: 'Insight concerns awareness of illness, distinct from observed emotional expression.', ar: 'بصيرة تخص وعياً بمرض متميزة عن تعبير عاطفي ملاحظ سريرياً.' },
    ],
  },
  'q-L12-003-04': {
    vignette: { en: 'Speech races between topics with loose connections throughout the interview.', ar: 'يتسابق كلام بين مواضيع بروابط رخوة طوال مقابلة نفسية سريعة.' },
    optionRationales: [
      { en: 'Delusion of guilt is content, what patient believes, not form.', ar: 'وهم ذنب محتوى ما يعتقده مريض لا شكل تفكيره المتدفق.' },
      { en: 'Obsession is intrusive thought content, not flow or form disorder.', ar: 'وسواس محتوى فكر اقتحامي لا اضطراب تدفق أو شكل تفكير.' },
      { en: 'Correct — flight of ideas disorders thought form and flow speed.', ar: 'صحيح — طيران أفكار يضطرب شكل فكر وسرعة تدفقه بين مواضيع.' },
      { en: 'Hallucination is perception without stimulus, separate from thought form classification.', ar: 'هلوسة إدراك دون منبه منفصلة عن تصنيف شكل فكر سريرياً.' },
    ],
  },
  'q-L12-003-05': {
    vignette: { en: 'A patient insists neighbours are poisoning his water supply daily.', ar: 'يصر مريض جيراناً يسممون إمداد مائه يومياً بمنزله دون دليل.' },
    optionRationales: [
      { en: 'Thought blocking interrupts flow, a form disorder rather than content.', ar: 'حجب فكر يقطع تدفقاً اضطراب شكل بدل محتوى معتقد ثابت.' },
      { en: 'Loosening associations describes disconnected form, not belief theme or content.', ar: 'تفكك ترابطات يصف شكلاً منقطعاً لا موضوع معتقد أو محتواه.' },
      { en: 'Pressured speech describes rate and quantity, a form feature clinically.', ar: 'كلام مضغوط يصف معدلاً وكمية سمة شكل سريرية ملاحظة بمقابلة.' },
      { en: 'Correct — persecutory delusion is disordered thought content, a fixed belief.', ar: 'صحيح — وهم اضطهادي محتوى فكر مضطرب معتقد ثابت خاطئ راسخ.' },
    ],
  },
  'q-L12-003-06': {
    vignette: { en: 'A patient denies illness despite repeated admissions and clear symptoms.', ar: 'ينكر مريض مرضاً رغم دخولات متكررة وأعراض واضحة عليه سريرياً.' },
    optionRationales: [
      { en: 'Correct — insight is awareness of illness and need for treatment.', ar: 'صحيح — بصيرة وعي بمرض وحاجة لعلاج مناسب مقبول من مريض.' },
      { en: 'Intelligence can be high while insight into illness remains poor.', ar: 'ذكاء قد يكون عالياً بينما بصيرة بمرض تبقى ضعيفة جداً.' },
      { en: 'Memory assesses cognition, not recognition of illness or treatment need.', ar: 'ذاكرة تقيم إدراكاً لا تعرف مرض أو حاجة علاج أبداً.' },
      { en: 'Orientation tests time, place, person, separate from illness awareness completely.', ar: 'توجه يفحص وقتاً ومكاناً وشخصاً منفصلاً عن وعي مرض كلياً.' },
    ],
  },
  'q-L12-003-07': {
    vignette: { en: 'Ward notes are reviewed for objective, non-judgemental descriptive language quality.', ar: 'تراجع ملاحظات جناح لجودة لغة وصفية موضوعية غير حكمية مهنية.' },
    optionRationales: [
      { en: 'Pressured speech is observable descriptive term for rapid driven speech.', ar: 'كلام مضغوط مصطلح وصفي ملاحظ لكلام سريع مدفوع متواصل سريرياً.' },
      { en: 'Correct — manipulative is pejorative judgement, not objective clinical observation term.', ar: 'صحيح — متلاعب حكم ازدرائي لا مصطلح ملاحظة سريرية موضوعية مهنية.' },
      { en: 'Flat affect describes observed reduced emotional expression in neutral terms.', ar: 'وجدان مسطح يصف تعبيراً عاطفياً منخفضاً ملاحظاً بمصطلحات محايدة مهنية.' },
      { en: 'Guarded describes observed reluctance to disclose, acceptable descriptive documentation language.', ar: 'متحفظ يصف تردداً ملاحظاً كشفاً لغة توثيق وصفية مقبولة مهنياً.' },
    ],
  },
  'q-L12-003-08': {
    vignette: { en: 'A confused older patient is asked simple orientation questions today.', ar: 'يسأل مريض مسن مشوش أسئلة توجه بسيطة اليوم بجناح طبي.' },
    optionRationales: [
      { en: 'Weight and height are physical measures, not orientation spheres assessed.', ar: 'وزن وطول قياسات جسدية لا مجالات توجه مقيمة بحالة عقلية.' },
      { en: 'Blood pressure is vital sign, unrelated to orientation assessment domains.', ar: 'ضغط دم علامة حيوية لا صلة له بمجالات تقييم توجه.' },
      { en: 'Correct — orientation covers time, place and person awareness spheres.', ar: 'صحيح — توجه يغطي مجالات وعي وقت ومكان وشخص لدى مريض.' },
      { en: 'Pain score rates symptom intensity, not awareness of surroundings orientation.', ar: 'درجة ألم تقيم شدة عرض لا وعي محيط وتوجه مريض.' },
    ],
  },
  'q-L12-003-09': {
    vignette: { en: 'A patient turns toward an empty corner answering unseen speakers.', ar: 'يلتفت مريض نحو ركن فارغ مجيباً متحدثين غير مرئيين بالغرفة.' },
    optionRationales: [
      { en: 'Illusion misinterprets real stimulus; here no stimulus exists at all.', ar: 'وهم إدراكي يسيء تفسير منبه حقيقي وهنا لا منبه أصلاً.' },
      { en: 'Delusion is fixed belief, not a sensory perception experience itself.', ar: 'وهم معتقد ثابت لا تجربة إدراك حسي بذاتها لدى مريض.' },
      { en: 'Obsession is intrusive thought, not hearing voices without external source.', ar: 'وسواس فكر اقتحامي لا سماع أصوات دون مصدر خارجي حقيقي.' },
      { en: 'Correct — hallucination is perception without any external stimulus present whatsoever.', ar: 'صحيح — هلوسة إدراك دون أي منبه خارجي موجود إطلاقاً أبداً.' },
    ],
  },
  'q-L12-003-10': {
    vignette: { en: 'A smiling patient jokes while mentioning thoughts of ending life.', ar: 'يمزح مريض مبتسم ذكر أفكار إنهاء حياة بجلسة تقييم نفسي.' },
    optionRationales: [
      { en: 'Correct — take thoughts seriously and assess suicide risk directly always.', ar: 'صحيح — خذ أفكاراً بجدية وقيم خطر انتحار مباشرة دائماً سريرياً.' },
      { en: 'Smiling affect never proves suicidal thoughts are unreal or safe.', ar: 'وجدان مبتسم لا يثبت أفكار انتحارية غير حقيقية أو آمنة.' },
      { en: 'Changing subject misses risk assessment and signals discomfort with disclosure.', ar: 'تغيير موضوع يفوت تقييم خطر ويشير انزعاجاً من كشف مريض.' },
      { en: 'Laughing along minimises danger and discourages honest further risk disclosure.', ar: 'ضحك معاً يصغر خطراً ويثبط كشف خطر إضافياً صادقاً من مريض.' },
    ],
  },
  'q-L12-003-11': {
    vignette: { en: 'An older inpatient becomes acutely inattentive over two days fluctuating.', ar: 'يصبح مريض مسن داخلي غير منتبه حاداً عبر يومين متقلباً بوضوح.' },
    optionRationales: [
      { en: 'Gradual years-long decline characterises dementia, not acute delirium presentation clinically.', ar: 'انحدار تدريجي سنوات يميز خرفاً لا عرض هذيان حاد سريرياً.' },
      { en: 'Correct — acute onset with fluctuating attention hallmarks delirium over dementia.', ar: 'صحيح — بداية حادة بانتباه متقلب تميز هذياناً عن خرف مزمن.' },
      { en: 'Stable memory loss suggests chronic dementia rather than fluctuating delirium.', ar: 'فقد ذاكرة مستقر يشير خرفاً مزمناً بدل هذيان متقلب حاد.' },
      { en: 'Normal consciousness argues against delirium where awareness is impaired characteristically.', ar: 'وعي طبيعي يجادل ضد هذيان حيث وعي مضطرب مميزاً سريرياً.' },
    ],
  },
  'q-L12-003-12': {
    vignette: { en: 'Exact patient phrases are quoted in mental state examination notes.', ar: 'تقتبس عبارات مريض دقيقة بملاحظات فحص حالة عقلية موثقة رسمياً.' },
    optionRationales: [
      { en: 'Interest value is irrelevant beside evidential accuracy of quoted words.', ar: 'قيمة اهتمام غير ذات صلة بجانب دقة إثبات كلمات مقتبسة.' },
      { en: 'Quotes complement observation; both together give verifiable complete clinical picture.', ar: 'اقتباسات تكمل ملاحظة وكلاهما يعطي صورة سريرية كاملة قابلة تحقق.' },
      { en: 'Correct — own words are verifiable evidence of mental state findings.', ar: 'صحيح — كلمات ذاتية دليل قابل تحقق لنتائج حالة عقلية ملاحظة.' },
      { en: 'Clinical value exceeds legal requirement; quotes prevent subjective interpretation bias.', ar: 'قيمة سريرية تتجاوز متطلباً قانونياً واقتباسات تمنع تحيز تفسير ذاتي.' },
    ],
  },
  // quiz-NV-L12-004 — Anxiety Disorders: Assessment and Nursing Care
  'q-L12-004-01': {
    vignette: { en: 'Persistent uncontrollable worry is explored at a primary care review.', ar: 'يستكشف قلق مستمر لا يسيطر عليه بمراجعة رعاية أولية دورية.' },
    optionRationales: [
      { en: 'Correct — generalised anxiety requires excessive worry lasting at least six months.', ar: 'صحيح — قلق معمم يتطلب قلقاً مفرطاً يدوم ستة شهور على الأقل.' },
      { en: 'One week describes transient stress, far below diagnostic duration threshold.', ar: 'أسبوع واحد يصف ضغطاً عابراً أدنى كثيراً من عتبة مدة تشخيصية.' },
      { en: 'Two days is normal situational anxiety, not a disorder duration.', ar: 'يومان قلق موقفي طبيعي لا مدة اضطراب قلق معمم مشخص.' },
      { en: 'Ten years exceeds requirement; diagnosis needs only six months duration.', ar: 'عشر سنوات تتجاوز متطلباً وتشخيص يحتاج ستة شهور فقط مدة.' },
    ],
  },
  'q-L12-004-02': {
    vignette: { en: 'Sudden palpitations and dread surge while shopping in a supermarket.', ar: 'تندفع خفقانات مفاجئة ورعب أثناء تسوق بسوبرماركت مزدحم نهاراً اليوم.' },
    optionRationales: [
      { en: 'Hours-long plateau is atypical; panic peaks rapidly then subsides gradually.', ar: 'هضبة ساعات غير نموذجية فهلع يبلغ ذروة بسرعة ثم يهدأ.' },
      { en: 'Correct — panic attacks peak within minutes of abrupt onset characteristically.', ar: 'صحيح — نوبات هلع تبلغ ذروة خلال دقائق بداية مفاجئة مميزاً.' },
      { en: 'Days of continuous peak intensity contradict discrete panic attack pattern.', ar: 'أيام شدة ذروة مستمرة تناقض نمط نوبة هلع منفصلة زمنياً.' },
      { en: 'Weeks describes chronic anxiety course, not single panic attack peak.', ar: 'أسابيع تصف مسار قلق مزمن لا ذروة نوبة هلع واحدة.' },
    ],
  },
  'q-L12-004-03': {
    vignette: { en: 'Tremor, weight loss and palpitations accompany new anxiety symptoms presentation.', ar: 'يرافق رعاش وفقد وزن وخفقان عرض أعراض قلق جديدة سريرياً.' },
    optionRationales: [
      { en: 'Sprained ankle causes local pain, not systemic anxiety mimic symptoms.', ar: 'كاحل ملتوي يسبب ألماً موضعياً لا أعراض محاكاة قلق جهازية.' },
      { en: 'Eczema itches skin without driving palpitations, tremor or anxious arousal.', ar: 'إكزيما تحك جلداً دون قيادة خفقان أو رعاش أو استثارة قلقة.' },
      { en: 'Correct — hyperthyroidism mimics anxiety and must be excluded before diagnosis.', ar: 'صحيح — فرط درقية يحاكي قلقاً ويجب استبعاده قبل تشخيص نفسي.' },
      { en: 'Myopia affects vision only, without autonomic anxiety-like systemic features whatsoever.', ar: 'قصر نظر يؤثر رؤية فقط دون سمات جهازية شبيهة قلق إطلاقاً.' },
    ],
  },
  'q-L12-004-04': {
    vignette: { en: 'Anxiety severity is tracked across therapy sessions with a questionnaire.', ar: 'تتتبع شدة قلق عبر جلسات علاج باستبيان مقنن معتمد سريرياً.' },
    optionRationales: [
      { en: 'Glasgow Coma Scale measures consciousness level after brain injury assessment.', ar: 'مقياس غلاسكو يقيس مستوى وعي بعد تقييم إصابة دماغ حادة.' },
      { en: 'Apgar scores newborn condition immediately after birth in delivery room.', ar: 'أبغار يقيم حالة وليد فوراً بعد ولادة بغرفة ولادة مستشفى.' },
      { en: 'FLACC rates pain behaviourally in children unable to self-report reliably.', ar: 'مقياس سلوكي يقيم ألماً بأطفال عاجزين إبلاغاً ذاتياً بموثوقية كافية.' },
      { en: 'Correct — GAD-7 is validated scale measuring generalised anxiety severity reliably.', ar: 'صحيح — مقياس قلق معمم معتمد يقيس شدة قلق بموثوقية سريرية.' },
    ],
  },
  'q-L12-004-05': {
    vignette: { en: 'Rapid shallow breathing causes tingling fingers during a panic episode.', ar: 'يسبب تنفس سريع ضحل وخز أصابع أثناء نوبة هلع حادة مفاجئة.' },
    optionRationales: [
      { en: 'Correct — guide slow breathing calmly to correct hyperventilation hypocapnia symptoms.', ar: 'صحيح — وجه تنفساً بطيئاً بهدوء لتصحيح أعراض نقص كربون فرط تهوية.' },
      { en: 'High-flow oxygen is unnecessary and may worsen hyperventilation symptoms further.', ar: 'أكسجين عالي تدفق غير ضروري وقد يفاقم أعراض فرط تهوية.' },
      { en: 'Leaving alone intensifies terror and removes breathing coaching support needed.', ar: 'ترك وحيداً يكثف رعباً ويزيل دعم تدريب تنفس مطلوباً علاجياً.' },
      { en: 'Restraint escalates panic and risks injury without treating hyperventilation cause.', ar: 'تقييد يصعد هلعاً ويخاطر بإصابة دون علاج سبب فرط تهوية.' },
    ],
  },
  'q-L12-004-06': {
    vignette: { en: 'Treatment options are discussed for persistent generalised anxiety disorder symptoms.', ar: 'تناقش خيارات علاج لأعراض اضطراب قلق معمم مستمرة لدى مريض.' },
    optionRationales: [
      { en: 'Long-term benzodiazepines cause dependence and tolerance without lasting anxiety recovery.', ar: 'بنزوديازيبينات طويلة تسبب اعتماداً وتحملاً دون تعافي قلق دائم فعال.' },
      { en: 'Correct — cognitive behavioural therapy is first-line psychological treatment with strongest evidence.', ar: 'صحيح — علاج معرفي سلوكي خط أول نفسي بأقوى دليل علمي.' },
      { en: 'Psychoanalysis lacks first-line evidence base for anxiety disorders treatment guidelines.', ar: 'تحليل نفسي يفتقد قاعدة دليل خط أول لإرشادات علاج قلق.' },
      { en: 'Admission is reserved for risk or severity, not routine anxiety.', ar: 'دخول محفوظ لخطر أو شدة لا قلق روتيني عادي أبداً.' },
    ],
  },
  'q-L12-004-07': {
    vignette: { en: 'A patient requests continuing sedative tablets prescribed during a crisis.', ar: 'يطلب مريض استمرار أقراص مهدئة موصوفة أثناء أزمة قلق حادة.' },
    optionRationales: [
      { en: 'Lifelong use guarantees dependence, tolerance, falls and cognitive impairment risks.', ar: 'استخدام مدى حياة يضمن اعتماداً وتحملاً وسقوطاً وضعفاً إدراكياً خطيراً.' },
      { en: 'Children-only restriction is false; caution applies across all age groups.', ar: 'قيد أطفال فقط خاطئ فحذر ينطبق عبر كل فئات عمرية.' },
      { en: 'Correct — benzodiazepines reserved for short-term crisis use only, strictly time-limited.', ar: 'صحيح — بنزوديازيبينات محفوظة استخدام أزمة قصير فقط محدود زمنياً بصرامة.' },
      { en: 'Psychosis treatment relies antipsychotics, not benzodiazepines as primary therapy choice.', ar: 'علاج ذهان يعتمد مضادات ذهان لا بنزوديازيبينات علاجاً أساسياً مختاراً.' },
    ],
  },
  'q-L12-004-08': {
    vignette: { en: 'A phobic patient builds a hierarchy of feared situations list.', ar: 'يبني مريض رهابي تسلسلاً هرمياً لقائمة مواقف مخوفة متدرجة الشدة.' },
    optionRationales: [
      { en: 'Avoiding all triggers maintains fear and shrinks life activities progressively.', ar: 'تجنب كل محفزات يحفظ خوفاً ويقلص أنشطة حياة تدريجياً باستمرار.' },
      { en: 'Flooding without consent is unethical and can traumatise rather than treat.', ar: 'إغراق دون موافقة غير أخلاقي وقد يصدم بدل علاج رهاب.' },
      { en: 'Ignoring fear leaves avoidance cycle intact and symptoms unchanged long-term.', ar: 'تجاهل خوف يترك دورة تجنب سليمة وأعراضاً دون تغيير طويلاً.' },
      { en: 'Correct — graded exposure approaches feared situations in small manageable steps.', ar: 'صحيح — تعرض متدرج يقارب مواقف مخوفة بخطوات صغيرة قابلة تدبير.' },
    ],
  },
  'q-L12-004-09': {
    vignette: { en: 'Normal investigations repeat while health anxiety remains severe and persistent.', ar: 'تتكرر فحوصات طبيعية بينما قلق صحة يبقى شديداً ومستمراً لدى مريض.' },
    optionRationales: [
      { en: 'Correct — repeated testing reinforces belief in physical illness and reassurance-seeking.', ar: 'صحيح — فحص متكرر يعزز معتقد مرض جسدي وسعي طمأنة متكرراً.' },
      { en: 'Tests do not treat underlying anxiety mechanisms driving symptom fear.', ar: 'فحوصات لا تعالج آليات قلق كامنة تقود خوف أعراض جسدية.' },
      { en: 'Unnecessary testing carries cost, radiation and incidental finding anxiety harms.', ar: 'فحص غير ضروري يحمل كلفة وإشعاعاً وأضرار قلق نتائج عرضية.' },
      { en: 'Repeated investigations increase healthcare cost without improving anxiety outcomes sustainably.', ar: 'فحوصات متكررة تزيد كلفة رعاية دون تحسين نتائج قلق مستداماً.' },
    ],
  },
  'q-L12-004-10': {
    vignette: { en: 'Chest tightness and terror strike a patient known with panic.', ar: 'يصيب ضيق صدر ورعب مريضاً معروفاً بنوبات هلع متكررة سابقة.' },
    optionRationales: [
      { en: 'Immediate dismissal risks missing cardiac cause and destroys patient trust.', ar: 'رفض فوري يخاطر بتفويت سبب قلبي ويدمر ثقة مريض بالفريق.' },
      { en: 'Correct — acknowledge fear, focused assessment, calm presence and breathing coaching.', ar: 'صحيح — أقر خوفاً وتقييماً مركزاً وحضوراً هادئاً وتدريب تنفس مطمئناً.' },
      { en: 'Full workup every time reinforces catastrophic illness belief and dependence.', ar: 'فحص كامل كل مرة يعزز معتقد مرض كارثي واعتماداً متكرراً.' },
      { en: 'Leaving to call doctor abandons terrified patient without immediate support.', ar: 'مغادرة اتصال طبيب تهجر مريضاً مرعوباً دون دعم فوري حاضر.' },
    ],
  },
  'q-L12-004-11': {
    vignette: { en: 'Recovery goals are agreed at start of anxiety therapy programme.', ar: 'تتفق أهداف تعافٍ ببداية برنامج علاج قلق منظم لمريض بالغ.' },
    optionRationales: [
      { en: 'Complete absence of anxiety is unrealistic; anxiety is normal emotion.', ar: 'غياب كامل قلق غير واقعي فقلق عاطفة طبيعية إنسانية عادية.' },
      { en: 'Medication may help some patients; banning ever removes useful option.', ar: 'دواء قد يساعد بعض مرضى وحظره أبداً يزيل خياراً مفيداً.' },
      { en: 'Correct — return to work and activities despite some anxiety remaining.', ar: 'صحيح — عودة عمل وأنشطة رغم بقاء بعض قلق لدى مريض.' },
      { en: 'Avoiding all stress is impossible and maintains anxiety sensitivity long-term.', ar: 'تجنب كل ضغط مستحيل ويحفظ حساسية قلق طويلة الأمد علاجياً.' },
    ],
  },
  'q-L12-004-12': {
    vignette: { en: 'Bus travel stopped completely after one frightening panic attack episode.', ar: 'توقف سفر حافلة كلياً بعد نوبة هلع مخيفة واحدة سابقة.' },
    optionRationales: [
      { en: 'Medication is treatment tool, not factor maintaining bus avoidance behaviour.', ar: 'دواء أداة علاج لا عامل يحفظ سلوك تجنب حافلة مستمراً.' },
      { en: 'Sleep influences anxiety generally but does not maintain specific avoidance.', ar: 'نوم يؤثر قلقاً عموماً لكن لا يحفظ تجنباً محدداً لموقف.' },
      { en: 'Diet may affect arousal but avoidance maintains phobic fear cycle.', ar: 'حمية قد تؤثر استثارة لكن تجنباً يحفظ دورة خوف رهابي.' },
      { en: 'Correct — avoidance prevents learning fear subsides and maintains panic disorder.', ar: 'صحيح — تجنب يمنع تعلم خوف يهدأ ويحفظ اضطراب هلع مستمراً.' },
    ],
  },
  // quiz-NV-L12-005 — Panic Disorder and Phobias: Recognition and Interventions
  'q-L12-005-01': {
    vignette: { en: 'A supermarket panic surge reaches maximum intensity very quickly indeed.', ar: 'تصل موجة هلع سوبرماركت شدة قصوى بسرعة كبيرة جداً فعلياً.' },
    optionRationales: [
      { en: 'Days-long peak contradicts discrete abrupt panic attack time course pattern.', ar: 'ذروة أيام تناقض مسار زمن نوبة هلع مفاجئة منفصلة نموذجياً.' },
      { en: 'Correct — panic peaks within minutes, terrifying by its rapid escalation.', ar: 'صحيح — هلع يبلغ ذروة خلال دقائق مرعباً بتصعيده السريع المفاجئ.' },
      { en: 'Hours to peak suggests other anxiety states, not classic panic.', ar: 'ساعات لذروة تشير حالات قلق أخرى لا هلعاً كلاسيكياً نموذجياً.' },
      { en: 'Weeks describes chronic worry course, never single panic attack peak.', ar: 'أسابيع تصف مسار قلق مزمن لا ذروة نوبة هلع واحدة.' },
    ],
  },
  'q-L12-005-02': {
    vignette: { en: 'Crowded trains and queues are avoided after repeated panic attacks.', ar: 'تتجنب قطارات مزدحمة وطوابير بعد نوبات هلع متكررة مخيفة سابقاً.' },
    optionRationales: [
      { en: 'Spider fear is specific animal phobia, not agoraphobia situation pattern.', ar: 'خوف عناكب رهاب حيوان محدد لا نمط موقف رهاب ساحات.' },
      { en: 'Social judgement fear defines social anxiety, distinct from agoraphobia diagnosis.', ar: 'خوف حكم اجتماعي يعرف قلقاً اجتماعياً متميزاً عن تشخيص رهاب ساحات.' },
      { en: 'Correct — agoraphobia fears situations where escape or help feels difficult.', ar: 'صحيح — رهاب ساحات يخاف مواقف هروب أو مساعدة يبدو صعباً.' },
      { en: 'Illness fear characterises health anxiety, not agoraphobic avoidance of places.', ar: 'خوف مرض يميز قلق صحة لا تجنب رهاب ساحات أماكن.' },
    ],
  },
  'q-L12-005-03': {
    vignette: { en: 'A patient faints at sight of blood during venepuncture procedure.', ar: 'يغمى مريض عند رؤية دم أثناء إجراء سحب وريدي روتيني.' },
    optionRationales: [
      { en: 'Hyperventilation may accompany anxiety but faint mechanism here is vasovagal.', ar: 'فرط تهوية قد يرافق قلقاً لكن آلية إغماء هنا مبهمية وعائية.' },
      { en: 'Hypoglycaemia requires low glucose context, absent in blood phobia fainting.', ar: 'نقص سكر يتطلب سياق غلوكوز منخفض غائباً بإغماء رهاب دم.' },
      { en: 'Seizure involves abnormal brain activity, not simple blood phobia faint.', ar: 'نوبة تشمل نشاط دماغ غير طبيعي لا إغماء رهاب دم بسيطاً.' },
      { en: 'Correct — vasovagal response drops blood pressure and causes fainting characteristically.', ar: 'صحيح — استجابة مبهمية وعائية تخفض ضغط دم وتسبب إغماء مميزاً.' },
    ],
  },
  'q-L12-005-04': {
    vignette: { en: 'Therapy deliberately reproduces feared bodily sensations in safe controlled setting.', ar: 'يعيد علاج إنتاج أحاسيس جسدية مخوفة عمداً ببيئة آمنة مضبوطة.' },
    optionRationales: [
      { en: 'Correct — interoceptive exposure desensitises fear of panic bodily sensations specifically.', ar: 'صحيح — تعرض داخلي الإحساس يزيل حساسية خوف أحاسيس هلع جسدية.' },
      { en: 'Psychoanalysis lacks specific evidence for panic disorder symptom reduction treatment.', ar: 'تحليل نفسي يفتقد دليلاً محدداً علاج خفض أعراض اضطراب هلع.' },
      { en: 'Antipsychotics treat psychosis, not panic disorder first-line psychological mechanism targets.', ar: 'مضادات ذهان تعالج ذهاناً لا أهداف آلية نفسية خط أول هلع.' },
      { en: 'ECT is for severe depression or catatonia, never panic disorder.', ar: 'علاج صدمات لاكتئاب شديد أو جامود لا اضطراب هلع أبداً.' },
    ],
  },
  'q-L12-005-05': {
    vignette: { en: 'Sedative tablets are requested before every feared journey outside home.', ar: 'تطلب أقراص مهدئة قبل كل رحلة مخوفة خارج منزل مريض.' },
    optionRationales: [
      { en: 'Benzodiazepines suppress symptoms temporarily without curing underlying panic fear learning.', ar: 'بنزوديازيبينات تكبت أعراضاً مؤقتاً دون شفاء تعلم خوف هلع كامن.' },
      { en: 'Correct — they maintain avoidance, block exposure learning and cause dependence.', ar: 'صحيح — تحفظ تجنباً وتمنع تعلم تعرض وتسبب اعتماداً دوائياً خطيراً.' },
      { en: 'They clearly reduce arousal short-term, which is why dependence develops.', ar: 'تقلل استثارة قصيراً بوضوح ولهذا يتطور اعتماد عليها تدريجياً باستمرار.' },
      { en: 'Cost is minor issue beside dependence and maintained avoidance harms.', ar: 'كلفة قضية صغيرة بجانب اعتماد وأضرار تجنب محفوظ طويلة الأمد.' },
    ],
  },
  'q-L12-005-06': {
    vignette: { en: 'Presentations are dreaded for fear colleagues will judge performance harshly.', ar: 'ترهب عروض تقديمية خوف زملاء يحكمون أداء بقسوة علنية محرجة.' },
    optionRationales: [
      { en: 'Height fear is specific phobia, not social evaluation anxiety pattern.', ar: 'خوف ارتفاع رهاب محدد لا نمط قلق تقييم اجتماعي علني.' },
      { en: 'Contamination fear dominates OCD themes, not social anxiety core fear.', ar: 'خوف تلوث يهيمن موضوعات وسواس قهري لا خوف قلق اجتماعي.' },
      { en: 'Correct — social anxiety centres fear of negative evaluation by others.', ar: 'صحيح — قلق اجتماعي يتمحور خوف تقييم سلبي من آخرين محيطين.' },
      { en: 'Illness fear defines health anxiety rather than social scrutiny dread.', ar: 'خوف مرض يعرف قلق صحة بدل رهبة تدقيق اجتماعي علني.' },
    ],
  },
  'q-L12-005-07': {
    vignette: { en: 'Breathing coaching begins during an acute panic attack in clinic.', ar: 'يبدأ تدريب تنفس أثناء نوبة هلع حادة بعيادة صحة نفسية.' },
    optionRationales: [
      { en: 'Fast deep chest breathing worsens hyperventilation and hypocapnia symptoms further.', ar: 'تنفس صدر سريع عميق يفاقم فرط تهوية وأعراض نقص كربون.' },
      { en: 'Breath-holding increases air hunger and panic rather than calming physiology.', ar: 'حبس نفس يزيد جوع هواء وهلعاً بدل تهدئة فيزيولوجيا جسم.' },
      { en: 'Paper bags risk hypoxia if cause is not hyperventilation alone.', ar: 'أكياس ورق تخاطر بنقص أكسجة إن سبب ليس فرط تهوية.' },
      { en: 'Correct — slow abdominal breathing reduces hypocapnia and autonomic arousal gradually.', ar: 'صحيح — تنفس بطني بطيء يقلل نقص كربون واستثارة ذاتية تدريجياً.' },
    ],
  },
  'q-L12-005-08': {
    vignette: { en: 'Skipping a feared shop brings immediate relief but growing dread.', ar: 'تخطي متجر مخوف يجلب راحة فورية لكن رهبة متنامية مستمرة.' },
    optionRationales: [
      { en: 'Correct — avoidance gives short-term relief while maintaining long-term fear cycle.', ar: 'صحيح — تجنب يعطي راحة قصيرة بينما يحفظ دورة خوف طويلة.' },
      { en: 'Permanent cure requires exposure learning avoidance specifically prevents from occurring.', ar: 'شفاء دائم يتطلب تعلم تعرض يمنعه تجنب تحديداً من حدوث.' },
      { en: 'Avoidance powerfully reinforces fear, so effect is far from none.', ar: 'تجنب يعزز خوفاً بقوة فتأثير بعيد عن عدم وجوده كلياً.' },
      { en: 'Sleep may suffer as fear and life restriction grow progressively.', ar: 'نوم قد يعاني مع نمو خوف وتقييد حياة تدريجياً باستمرار.' },
    ],
  },
  'q-L12-005-09': {
    vignette: { en: 'Palpitations, tremor and heat intolerance accompany panic-like episodes repeatedly now.', ar: 'يرافق خفقان ورعاش وعدم تحمل حرارة نوبات شبيهة هلع متكررة.' },
    optionRationales: [
      { en: 'Eczema affects skin barrier without sympathetic palpitations or tremor episodes.', ar: 'إكزيما تؤثر حاجز جلد دون خفقان ودي أو نوبات رعاش.' },
      { en: 'Correct — hyperthyroidism overstimulates sympathetic system mimicking panic attacks closely clinically.', ar: 'صحيح — فرط درقية يفرط تحفيز جهاز ودي محاكياً نوبات هلع.' },
      { en: 'Myopia is refractive eye error without autonomic symptom episodes whatsoever.', ar: 'قصر نظر خطأ انكسار عين دون نوبات أعراض ذاتية إطلاقاً.' },
      { en: 'Otitis externa causes ear pain, not palpitations and panic mimicry.', ar: 'التهاب أذن خارجية يسبب ألم أذن لا خفقاناً ومحاكاة هلع.' },
    ],
  },
  'q-L12-005-10': {
    vignette: { en: 'A terrified patient insists death is imminent during panic surge.', ar: 'يصر مريض مرعوب موتاً وشيكاً أثناء موجة هلع حادة مفاجئة.' },
    optionRationales: [
      { en: 'Agreeing dying confirms catastrophe and escalates terror rather than containing.', ar: 'موافقة موت تؤكد كارثة وتصعد رعباً بدل احتوائه علاجياً بأمان.' },
      { en: 'Full workup each time reinforces illness belief and reassurance dependence.', ar: 'فحص كامل كل مرة يعزز معتقد مرض واعتماد طمأنة متكرراً.' },
      { en: 'Correct — calm presence, focused check and breathing coaching de-escalate panic.', ar: 'صحيح — حضور هادئ وفحص مركز وتدريب تنفس يهدئان هلعاً حاداً.' },
      { en: 'Leaving alone intensifies catastrophic interpretation and removes safety monitoring support.', ar: 'ترك وحيداً يكثف تفسيراً كارثياً ويزيل دعم مراقبة سلامة حاضراً.' },
    ],
  },
  'q-L12-005-11': {
    vignette: { en: 'Family members complete every errand to prevent panic attacks occurring.', ar: 'يكمل أفراد أسرة كل مهمة منع نوبات هلع من حدوث.' },
    optionRationales: [
      { en: 'Graded exposure is core recovery treatment reversing avoidance maintenance cycle.', ar: 'تعرض متدرج علاج تعافٍ أساسي يعكس دورة حفظ تجنب مرضية.' },
      { en: 'Teaching physiology demystifies sensations and reduces catastrophic misinterpretation of symptoms.', ar: 'تعليم فيزيولوجيا يزيل غموض أحاسيس ويقلل تفسيراً كارثياً خاطئاً أعراضاً.' },
      { en: 'Caffeine review removes stimulant trigger worsening palpitations and panic arousal.', ar: 'مراجعة كافيين تزيل محفز منبه يفاقم خفقاناً واستثارة هلع جسدية.' },
      { en: 'Correct — doing everything for patient confirms helplessness and maintains avoidance.', ar: 'صحيح — فعل كل شيء لمريض يؤكد عجزاً ويحفظ تجنباً مستمراً.' },
    ],
  },
  'q-L12-005-12': {
    vignette: { en: 'Bus avoidance after panic restricts work and social life severely.', ar: 'يقيد تجنب حافلة بعد هلع عملاً وحياة اجتماعية بشدة كبيرة.' },
    optionRationales: [
      { en: 'Correct — graded supported return to bus travel reverses avoidance cycle.', ar: 'صحيح — عودة متدرجة مدعومة سفر حافلة تعكس دورة تجنب مرضية.' },
      { en: 'Permanent avoidance entrenches fear and progressive life restriction over time.', ar: 'تجنب دائم يرسخ خوفاً وتقييد حياة متقدماً عبر وقت مستمر.' },
      { en: 'Medication alone without exposure leaves avoidance behaviour largely unchanged long-term.', ar: 'دواء وحده دون تعرض يترك سلوك تجنب دون تغيير طويلاً.' },
      { en: 'Ignoring avoidance allows disability and secondary depression to develop unchecked.', ar: 'تجاهل تجنب يسمح عجزاً واكتئاباً ثانوياً يتطوران دون ضبط علاجي.' },
    ],
  },
  // quiz-NV-L12-006 — Obsessive-Compulsive Disorder: Understanding and Care
  'q-L12-006-01': {
    vignette: { en: 'Unwanted harm images intrude repeatedly despite attempts to dismiss them.', ar: 'تقتحم صور أذى غير مرغوبة مراراً رغم محاولات صرفها ذهنياً.' },
    optionRationales: [
      { en: 'Deliberate plan is chosen and ego-syntonic, unlike intrusive obsession distress.', ar: 'خطة متعمدة مختارة متناسقة ذاتياً بخلاف ضيق وسواس اقتحامي مزعج.' },
      { en: 'Hallucination is perception without stimulus, not an intrusive thought experience.', ar: 'هلوسة إدراك دون منبه لا تجربة فكر اقتحامي متكرر مزعج.' },
      { en: 'Correct — obsession is intrusive unwanted thought causing marked anxiety distress.', ar: 'صحيح — وسواس فكر اقتحامي غير مرغوب يسبب قلقاً وضيقاً ملحوظاً.' },
      { en: 'Compulsion is repetitive behaviour performed in response to obsession anxiety.', ar: 'قهر سلوك متكرر يؤدى استجابة لقلق وسواس اقتحامي مزعج مستمر.' },
    ],
  },
  'q-L12-006-02': {
    vignette: { en: 'Repeated checking of locks follows intrusive doubt about burglary risk.', ar: 'يتبع فحص أقفال متكرر شكاً اقتحامياً حول خطر سرقة منزل.' },
    optionRationales: [
      { en: 'Punishing others is not function; compulsion targets own anxiety relief.', ar: 'معاقبة آخرين ليست وظيفة فقهر يستهدف راحة قلق ذاتي مؤلم.' },
      { en: 'Attention gain misreads distressing rituals patients usually hide with shame.', ar: 'كسب انتباه يسيء قراءة طقوس مؤلمة يخفيها مرضى عادة بخجل.' },
      { en: 'Passing time trivialises time-consuming rituals causing major functional impairment daily.', ar: 'تمضية وقت تصغر طقوساً مستهلكة وقتاً تسبب ضعفاً وظيفياً كبيراً يومياً.' },
      { en: 'Correct — compulsions reduce anxiety or prevent feared event, briefly reinforcing cycle.', ar: 'صحيح — قهر يقلل قلقاً أو يمنع حدثاً مخوفاً معززاً دورة قصيراً.' },
    ],
  },
  'q-L12-006-03': {
    vignette: { en: 'Psychological treatment options are discussed for moderate OCD symptoms severity.', ar: 'تناقش خيارات علاج نفسي لشدة أعراض وسواس قهري متوسطة حالياً.' },
    optionRationales: [
      { en: 'Correct — exposure and response prevention is first-line psychological OCD treatment.', ar: 'صحيح — تعرض ومنع استجابة علاج نفسي خط أول وسواس قهري.' },
      { en: 'Psychoanalysis lacks evidence as first-line treatment for OCD symptom reduction.', ar: 'تحليل نفسي يفتقد دليلاً علاج خط أول خفض أعراض وسواس.' },
      { en: 'Family therapy alone cannot replace exposure-based treatment of core rituals.', ar: 'علاج أسري وحده لا يستبدل علاجاً قائم تعرض لطقوس أساسية.' },
      { en: 'Hypnosis has no first-line evidence base for OCD treatment guidelines.', ar: 'تنويم لا قاعدة دليل خط أول له بإرشادات علاج وسواس.' },
    ],
  },
  'q-L12-006-04': {
    vignette: { en: 'Washing and checking rituals dominate a patient daily routine hours.', ar: 'تهيمن طقوس غسل وفحص روتين مريض يومي ساعات طويلة متكررة.' },
    optionRationales: [
      { en: 'Height fear is specific phobia, not classic OCD theme presentation.', ar: 'خوف ارتفاع رهاب محدد لا عرض موضوع وسواس قهري كلاسيكي.' },
      { en: 'Correct — contamination and checking are classic common OCD themes clinically.', ar: 'صحيح — تلوث وفحص موضوعا وسواس قهري شائعان كلاسيكيان سريرياً معروفان.' },
      { en: 'Public speaking fear belongs social anxiety, not OCD theme classification.', ar: 'خوف تحدث علني ينتمي قلقاً اجتماعياً لا تصنيف موضوع وسواس.' },
      { en: 'Traumatic flashbacks define PTSD re-experiencing, distinct from OCD intrusive obsessions.', ar: 'استرجاعات صادمة تعرف إعادة معايشة صدمة متميزة عن وساوس اقتحامية.' },
    ],
  },
  'q-L12-006-05': {
    vignette: { en: 'Relatives reassure and join rituals to keep household peace daily.', ar: 'يطمئن أقارب وينضمون طقوساً حفظ سلام منزل يومياً باستمرار متكرر.' },
    optionRationales: [
      { en: 'Accommodation maintains disorder rather than curing underlying obsession-compulsion cycle mechanisms.', ar: 'تكييف يحفظ اضطراباً بدل شفاء آليات دورة وسواس قهر كامنة.' },
      { en: 'Effect is powerful: brief relief reinforces rituals and prevents habituation.', ar: 'تأثير قوي فراحة قصيرة تعزز طقوساً وتمنع تعوداً علاجياً تدريجياً.' },
      { en: 'Correct — accommodation reduces distress briefly while maintaining OCD long-term cycle.', ar: 'صحيح — تكييف يقلل ضيقاً قصيراً بينما يحفظ دورة وسواس طويلة.' },
      { en: 'Joining rituals enables them; prevention requires planned response prevention work.', ar: 'انضمام طقوس يمكنها ومنع يتطلب عمل منع استجابة مخططاً علاجياً.' },
    ],
  },
  'q-L12-006-06': {
    vignette: { en: 'Antidepressant treatment for OCD is reviewed after several weeks therapy.', ar: 'يراجع علاج مضاد اكتئاب وسواس قهري بعد أسابيع علاج عدة.' },
    optionRationales: [
      { en: 'OCD typically needs higher, not lower, serotonergic treatment intensity prescribed.', ar: 'وسواس عادة يحتاج شدة علاج سيروتونيني أعلى لا أدنى موصوفة طبياً.' },
      { en: 'One week is far too short judging OCD treatment response.', ar: 'أسبوع واحد قصير جداً حكم استجابة علاج وسواس قهري سريرياً.' },
      { en: 'Monitoring remains essential for adverse effects, activation and suicide risk.', ar: 'مراقبة تبقى أساسية آثار جانبية وتنشيط وخطر انتحار لدى مريض.' },
      { en: 'Correct — OCD needs higher doses and longer trials than depression.', ar: 'صحيح — وسواس يحتاج جرعات أعلى وتجارب أطول من اكتئاب عادة.' },
    ],
  },
  'q-L12-006-07': {
    vignette: { en: 'A lengthy washing ritual delays medication round on the ward.', ar: 'يؤخر طقس غسل طويل جولة دواء على جناح نفسي مزدحم.' },
    optionRationales: [
      { en: 'Correct — do not participate; negotiate delay collaboratively without force or ridicule.', ar: 'صحيح — لا تشارك وتفاوض تأخيراً تعاونياً دون قوة أو سخرية.' },
      { en: 'Joining ritual accommodates OCD and reinforces compulsion cycle further long-term.', ar: 'انضمام طقس يكيف وسواساً ويعزز دورة قهر إضافياً طويلة الأمد.' },
      { en: 'Physical blocking escalates panic and destroys therapeutic trust and safety.', ar: 'حجب جسدي يصعد هلعاً ويدمر ثقة علاجية وسلامة مريض معاً.' },
      { en: 'Ridicule shames patient and breaches professional respect and therapeutic alliance.', ar: 'سخرية تخجل مريضاً وتخرق احتراماً مهنياً وتحالفاً علاجياً لازماً دائماً.' },
    ],
  },
  'q-L12-006-08': {
    vignette: { en: 'Lifelong perfectionism and control traits are described without intrusive obsessions.', ar: 'توصف سمات كمالية وسيطرة مدى حياة دون وساوس اقتحامية مؤلمة.' },
    optionRationales: [
      { en: 'Intrusive thoughts drive OCD, not obsessive-compulsive personality disorder trait pattern.', ar: 'أفكار اقتحامية تقود وسواساً قهرياً لا نمط سمة شخصية وسواسية.' },
      { en: 'Correct — OCPD is stable perfectionism and control pattern, ego-syntonic usually.', ar: 'صحيح — شخصية وسواسية نمط كمالية وسيطرة مستقر متناسق ذاتياً عادة.' },
      { en: 'Ego-dystonic distress characterises OCD obsessions, unlike personality traits felt acceptable.', ar: 'ضيق متنافر ذاتياً يميز وساوس قهري بخلاف سمات شخصية مقبولة.' },
      { en: 'ERP targets OCD rituals, not first-line personality disorder trait treatment.', ar: 'تعرض ومنع استجابة يستهدف طقوس وسواس لا علاج سمة شخصية.' },
    ],
  },
  'q-L12-006-09': {
    vignette: { en: 'Hands are red, cracked and bleeding from compulsive washing rituals.', ar: 'أيدٍ حمراء متشققة نازفة من طقوس غسل قهرية متكررة يومياً.' },
    optionRationales: [
      { en: 'Improved sleep is benefit, not physical complication requiring monitoring intervention.', ar: 'نوم متحسن فائدة لا مضاعفة جسدية تتطلب مراقبة وتدخلاً علاجياً.' },
      { en: 'Exercise weight gain is irrelevant to compulsive washing physical harm.', ar: 'زيادة وزن تمرين غير ذات صلة بضرر غسل قهري جسدي.' },
      { en: 'Correct — repeated washing damages skin barrier causing dermatitis and infection risk.', ar: 'صحيح — غسل متكرر يضر حاجز جلد مسبباً التهاباً وخطر عدوى.' },
      { en: 'Normal appetite is reassuring finding, not complication needing monitoring action.', ar: 'شهية طبيعية نتيجة مطمئنة لا مضاعفة تحتاج إجراء مراقبة سريرية.' },
    ],
  },
  'q-L12-006-10': {
    vignette: { en: 'Door-lock reassurance is requested repeatedly during a night shift round.', ar: 'تطلب طمأنة قفل باب مراراً أثناء جولة مناوبة ليلية هادئة.' },
    optionRationales: [
      { en: 'Confirming each time feeds reassurance compulsion and maintains doubt cycle.', ar: 'تأكيد كل مرة يغذي قهر طمأنة ويحفظ دورة شك وسواسية.' },
      { en: 'Angry refusal shames patient and escalates anxiety without therapeutic plan.', ar: 'رفض غاضب يخجل مريضاً ويصعد قلقاً دون خطة علاجية بديلة.' },
      { en: 'Ignoring patient abandons distress and damages trust needed for ERP.', ar: 'تجاهل مريض يهجر ضيقاً ويضر ثقة لازمة تعرض ومنع استجابة.' },
      { en: 'Correct — acknowledge urge, agree gradual plan instead of repeated reassurance.', ar: 'صحيح — أقر رغبة واتفق خطة متدرجة بدل طمأنة متكررة مغذية.' },
    ],
  },
  'q-L12-006-11': {
    vignette: { en: 'A distressed mother avoids her baby after intrusive harm thoughts.', ar: 'تتجنب أم منزعجة رضيعها بعد أفكار أذى اقتحامية مؤلمة متكررة.' },
    optionRationales: [
      { en: 'Correct — intrusive thoughts are common, not intent; assess risk and bonding.', ar: 'صحيح — أفكار اقتحامية شائعة لا نية وقيم خطراً وارتباطاً أمومياً.' },
      { en: 'Permanent removal punishes ego-dystonic thoughts and traumatises mother and baby.', ar: 'إبعاد دائم يعاقب أفكاراً متنافرة ذاتياً ويصدم أماً ورضيعاً معاً.' },
      { en: 'Confirming dangerousness validates catastrophic misinterpretation driving avoidance and shame spiral.', ar: 'تأكيد خطورة يصدق تفسيراً كارثياً خاطئاً يقود تجنباً ودوامة خجل.' },
      { en: 'Ignoring thoughts misses risk, bonding and perinatal mental health assessment.', ar: 'تجاهل أفكار يفوت خطراً وارتباطاً وتقييم صحة نفسية حول ولادة.' },
    ],
  },
  'q-L12-006-12': {
    vignette: { en: 'Belief strength about contamination varies across OCD clinic patients reviewed.', ar: 'تتفاوت قوة معتقد تلوث عبر مرضى عيادة وسواس قهري مراجعين.' },
    optionRationales: [
      { en: 'Perfect insight is not universal; conviction varies with severity significantly.', ar: 'بصيرة كاملة ليست عالمية فقناعة تتفاوت بشدة بصورة معتبرة سريرياً.' },
      { en: 'Correct — insight varies and can be poor in severe OCD.', ar: 'صحيح — بصيرة تتفاوت وقد تكون ضعيفة بوسواس قهري شديد الحالات.' },
      { en: 'Insight influences engagement, treatment planning and risk assessment decisions clinically.', ar: 'بصيرة تؤثر مشاركة وتخطيط علاج وقرارات تقييم خطر سريرياً مهمة.' },
      { en: 'Poor insight occurs within OCD without automatically meaning psychotic disorder.', ar: 'بصيرة ضعيفة تحدث ضمن وسواس دون معنى اضطراب ذهاني تلقائياً.' },
    ],
  },
  // quiz-NV-L12-007 — Depression: Assessment, Care and Suicide Awareness
  'q-L12-007-01': {
    vignette: { en: 'Low mood, anhedonia and fatigue persist through daily life weeks.', ar: 'يستمر مزاج منخفض وفقد متعة وتعب عبر حياة يومية أسابيع.' },
    optionRationales: [
      { en: 'Two days describes transient sadness, below major depression duration threshold.', ar: 'يومان يصفان حزناً عابراً أدنى عتبة مدة اكتئاب كبير مشخص.' },
      { en: 'Six months is generalised anxiety duration, not major depression threshold.', ar: 'ستة شهور مدة قلق معمم لا عتبة اكتئاب كبير تشخيصية.' },
      { en: 'One year exceeds requirement and would delay needed treatment recognition.', ar: 'سنة واحدة تتجاوز متطلباً وستؤخر تعرف علاج مطلوب مبكراً سريرياً.' },
      { en: 'Correct — major depression requires symptoms persisting at least two weeks.', ar: 'صحيح — اكتئاب كبير يتطلب أعراضاً مستمرة أسبوعين على الأقل متواصلين.' },
    ],
  },
  'q-L12-007-02': {
    vignette: { en: 'Fatigue, weight gain and low mood develop over several months.', ar: 'يتطور تعب وزيادة وزن ومزاج منخفض عبر شهور عدة متتالية.' },
    optionRationales: [
      { en: 'Correct — hypothyroidism mimics depression and must be excluded before diagnosis.', ar: 'صحيح — قصور درقية يحاكي اكتئاباً ويجب استبعاده قبل تشخيص نفسي.' },
      { en: 'Myopia affects vision without causing depressive syndrome or fatigue pattern.', ar: 'قصر نظر يؤثر رؤية دون تسبب متلازمة اكتئابية أو تعب.' },
      { en: 'Eczema itches skin but does not mimic major depressive disorder.', ar: 'إكزيما تحك جلداً لكن لا تحاكي اضطراب اكتئاب كبير مشخص.' },
      { en: 'Sinusitis causes facial pain, not sustained low mood syndrome presentation.', ar: 'التهاب جيوب يسبب ألم وجه لا عرض متلازمة مزاج منخفض.' },
    ],
  },
  'q-L12-007-03': {
    vignette: { en: 'A nurse considers asking directly about thoughts of self-harm.', ar: 'تنظر ممرضة سؤالاً مباشراً حول أفكار إيذاء ذات لدى مريض.' },
    optionRationales: [
      { en: 'Evidence shows direct asking does not plant or increase risk.', ar: 'دليل يظهر سؤالاً مباشراً لا يزرع أو يزيد خطر انتحار.' },
      { en: 'Correct — direct suicide questions are safe and open honest discussion.', ar: 'صحيح — أسئلة انتحار مباشرة آمنة وتفتح نقاشاً صادقاً علاجياً مهماً.' },
      { en: 'No contraindication exists; avoidance misses life-saving risk assessment opportunity entirely.', ar: 'لا مانع موجود وتجنب يفوت فرصة تقييم خطر منقذة حياة.' },
      { en: 'Avoidance signals discomfort and leaves suicidal intent undisclosed and unassessed.', ar: 'تجنب يشير انزعاجاً ويترك نية انتحارية غير مكشوفة وغير مقيمة.' },
    ],
  },
  'q-L12-007-04': {
    vignette: { en: 'Suicide risk formulation weighs risk factors against protective factors present.', ar: 'توازن صياغة خطر انتحار عوامل خطر مقابل عوامل حماية موجودة.' },
    optionRationales: [
      { en: 'Previous attempt is strongest risk factor, never a protective factor.', ar: 'محاولة سابقة أقوى عامل خطر لا عامل حماية أبداً إطلاقاً.' },
      { en: 'Access to means increases lethality and is major risk factor.', ar: 'وصول وسائل يزيد فتكاً وهو عامل خطر رئيسي بتقييم انتحار.' },
      { en: 'Correct — responsibility for children and future plans protect against suicide.', ar: 'صحيح — مسؤولية أطفال وخطط مستقبلية تحمي ضد انتحار لدى مريض.' },
      { en: 'Severe agitation raises impulsive action risk, not protective against suicide.', ar: 'هياج شديد يرفع خطر فعل اندفاعي لا يحمي ضد انتحار.' },
    ],
  },
  'q-L12-007-05': {
    vignette: { en: 'Antidepressant prescribing is planned for a first depressive episode presentation.', ar: 'يخطط وصف مضاد اكتئاب لعرض نوبة اكتئابية أولى لدى مريض.' },
    optionRationales: [
      { en: 'Favourite food does not affect antidepressant safety or bipolar screening.', ar: 'طعام مفضل لا يؤثر سلامة مضاد اكتئاب أو فحص ثنائي.' },
      { en: 'Shoe size is irrelevant to psychiatric prescribing safety assessment entirely.', ar: 'مقاس حذاء غير ذي صلة بتقييم سلامة وصف نفسي كلياً.' },
      { en: 'School grades do not screen manic switch risk before antidepressants.', ar: 'درجات مدرسة لا تفحص خطر تحول هوسي قبل مضادات اكتئاب.' },
      { en: 'Correct — past mania suggests bipolar disorder; antidepressants alone may switch.', ar: 'صحيح — هوس سابق يشير اضطراباً ثنائياً ومضادات وحدها قد تحول.' },
    ],
  },
  'q-L12-007-06': {
    vignette: { en: 'Severe depression with nihilistic delusions stops eating and drinking completely.', ar: 'يوقف اكتئاب شديد بأوهام عدمية أكلاً وشرباً كلياً لدى مريض.' },
    optionRationales: [
      { en: 'Correct — ECT is effective, rapid treatment for severe psychotic depression.', ar: 'صحيح — علاج صدمات فعال سريع لاكتئاب ذهاني شديد مهدد حياة.' },
      { en: 'Counselling alone is insufficient where psychosis and starvation threaten life.', ar: 'إرشاد وحده غير كافٍ حيث ذهان وتجويع يهددان حياة مريض.' },
      { en: 'Benzodiazepines sedate without treating psychotic depression core syndrome itself effectively.', ar: 'بنزوديازيبينات تهدئ دون علاج متلازمة اكتئاب ذهاني أساسية بفعالية كافية.' },
      { en: 'Antibiotics treat bacterial infection, irrelevant to psychotic depression treatment choice.', ar: 'مضادات حيوية تعالج عدوى بكتيرية لا صلة لها باختيار اكتئاب.' },
    ],
  },
  'q-L12-007-07': {
    vignette: { en: 'Early antidepressant weeks are monitored closely on a psychiatric ward.', ar: 'تراقب أسابيع مضاد اكتئاب مبكرة عن قرب بجناح نفسي داخلي.' },
    optionRationales: [
      { en: 'Blindness is not recognised early antidepressant activation risk requiring monitoring.', ar: 'عمى ليس خطر تنشيط مضاد اكتئاب مبكراً معروفاً يتطلب مراقبة.' },
      { en: 'Correct — energy may return before mood, increasing capacity to act.', ar: 'صحيح — طاقة قد تعود قبل مزاج زيادة قدرة فعل انتحاري.' },
      { en: 'Sleep changes vary; activation-mood gap is key suicide monitoring rationale.', ar: 'تغيرات نوم تتفاوت وفجوة تنشيط مزاج منطق مراقبة انتحار أساسي.' },
      { en: 'Blood pressure fall is not main early suicide risk mechanism.', ar: 'انخفاض ضغط دم ليس آلية خطر انتحار مبكر رئيسية سريرياً.' },
    ],
  },
  'q-L12-007-08': {
    vignette: { en: 'A hopeless patient struggles getting out of bed each morning.', ar: 'يكافح مريض يائس نهوضاً من سرير كل صباح بجناح نفسي.' },
    optionRationales: [
      { en: 'Forced cheerfulness invalidates pain and feels dismissive to depressed patient.', ar: 'بهجة قسرية تبطل ألماً وتبدو رافضة لمريض مكتئب متألم بشدة.' },
      { en: 'Promising everything fine is false reassurance nurse cannot guarantee honestly.', ar: 'وعد كل شيء بخير طمأنة زائفة لا تضمنها ممرضة بصدق.' },
      { en: 'Correct — acknowledge pain and set small achievable goals rebuilding agency.', ar: 'صحيح — أقر ألماً وضع أهدافاً صغيرة قابلة إنجاز تعيد وكالة.' },
      { en: 'Ignoring hopelessness misses suicide risk and therapeutic engagement opportunity completely.', ar: 'تجاهل يأس يفوت خطر انتحار وفرصة مشاركة علاجية كلياً تماماً.' },
    ],
  },
  'q-L12-007-09': {
    vignette: { en: 'A written crisis safety plan is co-produced before discharge home.', ar: 'تنتج خطة سلامة أزمة مكتوبة مشتركة قبل خروج لمنزل مريض.' },
    optionRationales: [
      { en: 'Medication alone gives no crisis steps when urges surge suddenly.', ar: 'دواء وحده لا يعطي خطوات أزمة عند اندفاع رغبات فجأة.' },
      { en: 'Promise to be happy is meaningless, coercive and clinically unsafe.', ar: 'وعد سعادة بلا معنى قسري وغير آمن سريرياً لدى مريض.' },
      { en: 'Excluding family removes support and means-restriction help at home environment.', ar: 'استبعاد أسرة يزيل دعماً ومساعدة تقييد وسائل ببيئة منزل مريض.' },
      { en: 'Correct — warning signs, coping steps, contacts and means restriction together.', ar: 'صحيح — علامات تحذير وخطوات تكيف وجهات اتصال وتقييد وسائل معاً.' },
    ],
  },
  'q-L12-007-10': {
    vignette: { en: 'A patient discloses a specific bridge jumping plan for tonight.', ar: 'يكشف مريض خطة قفز جسر محددة لليلة قادمة بجناح نفسي.' },
    optionRationales: [
      { en: 'Correct — stay, ensure safety, escalate urgently and remove means access.', ar: 'صحيح — ابقَ وأمّن سلامة وصعّد عاجلاً وأزل وصول وسائل خطيرة.' },
      { en: 'Secrecy promise prevents life-saving intervention and breaches duty of care.', ar: 'وعد سرية يمنع تدخلاً منقذ حياة ويخرق واجب رعاية مهنياً.' },
      { en: 'Leaving alone gives opportunity acting on plan with lethal means.', ar: 'ترك وحيداً يعطي فرصة فعل خطة بوسائل قاتلة متاحة فوراً.' },
      { en: 'Changing subject abandons imminent risk disclosure without any safety action.', ar: 'تغيير موضوع يهجر كشف خطر وشيك دون أي إجراء سلامة.' },
    ],
  },
  'q-L12-007-11': {
    vignette: { en: 'Energy improves on antidepressant while hopelessness remains severe and unchanged.', ar: 'تتحسن طاقة بمضاد اكتئاب بينما يأس يبقى شديداً دون تغيير.' },
    optionRationales: [
      { en: 'Energy without mood improvement is warning sign, not recovery proof.', ar: 'طاقة دون تحسن مزاج علامة تحذير لا دليل تعافٍ كامل.' },
      { en: 'Correct — raised energy with hopelessness increases suicide risk; review urgently.', ar: 'صحيح — طاقة مرتفعة بيأس تزيد خطر انتحار وراجع عاجلاً سريرياً.' },
      { en: 'Dose conclusions need prescriber review; risk assessment comes first immediately.', ar: 'استنتاجات جرعة تحتاج مراجعة واصف وتقييم خطر يأتي أولاً فوراً.' },
      { en: 'No action ignores classic early-treatment suicide risk window requiring monitoring.', ar: 'غياب إجراء يتجاهل نافذة خطر انتحار علاج مبكر كلاسيكية مراقبة.' },
    ],
  },
  'q-L12-007-12': {
    vignette: { en: 'An older adult complains bitterly about memory with low mood.', ar: 'يشتكي مسن بمرارة حول ذاكرة بمزاج منخفض بعيادة ذاكرة متخصصة.' },
    optionRationales: [
      { en: 'Progressive language loss suggests neurodegenerative dementia rather than depressive pseudodementia.', ar: 'فقد لغة متقدم يشير خرفاً تنكسياً عصبياً بدل خرف اكتئابي كاذب.' },
      { en: 'Getting lost familiar places indicates true cognitive dementia impairment pattern.', ar: 'ضياع أماكن مألوفة يشير ضعفاً إدراكياً خرفياً حقيقياً بنمط متقدم.' },
      { en: 'Correct — memory complaints, low mood and good testing effort suggest depression.', ar: 'صحيح — شكاوى ذاكرة ومزاج منخفض وجهد فحص جيد يشيران اكتئاباً.' },
      { en: 'No awareness deficits is typical dementia, unlike complaining depressed patient.', ar: 'غياب وعي عجز خرف نموذجي بخلاف مريض مكتئب شاكٍ ذاكرته.' },
    ],
  },
};
