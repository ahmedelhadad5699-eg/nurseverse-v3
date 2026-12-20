/**
 * Phase 97 question depth, batch 97 — quiz-NV-L12-008 (Bipolar Disorder: Manic and Depressive Episodes), quiz-NV-L12-009 (Schizophrenia: Understanding Psychosis), quiz-NV-L12-010 (Caring for the Patient Experiencing Hallucinations and Delusions), quiz-NV-L12-011 (Suicide Risk Assessment and Prevention), quiz-NV-L12-012 (Crisis Intervention: Principles and Nursing Actions), quiz-NV-L12-013 (De-escalation Techniques for the Agitated Patient).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH97_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L12-008 — Bipolar Disorder: Manic and Depressive Episodes
  'q-L12-008-01': {
    vignette: { en: 'Elevated mood and boundless energy persist day after day continuously.', ar: 'يستمر مزاج مرتفع وطاقة بلا حدود يوماً بعد يوم متواصلاً.' },
    optionRationales: [
      { en: 'Correct — mania requires elevated mood and energy for at least one week.', ar: 'صحيح — هوس يتطلب مزاجاً وطاقة مرتفعين أسبوعاً على الأقل متواصلاً.' },
      { en: 'One day is too brief meeting full mania diagnostic duration threshold.', ar: 'يوم واحد قصير جداً استيفاء عتبة مدة تشخيص هوس كامل.' },
      { en: 'One month exceeds requirement; one week already establishes mania duration.', ar: 'شهر واحد يتجاوز متطلباً وأسبوع واحد يؤسس مدة هوس كاملة.' },
      { en: 'Six months is schizophrenia or anxiety duration, not mania threshold.', ar: 'ستة شهور مدة فصام أو قلق لا عتبة هوس تشخيصية.' },
    ],
  },
  'q-L12-008-02': {
    vignette: { en: 'A patient feels rested after barely sleeping several nights running.', ar: 'يشعر مريض راحة بعد نوم بالكاد ليالٍ عدة متتالية متصلة.' },
    optionRationales: [
      { en: 'Hypersomnia belongs depressive episodes, opposite of manic reduced sleep need.', ar: 'فرط نوم ينتمي نوبات اكتئابية عكس حاجة نوم هوسية منخفضة.' },
      { en: 'Correct — decreased need for sleep without fatigue hallmarks mania characteristically.', ar: 'صحيح — حاجة نوم منخفضة دون تعب تميز هوساً مميزاً سريرياً.' },
      { en: 'Anhedonia is depressive loss of pleasure, not manic elevated energy.', ar: 'فقد متعة فقد اكتئابي لذة لا طاقة هوسية مرتفعة نشطة.' },
      { en: 'Psychomotor retardation slows depression; mania shows pressured increased activity instead.', ar: 'تأخر حركي نفسي يبطئ اكتئاباً وهوس يظهر نشاطاً مضغوطاً متزايداً بدلاً.' },
    ],
  },
  'q-L12-008-03': {
    vignette: { en: 'Mildly elevated mood improves productivity without damaging work or relationships.', ar: 'يحسن مزاج مرتفع خفيف إنتاجية دون إضرار عمل أو علاقات.' },
    optionRationales: [
      { en: 'Year-long duration is not hypomania criterion; episodes last days typically.', ar: 'مدة سنة ليست معيار هوس خفيف فنوبات تدوم أياماً عادة.' },
      { en: 'Admission indicates mania severity, by definition beyond hypomania functional limits.', ar: 'دخول يشير شدة هوس بتعريفه وراء حدود هوس خفيف وظيفية.' },
      { en: 'Correct — hypomania causes no marked impairment and no psychotic features.', ar: 'صحيح — هوس خفيف لا يسبب ضعفاً ملحوظاً ولا سمات ذهانية.' },
      { en: 'Elevated or irritable mood is present in hypomania by definition.', ar: 'مزاج مرتفع أو متهيج موجود بهوس خفيف بتعريفه التشخيصي الأساسي.' },
    ],
  },
  'q-L12-008-04': {
    vignette: { en: 'Suicide risk is formulated across bipolar mood phases over time.', ar: 'تصاغ خطورة انتحار عبر أطوار مزاج ثنائي قطب عبر وقت.' },
    optionRationales: [
      { en: 'Mania carries risk, but depressive and mixed phases exceed it.', ar: 'هوس يحمل خطراً لكن أطوار اكتئابية ومختلطة تتجاوزه خطورة انتحارية.' },
      { en: 'Remission is lowest risk period with stable mood and functioning.', ar: 'هدأة فترة خطر أدنى بمزاج مستقر وأداء وظيفي طبيعي مستمر.' },
      { en: 'Hypomania alone is lower risk than depressive or mixed states.', ar: 'هوس خفيف وحده خطر أدنى من حالات اكتئابية أو مختلطة.' },
      { en: 'Correct — depressive and mixed phases carry highest suicide risk overall.', ar: 'صحيح — أطوار اكتئابية ومختلطة تحمل أعلى خطر انتحار إجمالاً سريرياً.' },
    ],
  },
  'q-L12-008-05': {
    vignette: { en: 'Regular blood monitoring is arranged for a patient taking lithium.', ar: 'يرتب مراقبة دم منتظمة لمريض يأخذ ليثيوم علاجاً مثبت مزاج.' },
    optionRationales: [
      { en: 'Correct — lithium levels, thyroid and renal function need regular monitoring.', ar: 'صحيح — مستويات ليثيوم ووظيفة درقية وكلوية تحتاج مراقبة منتظمة دورية.' },
      { en: 'Weight alone misses narrow therapeutic range and organ toxicity risks.', ar: 'وزن وحده يفوت مدى علاجياً ضيقاً ومخاطر سمية أعضاء خطيرة.' },
      { en: 'Blood pressure alone cannot detect lithium accumulation or thyroid change.', ar: 'ضغط دم وحده لا يكشف تراكم ليثيوم أو تغير درقية.' },
      { en: 'No monitoring risks undetected toxicity, renal and thyroid harm developing.', ar: 'غياب مراقبة يخاطر بسمية غير مكشوفة وضرر كلوي درقي متطور.' },
    ],
  },
  'q-L12-008-06': {
    vignette: { en: 'Coarse tremor and vomiting develop during lithium treatment at home.', ar: 'يتطور رعاش خشن وقيء أثناء علاج ليثيوم بمنزل مريض ثنائي.' },
    optionRationales: [
      { en: 'Hair growth is unrelated sign; toxicity affects gut, brain, kidneys.', ar: 'نمو شعر علامة غير مرتبطة فسمية تؤثر أمعاء ودماغاً وكلى.' },
      { en: 'Correct — tremor, vomiting, diarrhoea and confusion signal lithium toxicity urgently.', ar: 'صحيح — رعاش وقيء وإسهال وتشوش تشير سمية ليثيوم عاجلة خطيرة.' },
      { en: 'Weight loss alone is non-specific and misses classic toxicity cluster.', ar: 'فقد وزن وحده غير محدد ويفوت عنقود سمية كلاسيكياً معروفاً.' },
      { en: 'Improved sleep suggests stability, opposite of toxic confusion and agitation.', ar: 'نوم متحسن يشير استقراراً عكس تشوش سمي وهياج عصبي خطير.' },
    ],
  },
  'q-L12-008-07': {
    vignette: { en: 'Mood stabiliser choices are reviewed with a woman planning pregnancy.', ar: 'تراجع خيارات مثبت مزاج مع امرأة تخطط حملاً قريباً مستقبلاً.' },
    optionRationales: [
      { en: 'Renal failure is lithium concern, not main valproate pregnancy issue.', ar: 'فشل كلوي قلق ليثيوم لا قضية حمل فالبروات رئيسية طبية.' },
      { en: 'Hearing loss is not valproate fetal risk driving avoidance prescribing.', ar: 'فقد سمع ليس خطر فالبروات جنينياً يقود تجنب وصفه طبياً.' },
      { en: 'Correct — valproate teratogenicity causes major congenital malformations and neurodevelopmental harm.', ar: 'صحيح — مسخية فالبروات تسبب تشوهات خلقية كبيرة وضرر نمو عصبي.' },
      { en: 'Anaemia is not principal reason avoiding valproate in childbearing women.', ar: 'فقر دم ليس سبباً رئيسياً تجنب فالبروات نساء سن إنجاب.' },
    ],
  },
  'q-L12-008-08': {
    vignette: { en: 'An acutely manic patient paces, talks loudly and spends recklessly.', ar: 'يذرع مريض هوسي حاد ويتكلم بصوت عالٍ وينفق بتهور.' },
    optionRationales: [
      { en: 'Joining excitement escalates arousal and undermines calm ward structure needed.', ar: 'انضمام إثارة يصعد استثارة ويقوض بنية جناح هادئة مطلوبة علاجياً.' },
      { en: 'Arguing delusions increases confrontation without changing fixed manic beliefs held.', ar: 'جدال أوهام يزيد مواجهة دون تغيير معتقدات هوسية ثابتة راسخة.' },
      { en: 'Unlimited spending causes financial harm mania impairs judgement to prevent.', ar: 'إنفاق بلا حدود يسبب ضرراً مالياً يضعف هوس حكماً منعه.' },
      { en: 'Correct — reduce stimulation and set calm, consistent behavioural limits protectively.', ar: 'صحيح — قلل تحفيزاً وضع حدود سلوك هادئة متسقة حماية لمريض.' },
    ],
  },
  'q-L12-008-09': {
    vignette: { en: 'Bipolar depression treatment is planned with the psychiatry team together.', ar: 'يخطط علاج اكتئاب ثنائي مع فريق طب نفسي معاً سريرياً.' },
    optionRationales: [
      { en: 'Correct — antidepressant alone can trigger mania or rapid cycling destabilisation.', ar: 'صحيح — مضاد اكتئاب وحده قد يحفز هوساً أو دورات سريعة مزعزعة.' },
      { en: 'Antidepressants affect mood circuits powerfully, hence switch risk in bipolar.', ar: 'مضادات اكتئاب تؤثر دوائر مزاج بقوة لذا خطر تحول بثنائي.' },
      { en: 'Infection is not mechanism of antidepressant risk in bipolar disorder.', ar: 'عدوى ليست آلية خطر مضاد اكتئاب باضطراب ثنائي قطب مشخص.' },
      { en: 'Glucose lowering is not relevant bipolar antidepressant safety concern here.', ar: 'خفض غلوكوز ليس قلق سلامة مضاد اكتئاب ثنائي ذا صلة.' },
    ],
  },
  'q-L12-008-10': {
    vignette: { en: 'Sleepless, dehydrated manic patient has barely eaten for days now.', ar: 'مريض هوسي أرق مجفف بالكاد أكل منذ أيام حتى الآن.' },
    optionRationales: [
      { en: 'Long feelings discussion exhausts further and delays physiological safety needs.', ar: 'نقاش مشاعر طويل يرهق إضافياً ويؤخر احتياجات سلامة فيزيولوجية عاجلة.' },
      { en: 'Correct — safety, hydration and sleep with reduced stimulation come first.', ar: 'صحيح — سلامة وإماهة ونوم بتحفيز منخفض تأتي أولاً عاجلاً علاجياً.' },
      { en: 'Group therapy overstimulates acute mania and risks conflict with peers.', ar: 'علاج جماعي يفرط تحفيز هوس حاد ويخاطر بنزاع أقران جماعي.' },
      { en: 'Discharge endangers exhausted, judgement-impaired patient without sleep or hydration restored.', ar: 'خروج يعرض مريضاً مرهقاً ضعيف حكم خطراً دون نوم أو إماهة.' },
    ],
  },
  'q-L12-008-11': {
    vignette: { en: 'Vomiting and coarse tremor appear in a lithium-treated patient today.', ar: 'يظهر قيء ورعاش خشن بمريض معالج ليثيوم اليوم بجناح نفسي.' },
    optionRationales: [
      { en: 'Next dose worsens accumulation in probable lithium toxicity emergency presentation.', ar: 'جرعة تالية تفاقم تراكماً بعرض طارئ سمية ليثيوم محتملة خطيرة.' },
      { en: 'Fluids alone delay level checking and medical escalation toxicity requires.', ar: 'سوائل وحدها تؤخر فحص مستوى وتصعيداً طبياً تتطلبه سمية خطيرة.' },
      { en: 'Correct — withhold dose, check lithium level and escalate medically urgently.', ar: 'صحيح — احجب جرعة وافحص مستوى ليثيوم وصعّد طبياً عاجلاً فوراً.' },
      { en: 'Reassurance misses toxicity that can cause renal and neurological damage.', ar: 'طمأنة تفوت سمية قد تسبب ضرراً كلوياً وعصبياً دائماً خطيراً.' },
    ],
  },
  'q-L12-008-12': {
    vignette: { en: 'Relapse prevention plan is agreed during stable bipolar follow-up appointment.', ar: 'تتفق خطة منع انتكاس أثناء موعد متابعة ثنائي مستقر دورياً.' },
    optionRationales: [
      { en: 'Stopping medication when well is leading cause of bipolar relapse.', ar: 'إيقاف دواء عند عافية سبب رائد انتكاس ثنائي قطب متكرر.' },
      { en: 'Stimulants destabilise mood, sleep and precipitate manic relapse episodes dangerously.', ar: 'منبهات تزعزع مزاجاً ونوماً وترسب نوبات انتكاس هوسية خطيرة جداً.' },
      { en: 'Avoiding follow-up removes early warning detection and medication monitoring safety.', ar: 'تجنب متابعة يزيل كشف تحذير مبكر وسلامة مراقبة دواء منتظمة.' },
      { en: 'Correct — protect sleep and recognise early warning signs of relapse.', ar: 'صحيح — احمِ نوماً وتعرف علامات تحذير مبكرة انتكاس مزاجي قادم.' },
    ],
  },
  // quiz-NV-L12-009 — Schizophrenia: Understanding Psychosis
  'q-L12-009-01': {
    vignette: { en: 'Symptoms are classified during a schizophrenia teaching session for nurses.', ar: 'تصنف أعراض أثناء جلسة تعليم فصام لممرضات صحة نفسية مجتمعية.' },
    optionRationales: [
      { en: 'Avolition is negative symptom, loss of motivation and goal-directed activity.', ar: 'فقد إرادة عرض سلبي فقد دافع ونشاط موجه هدف يومي.' },
      { en: 'Correct — hallucinations are positive symptoms, added perceptual experiences beyond normal.', ar: 'صحيح — هلوسات أعراض إيجابية تجارب إدراكية مضافة وراء طبيعي معتاد.' },
      { en: 'Flat affect is negative symptom of reduced emotional expression range.', ar: 'وجدان مسطح عرض سلبي تعبير عاطفي منخفض المدى والتنوع ملاحظاً.' },
      { en: 'Alogia is negative symptom of poverty of speech content amount.', ar: 'فقر كلام عرض سلبي فقر محتوى كلام وكميته بمقابلة سريرية.' },
    ],
  },
  'q-L12-009-02': {
    vignette: { en: 'Diagnostic duration is checked for a young adult with psychosis.', ar: 'تفصح مدة تشخيصية لبالغ شاب بذهان حديث بعيادة نفسية متخصصة.' },
    optionRationales: [
      { en: 'One week suggests brief psychotic disorder, not schizophrenia chronicity requirement.', ar: 'أسبوع واحد يشير اضطراباً ذهانياً قصيراً لا متطلب إزمان فصام.' },
      { en: 'Two days is far below any schizophrenia diagnostic duration threshold.', ar: 'يومان أدنى كثيراً من أي عتبة مدة تشخيص فصام معتمدة.' },
      { en: 'Correct — schizophrenia requires six months symptoms including active phase month.', ar: 'صحيح — فصام يتطلب ستة شهور أعراض تشمل شهر طور نشط.' },
      { en: 'One year exceeds requirement and delays diagnosis and treatment access.', ar: 'سنة واحدة تتجاوز متطلباً وتؤخر تشخيصاً ووصول علاج مبكراً مفيداً.' },
    ],
  },
  'q-L12-009-03': {
    vignette: { en: 'First-episode psychosis assessment includes physical and substance history screening carefully.', ar: 'يشمل تقييم ذهان نوبة أولى فحص تاريخ جسدي ومواد بعناية.' },
    optionRationales: [
      { en: 'Myopia cannot cause psychotic symptoms requiring exclusion before schizophrenia diagnosis.', ar: 'قصر نظر لا يسبب أعراضاً ذهانية تتطلب استبعاداً قبل تشخيص.' },
      { en: 'Eczema is skin condition unrelated to psychosis differential diagnosis workup.', ar: 'إكزيما حالة جلد لا صلة لها بعمل تشخيص ذهان تفريقي.' },
      { en: 'Dental caries causes pain, not hallucinations or delusional psychosis presentation.', ar: 'تسوس أسنان يسبب ألماً لا هلوسات أو عرض ذهان وهمي.' },
      { en: 'Correct — substance use and organic causes mimic psychosis; exclude first.', ar: 'صحيح — تعاطي مواد وأسباب عضوية تحاكي ذهاناً واستبعدها أولاً دائماً.' },
    ],
  },
  'q-L12-009-04': {
    vignette: { en: 'Long-term functioning is reviewed years after schizophrenia diagnosis was made.', ar: 'يراجع أداء طويل أمد سنوات بعد تشخيص فصام أجري سابقاً.' },
    optionRationales: [
      { en: 'Correct — negative and cognitive symptoms drive most long-term disability burden.', ar: 'صحيح — أعراض سلبية وإدراكية تقود معظم عبء عجز طويل أمد.' },
      { en: 'Hallucinations respond better medication and cause less enduring functional disability.', ar: 'هلوسات تستجيب دواء أفضل وتسبب عجزاً وظيفياً دائماً أقل نسبياً.' },
      { en: 'Delusions alone explain less disability than negative cognitive symptom burden.', ar: 'أوهام وحدها تفسر عجزاً أقل من عبء أعراض سلبية إدراكية.' },
      { en: 'Disability is substantial, driven chiefly negative and cognitive symptom persistence.', ar: 'عجز معتبر يقوده أساساً استمرار أعراض سلبية وإدراكية طويلة أمد.' },
    ],
  },
  'q-L12-009-05': {
    vignette: { en: 'Fever and muscle rigidity develop after antipsychotic treatment started recently.', ar: 'تتطور حمى وتيبس عضلي بعد بدء علاج مضاد ذهان حديثاً.' },
    optionRationales: [
      { en: 'Rash and itching suggest allergy, not neuroleptic malignant syndrome emergency.', ar: 'طفح وحكة يشيران حساسية لا طارئ متلازمة خبيثة مضادات ذهان.' },
      { en: 'Correct — fever, rigidity, confusion and autonomic instability define NMS emergency.', ar: 'صحيح — حمى وتيبس وتشوش وعدم استقرار ذاتي تعرف طارئ متلازمة.' },
      { en: 'Hair loss is unrelated adverse effect, not malignant syndrome presentation.', ar: 'فقد شعر أثر جانبي غير مرتبط لا عرض متلازمة خبيثة.' },
      { en: 'Improved mood contradicts life-threatening rigidity, fever and confusion syndrome picture.', ar: 'مزاج متحسن يناقض صورة متلازمة تيبس وحمى وتشوش مهددة حياة.' },
    ],
  },
  'q-L12-009-06': {
    vignette: { en: 'Metabolic monitoring is scheduled for atypical antipsychotic treatment follow-up clinic.', ar: 'تجدول مراقبة استقلابية لعيادة متابعة علاج مضاد ذهان غير نمطي.' },
    optionRationales: [
      { en: 'Temperature alone misses weight gain, diabetes and lipid metabolic risks.', ar: 'حرارة وحدها تفوت زيادة وزن وسكري ومخاطر دهون استقلابية خطيرة.' },
      { en: 'Vision alone ignores cardiometabolic harm atypical antipsychotics commonly cause patients.', ar: 'رؤية وحدها تتجاهل ضرراً قلبياً استقلابياً تسببه مضادات غير نمطية شائعاً.' },
      { en: 'Correct — monitor weight, waist, glucose and lipids for metabolic syndrome.', ar: 'صحيح — راقب وزناً وخصراً وغلوكوزاً ودهوناً لمتلازمة استقلابية محتملة دورياً.' },
      { en: 'No monitoring allows preventable diabetes and cardiovascular disease developing silently.', ar: 'غياب مراقبة يسمح سكرياً ومرض قلب وعائي قابل منع يتطوران.' },
    ],
  },
  'q-L12-009-07': {
    vignette: { en: 'Clozapine clinic blood tests are explained to a treatment-resistant patient.', ar: 'تشرح فحوصات دم عيادة كلوزابين لمريض مقاوم علاج سابق متكرر.' },
    optionRationales: [
      { en: 'Eye tests do not detect agranulocytosis, clozapine most dangerous haematological risk.', ar: 'فحوصات عين لا تكشف ندرة محببات خطر كلوزابين دموياً أخطر.' },
      { en: 'Hearing tests cannot monitor neutrophil count or infection risk developing.', ar: 'فحوصات سمع لا تراقب عدد عدلات أو خطر عدوى متطوراً.' },
      { en: 'Dental checks are general health, not clozapine safety monitoring requirement.', ar: 'فحوصات أسنان صحة عامة لا متطلب مراقبة سلامة كلوزابين إلزامي.' },
      { en: 'Correct — regular full blood counts detect agranulocytosis before fatal infection.', ar: 'صحيح — تعدادات دم كاملة منتظمة تكشف ندرة محببات قبل عدوى.' },
    ],
  },
  'q-L12-009-08': {
    vignette: { en: 'A frightened patient insists staff are plotting against him tonight.', ar: 'يصر مريض خائف طاقماً يتآمر ضده الليلة بجناح نفسي داخلي.' },
    optionRationales: [
      { en: 'Correct — acknowledge fear feeling without confirming or arguing delusional content.', ar: 'صحيح — أقر شعور خوف دون تأكيد أو جدال محتوى وهمي.' },
      { en: 'Agreeing colludes delusion and reinforces persecutory belief system further strongly.', ar: 'موافقة تتواطأ وهماً وتعزز نظام معتقد اضطهادي إضافياً بقوة علاجياً.' },
      { en: 'Loud proof attempts escalate confrontation; delusions resist logical argument characteristically.', ar: 'محاولات إثبات صاخبة تصعد مواجهة فأوهام تقاوم جدالاً منطقياً مميزاً.' },
      { en: 'Ignoring abandons distressed patient and misses risk assessment opportunity entirely.', ar: 'تجاهل يهجر مريضاً منزعجاً ويفوت فرصة تقييم خطر كلياً تماماً.' },
    ],
  },
  'q-L12-009-09': {
    vignette: { en: 'Family sessions aim reducing relapse after a psychotic episode recovery.', ar: 'تهدف جلسات أسرة خفض انتكاس بعد تعافي نوبة ذهانية حادة.' },
    optionRationales: [
      { en: 'High expressed emotion criticism increases relapse risk in schizophrenia significantly.', ar: 'نقد انفعال معبر عالٍ يزيد خطر انتكاس فصام بصورة معتبرة.' },
      { en: 'Correct — information, low criticism and warmth reduce relapse rates effectively.', ar: 'صحيح — معلومات ونقد منخفض ودفء تخفض معدلات انتكاس بفعالية علاجية.' },
      { en: 'Frequent arguments raise stress and expressed emotion, precipitating psychotic relapse.', ar: 'جدالات متكررة ترفع ضغطاً وانفعالاً معبراً مرسبة انتكاساً ذهانياً حاداً.' },
      { en: 'Excluding family loses support, early warning recognition and adherence help.', ar: 'استبعاد أسرة يفقد دعماً وتعرف تحذير مبكر ومساعدة التزام علاجي.' },
    ],
  },
  'q-L12-009-10': {
    vignette: { en: 'Voices command a patient to attack his brother at home.', ar: 'تأمر أصوات مريضاً مهاجمة أخيه بمنزل أسرته الليلة القادمة خطيراً.' },
    optionRationales: [
      { en: 'Documentation alone leaves imminent violence risk completely unaddressed and unsafe.', ar: 'توثيق وحده يترك خطر عنف وشيك دون معالجة وغير آمن.' },
      { en: 'Reassuring and leaving abandons patient with command hallucinations targeting brother.', ar: 'طمأنة ومغادرة تهجر مريضاً بهلوسات آمرة تستهدف أخاه بعنف وشيك.' },
      { en: 'Correct — assess risk, ensure safety and escalate immediately for protection.', ar: 'صحيح — قيم خطراً وأمّن سلامة وصعّد فوراً لحماية كل معنيين.' },
      { en: 'Telling ignore voices underestimates command power and patient distress level.', ar: 'قول تجاهل أصوات يقلل قوة أمر ومستوى ضيق مريض حقيقي.' },
    ],
  },
  'q-L12-009-11': {
    vignette: { en: 'First-episode psychosis presents agitated and disorganised in emergency department.', ar: 'يعرض ذهان نوبة أولى مهيجاً وغير منظم بقسم طوارئ مستشفى.' },
    optionRationales: [
      { en: 'Crowding questions overwhelms disorganised thinking and escalates agitation further rapidly.', ar: 'ازدحام أسئلة يرهق تفكيراً غير منظم ويصعد هياجاً إضافياً بسرعة.' },
      { en: 'Loud busy corridor adds stimulation worsening paranoia and disorganisation symptoms.', ar: 'ممر صاخب مزدحم يضيف تحفيزاً يفاقم ارتياباً وأعراض عدم تنظيم.' },
      { en: 'Immediate restraint is last resort after de-escalation attempts fail safely.', ar: 'تقييد فوري ملاذ أخير بعد فشل محاولات تهدئة بأمان كافٍ.' },
      { en: 'Correct — short sentences, quiet low-stimulus area reduce overload and agitation.', ar: 'صحيح — جمل قصيرة ومنطقة هادئة منخفضة تحفيز تقلل حملاً وهياجاً.' },
    ],
  },
  'q-L12-009-12': {
    vignette: { en: 'Antipsychotic benefits and limits are discussed at medication education session.', ar: 'تناقش فوائد مضادات ذهان وحدودها بجلسة تعليم دواء لمرضى فصام.' },
    optionRationales: [
      { en: 'Correct — antipsychotics control positive symptoms without curing schizophrenia underlying disorder.', ar: 'صحيح — مضادات ذهان تضبط أعراضاً إيجابية دون شفاء اضطراب فصام.' },
      { en: 'Cure claim is false; relapse follows discontinuation in most patients.', ar: 'ادعاء شفاء خاطئ فانتكاس يتبع إيقافاً لدى معظم مرضى فصام.' },
      { en: 'Full antipsychotic effect takes weeks, not within an hour generally.', ar: 'تأثير مضاد ذهان كامل يستغرق أسابيع لا خلال ساعة عموماً.' },
      { en: 'Stopping when well precipitates relapse; maintenance treatment prevents recurrence episodes.', ar: 'إيقاف عند عافية يرسب انتكاساً وعلاج صيانة يمنع نوبات تكرار.' },
    ],
  },
  // quiz-NV-L12-010 — Caring for the Patient Experiencing Hallucinations and Delusions
  'q-L12-010-01': {
    vignette: { en: 'A patient hears commenting voices in an empty quiet room.', ar: 'يسمع مريض أصواتاً معلقة بغرفة فارغة هادئة بجناح نفسي داخلي.' },
    optionRationales: [
      { en: 'False fixed belief defines delusion, a thought content disorder instead.', ar: 'معتقد خاطئ ثابت يعرف وهماً اضطراب محتوى فكر بدل هلوسة.' },
      { en: 'Memory error distorts recall, not present sensory perception without stimulus.', ar: 'خطأ ذاكرة يشوه استدعاء لا إدراكاً حسياً حاضراً دون منبه.' },
      { en: 'Correct — hallucination is sensory perception without any external stimulus present.', ar: 'صحيح — هلوسة إدراك حسي دون أي منبه خارجي موجود إطلاقاً.' },
      { en: 'Speech disorder affects expression, not perception of unreal sensory experiences.', ar: 'اضطراب كلام يؤثر تعبيراً لا إدراك تجارب حسية غير حقيقية.' },
    ],
  },
  'q-L12-010-02': {
    vignette: { en: 'Voice-hearing is described by most patients in psychosis clinic review.', ar: 'يوصف سماع أصوات من معظم مرضى بمراجعة عيادة ذهان متخصصة.' },
    optionRationales: [
      { en: 'Olfactory hallucinations are uncommon and suggest neurological causes needing investigation.', ar: 'هلوسات شمية غير شائعة وتشير أسباباً عصبية تحتاج تحقيقاً طبياً.' },
      { en: 'Gustatory hallucinations are rare in psychosis compared with auditory type.', ar: 'هلوسات ذوقية نادرة بذهان مقارنة بنوع سمعي شائع جداً سريرياً.' },
      { en: 'Tactile hallucinations occur but far less commonly than hearing voices.', ar: 'هلوسات لمسية تحدث لكن أقل شيوعاً كثيراً من سماع أصوات.' },
      { en: 'Correct — auditory hallucinations are most common hallucination type in psychosis.', ar: 'صحيح — هلوسات سمعية أشيع نوع هلوسة بذهان سريرياً معروفاً عموماً.' },
    ],
  },
  'q-L12-010-03': {
    vignette: { en: 'A belief persists despite clear contradictory evidence presented repeatedly kindly.', ar: 'يستمر معتقد رغم دليل مناقض واضح مقدم مراراً بلطف علاجي.' },
    optionRationales: [
      { en: 'Correct — delusion is fixed false belief not shared by culture.', ar: 'صحيح — وهم معتقد خاطئ ثابت لا تشاركه ثقافة مريض المحيطة.' },
      { en: 'Brief confusion describes delirium fluctuation, not fixed belief system pathology.', ar: 'تشوش قصير يصف تقلب هذيان لا مرض نظام معتقد ثابت.' },
      { en: 'Sleep problem may accompany psychosis but does not define delusion.', ar: 'مشكلة نوم قد ترافق ذهاناً لكن لا تعرف وهماً معتقدياً.' },
      { en: 'Physical symptom is bodily complaint, not fixed false belief content.', ar: 'عرض جسدي شكوى بدنية لا محتوى معتقد خاطئ ثابت راسخ.' },
    ],
  },
  'q-L12-010-04': {
    vignette: { en: 'Voice content is assessed for immediate safety risk every shift.', ar: 'يقيم محتوى أصوات لخطر سلامة فوري كل مناوبة تمريض نفسية.' },
    optionRationales: [
      { en: 'Friendly voices distress less and rarely command harmful action directly.', ar: 'أصوات ودودة تضيق أقل ونادراً تأمر فعلاً مؤذياً مباشرة خطيراً.' },
      { en: 'Correct — command hallucinations instructing harm carry highest immediate safety risk.', ar: 'صحيح — هلوسات آمرة أذى تحمل أعلى خطر سلامة فوري سريرياً.' },
      { en: 'Musical hallucinations are usually non-threatening perceptual experiences without commands given.', ar: 'هلوسات موسيقية عادة تجارب إدراكية غير مهددة دون أوامر معطاة.' },
      { en: 'Whispers may distress but lack explicit harmful instruction content risk.', ar: 'همسات قد تضيق لكن تفتقد محتوى تعليمات مؤذية صريحة خطيرة.' },
    ],
  },
  'q-L12-010-05': {
    vignette: { en: 'Distressing voices interrupt conversation during a ward activity group session.', ar: 'تقاطع أصوات مؤلمة محادثة أثناء جلسة نشاط جماعي بجناح نفسي.' },
    optionRationales: [
      { en: 'Arguing voices false confronts reality patient experiences as completely real.', ar: 'جدال أصوات خاطئة يواجه واقعاً يختبره مريض حقيقياً كلياً تماماً.' },
      { en: 'Agreeing hearing them colludes hallucination and reinforces psychotic experience belief.', ar: 'موافقة سماعها تتواطأ هلوسة وتعزز معتقد تجربة ذهانية لدى مريض.' },
      { en: 'Correct — acknowledge fear and redirect gently toward activity and coping.', ar: 'صحيح — أقر خوفاً ووجه بلطف نحو نشاط وتكيف آمن علاجي.' },
      { en: 'Silencing discussion prevents risk assessment of voice content and commands.', ar: 'إسكات نقاش يمنع تقييم خطر محتوى أصوات وأوامرها المؤذية المحتملة.' },
    ],
  },
  'q-L12-010-06': {
    vignette: { en: 'Burning smell is reported repeatedly with no source found anywhere.', ar: 'تبلغ رائحة احتراق مراراً دون مصدر موجود بأي مكان محيط.' },
    optionRationales: [
      { en: 'No action misses possible temporal lobe or medical pathology underlying.', ar: 'غياب إجراء يفوت مرض فص صدغي أو طبي كامن محتملاً.' },
      { en: 'Increasing antipsychotic assumes psychiatric cause before medical assessment completed properly.', ar: 'زيادة مضاد ذهان تفترض سبباً نفسياً قبل اكتمال تقييم طبي.' },
      { en: 'Isolation punishes symptom and delays neurological investigation and support needed.', ar: 'عزل يعاقب عرضاً ويؤخر تحقيقاً عصبياً ودعماً مطلوباً لمريض متألم.' },
      { en: 'Correct — olfactory hallucinations prompt neurological and medical cause assessment promptly.', ar: 'صحيح — هلوسات شمية تحث تقييم سبب عصبي وطبي فوراً سريرياً.' },
    ],
  },
  'q-L12-010-07': {
    vignette: { en: 'Ward environment is adjusted for a patient troubled by hallucinations.', ar: 'تعدل بيئة جناح لمريض متضايق هلوسات متكررة مؤلمة نهاراً وليلاً.' },
    optionRationales: [
      { en: 'Correct — calm, well-lit predictable environment reduces misinterpretation and hallucination distress.', ar: 'صحيح — بيئة هادئة مضيئة متوقعة تقلل سوء تفسير وضيق هلوسة.' },
      { en: 'Dark noisy settings create shadows and stimuli worsening hallucinatory experiences.', ar: 'بيئات مظلمة صاخبة تخلق ظلالاً ومنبهات تفاقم تجارب هلوسية مؤلمة.' },
      { en: 'Crowded changing environments overstimulate and increase paranoia and voice distress.', ar: 'بيئات مزدحمة متغيرة تفرط تحفيزاً وتزيد ارتياباً وضيق أصوات مسموعة.' },
      { en: 'Unstaffed areas remove support, observation and safety for hallucinating patient.', ar: 'مناطق دون طاقم تزيل دعماً وملاحظة وسلامة مريض مهلوس متألم.' },
    ],
  },
  'q-L12-010-08': {
    vignette: { en: 'Voice-hearing episode is documented after a distressing night shift event.', ar: 'يوثق حدث سماع أصوات بعد حدث مناوبة ليلية مؤلم نفسياً.' },
    optionRationales: [
      { en: 'Occurrence alone lacks content, risk and response detail team needs.', ar: 'حدوث وحده يفتقد محتوى وخطراً وتفصيل استجابة يحتاجه فريق معالج.' },
      { en: 'Correct — document exact words, frequency and response given each episode.', ar: 'صحيح — وثق كلمات دقيقة وتكراراً واستجابة معطاة كل نوبة هلوسة.' },
      { en: 'Personal opinion is subjective judgement, not objective clinical record evidence.', ar: 'رأي شخصي حكم ذاتي لا دليل سجل سريري موضوعي موثق.' },
      { en: 'No documentation hides risk pattern and prevents trend review completely.', ar: 'غياب توثيق يخفي نمط خطر ويمنع مراجعة اتجاه كلياً سريرياً.' },
    ],
  },
  'q-L12-010-09': {
    vignette: { en: 'Meals are refused because patient believes food is poisoned deliberately.', ar: 'ترفض وجبات لأن مريضاً يعتقد طعاماً مسموماً عمداً من طاقم.' },
    optionRationales: [
      { en: 'Forcing eating traumatises, breaches trust and risks aspiration or violence.', ar: 'إجبار أكل يصدم ويخرق ثقة ويخاطر بشفط أو عنف مقاوم.' },
      { en: 'Agreeing poisoned colludes delusion and reinforces food refusal further strongly.', ar: 'موافقة تسميم تتواطأ وهماً وتعزز رفض طعام إضافياً بقوة علاجياً.' },
      { en: 'Correct — acknowledge fear, offer sealed food or tasting together practically.', ar: 'صحيح — أقر خوفاً واعرض طعاماً مختوماً أو تذوقاً معاً عملياً.' },
      { en: 'Ignoring refusal risks malnutrition, dehydration and missed delusion severity assessment.', ar: 'تجاهل رفض يخاطر بسوء تغذية وجفاف وتفويت تقييم شدة وهم.' },
    ],
  },
  'q-L12-010-10': {
    vignette: { en: 'Voices instruct self-harm and patient appears frightened and agitated.', ar: 'تأمر أصوات إيذاء ذات ويبدو مريض خائفاً ومهيجاً بوضوح شديد.' },
    optionRationales: [
      { en: 'Leaving to rest gives opportunity acting on command hallucinations alone.', ar: 'ترك راحة يعطي فرصة فعل هلوسات آمرة وحيداً دون مراقبة.' },
      { en: 'Dismissing voices and leaving abandons imminent self-harm risk unassessed completely.', ar: 'رفض أصوات ومغادرة يهجر خطر إيذاء ذات وشيكاً دون تقييم.' },
      { en: 'Promise not to act is unreliable no-harm contract without safety.', ar: 'وعد عدم فعل عقد عدم أذى غير موثوق دون سلامة.' },
      { en: 'Correct — stay, assess intent and means, escalate, increase observation immediately.', ar: 'صحيح — ابقَ وقيم نية ووسائل وصعّد وزد ملاحظة فوراً الآن.' },
    ],
  },
  'q-L12-010-11': {
    vignette: { en: 'Medication is refused because patient believes tablets are poison deliberately.', ar: 'يرفض دواء لأن مريضاً يعتقد أقراصاً سماً عمداً من طاقم.' },
    optionRationales: [
      { en: 'Correct — explore concern, offer information and involve patient in decisions.', ar: 'صحيح — استكشف قلقاً واعرض معلومات وأشرك مريضاً بقرارات علاجه المشتركة.' },
      { en: 'Covert medication without discussion breaches trust and consent principles generally.', ar: 'دواء سري دون نقاش يخرق ثقة ومبادئ موافقة عموماً مهنياً.' },
      { en: 'Threats coerce, escalate paranoia and destroy therapeutic alliance needed adherence.', ar: 'تهديدات تقسر وتصعد ارتياباً وتدمر تحالفاً علاجياً لازماً التزاماً دوائياً.' },
      { en: 'Discharge abandons untreated psychosis and associated risk without care plan.', ar: 'خروج يهجر ذهاناً غير معالج وخطراً مرتبطاً دون خطة رعاية.' },
    ],
  },
  'q-L12-010-12': {
    vignette: { en: 'A nurse responds to a patient frightened by hearing voices.', ar: 'تستجيب ممرضة لمريض خائف سماع أصوات بجناح نفسي هادئ اليوم.' },
    optionRationales: [
      { en: 'Claiming hear voices colludes hallucination and reinforces psychotic reality belief.', ar: 'ادعاء سماع أصوات يتواطأ هلوسة ويعزز معتقد واقع ذهاني راسخاً.' },
      { en: 'Correct — anchor reality kindly while validating fear patient clearly feels.', ar: 'صحيح — رسخ واقعاً بلطف بينما تصدق خوفاً يشعر به مريض.' },
      { en: 'Imagining everything dismisses real distress and invalidates patient lived experience.', ar: 'تخيل كل شيء يرفض ضيقاً حقيقياً ويبطل تجربة مريض معيشة.' },
      { en: 'Stop being silly shames patient and destroys trust and disclosure.', ar: 'توقف سخافة يخجل مريضاً ويدمر ثقة وكشفاً علاجياً آمناً مستقبلاً.' },
    ],
  },
  // quiz-NV-L12-011 — Suicide Risk Assessment and Prevention
  'q-L12-011-01': {
    vignette: { en: 'Risk history is reviewed at a suicide prevention teaching session.', ar: 'يراجع تاريخ خطر بجلسة تعليم منع انتحار لممرضات صحة نفسية.' },
    optionRationales: [
      { en: 'Young age raises population risk less than previous attempt history.', ar: 'عمر شاب يرفع خطر سكان أقل من تاريخ محاولة سابقة.' },
      { en: 'Female sex has more attempts but fewer deaths; predictor weaker.', ar: 'جنس أنثى محاولات أكثر لكن وفيات أقل ومتنبئ أضعف سريرياً.' },
      { en: 'High income is not established strongest suicide predictor in assessment.', ar: 'دخل عالٍ ليس أقوى متنبئ انتحار مثبتاً بتقييم خطر سريري.' },
      { en: 'Correct — previous suicide attempt is strongest single predictor of suicide.', ar: 'صحيح — محاولة انتحار سابقة أقوى متنبئ منفرد بانتحار مستقبلي لاحق.' },
    ],
  },
  'q-L12-011-02': {
    vignette: { en: 'Modifiable factors are targeted in a discharge safety plan discussion.', ar: 'تستهدف عوامل قابلة تعديل بنقاش خطة سلامة خروج مريض منتحر.' },
    optionRationales: [
      { en: 'Correct — access to means can be restricted, reducing impulsive deaths.', ar: 'صحيح — وصول وسائل يمكن تقييده خفض وفيات اندفاعية منتحرة خطيرة.' },
      { en: 'Family history is fixed background risk, impossible to modify directly.', ar: 'تاريخ أسري خطر خلفي ثابت مستحيل تعديله مباشرة بأي تدخل.' },
      { en: 'Sex is demographic characteristic, not modifiable intervention target in planning.', ar: 'جنس سمة ديموغرافية لا هدف تدخل قابل تعديل بتخطيط سلامة.' },
      { en: 'Past attempt history cannot change, though future risk is manageable.', ar: 'تاريخ محاولة سابقة لا يتغير رغم خطر مستقبلي قابل تدبير.' },
    ],
  },
  'q-L12-011-03': {
    vignette: { en: 'Behaviour changes are noted by family before a clinic appointment.', ar: 'تلاحظ تغيرات سلوك من أسرة قبل موعد عيادة نفسية دوري.' },
    optionRationales: [
      { en: 'Daily work attendance suggests functioning and routine, not farewell preparation.', ar: 'حضور عمل يومي يشير أداء وروتيناً لا تحضير وداع انتحاري.' },
      { en: 'Correct — giving possessions away and saying goodbye signals suicide preparation.', ar: 'صحيح — إعطاء ممتلكات وقول وداع يشير تحضير انتحار وشيك خطير.' },
      { en: 'Eating well is protective routine sign, not suicide warning behaviour.', ar: 'أكل جيد علامة روتين حماية لا سلوك تحذير انتحار معروف.' },
      { en: 'Adequate sleep supports stability rather than signalling imminent suicide preparation.', ar: 'نوم كافٍ يدعم استقراراً بدل إشارة تحضير انتحار وشيك خطير.' },
    ],
  },
  'q-L12-011-04': {
    vignette: { en: 'Written safety plan is co-produced with a suicidal patient collaboratively.', ar: 'تنتج خطة سلامة مكتوبة مشتركة مع مريض منتحر تعاونياً علاجياً.' },
    optionRationales: [
      { en: 'Phone number alone gives no coping steps or means restriction.', ar: 'رقم هاتف وحده لا يعطي خطوات تكيف أو تقييد وسائل.' },
      { en: 'Promise never again is unsupported no-harm contract, not safety plan.', ar: 'وعد أبداً عقد عدم أذى غير مدعوم لا خطة سلامة.' },
      { en: 'Correct — warning signs, coping, contacts and means restriction belong together.', ar: 'صحيح — علامات تحذير وتكيف وجهات وتقييد وسائل تنتمي معاً بخطة.' },
      { en: 'Excluding family removes support and home means-restriction help during crisis.', ar: 'استبعاد أسرة يزيل دعماً ومساعدة تقييد وسائل منزل أثناء أزمة.' },
    ],
  },
  'q-L12-011-05': {
    vignette: { en: 'Prevention priorities are debated after a serious suicide attempt admission.', ar: 'تناقش أولويات منع بعد دخول محاولة انتحار خطيرة لمستشفى نفسي.' },
    optionRationales: [
      { en: 'No-harm contracts lack evidence and give false reassurance to staff.', ar: 'عقود عدم أذى تفتقد دليلاً وتعطي طمأنة زائفة لطاقم معالج.' },
      { en: 'Extra sedation may disinhibit or oversedate without removing lethal access.', ar: 'تهدئة إضافية قد تزيل تثبيطاً أو تفرط دون إزالة وصول قاتل.' },
      { en: 'Frequent moves disrupt observation, continuity and therapeutic trust during crisis.', ar: 'نقلات متكررة تعطل ملاحظة واستمرارية وثقة علاجية أثناء أزمة انتحارية.' },
      { en: 'Correct — means restriction is most effective single suicide prevention intervention.', ar: 'صحيح — تقييد وسائل أكثر تدخل منع انتحار منفرد فعالية مثبتة.' },
    ],
  },
  'q-L12-011-06': {
    vignette: { en: 'A trainee suggests asking patient sign a no-harm contract.', ar: 'يقترح متدرب سؤال مريض توقيع عقد عدم أذى بجناح نفسي.' },
    optionRationales: [
      { en: 'Correct — no-harm contracts lack evidence and should not be used.', ar: 'صحيح — عقود عدم أذى تفتقد دليلاً وينبغي عدم استخدامها علاجياً.' },
      { en: 'No mandate exists; safety planning replaced contracts in modern practice.', ar: 'لا تفويض موجود فتخطيط سلامة استبدل عقوداً بممارسة حديثة معتمدة.' },
      { en: 'Contracts are not legally binding protection against suicide or liability.', ar: 'عقود ليست حماية ملزمة قانونياً ضد انتحار أو مسؤولية مهنية.' },
      { en: 'Safety plans are preferred, collaborative and evidence-informed crisis tools instead.', ar: 'خطط سلامة مفضلة أدوات أزمة تعاونية مستنيرة دليلاً بدل عقود.' },
    ],
  },
  'q-L12-011-07': {
    vignette: { en: 'Observation level is set after a recent serious suicide attempt.', ar: 'يحدد مستوى ملاحظة بعد محاولة انتحار خطيرة حديثة بمستشفى نفسي.' },
    optionRationales: [
      { en: 'Calm presentation alone does not justify intensive one-to-one observation level.', ar: 'عرض هادئ وحده لا يبرر مستوى ملاحظة فردية مكثفة مستمرة.' },
      { en: 'Correct — high risk with plan or recent attempt needs one-to-one.', ar: 'صحيح — خطر عالٍ بخطة أو محاولة حديثة يحتاج ملاحظة فردية.' },
      { en: 'Patient request informs care but observation follows assessed risk level.', ar: 'طلب مريض يفيد رعاية لكن ملاحظة تتبع مستوى خطر مقيم.' },
      { en: 'Never is false; imminent risk sometimes requires constant close observation.', ar: 'أبداً خاطئ فخطر وشيك أحياناً يتطلب ملاحظة وثيقة مستمرة آمنة.' },
    ],
  },
  'q-L12-011-08': {
    vignette: { en: 'Post-discharge follow-up timing is planned after a suicide attempt admission.', ar: 'يخطط توقيت متابعة بعد خروج بعد دخول محاولة انتحار خطيرة.' },
    optionRationales: [
      { en: 'Two years later risk persists but peak is much earlier.', ar: 'سنتان لاحقاً خطر يستمر لكن ذروة أبكر كثيراً بعد خروج.' },
      { en: 'Admission observation protects; discharge transition removes structure and increases risk.', ar: 'ملاحظة دخول تحمي وانتقال خروج يزيل بنية ويزيد خطر انتحار.' },
      { en: 'Correct — weeks after discharge carry highest suicide risk after attempt.', ar: 'صحيح — أسابيع بعد خروج تحمل أعلى خطر انتحار بعد محاولة.' },
      { en: 'Before attempt is past; prevention focuses post-attempt discharge transition period.', ar: 'قبل محاولة ماضٍ ومنع يركز فترة انتقال خروج بعد محاولة.' },
    ],
  },
  'q-L12-011-09': {
    vignette: { en: 'Repeated suicide jokes are heard during a ward group activity.', ar: 'تسمع نكات انتحار متكررة أثناء نشاط جماعي بجناح نفسي داخلي.' },
    optionRationales: [
      { en: 'Ignoring humour may miss disguised request for help and risk.', ar: 'تجاهل فكاهة قد يفوت طلب مساعدة متنكراً وخطراً انتحارياً حقيقياً.' },
      { en: 'Laughing along minimises disclosure and discourages honest risk conversation afterwards.', ar: 'ضحك معاً يصغر كشفاً ويثبط محادثة خطر صادقة بعد ذلك.' },
      { en: 'Discharge without assessment abandons possible suicidal intent completely unexamined clinically.', ar: 'خروج دون تقييم يهجر نية انتحارية محتملة دون فحص سريري.' },
      { en: 'Correct — ask directly about suicidal thoughts, intent, plan and means.', ar: 'صحيح — اسأل مباشرة أفكاراً انتحارية ونية وخطة ووسائل متاحة فوراً.' },
    ],
  },
  'q-L12-011-10': {
    vignette: { en: 'Overdose plan disclosure leads to urgent psychiatric ward admission today.', ar: 'يؤدي كشف خطة جرعة زائدة دخول جناح نفسي عاجل اليوم.' },
    optionRationales: [
      { en: 'Correct — remove medicine access and keep under close observation first.', ar: 'صحيح — أزل وصول دواء وأبقِ ملاحظة وثيقة أولاً عاجلاً آمناً.' },
      { en: 'Leave gives access means and opportunity acting on overdose plan.', ar: 'إجازة تعطي وصول وسائل وفرصة فعل خطة جرعة زائدة قاتلة.' },
      { en: 'Childhood exploration waits until immediate safety and means restriction secured.', ar: 'استكشاف طفولة ينتظر حتى سلامة فورية وتقييد وسائل مؤمنين كلياً.' },
      { en: 'Group therapy cannot substitute observation and means removal in crisis.', ar: 'علاج جماعي لا يستبدل ملاحظة وإزالة وسائل بأزمة انتحارية حادة.' },
    ],
  },
  'q-L12-011-11': {
    vignette: { en: 'Sudden calm follows days of agitation and hopeless tearful distress.', ar: 'يتبع هدوء مفاجئ أيام هياج وضيق يائس دامع بجناح نفسي.' },
    optionRationales: [
      { en: 'Reducing observation may remove protection exactly when decision to act.', ar: 'خفض ملاحظة قد يزيل حماية تماماً عند قرار فعل انتحاري.' },
      { en: 'Correct — increase observation and reassess risk; sudden calm may signal decision.', ar: 'صحيح — زد ملاحظة وأعد تقييم خطر فهدوء مفاجئ قد يشير قراراً.' },
      { en: 'Assuming recovery without reassessment misses concealed suicidal resolve warning sign.', ar: 'افتراض تعافٍ دون إعادة تقييم يفوت علامة عزم انتحاري مخفي.' },
      { en: 'Discharge planning before risk reassessment endangers patient during vulnerable transition.', ar: 'تخطيط خروج قبل إعادة تقييم خطر يعرض مريضاً انتقالاً هشاً خطراً.' },
    ],
  },
  'q-L12-011-12': {
    vignette: { en: 'Discharge arrangements are finalised after a suicide attempt hospital admission.', ar: 'تنهى ترتيبات خروج بعد دخول مستشفى محاولة انتحار خطيرة حديثة.' },
    optionRationales: [
      { en: 'Leaflet alone provides no follow-up, support or means restriction protection.', ar: 'منشور وحده لا يوفر متابعة أو دعماً أو حماية تقييد وسائل.' },
      { en: 'No follow-up abandons highest-risk post-discharge weeks without safety net contact.', ar: 'غياب متابعة يهجر أسابيع بعد خروج أعلى خطر دون تواصل.' },
      { en: 'Correct — follow-up within days and safe place to stay protect.', ar: 'صحيح — متابعة خلال أيام ومكان إقامة آمن يحميان مريضاً منتحراً.' },
      { en: 'Removing contact details isolates patient and blocks crisis help access.', ar: 'إزالة تفاصيل اتصال تعزل مريضاً وتمنع وصول مساعدة أزمة عاجلة.' },
    ],
  },
  // quiz-NV-L12-012 — Crisis Intervention: Principles and Nursing Actions
  'q-L12-012-01': {
    vignette: { en: 'Usual coping collapses after sudden bereavement and financial shock together.', ar: 'ينهار تكيف معتاد بعد حداد مفاجئ وصدمة مالية معاً بشدة.' },
    optionRationales: [
      { en: 'Correct — crisis occurs when usual coping fails and resources insufficient.', ar: 'صحيح — أزمة تحدث عندما تكيف معتاد يفشل وموارد غير كافية.' },
      { en: 'Psychosis may occur some crises but is not defining feature.', ar: 'ذهان قد يحدث بعض أزمات لكن ليس سمة معرفة لها.' },
      { en: 'Help is needed precisely because coping resources are overwhelmed currently.', ar: 'مساعدة مطلوبة تحديداً لأن موارد تكيف مرهقة حالياً بأزمة حادة.' },
      { en: 'Crisis is time-limited weeks, not symptoms lasting years by definition.', ar: 'أزمة محدودة زمنياً أسابيع لا أعراض تدوم سنوات بتعريفها الأساسي.' },
    ],
  },
  'q-L12-012-02': {
    vignette: { en: 'Acute crisis support is planned with a short-term follow-up schedule.', ar: 'يخطط دعم أزمة حادة بجدول متابعة قصير أمد منظم مناسب.' },
    optionRationales: [
      { en: 'Two years describes chronic difficulty, not time-limited crisis resolution course.', ar: 'سنتان تصفان صعوبة مزمنة لا مسار حل أزمة محدود زمنياً.' },
      { en: 'Correct — crisis usually resolves within four to six weeks timeframe.', ar: 'صحيح — أزمة عادة تحل خلال أربعة لستة أسابيع إطاراً زمنياً.' },
      { en: 'One day is too brief for crisis equilibrium restoration process.', ar: 'يوم واحد قصير جداً عملية استعادة توازن أزمة نفسية حادة.' },
      { en: 'Ten years contradicts crisis definition as acute time-limited disequilibrium state.', ar: 'عشر سنوات تناقض تعريف أزمة حالة اختلال حادة محدودة زمنياً.' },
    ],
  },
  'q-L12-012-03': {
    vignette: { en: 'Grief crisis follows sudden death of a close family member.', ar: 'تتبع أزمة حزن وفاة مفاجئة فرد أسرة مقرب جداً للمريض.' },
    optionRationales: [
      { en: 'Developmental crises accompany life stages like adolescence, retirement or parenthood.', ar: 'أزمات نمائية ترافق مراحل حياة كمراهقة وتقاعد أو أبوة جديدة.' },
      { en: 'Adventitious crises are disasters or crimes affecting whole communities suddenly.', ar: 'أزمات عارضة كوارث أو جرائم تؤثر مجتمعات كاملة فجأة بشدة.' },
      { en: 'Correct — bereavement is situational crisis triggered by external loss event.', ar: 'صحيح — حداد أزمة موقفية محفزة حدث فقد خارجي مفاجئ مؤلم.' },
      { en: 'Chronic describes duration, not bereavement crisis type classification used clinically.', ar: 'مزمن يصف مدة لا تصنيف نوع أزمة حداد مستخدم سريرياً.' },
    ],
  },
  'q-L12-012-04': {
    vignette: { en: 'Crisis triage assessment begins in an emergency mental health unit.', ar: 'يبدأ تقييم فرز أزمة بوحدة صحة نفسية طارئة مزدحمة ليلاً.' },
    optionRationales: [
      { en: 'Diagnosis alone misses immediate affect, behaviour and cognition crisis presentation.', ar: 'تشخيص وحده يفوت عرض أزمة عاطفة وسلوك وإدراك فوري حاضر.' },
      { en: 'Medication review alone cannot guide crisis safety and coping intervention.', ar: 'مراجعة دواء وحدها لا توجه سلامة أزمة وتدخل تكيف عاجل.' },
      { en: 'Family history is background, not current crisis state assessment domains.', ar: 'تاريخ أسري خلفية لا مجالات تقييم حالة أزمة حالية حادة.' },
      { en: 'Correct — crisis assessment covers affect, behaviour and cognition together holistically.', ar: 'صحيح — تقييم أزمة يغطي عاطفة وسلوكاً وإدراكاً معاً شمولياً كاملاً.' },
    ],
  },
  'q-L12-012-05': {
    vignette: { en: 'Same event overwhelms one person while another copes adequately well.', ar: 'يرهق حدث نفسه شخصاً بينما آخر يتكيف بصورة كافية جيدة.' },
    optionRationales: [
      { en: 'Correct — crisis defined by person perception and meaning of event.', ar: 'صحيح — أزمة تعرف بإدراك شخص ومعنى حدث لديه ذاتياً.' },
      { en: 'Event size alone predicts poorly; appraisal and resources determine crisis.', ar: 'حجم حدث وحده يتنبأ ضعيفاً فتقييم وموارد تحدد أزمة فعلية.' },
      { en: 'Diagnosis does not define crisis; people without diagnosis experience crises.', ar: 'تشخيص لا يعرف أزمة فأشخاص دون تشخيص يختبرون أزمات حادة.' },
      { en: 'Ward policy organises response, never defines patient crisis experience itself.', ar: 'سياسة جناح تنظم استجابة ولا تعرف تجربة أزمة مريض بذاتها.' },
    ],
  },
  'q-L12-012-06': {
    vignette: { en: 'A distressed person arrives hungry, unsafe and without shelter tonight.', ar: 'يصل شخص منزعج جائعاً غير آمن ودون مأوى الليلة القادمة.' },
    optionRationales: [
      { en: 'Long-term psychotherapy waits until immediate safety and basics are secured.', ar: 'علاج نفسي طويل ينتظر حتى سلامة فورية وأساسيات مؤمنة كلياً.' },
      { en: 'Correct — meet immediate safety and basic needs before deeper work.', ar: 'صحيح — لبِّ سلامة فورية واحتياجات أساسية قبل عمل أعمق علاجي.' },
      { en: 'Diagnosis explanation does not feed, shelter or protect person tonight.', ar: 'شرح تشخيص لا يطعم أو يؤوي أو يحمي شخصاً الليلة.' },
      { en: 'Discharge planning is premature before safety, food and shelter addressed.', ar: 'تخطيط خروج مبكر قبل معالجة سلامة وطعام ومأوى أساسية عاجلة.' },
    ],
  },
  'q-L12-012-07': {
    vignette: { en: 'A nurse responds to a tearful person in acute crisis.', ar: 'تستجيب ممرضة لشخص دامع بأزمة حادة بقسم طوارئ نفسي.' },
    optionRationales: [
      { en: 'Active listening validates distress and supports person own processing safely.', ar: 'إصغاء نشط يصدق ضيقاً ويدعم معالجة شخص ذاتية بأمان علاجي.' },
      { en: 'Naming feelings helps person recognise and regulate overwhelming emotional state.', ar: 'تسمية مشاعر تساعد شخصاً تعرف وتنظيم حالة عاطفية مرهقة حادة.' },
      { en: 'Correct — avoid false reassurance and quick solutions that block processing.', ar: 'صحيح — تجنب طمأنة زائفة وحلولاً سريعة تمنع معالجة شخصية عميقة.' },
      { en: 'Agreeing one next step restores agency without overwhelming crisis capacity.', ar: 'اتفاق خطوة تالية واحدة يعيد وكالة دون إرهاق قدرة أزمة.' },
    ],
  },
  'q-L12-012-08': {
    vignette: { en: 'Crisis support aims returning person to independent daily functioning again.', ar: 'يهدف دعم أزمة إعادة شخص أداء يومي مستقل مجدداً بأمان.' },
    optionRationales: [
      { en: 'Permanent takeover creates dependence opposite crisis intervention empowerment goal entirely.', ar: 'استيلاء دائم يخلق اعتماداً عكس هدف تمكين تدخل أزمة كلياً.' },
      { en: 'Lifelong care contradicts time-limited crisis intervention restoring own coping capacity.', ar: 'رعاية مدى حياة تناقض تدخل أزمة محدوداً يعيد قدرة تكيف.' },
      { en: 'Family contact often supports coping; avoiding it removes protective resources.', ar: 'تواصل أسري غالباً يدعم تكيفاً وتجنبه يزيل موارد حماية مهمة.' },
      { en: 'Correct — goal is restoring person own coping ability and equilibrium.', ar: 'صحيح — هدف استعادة قدرة شخص تكيف ذاتية وتوازنه النفسي الاجتماعي.' },
    ],
  },
  'q-L12-012-09': {
    vignette: { en: 'Emergency crisis visit ends with a follow-up contact plan agreed.', ar: 'تنتهي زيارة أزمة طارئة بخطة تواصل متابعة متفق عليها مشتركة.' },
    optionRationales: [
      { en: 'Correct — contact within forty-eight hours improves crisis outcomes and safety.', ar: 'صحيح — تواصل خلال ثمانٍ وأربعين ساعة يحسن نتائج أزمة وسلامة.' },
      { en: 'Year later abandons vulnerable crisis period needing early structured follow-up.', ar: 'سنة لاحقاً تهجر فترة أزمة هشة تحتاج متابعة منظمة مبكرة.' },
      { en: 'No contact risks deterioration undetected after emergency crisis presentation visit.', ar: 'غياب تواصل يخاطر بتدهور غير مكشوف بعد عرض أزمة طارئة.' },
      { en: 'Leaflet alone cannot assess safety, coping or escalating crisis risk.', ar: 'منشور وحده لا يقيم سلامة أو تكيفاً أو خطر أزمة.' },
    ],
  },
  'q-L12-012-10': {
    vignette: { en: 'Assault survivor shakes, unable speaking, in emergency department cubicle tonight.', ar: 'ترتجف ناجية اعتداء عاجزة كلاماً بمقصورة قسم طوارئ الليلة القادمة.' },
    optionRationales: [
      { en: 'Demanding full history retraumatises and overwhelms acute stress response capacity.', ar: 'طلب تاريخ كامل يعيد صدمة ويرهق قدرة استجابة ضغط حاد.' },
      { en: 'Correct — ensure safety, stay calm and let her set pace.', ar: 'صحيح — أمّن سلامة وابقَ هادئاً ودعها تحدد وتيرة كلامها بنفسها.' },
      { en: 'Leaving alone abandons traumatised survivor without safety or support presence.', ar: 'ترك وحيدة يهجر ناجية مصدومة دون سلامة أو حضور داعم.' },
      { en: 'Calm down dismisses terror and commands emotion she cannot control.', ar: 'اهدئي يرفض رعباً ويأمر عاطفة لا تستطيع ضبطها حالياً أبداً.' },
    ],
  },
  'q-L12-012-11': {
    vignette: { en: 'Job loss leaves a father unable feeding his children tonight.', ar: 'يترك فقد عمل أباً عاجزاً إطعام أطفاله الليلة بمنزل أسرته.' },
    optionRationales: [
      { en: 'Childhood exploration ignores immediate hunger and shelter crisis needs tonight.', ar: 'استكشاف طفولة يتجاهل جوعاً فورياً واحتياجات مأوى أزمة الليلة القادمة.' },
      { en: 'Cognitive therapy cannot precede food and shelter basic needs met.', ar: 'علاج معرفي لا يسبق طعاماً ومأوى احتياجات أساسية ملبيات أولاً.' },
      { en: 'Correct — address food and shelter immediately with social work support.', ar: 'صحيح — عالج طعاماً ومأوى فوراً بدعم خدمة اجتماعية عملية مناسبة.' },
      { en: 'Relax advice dismisses real material crisis threatening children wellbeing tonight.', ar: 'نصيحة استرخاء ترفض أزمة مادية حقيقية تهدد رفاه أطفال الليلة.' },
    ],
  },
  'q-L12-012-12': {
    vignette: { en: 'Critical ward incident leaves nursing team distressed and shaken afterwards.', ar: 'يترك حدث جناح حرج فريق تمريض منزعجاً ومهتزاً بعد ذلك.' },
    optionRationales: [
      { en: 'Blame destroys psychological safety and prevents learning from critical incident.', ar: 'لوم يدمر سلامة نفسية ويمنع تعلماً من حدث حرج مؤلم.' },
      { en: 'Ignoring event leaves trauma, burnout and moral injury unaddressed team-wide.', ar: 'تجاهل حدث يترك صدمة وإنهاكاً وإصابة أخلاقية دون معالجة فريقية.' },
      { en: 'Cancelling leave punishes staff and worsens exhaustion after critical incident.', ar: 'إلغاء إجازة يعاقب طاقماً ويفاقم إنهاكاً بعد حدث حرج صادم.' },
      { en: 'Correct — arrange team debriefing and support after critical incident promptly.', ar: 'صحيح — رتب استخلاص فريق ودعماً بعد حدث حرج فوراً مناسباً.' },
    ],
  },
  // quiz-NV-L12-013 — De-escalation Techniques for the Agitated Patient
  'q-L12-013-01': {
    vignette: { en: 'Sudden agitation develops in a previously settled ward patient today.', ar: 'يتطور هياج مفاجئ بمريض جناح مستقر سابقاً اليوم دون مقدمات واضحة.' },
    optionRationales: [
      { en: 'Immediate restraint skips cause assessment and risks injury and trauma.', ar: 'تقييد فوري يتخطى تقييم سبب ويخاطر بإصابة وصدمة نفسية لاحقة.' },
      { en: 'Correct — seek and treat underlying cause like pain, hypoxia, hypoglycaemia.', ar: 'صحيح — ابحث وعالج سبباً كامناً كألم ونقص أكسجة وسكر منخفض.' },
      { en: 'Isolation without assessment may miss medical emergency driving agitation behaviour.', ar: 'عزل دون تقييم قد يفوت طارئاً طبياً يقود سلوك هياج.' },
      { en: 'Sedation without assessment masks cause and risks respiratory depression harm.', ar: 'تهدئة دون تقييم تخفي سبباً وتخاطر بضرر تثبيط تنفس خطير.' },
    ],
  },
  'q-L12-013-02': {
    vignette: { en: 'Ward staff watch for early escalation signs during evening shift.', ar: 'يراقب طاقم جناح علامات تصعيد مبكرة أثناء مناوبة مسائية مزدحمة.' },
    optionRationales: [
      { en: 'Sleeping quietly indicates settled state, not rising arousal or escalation.', ar: 'نوم هادئ يشير حالة مستقرة لا استثارة متصاعدة أو تصعيداً.' },
      { en: 'Reading book is calm engaged activity without motor restlessness signs.', ar: 'قراءة كتاب نشاط هادئ مشارك دون علامات أرق حركي متصاعد.' },
      { en: 'Correct — pacing and clenched fists signal rising arousal and escalation.', ar: 'صحيح — ذرع وقبضات مشدودة تشير استثارة متصاعدة وتصعيداً وشيكاً محتملاً.' },
      { en: 'Eating lunch is routine calm behaviour, not early escalation sign.', ar: 'أكل غداء سلوك هادئ روتيني لا علامة تصعيد مبكر معروفة.' },
    ],
  },
  'q-L12-013-03': {
    vignette: { en: 'A nurse approaches an agitated patient in a quiet area.', ar: 'تقترب ممرضة مريضاً مهيجاً بمنطقة هادئة بجناح نفسي داخلي آمن.' },
    optionRationales: [
      { en: 'Standing over patient threatens and emphasises power imbalance escalating arousal.', ar: 'وقوف فوق مريض يهدد ويبرز اختلال قوة مصعداً استثارة عصبية.' },
      { en: 'Quick loud speech overwhelms processing and raises perceived threat level.', ar: 'كلام سريع صاخب يرهق معالجة ويرفع مستوى تهديد مدركاً بشدة.' },
      { en: 'Several staff close crowds patient and increases fear and defensiveness.', ar: 'طاقم عدة قريب يزدحم مريضاً ويزيد خوفاً ودفاعية عدوانية محتملة.' },
      { en: 'Correct — calm low voice and visible hands signal non-threatening intent.', ar: 'صحيح — صوت منخفض هادئ وأيدٍ مرئية يشيران قصداً غير مهدد.' },
    ],
  },
  'q-L12-013-04': {
    vignette: { en: 'Seat choice is offered to a pacing agitated ward patient.', ar: 'يعرض اختيار مقعد لمريض جناح مهيج يذرع ذهاباً وإياباً باستمرار.' },
    optionRationales: [
      { en: 'Correct — offering choice restores sense of control reducing escalation drive.', ar: 'صحيح — عرض اختيار يعيد إحساس سيطرة خافضاً دافع تصعيد عدواني.' },
      { en: 'Pain distraction is not mechanism; autonomy counteracts helplessness driving agitation.', ar: 'إلهاء ألم ليس آلية فاستقلالية تقاوم عجزاً يقود هياجاً متصاعداً.' },
      { en: 'Obedience testing is coercive framing opposite therapeutic de-escalation choice offering.', ar: 'فحص طاعة تأطير قسري عكس عرض اختيار تهدئة علاجية محترمة.' },
      { en: 'Choice saves time preventing escalation, restraint and injury later on.', ar: 'اختيار يوفر وقتاً منع تصعيد وتقييد وإصابة لاحقاً بجناح نفسي.' },
    ],
  },
  'q-L12-013-05': {
    vignette: { en: 'Several staff gather around a shouting patient in corridor area.', ar: 'يتجمع طاقم عدة حول مريض صارخ بمنطقة ممر جناح نفسي.' },
    optionRationales: [
      { en: 'One calm speaker reduces stimulation and gives clear consistent communication.', ar: 'متحدث هادئ واحد يقلل تحفيزاً ويعطي تواصلاً واضحاً متسقاً آمناً.' },
      { en: 'Correct — crowding and arguing raise threat and provoke defensive aggression.', ar: 'صحيح — ازدحام وجدال يرفعان تهديداً ويستفزان عدواناً دفاعياً من مريض.' },
      { en: 'Offering choices restores control and de-escalates rather than escalating situation.', ar: 'عرض خيارات يعيد سيطرة ويهدئ بدل تصعيد موقف مهيج خطير.' },
      { en: 'Giving space lowers perceived threat and allows arousal settling gradually.', ar: 'إعطاء مساحة يخفض تهديداً مدركاً ويسمح استثارة تهدأ تدريجياً بأمان.' },
    ],
  },
  'q-L12-013-06': {
    vignette: { en: 'Restrictive practice policy is reviewed after a ward restraint episode.', ar: 'تراجع سياسة ممارسة مقيدة بعد نوبة تقييد جناح نفسي حديثة.' },
    optionRationales: [
      { en: 'Punishment restraint is abusive, illegal and destroys therapeutic trust completely.', ar: 'تقييد عقاب مسيء غير قانوني ويدمر ثقة علاجية كلياً تماماً.' },
      { en: 'Routine night restraint violates least-restrictive principle and patient rights daily.', ar: 'تقييد ليل روتيني يخرق مبدأ أقل تقييد وحقوق مريض يومياً.' },
      { en: 'Correct — restraint is least restrictive option, shortest time, last resort.', ar: 'صحيح — تقييد خيار أقل تقييداً أقصر وقت ملاذ أخير فقط.' },
      { en: 'Undocumented restraint hides harm, prevents review and breaches governance requirements.', ar: 'تقييد غير موثق يخفي ضرراً ويمنع مراجعة ويخرق متطلبات حوكمة.' },
    ],
  },
  'q-L12-013-07': {
    vignette: { en: 'Physical monitoring continues throughout a necessary restraint episode on ward.', ar: 'تستمر مراقبة جسدية طوال نوبة تقييد ضرورية بجناح نفسي داخلي.' },
    optionRationales: [
      { en: 'Behaviour alone misses positional asphyxia and circulation compromise during restraint.', ar: 'سلوك وحده يفوت اختناقاً وضعياً وضعف دورة أثناء تقييد جسدي.' },
      { en: 'Hourly oximetry is far too infrequent for restraint physiological risks.', ar: 'قياس أكسجة ساعي غير متكرر كثيراً مخاطر تقييد فيزيولوجية خطيرة.' },
      { en: 'No monitoring risks undetected respiratory or cardiac arrest during restraint.', ar: 'غياب مراقبة يخاطر بتوقف تنفس أو قلب غير مكشوف تقييداً.' },
      { en: 'Correct — monitor airway, breathing, circulation, hydration and position continuously throughout.', ar: 'صحيح — راقب مجرى وتنفساً ودورة وإماهة ووضعية باستمرار طوال تقييد.' },
    ],
  },
  'q-L12-013-08': {
    vignette: { en: 'Sweating, tremor and irritability accompany sudden agitation before lunch today.', ar: 'يرافق تعرق ورعاش وتهيج هياجاً مفاجئاً قبل غداء اليوم بجناح.' },
    optionRationales: [
      { en: 'Correct — hypoglycaemia activates sympathetic arousal mimicking psychiatric agitation presentation closely.', ar: 'صحيح — نقص سكر ينشط استثارة ودية محاكياً عرض هياج نفسي.' },
      { en: 'New haircut cannot cause physiological agitation syndrome requiring medical assessment.', ar: 'قصة شعر جديدة لا تسبب متلازمة هياج فيزيولوجية تتطلب تقييماً.' },
      { en: 'Bright curtains may irritate preference but are not medical cause.', ar: 'ستائر ساطعة قد تزعج تفضيلاً لكن ليست سبباً طبياً للهياج.' },
      { en: 'Phone call is situational trigger, not underlying medical agitation cause.', ar: 'مكالمة هاتف محفز موقفي لا سبب هياج طبي كامن جسدي.' },
    ],
  },
  'q-L12-013-09': {
    vignette: { en: 'Restraint episode ends and patient is calm but distressed afterwards.', ar: 'تنتهي نوبة تقييد ومريض هادئ لكن منزعج بعد ذلك بوضوح.' },
    optionRationales: [
      { en: 'Silence leaves trauma unprocessed and prevention learning opportunity completely missed.', ar: 'صمت يترك صدمة دون معالجة وفرصة تعلم منع فائتة كلياً.' },
      { en: 'Correct — debrief patient, document his account and agree prevention strategies.', ar: 'صحيح — استخلص مريضاً ووثق روايته واتفق استراتيجيات منع مستقبلية مشتركة.' },
      { en: 'Isolation punishment retraumatises and breaches least-restrictive therapeutic care principles completely.', ar: 'عقاب عزل يعيد صدمة ويخرق مبادئ رعاية علاجية أقل تقييداً.' },
      { en: 'Removing records destroys accountability, legal record and incident review evidence.', ar: 'إزالة سجلات تدمر مساءلة وسجلاً قانونياً ودليل مراجعة حدث حرج.' },
    ],
  },
  'q-L12-013-10': {
    vignette: { en: 'Delirious patient pulls intravenous line shouting in a medical ward.', ar: 'يسحب مريض هذياني خطاً وريدياً صارخاً بجناح طبي عام مزدحم.' },
    optionRationales: [
      { en: 'Immediate restraint worsens delirium fear and risks line and injury.', ar: 'تقييد فوري يفاقم خوف هذيان ويخاطر بخط وإصابة جسدية خطيرة.' },
      { en: 'Sedative at once masks cause and may worsen delirium course.', ar: 'مهدئ فوراً يخفي سبباً وقد يفاقم مسار هذيان حاد طبياً.' },
      { en: 'Correct — assess hypoxia, pain, retention, infection while keeping him safe.', ar: 'صحيح — قيم نقص أكسجة وألماً واحتباساً وعدوى مع حفظ سلامته.' },
      { en: 'Louder area increases stimulation worsening delirium agitation and disorientation symptoms.', ar: 'منطقة أصخب تزيد تحفيزاً مفاقمة هياج هذيان وأعراض عدم توجه.' },
    ],
  },
  'q-L12-013-11': {
    vignette: { en: 'Raised fist advances toward a nurse in ward day room.', ar: 'تتقدم قبضة مرفوعة نحو ممرضة بغرفة نهارية جناح نفسي داخلي.' },
    optionRationales: [
      { en: 'Stepping closer enters striking range and escalates perceived threat confrontation.', ar: 'تقدم أقرب يدخل مدى ضرب ويصعد مواجهة تهديد مدرك خطيرة.' },
      { en: 'Shouting back escalates arousal and models aggression toward agitated patient.', ar: 'صراخ عائد يصعد استثارة ويجسد عدواناً نحو مريض مهيج متوتر.' },
      { en: 'Turning back removes visual monitoring and exposes nurse to assault.', ar: 'إدارة ظهر تزيل مراقبة بصرية وتعرض ممرضة اعتداء جسدي مفاجئ.' },
      { en: 'Correct — step back, keep distance, call help, talk calmly continuously.', ar: 'صحيح — تراجع وحافظ مسافة واطلب مساعدة وتكلم بهدوء باستمرار آمناً.' },
    ],
  },
  'q-L12-013-12': {
    vignette: { en: 'Ward aggression prevention strategy is reviewed by multidisciplinary team together.', ar: 'تراجع استراتيجية منع عدوان جناح من فريق متعدد تخصصات معاً.' },
    optionRationales: [
      { en: 'Correct — prompt pain, withdrawal and sleep treatment prevents escalation early.', ar: 'صحيح — علاج ألم وانسحاب ونوم فوراً يمنع تصعيداً مبكراً فعالاً.' },
      { en: 'More restraint protocols increase restrictive practice without addressing agitation causes.', ar: 'بروتوكولات تقييد أكثر تزيد ممارسة مقيدة دون معالجة أسباب هياج.' },
      { en: 'Fewer handovers lose risk information and early warning sign continuity.', ar: 'تسليمات أقل تفقد معلومات خطر واستمرارية علامات تحذير مبكر مهمة.' },
      { en: 'Louder alarms overstimulate ward and raise arousal rather than preventing.', ar: 'إنذارات أصخب تفرط تحفيز جناح وترفع استثارة بدل منع عدوان.' },
    ],
  },
};
