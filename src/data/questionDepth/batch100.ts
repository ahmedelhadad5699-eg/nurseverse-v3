/**
 * Phase 100 question depth, batch 100 — quiz-NV-L12-026 (Trauma-Informed Care in Mental Health Settings), quiz-NV-L12-027 (Stigma and Recovery-Oriented Mental Health Care), quiz-NV-L12-028 (Caring for Patients Who Self-Harm), quiz-NV-L12-029 (Post-Traumatic Stress Disorder: Recognition and Care), quiz-NV-L12-030 (Attention Deficit Hyperactivity Disorder in Children and Adults), quiz-NV-L12-031 (Autism Spectrum Disorder: Communication and Care Approaches).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH100_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L12-026 — Trauma-Informed Care in Mental Health Settings
  'q-L12-026-01': {
    vignette: { en: 'A new patient scans exits and startles at every ward noise.', ar: 'مريضة جديدة تمسح مخارج وتفزع كل ضوضاء جناح حولها باستمرار.' },
    optionRationales: [
      { en: 'Forced detailed disclosure before safety retraumatises and destroys trust in services.', ar: 'إفصاح مفصل قسري قبل سلامة يعيد صدمة ويدمر ثقة خدمات.' },
      { en: 'Immediate labelling without safety misses context and may feel coercive again.', ar: 'تسمية فورية دون سلامة تفوت سياقاً وقد تبدو قسرية مجدداً.' },
      { en: 'Correct — safety, trustworthiness and choice form the foundation before anything else.', ar: 'صحيح — سلامة وموثوقية وخيار تشكل أساساً قبل أي شيء آخر.' },
      { en: 'Behaviour control repeats powerlessness central to many traumatic experiences patients endured.', ar: 'ضبط سلوك يكرر عجزاً محورياً تجارب صادمة كثيرة عاناها مرضى.' },
    ],
  },
  'q-L12-026-02': {
    vignette: { en: 'Blood pressure measurement requires touching a survivor arm with a cuff.', ar: 'قياس ضغط دم يتطلب لمس ذراع ناجية بكفة جهاز قياس.' },
    optionRationales: [
      { en: 'Quick unexpected touch can trigger flashbacks, panic or defensive reactions suddenly.', ar: 'لمس سريع غير متوقع قد يثير استرجاعات وذعراً أو دفاعاً فجأة.' },
      { en: 'Colleague permission never substitutes patient own consent to being touched clinically.', ar: 'إذن زميل لا يستبدل أبداً موافقة مريضة نفسها لمساً سريرياً.' },
      { en: 'Silence removes warning and choice, recreating helplessness from past traumatic experiences.', ar: 'صمت يزيل تحذيراً وخياراً معيداً عجزاً تجارب صادمة ماضية مؤلمة.' },
      { en: 'Correct — explain first and ask permission, restoring control over her body.', ar: 'صحيح — اشرح أولاً واطلب إذناً مستعيداً سيطرة على جسدها الخاص.' },
    ],
  },
  'q-L12-026-03': {
    vignette: { en: 'A patient stares blankly, feeling unreal and far from the room.', ar: 'مريضة تحدق فارغاً شاعرة غير حقيقية وبعيدة عن غرفة علاج.' },
    optionRationales: [
      { en: 'Correct — grounding sensory cues return attention to present during dissociation episodes.', ar: 'صحيح — إشارات حسية تأريض تعيد انتباهاً حاضراً أثناء نوبات انفصال.' },
      { en: 'Hypertension needs medical assessment and treatment, not grounding techniques alone itself.', ar: 'ارتفاع ضغط يحتاج تقييماً وعلاجاً طبياً لا تقنيات تأريض وحدها.' },
      { en: 'Infection requires antimicrobial and source treatment, not present-moment grounding exercises alone.', ar: 'عدوى تتطلب علاجاً مضاد ميكروبات ومصدراً لا تمارين تأريض حاضر.' },
      { en: 'Constipation needs bowel assessment and treatment rather than grounding for dissociation.', ar: 'إمساك يحتاج تقييم أمعاء وعلاجاً لا تأريضاً انفصالاً نفسياً حالياً.' },
    ],
  },
  'q-L12-026-04': {
    vignette: { en: 'Staff reframe a difficult presentation through a trauma-informed lens together today.', ar: 'طاقم يعيد تأطير عرض صعب عدسة مستنيرة صدمة معاً اليوم.' },
    optionRationales: [
      { en: 'That question locates defect inside person and invites shame and blame.', ar: 'ذلك سؤال يضع عيباً داخل شخص ويدعو خجلاً ولوماً ذاتياً.' },
      { en: 'Correct — asking what happened recognises history shaping current coping responses today.', ar: 'صحيح — سؤال ما حدث يعترف تاريخاً يشكل استجابات تكيف حالية.' },
      { en: 'Why like this sounds accusatory and demands justification from trauma survivor.', ar: 'لماذا هكذا يبدو اتهامياً ويطالب تبريراً ناجي صدمة نفسية مؤلمة.' },
      { en: 'Blame hunting does not build safety, trust or understanding for care.', ar: 'بحث لوم لا يبني سلامة أو ثقة أو فهماً رعاية.' },
    ],
  },
  'q-L12-026-05': {
    vignette: { en: 'A ward reviews practices that may repeat past experiences of powerlessness.', ar: 'جناح يراجع ممارسات قد تكرر تجارب عجز ماضية لدى مرضى.' },
    optionRationales: [
      { en: 'Explaining procedures builds predictability and trust rather than retraumatising most patients.', ar: 'شرح إجراءات يبني قابلية توقع وثقة لا يعيد صدمة معظم.' },
      { en: 'Offering time choices restores control that trauma previously removed from person.', ar: 'عرض خيارات وقت يستعيد سيطرة أزالتها صدمة سابقاً من شخص.' },
      { en: 'Correct — restraint and forced medication without preparation recreate violation and powerlessness.', ar: 'صحيح — تقييد ودواء قسري دون تحضير يعيدان انتهاكاً وعجزاً صادماً.' },
      { en: 'Knocking respects privacy and warns patient, supporting safety rather than harm.', ar: 'طرق يحترم خصوصية ويحذر مريضاً داعماً سلامة لا ضرراً نفسياً.' },
    ],
  },
  'q-L12-026-06': {
    vignette: { en: 'After overwhelming memories a survivor cuts herself and feels calmer afterwards.', ar: 'بعد ذكريات غامرة ناجية تقطع نفسها وتشعر هدوءاً بعدها مباشرة.' },
    optionRationales: [
      { en: 'That dismissive label ignores emotion regulation function survivors themselves describe clearly.', ar: 'وصف رافض يتجاهل وظيفة تنظيم انفعال تصفها ناجيات أنفسهن بوضوح.' },
      { en: 'Moral framing shames coping learned under traumatic conditions beyond her control.', ar: 'تأطير أخلاقي يخجل تكيفاً متعلماً ظروف صادمة خارج سيطرتها أصلاً.' },
      { en: 'Patterns follow triggers and overwhelming feeling, so behaviour is rarely random.', ar: 'أنماط تتبع مثيرات وشعوراً غامراً فسلوك نادراً عشوائي تماماً أبداً.' },
      { en: 'Correct — self-harm often manages overwhelming feeling as a survival strategy.', ar: 'صحيح — إيذاء ذات غالباً يدبر شعوراً غامراً استراتيجية بقاء نفسية.' },
    ],
  },
  'q-L12-026-07': {
    vignette: { en: 'A nurse who heard many trauma stories feels numb avoiding certain patients.', ar: 'ممرضة سمعت قصص صدمة كثيرة تشعر خدراً متجنبة مرضى معينين.' },
    optionRationales: [
      { en: 'Correct — numbness and avoidance signal vicarious trauma in staff exposed repeatedly.', ar: 'صحيح — خدر وتجنب يشيران صدمة بديلة طاقماً معرضاً متكرراً قصصاً.' },
      { en: 'Improved sleep suggests recovery, opposite of vicarious trauma symptom picture described.', ar: 'نوم متحسن يشير تعافياً عكس صورة أعراض صدمة بديلة موصوفة.' },
      { en: 'Empathy alone is healthy; trauma involves numbing, avoidance and intrusive imagery.', ar: 'تعاطف وحده صحي صدمة تتضمن خدراً وتجنباً وصوراً اقتحامية مزعجة.' },
      { en: 'Weight change alone is nonspecific and not defining vicarious trauma presentation.', ar: 'تغير وزن وحده غير نوعي ولا يعرف عرض صدمة بديلة.' },
    ],
  },
  'q-L12-026-08': {
    vignette: { en: 'A patient declines discussing past abuse during admission assessment this morning.', ar: 'مريضة ترفض مناقشة إساءة ماضية أثناء تقييم دخول هذا صباح.' },
    optionRationales: [
      { en: 'Insisting disclosure retraumatises and teaches her services ignore consent and boundaries.', ar: 'إصرار إفصاح يعيد صدمة ويعلمها خدمات تتجاهل موافقة وحدوداً شخصية.' },
      { en: 'Correct — respect refusal, focus safety and everyday care; disclosure remains her choice.', ar: 'صحيح — احترم رفضاً ركز سلامة ورعاية يومية إفصاح خيارها.' },
      { en: 'Persuasion by colleague is still coercion undermining trust and autonomy rights.', ar: 'إقناع زميل ما زال إكراهاً يقوض ثقة وحقوق استقلالية مريضة.' },
      { en: 'Discharge punishes boundary-setting and abandons care she currently needs safely today.', ar: 'خروج يعاقب وضع حدود ويهجر رعاية تحتاجها حالياً بأمان اليوم.' },
    ],
  },
  'q-L12-026-09': {
    vignette: { en: 'Small everyday options are offered during a trauma survivor ward admission.', ar: 'خيارات يومية صغيرة تعرض أثناء دخول ناجية صدمة جناحاً علاجياً.' },
    optionRationales: [
      { en: 'Deciding everything recreates powerlessness trauma survivors experienced during original abusive events.', ar: 'قرار كل شيء يعيد عجزاً عانته ناجيات أحداث إساءة أصلية.' },
      { en: 'Ignoring preferences teaches her voice does not matter in care decisions.', ar: 'تجاهل تفضيلات يعلمها صوتها لا يهم قرارات رعاية صحية أبداً.' },
      { en: 'Correct — real options about sitting or talking restore everyday control.', ar: 'صحيح — خيارات حقيقية جلوس أو كلام تستعيد سيطرة يومية شخصية.' },
      { en: 'Threats coerce compliance through fear, directly opposing trauma-informed choice principles entirely.', ar: 'تهديدات تكره امتثالاً خوفاً معارضة مباشرة مبادئ خيار مستنير صدمة.' },
    ],
  },
  'q-L12-026-10': {
    vignette: { en: 'During examination a patient goes blank and stops responding to questions.', ar: 'أثناء فحص مريض يفرغ ذهنه ويتوقف استجابة أسئلة فريق طبي.' },
    optionRationales: [
      { en: 'Continuing examination through dissociation repeats non-consensual touch and deepens shutdown response.', ar: 'استمرار فحص عبر انفصال يكرر لمساً غير موافق ويعمق إغلاقاً.' },
      { en: 'Restraint escalates terror and powerlessness in a dissociated trauma survivor patient.', ar: 'تقييد يصعد رعباً وعجزاً مريض ناجي صدمة منفصل ذهنياً حالياً.' },
      { en: 'Leaving alone abandons a vulnerable dissociated patient without orientation or safety.', ar: 'مغادرة وحده تهجر مريضاً منفصلاً ضعيفاً دون توجيه أو سلامة.' },
      { en: 'Correct — stop, speak calmly, ground and orient him to present room.', ar: 'صحيح — توقف وتكلم بهدوء وأرض ووجهه غرفة حاضرة آمنة.' },
    ],
  },
  'q-L12-026-11': {
    vignette: { en: 'Restraint ended an hour ago and patient remains tearful and ashamed.', ar: 'تقييد انتهى قبل ساعة ومريضة تبقى دامعة وخجلة من حدث.' },
    optionRationales: [
      { en: 'Correct — debrief patient and staff, record learning to reduce future harm.', ar: 'صحيح — ناقش مريضة وطاقماً سجل تعلماً تقليل ضرر مستقبلي.' },
      { en: 'Silence leaves shame and fear unprocessed and repeats happen without learning.', ar: 'صمت يترك خجلاً وخوفاً غير معالجين وتكراراً دون تعلم فريق.' },
      { en: 'Punishment after restraint compounds trauma and destroys trust in ward staff.', ar: 'عقاب بعد تقييد يضاعف صدمة ويدمر ثقة طاقم جناح علاجي.' },
      { en: 'Avoiding topic prevents identifying triggers and less restrictive alternatives for next time.', ar: 'تجنب موضوع يمنع تحديد مثيرات وبدائل أقل تقييداً مرة قادمة.' },
    ],
  },
  'q-L12-026-12': {
    vignette: { en: 'A service designs universal precautions assuming trauma may be present undisclosed.', ar: 'خدمة تصمم احتياطات شاملة افتراض صدمة قد توجد غير مفصح عنها.' },
    optionRationales: [
      { en: 'Trauma histories are common, especially among people using mental health services.', ar: 'تواريخ صدمة شائعة خصوصاً أشخاص يستخدمون خدمات صحة نفسية مجتمعية.' },
      { en: 'Correct — common in mental health settings; never assume absence without disclosure.', ar: 'صحيح — شائعة إعدادات صحة نفسية لا تفترض غياباً دون إفصاح.' },
      { en: 'Disclosure must remain voluntary; forced telling itself can retraumatise survivors badly.', ar: 'إفصاح يجب يبقى طوعياً إخبار قسري نفسه قد يعيد صدمة.' },
      { en: 'Trauma shapes trust, triggers and engagement, so care relevance is central.', ar: 'صدمة تشكل ثقة ومثيرات ومشاركة فصلة رعاية محورية جداً دائماً.' },
    ],
  },
  // quiz-NV-L12-027 — Stigma and Recovery-Oriented Mental Health Care
  'q-L12-027-01': {
    vignette: { en: 'Insurance rules exclude mental illness treatment available for physical conditions routinely.', ar: 'قواعد تأمين تستبعد علاج مرض نفسي متاح حالات جسدية روتينياً.' },
    optionRationales: [
      { en: 'Personal rudeness is interpersonal stigma, not exclusion embedded in systems themselves.', ar: 'وقاحة شخصية وصمة بينشخصية لا استبعاد مدمج أنظمة بذاتها أبداً.' },
      { en: 'Low self-esteem may result from stigma but does not define structural form.', ar: 'تقدير ذات منخفض قد ينتج وصمة لكنه لا يعرف بنيوية.' },
      { en: 'Genetics influence illness risk, not socially built exclusion in policies services.', ar: 'وراثة تؤثر خطر مرض لا استبعاداً اجتماعياً سياسات وخدمات عامة.' },
      { en: 'Correct — structural stigma is exclusion built into laws, policies and services.', ar: 'صحيح — وصمة بنيوية استبعاد مدمج قوانين وسياسات وخدمات صحية.' },
    ],
  },
  'q-L12-027-02': {
    vignette: { en: 'A man with ongoing voices returns to work and friendships successfully.', ar: 'رجل أصوات مستمرة يعود عملاً وصداقات بنجاح تدريجي مستقر نسبياً.' },
    optionRationales: [
      { en: 'Correct — recovery means meaningful life built with or without continuing symptoms.', ar: 'صحيح — تعافٍ يعني حياة ذات معنى بأعراض مستمرة أو دونها.' },
      { en: 'Complete cure is not required and setting it invalidates real progress.', ar: 'شفاء كامل غير مطلوب ووضعه يبطل تقدماً حقيقياً محققاً فعلياً.' },
      { en: 'Stopping medication may cause relapse and is not definition of recovery.', ar: 'إيقاف دواء قد يسبب انتكاساً وليس تعريف تعافٍ نفسي أبداً.' },
      { en: 'Avoiding services may reflect unmet need rather than recovery achievement itself.', ar: 'تجنب خدمات قد يعكس حاجة غير ملباة لا إنجاز تعافٍ.' },
    ],
  },
  'q-L12-027-03': {
    vignette: { en: 'A recovery college course builds connectedness, identity, meaning and empowerment together.', ar: 'دورة كلية تعافٍ تبني ترابطاً وهوية ومعنى وتمكيناً معاً جماعياً.' },
    optionRationales: [
      { en: 'Compliance centres professional control, opposite of empowerment within recovery framework CHIME.', ar: 'امتثال يركز سيطرة مهنية عكس تمكين إطار تعافٍ نفسي معروف.' },
      { en: 'Correct — hope and optimism is a core CHIME recovery element.', ar: 'صحيح — أمل وتفاؤل عنصر تعافٍ جوهري إطار معروف علمياً.' },
      { en: 'Silence prevents connectedness and meaning-making central to personal recovery journeys.', ar: 'صمت يمنع ترابطاً وصنع معنى محوريين رحلات تعافٍ شخصية.' },
      { en: 'Isolation opposes connectedness and worsens outcomes rather than supporting recovery process.', ar: 'عزلة تعارض ترابطاً وتفاقم نتائج لا تدعم عملية تعافٍ نفسي.' },
    ],
  },
  'q-L12-027-04': {
    vignette: { en: 'A student rewrites handover notes using respectful person-first language throughout document.', ar: 'طالبة تعيد كتابة ملاحظات تسليم لغة شخص أول محترمة وثيقة.' },
    optionRationales: [
      { en: 'That noun defines whole person by diagnosis and carries heavy stigma.', ar: 'ذلك اسم يعرف شخصاً كاملاً تشخيصاً ويحمل وصمة ثقيلة مؤذية.' },
      { en: 'That slang is derogatory and never acceptable in clinical communication anywhere.', ar: 'عامية مهينة وغير مقبولة أبداً تواصل سريري أي مكان مهني.' },
      { en: 'Correct — person with schizophrenia separates individual identity from health condition respectfully.', ar: 'صحيح — شخص فصام يفصل هوية فرد عن حالة صحية.' },
      { en: 'That archaic term is insulting and stigmatising in modern mental healthcare.', ar: 'مصطلح قديم مهين وواصم رعاية صحة نفسية حديثة مهنية اليوم.' },
    ],
  },
  'q-L12-027-05': {
    vignette: { en: 'While well, a woman writes what helps during future crisis episodes.', ar: 'بينما جيدة امرأة تكتب ما يساعد نوبات أزمة مستقبلية محتملة.' },
    optionRationales: [
      { en: 'Medication details may feature, but statement scope is much broader personally.', ar: 'تفاصيل دواء قد تظهر لكن نطاق بيان أوسع شخصياً بكثير.' },
      { en: 'Staff rota is operational scheduling, not patient advance crisis preferences document.', ar: 'جدول طاقم تشغيل جدولة لا وثيقة تفضيلات أزمة مسبقة مريض.' },
      { en: 'Financial accounts belong legal planning, not advance statements guiding crisis care.', ar: 'حسابات مالية تنتمي تخطيطاً قانونياً لا بيانات مسبقة توجه أزمة.' },
      { en: 'Correct — advance statements record helpful approaches and wishes during crisis.', ar: 'صحيح — بيانات مسبقة تسجل مقاربات مساعدة ورغبات أثناء أزمة نفسية.' },
    ],
  },
  'q-L12-027-06': {
    vignette: { en: 'Before counselling, nurse explains confidentiality and its safety limits clearly upfront.', ar: 'قبل استشارة ممرضة تشرح سرية وحدود سلامتها بوضوح مقدماً تماماً.' },
    optionRationales: [
      { en: 'Correct — serious risk to life or child protection overrides confidentiality.', ar: 'صحيح — خطر جسيم حياة أو حماية طفل يتجاوز سرية مهنية.' },
      { en: 'Hobbies are ordinary conversation needing no confidentiality limit warning beforehand clinically.', ar: 'هوايات محادثة عادية لا تحتاج تحذير حد سرية مسبقاً سريرياً.' },
      { en: 'Routine observations are consented care, not a confidentiality breach exception category.', ar: 'ملاحظات روتينية رعاية موافقة لا فئة استثناء خرق سرية مهنية.' },
      { en: 'Meal times are ward routine information, not confidential disclosure limit issue.', ar: 'أوقات وجبات معلومات روتين جناح لا قضية حد إفصاح سري.' },
    ],
  },
  'q-L12-027-07': {
    vignette: { en: 'A colleague dismisses a delayed-discharge patient with a dehumanising label aloud.', ar: 'زميل يرفض مريض خروج مؤجل وصفاً مجرداً إنسانية بصوت مسموع.' },
    optionRationales: [
      { en: 'Laughing endorses stigma and models disrespect for whole ward team culture.', ar: 'ضحك يؤيد وصمة وينمذج عدم احترام ثقافة فريق جناح كامل.' },
      { en: 'Correct — challenge remark respectfully and refocus discussion on person needs.', ar: 'صحيح — تحد ملاحظة باحترام وأعد تركيز نقاش حاجات شخص.' },
      { en: 'Silence lets stigmatising language become normal ward culture over time gradually.', ar: 'صمت يدع لغة واصمة تصبح ثقافة جناح طبيعية عبر زمن.' },
      { en: 'Repeating label to patient humiliates him and damages therapeutic trust badly.', ar: 'تكرار وصف مريضاً يهينه ويدمر ثقة علاجية بشدة كبيرة جداً.' },
    ],
  },
  'q-L12-027-08': {
    vignette: { en: 'Goals planning looks beyond symptoms toward roles a patient values deeply.', ar: 'تخطيط أهداف ينظر تجاوز أعراض أدواراً يقدرها مريض بعمق شخصياً.' },
    optionRationales: [
      { en: 'Deciding everything disempowers patient and undermines self-efficacy recovery depends upon building.', ar: 'قرار كل شيء يضعف مريضاً ويقوض كفاءة ذاتية يعتمد تعافٍ.' },
      { en: 'Symptom-only focus misses identity, meaning and connectedness in personal recovery journey.', ar: 'تركيز أعراض فقط يفوت هوية ومعنى وترابطاً رحلة تعافٍ شخصية.' },
      { en: 'Correct — supporting work or study restores meaningful roles and identity beyond illness.', ar: 'صحيح — دعم عمل أو دراسة يستعيد أدواراً ذات معنى وهوية.' },
      { en: 'Peer contact provides hope and connectedness; discouraging it isolates patient further.', ar: 'تواصل أقران يوفر أملاً وترابطاً تثبيطه يعزل مريضاً أكثر اجتماعياً.' },
    ],
  },
  'q-L12-027-09': {
    vignette: { en: 'Chest pain in a man with schizophrenia is initially dismissed as anxiety.', ar: 'ألم صدر رجل فصام يرفض أولياً قلقاً نفسياً دون فحص.' },
    optionRationales: [
      { en: 'Attributing physical symptoms to mental illness is diagnostic overshadowing that kills.', ar: 'نسب أعراض جسدية مرضاً نفسياً تظليل تشخيصي يقتل مرضى فعلياً.' },
      { en: 'Ignoring complaints delays treatment of conditions causing premature mortality in group.', ar: 'تجاهل شكاوى يؤخر علاج حالات تسبب وفيات مبكرة مجموعة مرضى.' },
      { en: 'Sedation masks physical disease without investigating its cause or severity properly.', ar: 'تخدير يخفي مرضاً جسدياً دون تحقيق سببه أو شدته جيداً.' },
      { en: 'Correct — investigate physical complaints as thoroughly as in anyone else presenting.', ar: 'صحيح — حقق شكاوى جسدية شاملاً كما أي شخص آخر يقدم.' },
    ],
  },
  'q-L12-027-10': {
    vignette: { en: 'A man says diagnosis makes him worthless and unlovable to everyone.', ar: 'رجل يقول تشخيص يجعله عديم قيمة وغير محبوب الجميع أبداً.' },
    optionRationales: [
      { en: 'Correct — explore self-stigma, offer accurate information, hope and peer connection possibilities.', ar: 'صحيح — استكشف وصمة ذات قدم معلومات دقيقة أملاً وتواصل أقران.' },
      { en: 'Agreeing confirms internalised stigma and deepens hopelessness and suicide risk potentially.', ar: 'موافقة تؤكد وصمة مستبطنة وتعمق يأساً وخطر انتحار محتملاً خطيراً.' },
      { en: 'Changing subject leaves shame unchallenged and patient feeling unheard again.', ar: 'تغيير موضوع يترك خجلاً غير متحدى ومريضاً شاعراً غير مسموع.' },
      { en: 'Forced positivity dismisses real stigma experiences without exploring beliefs driving worthlessness.', ar: 'إيجابية قسرية ترفض تجارب وصمة حقيقية دون استكشاف معتقدات تدفع.' },
    ],
  },
  'q-L12-027-11': {
    vignette: { en: 'A capable patient declines recommended antidepressant after discussing benefits and risks.', ar: 'مريض قادر يرفض مضاد اكتئاب موصى مناقشة فوائد ومخاطر علاج.' },
    optionRationales: [
      { en: 'Covert medication breaches consent, trust and professional ethics in capable adults.', ar: 'دواء سري يخرق موافقة وثقة وأخلاقيات مهنية بالغين قادرين قراراً.' },
      { en: 'Correct — respect capable refusal, explain consequences, offer alternatives and document discussion.', ar: 'صحيح — احترم رفض قادر اشرح عواقب اعرض بدائل ووثق نقاشاً.' },
      { en: 'Family coercion undermines autonomy and therapeutic alliance without legal authority basis.', ar: 'إكراه أسرة يقوض استقلالية وتحالفاً علاجياً دون أساس سلطة قانونية.' },
      { en: 'Discharge without care punishes refusal and abandons ongoing support and monitoring.', ar: 'خروج دون رعاية يعاقب رفضاً ويهجر دعماً ومراقبة مستمرين.' },
    ],
  },
  'q-L12-027-12': {
    vignette: { en: 'Ward council invites patients shaping rules affecting their daily lives together.', ar: 'مجلس جناح يدعو مرضى تشكيل قواعد تؤثر حياتهم اليومية معاً.' },
    optionRationales: [
      { en: 'Routine locked doors signal dangerousness and institutional control, reinforcing stigma daily.', ar: 'أبواب مقفلة روتينية تشير خطورة وسيطرة مؤسسية معززة وصمة يومياً.' },
      { en: 'Removing information disempowers patients and prevents informed participation in own care.', ar: 'إزالة معلومات تضعف مرضى وتمنع مشاركة مستنيرة رعايتهم الخاصة بهم.' },
      { en: 'Correct — involving patients decisions and ward rules changes culture and power.', ar: 'صحيح — إشراك مرضى قرارات وقواعد جناح يغير ثقافة وقوة.' },
      { en: 'Banning visitors isolates patients from connectedness central to recovery and dignity.', ar: 'حظر زوار يعزل مرضى ترابطاً محورياً تعافياً وكرامة إنسانية أساسية.' },
    ],
  },
  // quiz-NV-L12-028 — Caring for Patients Who Self-Harm
  'q-L12-028-01': {
    vignette: { en: 'A teenager cuts after arguments and says tension finally drops afterwards.', ar: 'مراهقة تقطع بعد جدالات وتقول توتراً ينخفض أخيراً بعدها مباشرة.' },
    optionRationales: [
      { en: 'Correct — intentional injury usually serves function regulating or communicating overwhelming distress.', ar: 'صحيح — إصابة مقصودة عادة تخدم وظيفة تنظيم أو توصيل ضيق.' },
      { en: 'That label dismisses function and increases shame, secrecy and repetition risk.', ar: 'وصف يرفض وظيفة ويزيد خجلاً وسرية وخطر تكرار سلوك مؤذٍ.' },
      { en: 'Self-harm itself is health issue needing care, not criminal punishment response.', ar: 'إيذاء ذات نفسه قضية صحية تحتاج رعاية لا عقاباً جنائياً.' },
      { en: 'Intelligence bears no such relationship; distress and coping drive self-harm behaviour.', ar: 'ذكاء لا علاقة له ضيق وتكيف يدفعان سلوك إيذاء ذات.' },
    ],
  },
  'q-L12-028-02': {
    vignette: { en: 'Overwhelming tension builds until self-harm brings brief relief, then shame follows.', ar: 'توتر غامر يبنى حتى إيذاء ذات يجلب ارتياحاً قصيراً يتبعه.' },
    optionRationales: [
      { en: 'Fitness improvement is exercise function, unrelated to self-harm tension relief cycle.', ar: 'تحسين لياقة وظيفة تمرين لا علاقة له دورة ارتياح توتر.' },
      { en: 'Correct — relieving unbearable internal tension is a common self-harm function reported.', ar: 'صحيح — تخفيف توتر داخلي لا يحتمل وظيفة إيذاء ذات شائعة.' },
      { en: 'Legal testing does not explain immediate emotional relief patients describe afterwards.', ar: 'اختبار قانون لا يفسر ارتياحاً انفعالياً فورياً تصفه مريضات بعده.' },
      { en: 'Winning arguments is interpersonal manipulation framing missing internal distress regulation function.', ar: 'فوز جدالات تأطير تلاعب بينشخصي يفوت وظيفة تنظيم ضيق داخلي.' },
    ],
  },
  'q-L12-028-03': {
    vignette: { en: 'Assessment explores self-harm function and whether death was intended separately carefully.', ar: 'تقييم يستكشف وظيفة إيذاء ذات وإن موتاً قصد منفصلاً بحذر.' },
    optionRationales: [
      { en: 'Food preference has no bearing on distinguishing self-harm from suicide intent.', ar: 'تفضيل طعام لا صلة تمييز إيذاء ذات قصد انتحار سريرياً.' },
      { en: 'Grades may show stress context but never replace direct suicide assessment.', ar: 'درجات قد تظهر سياق ضغط لكن لا تستبدل تقييم انتحار.' },
      { en: 'Correct — suicidal thoughts and intent require separate direct assessment every time.', ar: 'صحيح — أفكار وقصد انتحار يتطلبان تقييماً مباشراً منفصلاً كل مرة.' },
      { en: 'Sleep position is irrelevant to intent, planning or immediate suicide risk.', ar: 'وضع نوم لا علاقة له قصد أو تخطيط أو خطر.' },
    ],
  },
  'q-L12-028-04': {
    vignette: { en: 'Ward responses after self-harm are reviewed for effects on repetition rates.', ar: 'استجابات جناح بعد إيذاء ذات تراجع تأثيرات معدلات تكرار سلوك.' },
    optionRationales: [
      { en: 'Calm wound care builds trust and reduces shame driving further episodes.', ar: 'عناية جرح هادئة تبني ثقة وتقلل خجلاً يدفع نوبات أخرى.' },
      { en: 'Concern about distress validates feelings and opens safer coping discussion together.', ar: 'اهتمام ضيق يصدق مشاعر ويفتح نقاش تكيف أكثر أماناً معاً.' },
      { en: 'Clear observation plan increases safety without punitive withdrawal of support relationships.', ar: 'خطة مراقبة واضحة تزيد سلامة دون سحب عقابي علاقات دعم.' },
      { en: 'Correct — punishment and privilege withdrawal increase shame, distress and repetition risk.', ar: 'صحيح — عقاب وسحب امتيازات يزيدان خجلاً وضيقاً وخطر تكرار سلوك.' },
    ],
  },
  'q-L12-028-05': {
    vignette: { en: 'Repeated self-harm continues despite supportive ward care and safety planning alone.', ar: 'إيذاء ذات متكرر يستمر رغم رعاية جناح داعمة وتخطيط سلامة.' },
    optionRationales: [
      { en: 'Correct — dialectical behaviour therapy teaches distress tolerance with strongest evidence here.', ar: 'صحيح — علاج جدلي سلوكي يعلم تحمل ضيق أقوى أدلة.' },
      { en: 'Antibiotics treat wound infection only, not emotion dysregulation driving repeated self-harm.', ar: 'مضادات حيوية تعالج عدوى جرح فقط لا خلل تنظيم انفعال.' },
      { en: 'Bed rest removes activity and skills practice without addressing underlying distress.', ar: 'راحة سرير تزيل نشاطاً وممارسة مهارات دون معالجة ضيق كامن.' },
      { en: 'Isolation increases shame and opportunity while removing support and observation safety.', ar: 'عزلة تزيد خجلاً وفرصة مزيلة دعماً وسلامة مراقبة سريرية دقيقة.' },
    ],
  },
  'q-L12-028-06': {
    vignette: { en: 'Several adolescents on one ward begin copying self-harm methods described openly.', ar: 'مراهقات عدة جناح واحد يبدأن نسخ طرق إيذاء ذات موصوفة.' },
    optionRationales: [
      { en: 'Showing wounds normalises behaviour and provides models for imitation among peers.', ar: 'إظهار جروح يطبع سلوكاً ويوفر نماذج تقليد بين أقران جناح.' },
      { en: 'Correct — avoid method discussion in groups; contagion and imitation are real.', ar: 'صحيح — تجنب نقاش طرق مجموعات عدوى وتقليد حقيقيان بين مرضى.' },
      { en: 'Comparing severity creates hierarchy and competition escalating injury among vulnerable patients.', ar: 'مقارنة شدة تخلق هرمية ومنافسة تصعد إصابة مرضى ضعفاء نفسياً.' },
      { en: 'Encouraging competition directly increases frequency and severity of ward self-harm episodes.', ar: 'تشجيع منافسة يزيد مباشرة تكرار وشدة نوبات إيذاء ذات جناح.' },
    ],
  },
  'q-L12-028-07': {
    vignette: { en: 'A small cut follows devastating news and patient sobs uncontrollably afterwards.', ar: 'قطع صغير يتبع أخباراً مدمرة ومريضة تبكي لا سيطرة بعدها.' },
    optionRationales: [
      { en: 'Wound size poorly predicts distress or suicide risk; small cuts mislead.', ar: 'حجم جرح يتنبأ ضعيفاً ضيقاً أو خطر انتحار قطع صغيرة.' },
      { en: 'Focusing mess shames patient and misses emotional crisis needing support now.', ar: 'تركيز فوضى يخجل مريضة ويفوت أزمة انفعالية تحتاج دعماً الآن.' },
      { en: 'Correct — distress behind act guides support, risk assessment and prevention planning.', ar: 'صحيح — ضيق خلف فعل يوجه دعماً وتقييم خطر وتخطيط منع.' },
      { en: 'Time taken is operational detail irrelevant to understanding function or risk.', ar: 'وقت مستغرق تفصيل تشغيلي لا علاقة فهم وظيفة أو خطر.' },
    ],
  },
  'q-L12-028-08': {
    vignette: { en: 'After an episode, urges remain strong for the coming night shift.', ar: 'بعد نوبة رغبات تبقى قوية وردية ليل قادمة في جناح.' },
    optionRationales: [
      { en: 'Secrecy promise prevents team safety planning and leaves patient unsupported overnight.', ar: 'وعد سرية يمنع تخطيط سلامة فريق ويترك مريضة دون دعم.' },
      { en: 'Immediate discharge abandons risk assessment during highest-risk hours after self-harm episode.', ar: 'خروج فوري يهجر تقييم خطر ساعات أعلى خطر بعد نوبة.' },
      { en: 'Ignoring behaviour misses escalating urges and opportunities teach alternative coping skills.', ar: 'تجاهل سلوك يفوت رغبات متصاعدة وفرص تعليم مهارات تكيف بديلة.' },
      { en: 'Correct — agree next-hours plan and adjust observation to current risk.', ar: 'صحيح — اتفق خطة ساعات قادمة عدل مراقبة خطر حالي مقيم.' },
    ],
  },
  'q-L12-028-09': {
    vignette: { en: 'Nurse records injury locations precisely for treatment, safeguarding and review purposes.', ar: 'ممرضة تسجل مواقع إصابة بدقة علاجاً وحماية ومراجعة سريرية لاحقة.' },
    optionRationales: [
      { en: 'Correct — body maps document injuries accurately for care, safeguarding and review.', ar: 'صحيح — خرائط جسم توثق إصابات بدقة رعاية وحماية ومراجعة لاحقة.' },
      { en: 'Documentation purpose is clinical accuracy, never punishment or shaming patient publicly.', ar: 'غرض توثيق دقة سريرية لا عقاب أو إخجال مريضة علناً.' },
      { en: 'Showing other patients breaches confidentiality and risks contagion and humiliation severely.', ar: 'إظهار مرضى آخرين يخرق سرية ويخاطر عدوى وإهانة بشدة كبيرة.' },
      { en: 'Decoration trivialises serious clinical record supporting treatment and safeguarding decisions made.', ar: 'زخرفة تقلل شأن سجل سريري جاد يدعم قرارات علاج وحماية.' },
    ],
  },
  'q-L12-028-10': {
    vignette: { en: 'A deep forearm wound bleeds while patient refuses stitches and assessment.', ar: 'جرح ساعد عميق ينزف بينما مريضة ترفض غرزاً وتقييماً طبياً.' },
    optionRationales: [
      { en: 'Leaving deep wound risks haemorrhage, infection, tendon damage and permanent disability.', ar: 'ترك جرح عميق يخاطر نزيفاً وعدوى وضرر وتر وإعاقة دائمة.' },
      { en: 'Correct — assess capacity, treat urgent injury, seek senior legal advice if needed.', ar: 'صحيح — قيم أهلية عالج إصابة عاجلة اطلب مشورة قانونية عليا.' },
      { en: 'Restraint without capacity assessment may be unlawful and retraumatising for patient.', ar: 'تقييد دون تقييم أهلية قد غير قانوني ومعيد صدمة مريضة.' },
      { en: 'Discharge abandons bleeding patient without capacity or wound risk assessment completed.', ar: 'خروج يهجر مريضة نازفة دون تقييم أهلية أو خطر جرح.' },
    ],
  },
  'q-L12-028-11': {
    vignette: { en: 'Finding fresh cuts, a nurse feels anger rising toward her patient.', ar: 'إيجاد قطع جديدة ممرضة تشعر غضباً يتصاعد نحو مريضتها المعالجة.' },
    optionRationales: [
      { en: 'Expressing anger shames patient and increases secrecy and repetition risk afterwards.', ar: 'تعبير غضب يخجل مريضة ويزيد سرية وخطر تكرار بعدها لاحقاً.' },
      { en: 'Withdrawing care punishes distress and removes observation during vulnerable period following.', ar: 'سحب رعاية يعاقب ضيقاً ويزيل مراقبة فترة ضعيفة تالية نوبة.' },
      { en: 'Correct — recognise feeling, hand over if needed, discuss in supervision.', ar: 'صحيح — اعترف شعوراً سلم إن لزم ناقش إشرافاً مهنياً داعماً.' },
      { en: 'Telling other patients breaches confidentiality and spreads stigma across ward community.', ar: 'إخبار مرضى آخرين يخرق سرية وينشر وصمة مجتمع جناح علاجي.' },
    ],
  },
  'q-L12-028-12': {
    vignette: { en: 'Assessment begins after self-harm; nurse chooses opening question carefully with empathy.', ar: 'تقييم يبدأ بعد إيذاء ذات ممرضة تختار سؤال افتتاح بتعاطف.' },
    optionRationales: [
      { en: 'Why did you sounds accusatory and patients often cannot answer directly.', ar: 'لماذا فعلت يبدو اتهامياً ومريضات غالباً لا يستطعن إجابة مباشرة.' },
      { en: 'Calling behaviour silly humiliates patient and closes honest discussion about distress.', ar: 'تسمية سلوك سخيفاً تهين مريضة وتغلق نقاشاً صادقاً ضيق نفسي.' },
      { en: 'Extracted promises are unreliable safety contracts and discourage honest urge disclosure.', ar: 'وعود مستخرجة عقود سلامة غير موثوقة وتثني إفصاح رغبات صادقاً.' },
      { en: 'Correct — asking what was happening explores function and triggers without blame.', ar: 'صحيح — سؤال ما كان يحدث يستكشف وظيفة ومثيرات دون لوم.' },
    ],
  },
  // quiz-NV-L12-029 — Post-Traumatic Stress Disorder: Recognition and Care
  'q-L12-029-01': {
    vignette: { en: 'Nightmares and avoidance persist six weeks after a serious road collision.', ar: 'كوابيس وتجنب يستمران ستة أسابيع بعد تصادم طريق خطير مؤلم.' },
    optionRationales: [
      { en: 'Two days fits acute stress reactions, far too early diagnosing PTSD.', ar: 'يومان يناسبان تفاعلات ضغط حاد مبكر جداً تشخيص اضطراب صدمة.' },
      { en: 'Correct — symptoms beyond one month distinguish PTSD from acute stress disorder.', ar: 'صحيح — أعراض تجاوز شهر تميز اضطراب صدمة اضطراب ضغط حاد.' },
      { en: 'One week remains within acute stress timeframe after traumatic event exposure.', ar: 'أسبوع يبقى إطار ضغط حاد بعد تعرض حدث صادم مؤلم.' },
      { en: 'Ten years delay is unnecessary; many develop disorder within months afterwards.', ar: 'تأخير عشر سنوات غير ضروري كثيرون يطورون اضطراباً أشهر بعده.' },
    ],
  },
  'q-L12-029-02': {
    vignette: { en: 'A veteran relives an explosion when a door slams unexpectedly nearby.', ar: 'محارب قديم يعيش انفجاراً باب يصفق غير متوقع قرباً منه.' },
    optionRationales: [
      { en: 'Avoiding reminders is avoidance cluster, separate from intrusive re-experiencing symptoms themselves.', ar: 'تجنب مذكرات مجموعة تجنب منفصلة أعراض إعادة عيش اقتحامية بذاتها.' },
      { en: 'Irritability belongs hyperarousal cluster rather than intrusion symptoms of PTSD presentation.', ar: 'عصبية تنتمي مجموعة فرط استثارة لا أعراض اقتحام عرض صدمة.' },
      { en: 'Correct — flashbacks and nightmares are intrusion symptoms re-experiencing traumatic event involuntarily.', ar: 'صحيح — استرجاعات وكوابيس أعراض اقتحام تعيد عيش حدث صادم لا إرادياً.' },
      { en: 'Detachment is negative mood and cognition cluster, not intrusive re-experiencing itself.', ar: 'انفصال مجموعة مزاج وإدراك سلبيين لا إعادة عيش اقتحامية بذاتها.' },
    ],
  },
  'q-L12-029-03': {
    vignette: { en: 'A patient with chronic PTSD asks which treatment evidence supports most.', ar: 'مريض اضطراب صدمة مزمن يسأل علاجاً تدعمه أدلة أكثر علمياً.' },
    optionRationales: [
      { en: 'Routine single debriefing lacks benefit and may worsen outcomes for some.', ar: 'تفريغ روتيني واحد يفتقر فائدة وقد يفاقم نتائج بعض أشخاص.' },
      { en: 'Sedation suppresses arousal briefly without processing traumatic memories driving disorder long-term.', ar: 'تخدير يكبح استثارة قصيراً دون معالجة ذكريات صادمة تدفع اضطراباً.' },
      { en: 'Isolation strengthens avoidance and detachment maintaining PTSD symptoms over time further.', ar: 'عزلة تقوي تجنباً وانفصالاً يديم أعراض اضطراب صدمة عبر زمن.' },
      { en: 'Correct — trauma-focused CBT or EMDR are first-line evidence-based PTSD treatments.', ar: 'صحيح — علاج معرفي مركز صدمة أو إزالة حساسية خط أول.' },
    ],
  },
  'q-L12-029-04': {
    vignette: { en: 'After disaster, managers propose mandatory emotional debriefing for every survivor involved.', ar: 'بعد كارثة مديرون يقترحون تفريغاً انفعالياً إلزامياً كل ناجٍ معني.' },
    optionRationales: [
      { en: 'Correct — routine debriefing is not recommended and may harm some survivors.', ar: 'صحيح — تفريغ روتيني غير موصى وقد يؤذي بعض ناجين نفسياً.' },
      { en: 'Mandatory participation forces disclosure before readiness and can retraumatise disaster survivors.', ar: 'مشاركة إلزامية تفرض إفصاحاً قبل جاهزية وقد تعيد صدمة ناجين.' },
      { en: 'Effective trauma-focused therapies exist, so debriefing is never only treatment.', ar: 'علاجات مركزة صدمة فعالة موجودة فتفريغ ليس علاجاً وحيداً أبداً.' },
      { en: 'Evidence favours voluntary trauma-focused therapy over routine debriefing for PTSD prevention.', ar: 'أدلة تفضل علاجاً طوعياً مركز صدمة تفريغاً روتينياً منع اضطراب.' },
    ],
  },
  'q-L12-029-05': {
    vignette: { en: 'A patient suddenly believes she is back during an assault years ago.', ar: 'مريضة تعتقد فجأة عادت أثناء اعتداء قبل سنوات طويلة ماضية.' },
    optionRationales: [
      { en: 'Demanding full trauma details during flashback intensifies re-experiencing and distress greatly.', ar: 'مطالبة تفاصيل صدمة كاملة أثناء استرجاع تكثف إعادة عيش وضيقاً.' },
      { en: 'Correct — orient present place and date, use grounding sensory cues calmly.', ar: 'صحيح — وجه مكاناً وتاريخاً حاضرين استخدم إشارات حسية تأريض بهدوء.' },
      { en: 'Restraint recreates helplessness and escalates terror during traumatic flashback episode currently.', ar: 'تقييد يعيد عجزاً ويصعد رعباً أثناء نوبة استرجاع صادم حالياً.' },
      { en: 'Leaving alone abandons terrified patient who may act on flashback perceptions.', ar: 'مغادرة وحده تهجر مريضة مرعوبة قد تتصرف إدراكات استرجاع صادم.' },
    ],
  },
  'q-L12-029-06': {
    vignette: { en: 'After grounding, a man recognises explosion memory was not happening now.', ar: 'بعد تأريض رجل يعترف ذاكرة انفجار لم تحدث الآن فعلاً.' },
    optionRationales: [
      { en: 'Insight, triggers and memory quality usually distinguish flashbacks from psychotic hallucinations.', ar: 'بصيرة ومثيرات وجودة ذاكرة عادة تميز استرجاعات هلوسات ذهانية مرضية.' },
      { en: 'Flashbacks often cause intense fear, racing heart and defensive reactions instead.', ar: 'استرجاعات غالباً تسبب خوفاً شديداً وقلباً متسارعاً وتفاعلات دفاعية بدلاً.' },
      { en: 'Correct — person usually knows memory is past, unlike psychosis reality loss.', ar: 'صحيح — شخص عادة يعرف ذاكرة ماضية بخلاف فقدان واقع ذهان.' },
      { en: 'Flashbacks occur day or night when triggers resemble traumatic event cues.', ar: 'استرجاعات تحدث نهاراً أو ليلاً مثيرات تشبه إشارات حدث صادم.' },
    ],
  },
  'q-L12-029-07': {
    vignette: { en: 'PTSD assessment includes mood, hopelessness and thoughts of suicide screening questions.', ar: 'تقييم اضطراب صدمة يتضمن مزاجاً ويأساً وأفكار انتحار أسئلة فحص.' },
    optionRationales: [
      { en: 'Colour blindness has no meaningful comorbidity screening role in PTSD assessment.', ar: 'عمى ألوان بلا دور فحص مراضة معنى تقييم اضطراب صدمة.' },
      { en: 'Scoliosis screening does not address major psychiatric risks accompanying PTSD commonly.', ar: 'فحص جنف لا يعالج مخاطر نفسية رئيسية ترافق اضطراب صدمة.' },
      { en: 'Dental health matters generally but is not key PTSD comorbidity screened.', ar: 'صحة أسنان تهم عموماً لكن ليست مراضة صدمة رئيسية مفحوصة.' },
      { en: 'Correct — depression and suicide risk commonly coexist and require direct screening.', ar: 'صحيح — اكتئاب وخطر انتحار يتعايشان شائعاً ويتطلبان فحصاً مباشراً.' },
    ],
  },
  'q-L12-029-08': {
    vignette: { en: 'A refugee needs discussing torture history through language support at clinic.', ar: 'لاجئة تحتاج مناقشة تاريخ تعذيب دعم لغة عيادة صحة نفسية.' },
    optionRationales: [
      { en: 'Correct — trained interpreter protects accuracy, confidentiality and patient safety during disclosure.', ar: 'صحيح — مترجم مدرب يحمي دقة وسرية وسلامة مريضة أثناء إفصاح.' },
      { en: 'Child interpreting trauma exposes child and inhibits honest disclosure by parent.', ar: 'طفل يترجم صدمة يعرض طفلاً ويثني إفصاحاً صادقاً والداً معنياً.' },
      { en: 'Neighbour may know family socially, breaching confidentiality and distorting sensitive history.', ar: 'جار قد يعرف أسرة اجتماعياً خارقاً سرية ومشوهاً تاريخاً حساساً.' },
      { en: 'Anyone available risks inaccuracy, coercion and unsafe disclosure within small communities.', ar: 'أي متاح يخاطر عدم دقة وإكراهاً وإفصاحاً غير آمن مجتمعات.' },
    ],
  },
  'q-L12-029-09': {
    vignette: { en: 'Years childhood abuse leave adult struggling trust, shame and emotional storms.', ar: 'سنوات إساءة طفولة تترك بالغاً يكافح ثقة وخجلاً وعواصف انفعالية.' },
    optionRationales: [
      { en: 'Hearing difficulty is not defining additional feature of complex PTSD presentation.', ar: 'صعوبة سمع ليست سمة إضافية معرفة عرض اضطراب صدمة معقد.' },
      { en: 'Correct — complex PTSD adds emotion regulation, self-concept and relationship difficulties.', ar: 'صحيح — اضطراب صدمة معقد يضيف صعوبات تنظيم انفعال ومفهوم ذات.' },
      { en: 'Vision problems do not characterise disturbances self-organisation after prolonged trauma exposure.', ar: 'مشكلات رؤية لا تميز اضطرابات تنظيم ذات بعد تعرض صدمة.' },
      { en: 'Mobility alone misses psychological self-organisation difficulties defining complex PTSD beyond core.', ar: 'حركة وحدها تفوت صعوبات تنظيم ذات نفسية تعرف صدمة معقدة.' },
    ],
  },
  'q-L12-029-10': {
    vignette: { en: 'Unexpected male nurse entry startles a sexual assault survivor into panic.', ar: 'دخول ممرض ذكر غير متوقع يفزع ناجية اعتداء جنسي ذعراً.' },
    optionRationales: [
      { en: 'Entering quickly repeats intrusion and may intensify flashback and defensive panic.', ar: 'دخول سريع يكرر اقتحاماً وقد يكثف استرجاعاً وذعراً دفاعياً شديداً.' },
      { en: 'Restraint recreates assault powerlessness and severely retraumatises survivor during panic episode.', ar: 'تقييد يعيد عجز اعتداء ويعيد صدمة ناجية بشدة أثناء ذعر.' },
      { en: 'Correct — announce himself, keep distance and offer choice of carer gender.', ar: 'صحيح — أعلن نفسه حافظ مسافة اعرض خيار جنس مقدم رعاية.' },
      { en: 'Ignoring reaction misses trigger pattern and future care remains unsafe feeling.', ar: 'تجاهل تفاعل يفوت نمط مثير ورعاية مستقبلية تبقى غير آمنة.' },
    ],
  },
  'q-L12-029-11': {
    vignette: { en: 'Every new nurse asks assault details, forcing patient relive story repeatedly.', ar: 'كل ممرضة جديدة تسأل تفاصيل اعتداء فارضة مريضاً يعيش قصة.' },
    optionRationales: [
      { en: 'Repeated detailed retelling outside therapy retraumatises without therapeutic processing or consent.', ar: 'إعادة سرد مفصلة متكررة خارج علاج تعيد صدمة دون معالجة.' },
      { en: 'Refusing listen invalidates survivor and may silence future help-seeking disclosures altogether.', ar: 'رفض استماع يبطل ناجياً وقد يسكت إفصاحات طلب مساعدة مستقبلية.' },
      { en: 'Telling forget it dismisses intrusive memories that cannot simply be willed.', ar: 'إخبار نسيان يرفض ذكريات اقتحامية لا يمكن إرادتها ببساطة أبداً.' },
      { en: 'Correct — record history once sensitively so repetition is not required again.', ar: 'صحيح — سجل تاريخاً مرة بحساسية حتى تكرار لا يلزم مجدداً.' },
    ],
  },
  'q-L12-029-12': {
    vignette: { en: 'A newly diagnosed patient asks whether life can ever improve again.', ar: 'مريض مشخص حديثاً يسأل إن حياة يمكن تتحسن مجدداً أبداً.' },
    optionRationales: [
      { en: 'Correct — many people improve substantially with trauma-focused treatment and support.', ar: 'صحيح — كثيرون يتحسنون جوهرياً علاج مركز صدمة ودعم مناسب مستمر.' },
      { en: 'Impossible recovery is false and destroys hope needed engage treatment fully.', ar: 'تعافٍ مستحيل كاذب ويدمر أملاً لازماً مشاركة علاج كاملاً فعالاً.' },
      { en: 'Psychological therapies are first line; medication is adjunct for some patients.', ar: 'علاجات نفسية خط أول دواء مساعد بعض مرضى اضطراب صدمة.' },
      { en: 'Symptoms often change with treatment, time and reduced avoidance patterns gradually.', ar: 'أعراض غالباً تتغير علاجاً ووقتاً وأنماط تجنب منخفضة تدريجياً معاً.' },
    ],
  },
  // quiz-NV-L12-030 — Attention Deficit Hyperactivity Disorder in Children and Adults
  'q-L12-030-01': {
    vignette: { en: 'An adult assessment traces inattention and impulsivity back into primary school years.', ar: 'تقييم بالغ يتتبع عدم انتباه واندفاعاً عودة سنوات مدرسة ابتدائية.' },
    optionRationales: [
      { en: 'Toddler onset is not required and symptoms are developmentally hard distinguishing.', ar: 'بداية طفل صغير غير مطلوبة وأعراض صعبة تمييز نمائياً مبكراً.' },
      { en: 'Adult onset alone suggests another cause; childhood symptoms must be present.', ar: 'بداية بالغ وحدها تشير سبباً آخر أعراض طفولة يجب توجد.' },
      { en: 'Correct — several ADHD symptoms must begin before twelve years of age.', ar: 'صحيح — أعراض فرط حركة عدة يجب تبدأ قبل اثنتي عشرة.' },
      { en: 'Onset at that age points cognitive, mood or medical causes instead.', ar: 'بداية ذلك عمر تشير أسباباً معرفية أو مزاجية أو طبية.' },
    ],
  },
  'q-L12-030-02': {
    vignette: { en: 'A child loses homework, forgets instructions and leaves tasks unfinished daily.', ar: 'طفل يفقد واجباً وينسى تعليمات ويترك مهام غير منجزة يومياً.' },
    optionRationales: [
      { en: 'Climbing furniture constantly is hyperactive behaviour, not inattentive symptom presentation itself.', ar: 'تسلق أثاث باستمرار سلوك مفرط حركة لا عرض عدم انتباه.' },
      { en: 'Interrupting others reflects impulsivity rather than inattention in ADHD symptom clusters.', ar: 'مقاطعة آخرين تعكس اندفاعاً لا عدم انتباه مجموعات أعراض فرط.' },
      { en: 'Shouting answers is impulsive responding before questions finish, not inattentive forgetfulness.', ar: 'صراخ إجابات استجابة اندفاعية قبل انتهاء أسئلة لا نسيان عدم.' },
      { en: 'Correct — losing things and failing finish tasks are inattentive ADHD symptoms.', ar: 'صحيح — فقدان أشياء وفشل إنهاء مهام أعراض عدم انتباه.' },
    ],
  },
  'q-L12-030-03': {
    vignette: { en: 'Specialist discusses medication options after confirming ADHD diagnosis and impairment severity.', ar: 'متخصص يناقش خيارات دواء بعد تأكيد تشخيص فرط حركة وشدة.' },
    optionRationales: [
      { en: 'Correct — stimulants such as methylphenidate have strongest evidence for core ADHD symptoms.', ar: 'صحيح — منشطات كميثيلفينيدات أقوى أدلة أعراض فرط حركة جوهرية أساسية.' },
      { en: 'Antibiotics treat bacterial infection and cannot improve attention regulation in ADHD.', ar: 'مضادات حيوية تعالج عدوى بكتيرية ولا تحسن تنظيم انتباه فرط.' },
      { en: 'Anticoagulants prevent clots and have no role treating ADHD core symptoms.', ar: 'مضادات تخثر تمنع جلطات ولا دور علاج أعراض فرط جوهرية.' },
      { en: 'Diuretics remove fluid and do not treat inattention, hyperactivity or impulsivity.', ar: 'مدرات بول تزيل سوائل ولا تعالج عدم انتباه أو اندفاعاً.' },
    ],
  },
  'q-L12-030-04': {
    vignette: { en: 'Parents and teachers both report impairment at home and school settings.', ar: 'والدان ومعلمون يفيدون ضعفاً منزلاً ومدرسة إعدادات مختلفة يومية متعددة.' },
    optionRationales: [
      { en: 'High energy alone may be temperament without impairment or ADHD diagnosis.', ar: 'طاقة عالية وحدها قد مزاج دون ضعف أو تشخيص فرط.' },
      { en: 'Correct — symptoms and impairment must appear in more than one setting.', ar: 'صحيح — أعراض وضعف يجب يظهرا أكثر إعداد واحد مختلف يومياً.' },
      { en: 'Single questionnaire cannot replace developmental history, settings and differential diagnosis assessment.', ar: 'استبيان واحد لا يستبدل تاريخاً نمائياً وإعدادات وتقييم تشخيص تفريقي.' },
      { en: 'Poor grades have many causes and alone never diagnose ADHD disorder.', ar: 'درجات ضعيفة أسباب كثيرة وحدها لا تشخص اضطراب فرط أبداً.' },
    ],
  },
  'q-L12-030-05': {
    vignette: { en: 'A snoring child seems inattentive and sleepy throughout every school day.', ar: 'طفل شخير يبدو غير منتبه ونعساناً طوال كل يوم مدرسي.' },
    optionRationales: [
      { en: 'Height does not mimic inattention or explain classroom concentration difficulties present.', ar: 'طول لا يحاكي عدم انتباه أو يفسر صعوبات تركيز صفية.' },
      { en: 'Eye colour has no relationship to attention symptoms or differential diagnosis.', ar: 'لون عين بلا علاقة أعراض انتباه أو تشخيص تفريقي سريري.' },
      { en: 'Correct — sleep apnoea and hearing problems can mimic inattention and need exclusion.', ar: 'صحيح — انقطاع نفس نوم ومشكلات سمع تحاكي عدم انتباه وتستبعد.' },
      { en: 'Blood group does not cause inattention or require exclusion before diagnosis.', ar: 'فصيلة دم لا تسبب عدم انتباه أو تتطلب استبعاداً قبل.' },
    ],
  },
  'q-L12-030-06': {
    vignette: { en: 'Baseline observations are recorded before a child starts stimulant medication treatment.', ar: 'ملاحظات أساسية تسجل قبل طفل يبدأ علاج دواء منشط نفسي.' },
    optionRationales: [
      { en: 'Shoe size gives no growth or cardiovascular safety information for stimulants.', ar: 'مقاس حذاء لا يعطي نمواً أو سلامة قلب منشطات أبداً.' },
      { en: 'Hair colour is irrelevant to stimulant appetite, growth or cardiac monitoring.', ar: 'لون شعر لا علاقة شهية منشط أو نمو أو قلب.' },
      { en: 'Blood group does not guide stimulant safety monitoring in children prescribed.', ar: 'فصيلة دم لا توجه مراقبة سلامة منشط أطفال موصوفين علاجاً.' },
      { en: 'Correct — record weight, height, blood pressure and pulse before stimulant treatment.', ar: 'صحيح — سجل وزناً وطولاً وضغط دم ونبضاً قبل علاج منشط.' },
    ],
  },
  'q-L12-030-07': {
    vignette: { en: 'Lunch returns uneaten and bedtime becomes difficult after stimulant treatment begins.', ar: 'غداء يعود غير مأكول ووقت نوم يصبح صعباً بعد منشط.' },
    optionRationales: [
      { en: 'Correct — reduced appetite and sleep difficulty commonly occur with stimulant medicines.', ar: 'صحيح — شهية منخفضة وصعوبة نوم تحدثان شائعاً أدوية منشطة موصوفة.' },
      { en: 'Appetite usually falls during stimulant effect, rebounding as medicine wears off.', ar: 'شهية عادة تنخفض أثناء تأثير منشط مرتدة زوال دواء لاحقاً.' },
      { en: 'Hair growth is not a recognised common stimulant adverse effect profile.', ar: 'نمو شعر ليس ملف أثر منشط جانبي شائع معروف سريرياً.' },
      { en: 'Hearing loss does not result from standard stimulant treatment for ADHD.', ar: 'فقدان سمع لا ينتج علاج منشط قياسي فرط حركة انتباه.' },
    ],
  },
  'q-L12-030-08': {
    vignette: { en: 'Pharmacy applies controlled-drug storage and prescription rules to stimulant medication supplied.', ar: 'صيدلية تطبق قواعد تخزين ووصف أدوية مضبوطة دواء منشط مزود.' },
    optionRationales: [
      { en: 'Price does not determine controlled status; abuse potential drives legal restrictions.', ar: 'سعر لا يحدد حالة ضبط إمكان إساءة تدفع قيوداً قانونية.' },
      { en: 'Correct — misuse and diversion risk make stimulants controlled medicines requiring safeguards.', ar: 'صحيح — خطر إساءة وتحويل يجعل منشطات أدوية مضبوطة تتطلب ضمانات.' },
      { en: 'Stimulants are manufactured medicines, not herbal products exempt controlled drug regulation.', ar: 'منشطات أدوية مصنعة لا منتجات عشبية معفاة تنظيم أدوية مضبوطة.' },
      { en: 'Stimulants manage symptoms while taken; they do not cure ADHD permanently.', ar: 'منشطات تدبر أعراضاً أثناء أخذ لا تشفي فرط حركة دائماً.' },
    ],
  },
  'q-L12-030-09': {
    vignette: { en: 'Teacher redesigns lessons helping a child with ADHD concentrate and succeed.', ar: 'معلمة تعيد تصميم دروس مساعدة طفل فرط حركة يركز وينجح.' },
    optionRationales: [
      { en: 'Longer lectures exceed attention span and increase restlessness and disengagement further.', ar: 'محاضرات أطول تتجاوز مدى انتباه وتزيد قلقاً وفك ارتباط أكثر.' },
      { en: 'Removing structure removes cues and routines supporting executive function in classroom.', ar: 'إزالة بنية تزيل إشارات وروتينات تدعم وظيفة تنفيذية صف دراسي.' },
      { en: 'Correct — chunked tasks, front seating and movement breaks reduce classroom impairment.', ar: 'صحيح — مهام مجزأة وجلوس أمامي واستراحات حركة تقلل ضعفاً صفياً.' },
      { en: 'Punishing fidgeting shames neurology and worsens anxiety without improving attention skills.', ar: 'عقاب تململ يخجل أعصاباً ويفاقم قلقاً دون تحسين مهارات انتباه.' },
    ],
  },
  'q-L12-030-10': {
    vignette: { en: 'Exams approach and parent requests higher stimulant dose without prescriber review.', ar: 'امتحانات تقترب ووالدة تطلب جرعة منشط أعلى دون مراجعة واصف.' },
    optionRationales: [
      { en: 'Increasing without review risks cardiovascular, appetite, sleep and psychiatric adverse effects.', ar: 'زيادة دون مراجعة تخاطر آثار قلب وشهية ونوم ونفسية جانبية.' },
      { en: 'Secret doubling is unsafe, unlawful supply misuse and destroys prescribing trust.', ar: 'مضاعفة سرية غير آمنة إساءة إمداد غير قانونية تدمر ثقة.' },
      { en: 'Stopping before exams may worsen symptoms and needs prescriber discussion first.', ar: 'إيقاف قبل امتحانات قد يفاقم أعراضاً ويحتاج نقاش واصف أولاً.' },
      { en: 'Correct — explain risks and arrange prescriber review before any dose change.', ar: 'صحيح — اشرح مخاطر ورتب مراجعة واصف قبل أي تغيير جرعة.' },
    ],
  },
  'q-L12-030-11': {
    vignette: { en: 'An adult taking stimulants reports palpitations and tight chest during exercise.', ar: 'بالغ يأخذ منشطات يفيد خفقاناً وصدراً ضيقاً أثناء تمرين رياضي.' },
    optionRationales: [
      { en: 'Correct — check pulse and blood pressure, escalate urgently for medical review.', ar: 'صحيح — افحص نبضاً وضغط دم صعد عاجلاً مراجعة طبية فورية.' },
      { en: 'Ignoring cardiac symptoms risks arrhythmia or ischaemia progressing without assessment today.', ar: 'تجاهل أعراض قلب يخاطر اضطراب نظم أو إقفاراً يتقدم دون.' },
      { en: 'Higher stimulant dose intensifies sympathetic effects worsening palpitations and chest tightness.', ar: 'جرعة منشط أعلى تكثف تأثيرات ودية مفاقمة خفقاناً وضيق صدر.' },
      { en: 'Exercise advice before assessment could precipitate serious cardiac event during exertion.', ar: 'نصيحة تمرين قبل تقييم قد تثير حدث قلب خطيراً جهداً.' },
    ],
  },
  'q-L12-030-12': {
    vignette: { en: 'Family stores stimulant tablets where visitors and teenagers cannot access them.', ar: 'أسرة تخزن أقراص منشط حيث زوار ومراهقون لا يصلون إليها.' },
    optionRationales: [
      { en: 'Accessible bottles invite diversion, accidental ingestion and misuse by other people.', ar: 'زجاجات متاحة تدعو تحويلاً وابتلاعاً عرضياً وإساءة أشخاص آخرين منزلاً.' },
      { en: 'Correct — secure storage, supervised administration and no sharing reduce misuse risk.', ar: 'صحيح — تخزين آمن وإعطاء مشرف وعدم مشاركة يقللان خطر إساءة.' },
      { en: 'Sharing controlled stimulants is illegal and dangerous for recipients without assessment.', ar: 'مشاركة منشطات مضبوطة غير قانونية وخطيرة متلقين دون تقييم طبي.' },
      { en: 'Unlimited refills remove monitoring and increase diversion and overuse risk substantially.', ar: 'إعادة تعبئة غير محدودة تزيل مراقبة وتزيد تحويلاً وإفراطاً كثيراً.' },
    ],
  },
  // quiz-NV-L12-031 — Autism Spectrum Disorder: Communication and Care Approaches
  'q-L12-031-01': {
    vignette: { en: 'A child prefers routines, repeats phrases and finds social cues confusing.', ar: 'طفل يفضل روتينات ويكرر عبارات ويجد إشارات اجتماعية مربكة جداً.' },
    optionRationales: [
      { en: 'Progressive memory loss describes dementia, not lifelong neurodevelopmental autism spectrum condition.', ar: 'فقدان ذاكرة متقدم يصف خرفاً لا حالة طيف توحد نمائية.' },
      { en: 'Delusions indicate psychosis; autism core features are communication and repetitive patterns.', ar: 'ضلالات تشير ذهاناً سمات توحد جوهرية تواصل وأنماط متكررة سلوكية.' },
      { en: 'Hyperactivity may co-occur ADHD, but alone never defines autism spectrum disorder.', ar: 'فرط حركة قد يرافق اضطراب انتباه وحده لا يعرف توحداً.' },
      { en: 'Correct — social communication differences plus repetitive patterns characterise autism spectrum disorder.', ar: 'صحيح — اختلافات تواصل اجتماعي وأنماط متكررة تميز اضطراب طيف توحد.' },
    ],
  },
  'q-L12-031-02': {
    vignette: { en: 'Parents ask whether vaccines or their parenting caused child autism diagnosis.', ar: 'والدان يسألان إن لقاحات أو تربيتهما سببت تشخيص توحد طفل.' },
    optionRationales: [
      { en: 'Correct — autism is neurodevelopmental difference; exact cause remains complex and multifactorial.', ar: 'صحيح — توحد اختلاف نمائي عصبي سبب دقيق معقد متعدد عوامل.' },
      { en: 'Vaccine claims have been extensively disproven by large population studies worldwide.', ar: 'ادعاءات لقاح دحضت واسعاً دراسات سكانية كبيرة حول عالم كله.' },
      { en: 'Parenting style does not cause autism; blame harms families without evidence.', ar: 'أسلوب تربية لا يسبب توحداً لوم يؤذي أسراً دون أدلة.' },
      { en: 'Sugar may affect behaviour briefly but does not cause autism spectrum.', ar: 'سكر قد يؤثر سلوكاً قصيراً لكنه لا يسبب طيف توحد.' },
    ],
  },
  'q-L12-031-03': {
    vignette: { en: 'Noise and demands overwhelm an autistic child who screams and drops floor.', ar: 'ضوضاء ومطالب تغمر طفلاً متوحداً يصرخ ويسقط أرضاً فجأة تماماً.' },
    optionRationales: [
      { en: 'Discipline treats overload as wilful naughtiness and escalates distress and fear.', ar: 'انضباط يعامل غمراً شقاوة مقصودة ويصعد ضيقاً وخوفاً لدى طفل.' },
      { en: 'Correct — reduce demands, lower stimulation and allow quiet recovery time safely.', ar: 'صحيح — قلل مطالب واخفض تنبيهاً واسمح وقت تعافٍ هادئ آمن.' },
      { en: 'Restraint during meltdown risks injury and trauma unless immediate danger exists.', ar: 'تقييد أثناء انهيار يخاطر إصابة وصدمة ما لم خطر فوري.' },
      { en: 'Loud instruction adds sensory input to already overloaded nervous system further.', ar: 'تعليمة صاخبة تضيف مدخلاً حسياً جهازاً عصبياً مغموراً أصلاً أكثر.' },
    ],
  },
  'q-L12-031-04': {
    vignette: { en: 'Nurse gives washing instructions to an autistic patient on busy ward.', ar: 'ممرضة تعطي تعليمات غسل مريضاً متوحداً جناحاً مزدحماً صاخباً اليوم.' },
    optionRationales: [
      { en: 'Several rapid instructions overload processing and steps get missed or confused.', ar: 'تعليمات سريعة عدة تثقل معالجة وخطوات تفوت أو تتشوش ذهنياً.' },
      { en: 'Sarcasm and idioms require inferred meaning many autistic people find confusing.', ar: 'سخرية وتعابير تتطلب معنى مستنتجاً كثير متوحدين يجدونه مربكاً جداً.' },
      { en: 'Correct — one literal instruction at a time with processing time helps.', ar: 'صحيح — تعليمة حرفية واحدة كل مرة وقت معالجة تساعد فهماً.' },
      { en: 'Forced eye contact can feel painful and increases anxiety, hindering communication.', ar: 'تواصل عين قسري قد مؤلماً ويزيد قلقاً معيقاً تواصلاً فعالاً.' },
    ],
  },
  'q-L12-031-05': {
    vignette: { en: 'An autistic adult rocks gently while waiting in a bright clinic.', ar: 'بالغ متوحد يتأرجح بلطف منتظراً عيادة ساطعة إضاءة صاخبة نسبياً.' },
    optionRationales: [
      { en: 'Stopping regulatory movement removes coping tool and raises arousal and distress.', ar: 'إيقاف حركة تنظيمية يزيل أداة تكيف ويرفع استثارة وضيقاً نفسياً.' },
      { en: 'Rocking alone does not indicate pain; context and change matter assessment.', ar: 'تأرجح وحده لا يشير ألماً سياق وتغير يهمان تقييماً سريرياً.' },
      { en: 'Boredom assumption misses self-regulation function repetitive movements serve many autistic people.', ar: 'افتراض ملل يفوت وظيفة تنظيم ذات حركات متكررة تخدم متوحدين.' },
      { en: 'Correct — repetitive movements usually help regulate arousal and sensory input levels.', ar: 'صحيح — حركات متكررة عادة تساعد تنظيم استثارة ومستويات مدخل حسي.' },
    ],
  },
  'q-L12-031-06': {
    vignette: { en: 'A non-speaking autistic man suddenly refuses food and hits his head.', ar: 'رجل متوحد غير ناطق يرفض فجأة طعاماً ويضرب رأسه متكرراً.' },
    optionRationales: [
      { en: 'Correct — assess pain, constipation, dental and sleep problems behind behaviour change.', ar: 'صحيح — قيم ألماً وإمساكاً ومشكلات أسنان ونوم خلف تغير سلوك.' },
      { en: 'Autism does not suddenly progress; new behaviour usually signals unmet need.', ar: 'توحد لا يتقدم فجأة سلوك جديد عادة يشير حاجة غير.' },
      { en: 'Sedation masks pain source and delays diagnosis of treatable physical cause.', ar: 'تخدير يخفي مصدر ألم ويؤخر تشخيص سبب جسدي قابل علاج.' },
      { en: 'Discharge abandons assessment of pain communicated through changed behaviour patterns today.', ar: 'خروج يهجر تقييم ألم موصل أنماط سلوك متغيرة اليوم سريرياً.' },
    ],
  },
  'q-L12-031-07': {
    vignette: { en: 'Ward staff plan predictable routines for an autistic patient admission stay.', ar: 'طاقم جناح يخطط روتينات قابلة توقع إقامة دخول مريض متوحد.' },
    optionRationales: [
      { en: 'Frequent room changes destroy predictability and raise anxiety and sensory overload.', ar: 'تغييرات غرفة متكررة تدمر قابلية توقع وترفع قلقاً وغمراً حسياً.' },
      { en: 'Correct — visual schedule and consistent nurse increase predictability and reduce distress.', ar: 'صحيح — جدول بصري وممرضة متسقة يزيدان قابلية توقع ويقللان ضيقاً.' },
      { en: 'Loud background noise adds sensory load many autistic patients find overwhelming.', ar: 'ضوضاء خلفية صاخبة تضيف حملاً حسياً مرضى متوحدون يجدونه غامراً.' },
      { en: 'Unpredictable timings prevent preparation and increase anxiety about transitions between activities.', ar: 'توقيتات غير قابلة توقع تمنع تحضيراً وتزيد قلق انتقالات أنشطة.' },
    ],
  },
  'q-L12-031-08': {
    vignette: { en: 'Withdrawal and irritability replace usual interests in an autistic teenager recently.', ar: 'انسحاب وعصبية يستبدلان اهتمامات معتادة مراهق متوحد حديثاً دون تفسير.' },
    optionRationales: [
      { en: 'Fractures present physically and are not commonly missed psychiatric comorbidity pattern.', ar: 'كسور تقدم جسدياً وليست نمط مراضة نفسية فائتة شائعة أبداً.' },
      { en: 'Hearing loss matters assessment, but mood disorders are more often overlooked.', ar: 'فقدان سمع يهم تقييماً لكن اضطرابات مزاج غالباً تغفل أكثر.' },
      { en: 'Correct — anxiety and depression often missed because presentation differs in autism.', ar: 'صحيح — قلق واكتئاب غالباً يفوتان لأن عرضاً يختلف توحداً سريرياً.' },
      { en: 'Diabetes screening matters health, not commonly missed mental-health comorbidity described here.', ar: 'فحص سكري يهم صحة لا مراضة صحة نفسية فائتة موصوفة.' },
    ],
  },
  'q-L12-031-09': {
    vignette: { en: 'Parents explain triggers and communication methods that work for their child.', ar: 'والدان يشرحان مثيرات وطرق تواصل تنجح طفلهما المتوحد يومياً منزلياً.' },
    optionRationales: [
      { en: 'Blame is inaccurate and destroys partnership needed supporting autistic child effectively.', ar: 'لوم غير دقيق ويدمر شراكة لازمة دعم طفل متوحد فعالاً.' },
      { en: 'Conflicting advice increases family strain and inconsistent routines for autistic child.', ar: 'نصيحة متضاربة تزيد إجهاد أسرة وروتينات غير متسقة طفل متوحد.' },
      { en: 'Silence leaves parents without practical strategies or recognition of expertise gained.', ar: 'صمت يترك والدين دون استراتيجيات عملية أو اعتراف خبرة مكتسبة.' },
      { en: 'Correct — consistent practical guidance recognising parental expertise supports whole family wellbeing.', ar: 'صحيح — إرشاد عملي متسق اعتراف خبرة والدية يدعم عافية أسرة.' },
    ],
  },
  'q-L12-031-10': {
    vignette: { en: 'Covering ears and rocking, patient struggles in a noisy hospital bay.', ar: 'مغطياً أذنين ومتأرجحاً مريض يكافح خليج مستشفى صاخب مزدحم جداً.' },
    optionRationales: [
      { en: 'Correct — reduce noise, offer quiet space and allow recovery time.', ar: 'صحيح — قلل ضوضاء اعرض مساحة هادئة اسمح وقت تعافٍ كافٍ.' },
      { en: 'Ordering stop removes regulation strategy while sensory overload continues unaddressed around.', ar: 'أمر توقف يزيل استراتيجية تنظيم بينما غمر حسي يستمر حوله.' },
      { en: 'Restraint escalates overload and trauma when quieter environment would help safely.', ar: 'تقييد يصعد غمراً وصدمة بينما بيئة أهدأ تساعد بأمان أكثر.' },
      { en: 'Speaking louder adds auditory input to already painful sensory overload situation.', ar: 'كلام أعلى يضيف مدخلاً سمعياً وضع غمر حسي مؤلم أصلاً.' },
    ],
  },
  'q-L12-031-11': {
    vignette: { en: 'Head hitting and food refusal begin in a non-speaking autistic patient.', ar: 'ضرب رأس ورفض طعام يبدآن مريضاً متوحداً غير ناطق فجأة.' },
    optionRationales: [
      { en: 'Non-compliance label misses pain communication and delays finding treatable physical cause.', ar: 'وصف عدم امتثال يفوت تواصل ألم ويؤخر إيجاد سبب جسدي.' },
      { en: 'Correct — seek pain, dental or constipation causes using his communication method.', ar: 'صحيح — ابحث أسباب ألم أو أسنان أو إمساك طريقة تواصله.' },
      { en: 'Meal restraint escalates distress and may worsen pain-related food refusal behaviour.', ar: 'تقييد وجبات يصعد ضيقاً وقد يفاقم رفض طعام متعلق ألم.' },
      { en: 'Ignoring risks untreated dental pain, constipation or injury from head hitting.', ar: 'تجاهل يخاطر ألم أسنان غير معالج أو إمساكاً أو إصابة.' },
    ],
  },
  'q-L12-031-12': {
    vignette: { en: 'Care planning meeting discusses treatment options with an autistic adult present.', ar: 'اجتماع تخطيط رعاية يناقش خيارات علاج بالغ متوحد حاضر مشاركاً.' },
    optionRationales: [
      { en: 'Family-only decisions exclude adult whose body and life treatment affects directly.', ar: 'قرارات أسرة فقط تستبعد بالغاً جسده وحياته علاج يؤثر مباشرة.' },
      { en: 'Exclusion denies autonomy and information needed consenting or refusing treatment choices.', ar: 'استبعاد ينكر استقلالية ومعلومات لازمة موافقة أو رفض خيارات علاج.' },
      { en: 'Correct — explain accessibly, offer choices and involve him in decisions directly.', ar: 'صحيح — اشرح ميسراً اعرض خيارات أشركه قرارات مباشرة بنفسه دائماً.' },
      { en: 'Assuming incapacity from diagnosis violates rights; capacity is decision-specific assessment always.', ar: 'افتراض عجز تشخيصاً ينتهك حقوقاً أهلية تقييم قرار محدد دائماً.' },
    ],
  },
};
