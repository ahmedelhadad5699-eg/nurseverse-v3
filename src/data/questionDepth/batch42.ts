/**
 * Phase 42 question depth, batch 42 — quiz-NV-L15-022 (Palliative Care
 * Principles: Goals, Assessment and Team Roles), quiz-NV-L15-023
 * (Symptom Control at End of Life: Pain, Dyspnoea and Secretions),
 * quiz-NV-L15-024 (Breaking Bad News: Communication Frameworks and
 * Support), quiz-NV-L15-025 (Grief and Bereavement Support for Patients
 * and Families), quiz-NV-L15-026 (Advance Care Planning and End-of-Life
 * Decision Making) and quiz-NV-L15-027 (Rehabilitation Principles:
 * Goals, Teams and the Recovery Journey).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH42_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L15-022 — Palliative Care Principles: Goals, Assessment and Team Roles
  'q-L15-022-01': {
    vignette: { en: 'A patient with advanced illness asks what palliative care will actually do.', ar: 'مريض بمرض متقدم يسأل عما ستفعله الرعاية التلطيفية فعلاً.' },
    optionRationales: [
      { en: 'Curing disease is the aim of curative treatment, not this approach.', ar: 'شفاء المرض هدف العلاج الشفائي، لا هذا النهج.' },
      { en: 'Correct — it eases suffering and supports quality of life at any stage.', ar: 'صحيح — تخفف المعاناة وتدعم جودة الحياة في أي مرحلة.' },
      { en: 'Shortening life is never the intention of palliative care.', ar: 'تقصير الحياة ليس أبداً قصد الرعاية التلطيفية.' },
      { en: 'It can run alongside disease treatment rather than replacing it.', ar: 'يمكن أن تسير بجانب علاج المرض بدلاً من استبداله.' },
    ],
  },
  'q-L15-022-02': {
    vignette: { en: 'A newly diagnosed patient wonders whether palliative care means treatment ends.', ar: 'مريض مشخص حديثاً يتساءل إن كانت الرعاية التلطيفية تعني انتهاء العلاج.' },
    optionRationales: [
      { en: 'Waiting until the final week wastes months of possible support.', ar: 'الانتظار حتى الأسبوع الأخير يهدر شهوراً من دعم ممكن.' },
      { en: 'Correct — early integration alongside treatment improves quality of life.', ar: 'صحيح — الدمج المبكر بجانب العلاج يحسّن جودة الحياة.' },
      { en: 'It does not need treatment to stop before it can help.', ar: 'لا تحتاج توقف العلاج قبل أن تستطيع المساعدة.' },
      { en: 'It is delivered in homes and hospitals, not hospice alone.', ar: 'تُقدم في البيوت والمستشفيات، لا في الهوسبيس وحده.' },
    ],
  },
  'q-L15-022-03': {
    vignette: { en: 'Pain is controlled, yet a patient remains deeply distressed and withdrawn.', ar: 'الألم مضبوط، ومع ذلك يبقى مريض مضطرباً بشدة ومنسحباً.' },
    optionRationales: [
      { en: 'Physical symptoms alone miss much of the suffering present.', ar: 'الأعراض الجسدية وحدها تفوّت كثيراً من المعاناة الموجودة.' },
      { en: 'Correct — total pain spans physical, psychological, social and spiritual needs.', ar: 'صحيح — الألم الكلي يشمل حاجات جسدية ونفسية واجتماعية وروحية.' },
      { en: 'Tumour size says nothing about how the person is coping.', ar: 'حجم الورم لا يقول شيئاً عن كيفية تأقلم الشخص.' },
      { en: 'Family views matter, but never replace assessing the patient.', ar: 'آراء الأسرة مهمة، لكنها لا تحل أبداً محل تقييم المريض.' },
    ],
  },
  'q-L15-022-04': {
    vignette: { en: 'One patient wants time at home; another wants to see a grandchild born.', ar: 'مريض يريد وقتاً في البيت؛ وآخر يريد رؤية حفيد يولد.' },
    optionRationales: [
      { en: 'The question is a conversation opener, not form filling.', ar: 'السؤال فاتح محادثة، وليس ملء استمارة.' },
      { en: 'Correct — stated priorities should shape every decision in the plan.', ar: 'صحيح — الأولويات المعلنة يجب أن تشكّل كل قرار في الخطة.' },
      { en: 'Priorities guide care; they do not predict how long remains.', ar: 'الأولويات توجه الرعاية؛ ولا تتنبأ بكم تبقى.' },
      { en: 'Drug amounts belong to prescribers, not to this question.', ar: 'كميات الدواء تخص الواصفين، لا هذا السؤال.' },
    ],
  },
  'q-L15-022-05': {
    vignette: { en: 'A family fears referral means the team is giving up on their mother.', ar: 'أسرة تخشى أن تعني الإحالة أن الفريق يستسلم بشأن أمهم.' },
    optionRationales: [
      { en: 'Referral adds support; it is not abandonment of the patient.', ar: 'الإحالة تضيف دعماً؛ وليست تخلياً عن المريض.' },
      { en: 'Correct — early referral builds trust and controls symptoms sooner.', ar: 'صحيح — الإحالة المبكرة تبني الثقة وتضبط الأعراض أبكر.' },
      { en: 'Good symptom control does not shorten a patient life.', ar: 'ضبط الأعراض الجيد لا يقصّر حياة مريض.' },
      { en: 'Avoiding referral leaves suffering unmanaged for longer.', ar: 'تجنب الإحالة يترك المعاناة بلا إدارة لوقت أطول.' },
    ],
  },
  'q-L15-022-06': {
    vignette: { en: 'Treatment options run out and a nurse searches for honest words.', ar: 'تنفد خيارات العلاج وتبحث ممرضة عن كلمات صادقة.' },
    optionRationales: [
      { en: 'Asking what matters invites the patient priorities into care.', ar: 'سؤال ما يهم يدعو أولويات المريض إلى الرعاية.' },
      { en: 'Correct — that phrase sounds like abandonment while care continues differently.', ar: 'صحيح — تلك العبارة تبدو تخلياً بينما تستمر الرعاية بشكل مختلف.' },
      { en: 'Promising comfort reassures that care has not ended.', ar: 'الوعد بالراحة يطمئن أن الرعاية لم تنتهِ.' },
      { en: 'Offering conversation respects the patient readiness to talk.', ar: 'عرض المحادثة يحترم استعداد المريض للحديث.' },
    ],
  },
  'q-L15-022-07': {
    vignette: { en: 'Symptoms shift overnight and someone must link the whole team together.', ar: 'تتغير الأعراض ليلاً ويجب أن يربط أحد الفريق كله معاً.' },
    optionRationales: [
      { en: 'Correct — continuous nursing presence notices change and coordinates the team.', ar: 'صحيح — الحضور التمريضي المستمر يلاحظ التغير وينسق الفريق.' },
      { en: 'Imaging staff contribute scans, not day-to-day coordination.', ar: 'طاقم التصوير يساهم بصور، لا بتنسيق يومي.' },
      { en: 'Porters move patients and equipment, not care plans.', ar: 'الحمالون ينقلون مرضى ومعدات، لا خطط رعاية.' },
      { en: 'Administrators support services rather than coordinate clinical care.', ar: 'الإداريون يدعمون خدمات بدلاً من تنسيق رعاية سريرية.' },
    ],
  },
  'q-L15-022-08': {
    vignette: { en: 'A patient says the pain is everywhere, though the tumour is small.', ar: 'يقول مريض إن الألم في كل مكان، رغم أن الورم صغير.' },
    optionRationales: [
      { en: 'Nociceptive pain is only one strand of total suffering.', ar: 'الألم المستقبلي خيط واحد فقط من المعاناة الكلية.' },
      { en: 'Correct — emotional, social and spiritual suffering amplify physical pain.', ar: 'صحيح — المعاناة العاطفية والاجتماعية والروحية تضخم الألم الجسدي.' },
      { en: 'A score measures intensity, not the whole experience.', ar: 'الدرجة تقيس الشدة، لا التجربة كلها.' },
      { en: 'Nerve pain may contribute but rarely explains everything.', ar: 'ألم العصب قد يساهم لكنه نادراً يفسر كل شيء.' },
    ],
  },
  'q-L15-022-09': {
    vignette: { en: 'A patient who knows the prognosis still plans a family celebration.', ar: 'مريض يعرف الإنذار ما زال يخطط لاحتفال عائلي.' },
    optionRationales: [
      { en: 'Honesty does not require stripping away every hope.', ar: 'الصدق لا يتطلب نزع كل أمل.' },
      { en: 'Correct — hope shifts toward comfort, time and dignity instead.', ar: 'صحيح — الأمل يتحول نحو الراحة والوقت والكرامة بدلاً من ذلك.' },
      { en: 'Avoiding hope talk silences something patients value deeply.', ar: 'تجنب حديث الأمل يسكت شيئاً يقدّره المرضى بشدة.' },
      { en: 'Hope for achievable things is realistic, not false.', ar: 'الأمل في أشياء قابلة للتحقق واقعي، لا زائف.' },
    ],
  },
  'q-L15-022-10': {
    vignette: { en: 'A family cannot afford care at home and feels overwhelmed.', ar: 'أسرة لا تستطيع تحمل رعاية في البيت وتشعر بالإرهاق.' },
    optionRationales: [
      { en: 'Correct — social work arranges benefits, care packages and family support.', ar: 'صحيح — العمل الاجتماعي يرتب مزايا وحزم رعاية ودعم أسرة.' },
      { en: 'Imaging staff do not manage finances or care packages.', ar: 'طاقم التصوير لا يدير ماليات أو حزم رعاية.' },
      { en: 'Pharmacists advise medicines, not household practical needs.', ar: 'الصيادلة ينصحون بالأدوية، لا بالحاجات المنزلية العملية.' },
      { en: 'Physiotherapists restore movement, not financial support arrangements.', ar: 'أخصائيو العلاج الطبيعي يستعيدون الحركة، لا ترتيبات دعم مالي.' },
    ],
  },
  'q-L15-022-11': {
    vignette: { en: 'Mid-conversation a patient breaks down and tears flow freely.', ar: 'في منتصف محادثة ينهار مريض وتتدفق الدموع بحرية.' },
    optionRationales: [
      { en: 'Changing subject tells the patient feelings are unwelcome here.', ar: 'تغيير الموضوع يقول للمريض إن المشاعر غير مرحب بها هنا.' },
      { en: 'Correct — quiet presence and acknowledgement let emotion be expressed safely.', ar: 'صحيح — الحضور الهادئ والإقرار يتيحان التعبير عن العاطفة بأمان.' },
      { en: 'Leaving abandons the patient at their most vulnerable moment.', ar: 'المغادرة تتخلى عن المريض في أضعف لحظاته.' },
      { en: 'Promising recovery is dishonest and breaks trust later.', ar: 'الوعد بالشفاء غير صادق ويكسر الثقة لاحقاً.' },
    ],
  },
  'q-L15-022-12': {
    vignette: { en: 'Last week breathlessness dominated; today nausea and fear lead.', ar: 'الأسبوع الماضي هيمن ضيق النفس؛ واليوم يقود الغثيان والخوف.' },
    optionRationales: [
      { en: 'A single admission assessment quickly becomes outdated information.', ar: 'تقييم دخول واحد يصبح سريعاً معلومات قديمة.' },
      { en: 'Correct — symptoms and priorities shift, so assessment must repeat regularly.', ar: 'صحيح — الأعراض والأولويات تتغير، فالتقييم يجب أن يتكرر بانتظام.' },
      { en: 'Scans show disease, not how the patient feels today.', ar: 'الصور تظهر المرض، لا كيف يشعر المريض اليوم.' },
      { en: 'Families contribute observations, but assessment remains professional work.', ar: 'الأسر تساهم بملاحظات، لكن التقييم يبقى عملاً مهنياً.' },
    ],
  },
  // quiz-NV-L15-023 — Symptom Control at End of Life: Pain, Dyspnoea and Secretions
  'q-L15-023-01': {
    vignette: { en: 'A dying patient can no longer swallow tablets safely at all.', ar: 'مريض محتضر لم يعد يستطيع بلع أقراص بأمان إطلاقاً.' },
    optionRationales: [
      { en: 'Oral medicine risks choking and aspiration when swallowing fails.', ar: 'الدواء الفموي يخاطر بالاختناق والاستنشاق عند فشل البلع.' },
      { en: 'Correct — subcutaneous or intravenous routes keep comfort possible without swallowing.', ar: 'صحيح — الطرق تحت الجلد أو الوريدية تبقي الراحة ممكنة بلا بلع.' },
      { en: 'Rectal administration is an option sometimes, not the only one.', ar: 'الإعطاء الشرجي خيار أحياناً، وليس الوحيد.' },
      { en: 'Withholding analgesia abandons the patient to preventable pain.', ar: 'حجب المسكن يتخلى عن المريض لألم يمكن منعه.' },
    ],
  },
  'q-L15-023-02': {
    vignette: { en: 'A nurse worries that easing pain might hasten a patient death.', ar: 'تقلق ممرضة أن تخفيف الألم قد يعجّل موت مريض.' },
    optionRationales: [
      { en: 'Amounts still follow prescription and titration to effect.', ar: 'الكميات ما زالت تتبع الوصفة والمعايرة حسب التأثير.' },
      { en: 'Correct — intention is relief of suffering, even if life may shorten.', ar: 'صحيح — القصد تخفيف المعاناة، حتى لو قد تقصر الحياة.' },
      { en: 'Euthanasia intends death itself, which this principle excludes.', ar: 'القتل الرحيم يقصد الموت نفسه، وهو ما يستبعده هذا المبدأ.' },
      { en: 'Withholding analgesia causes suffering the principle exists to prevent.', ar: 'حجب المسكن يسبب معاناة وُجد المبدأ لمنعها.' },
    ],
  },
  'q-L15-023-03': {
    vignette: { en: 'A patient gasps with air hunger despite a normal oxygen level.', ar: 'مريض يلهث بجوع هواء رغم مستوى أكسجين طبيعي.' },
    optionRationales: [
      { en: 'High-flow oxygen helps hypoxia, not breathlessness for everyone.', ar: 'الأكسجين عالي التدفق يساعد نقص الأكسجين، لا ضيق نفس الجميع.' },
      { en: 'Correct — prescribed opioids, moving air and upright posture ease air hunger.', ar: 'صحيح — الأفيونات الموصوفة وهواء متحرك ووضع منتصب تخفف جوع الهواء.' },
      { en: 'Restricting fluids alone does not settle breathlessness distress.', ar: 'تقييد السوائل وحده لا يهدئ ضيق ضيق النفس.' },
      { en: 'Sedation is reserved for refractory distress, not routine care.', ar: 'التخدير المهدئ محفوظ لضيق مستعصٍ، لا رعاية روتينية.' },
    ],
  },
  'q-L15-023-04': {
    vignette: { en: 'A mask dries a patient mouth while saturation remains acceptable.', ar: 'قناع يجفف فم مريض بينما يبقى التشبع مقبولاً.' },
    optionRationales: [
      { en: 'Correct — oxygen helps breathlessness mainly when the patient is hypoxic.', ar: 'صحيح — الأكسجين يساعد ضيق النفس أساساً عند نقص أكسجين المريض.' },
      { en: 'Routine oxygen adds mask discomfort without relieving air hunger.', ar: 'الأكسجين الروتيني يضيف إزعاج قناع دون تخفيف جوع هواء.' },
      { en: 'Withholding it during hypoxia would worsen breathlessness needlessly.', ar: 'حجبه أثناء نقص الأكسجين سيفاقم ضيق النفس بلا داعٍ.' },
      { en: 'Time of day does not decide whether oxygen helps.', ar: 'وقت اليوم لا يقرر إن كان الأكسجين يساعد.' },
    ],
  },
  'q-L15-023-05': {
    vignette: { en: 'Rattling secretions echo from a patient too weak to cough.', ar: 'إفرازات مخشخشة تتردد من مريض أضعف من أن يسعل.' },
    optionRationales: [
      { en: 'Deep suction rarely reaches secretions and causes real distress.', ar: 'الشفط العميق نادراً يصل للإفرازات ويسبب ضيقاً حقيقياً.' },
      { en: 'Correct — repositioning and prescribed anticholinergics reduce pooled secretions gently.', ar: 'صحيح — تغيير الوضع ومضادات كولين موصوفة تقلل إفرازات متجمعة بلطف.' },
      { en: 'Extra fluids can increase secretions rather than clear them.', ar: 'سوائل إضافية قد تزيد الإفرازات بدلاً من تنظيفها.' },
      { en: 'Hourly nebulisers add burden without addressing pooled secretions.', ar: 'رذاذات كل ساعة تضيف عبئاً دون معالجة إفرازات متجمعة.' },
    ],
  },
  'q-L15-023-06': {
    vignette: { en: 'Relatives flinch at every rattling breath from the bedside.', ar: 'الأقارب يجفلون عند كل نفس مخشخش من جانب السرير.' },
    optionRationales: [
      { en: 'Calling it choking frightens family and misreads the sign.', ar: 'تسميته اختناقاً تخيف الأسرة وتسيء قراءة العلامة.' },
      { en: 'Correct — honest explanation relieves family distress about noisy breathing.', ar: 'صحيح — الشرح الصادق يخفف ضيق الأسرة حول التنفس الصاخب.' },
      { en: 'Intubation contradicts comfort goals in the dying phase.', ar: 'التنبيب يناقض أهداف الراحة في مرحلة الاحتضار.' },
      { en: 'Noisy secretions signal dying, never recovery from illness.', ar: 'الإفرازات الصاخبة تشير للاحتضار، لا للتعافي من مرض أبداً.' },
    ],
  },
  'q-L15-023-07': {
    vignette: { en: 'Meals return untouched and sips of water are refused.', ar: 'وجبات تعود بلا لمس ورشفات ماء تُرفض.' },
    optionRationales: [
      { en: 'A feeding tube adds burden without restoring appetite.', ar: 'أنبوب تغذية يضيف عبئاً دون استعادة شهية.' },
      { en: 'Correct — explain dying changes, give mouth care and respect refusal.', ar: 'صحيح — اشرح تغيرات الاحتضار وقدم عناية فم واحترم الرفض.' },
      { en: 'Forcing fluids causes distress and possible aspiration harm.', ar: 'إجبار سوائل يسبب ضيقاً وضرر استنشاق محتملاً.' },
      { en: 'Routine intravenous fluids can worsen secretions and swelling.', ar: 'سوائل وريدية روتينية قد تفاقم إفرازات وتورماً.' },
    ],
  },
  'q-L15-023-08': {
    vignette: { en: 'A medicine chart still lists prevention drugs for distant years.', ar: 'جدول أدوية ما زال يدرج أدوية وقاية لسنوات بعيدة.' },
    optionRationales: [
      { en: 'Analgesia protects comfort now and must continue reliably.', ar: 'المسكن يحمي الراحة الآن ويجب أن يستمر بثبات.' },
      { en: 'Correct — long-term preventive drugs add pill burden without short-term benefit.', ar: 'صحيح — أدوية وقاية طويلة الأمد تضيف عبء أقراص بلا فائدة قصيرة.' },
      { en: 'Stopping seizure protection risks distressing convulsions returning.', ar: 'إيقاف حماية النوبات يخاطر بعودة تشنجات مضيقة.' },
      { en: 'Sedation for distress serves comfort in final days.', ar: 'التخدير المهدئ للضيق يخدم الراحة في أيام أخيرة.' },
    ],
  },
  'q-L15-023-09': {
    vignette: { en: 'An unconscious patient grimaces and guards during turning.', ar: 'مريض فاقد وعي يعبس ويحمي نفسه أثناء التقليب.' },
    optionRationales: [
      { en: 'Numeric scales need a patient who can report pain.', ar: 'مقاييس رقمية تحتاج مريضاً يستطيع الإبلاغ عن ألم.' },
      { en: 'Correct — behavioural observation reads expression, guarding and restlessness as pain.', ar: 'صحيح — ملاحظة سلوكية تقرأ تعبيراً وحماية وتململاً كألم.' },
      { en: 'Blood pressure alone neither confirms nor excludes pain.', ar: 'ضغط الدم وحده لا يؤكد ألماً ولا ينفيه.' },
      { en: 'Temperature reflects infection or environment, not pain intensity.', ar: 'الحرارة تعكس عدوى أو بيئة، لا شدة ألم.' },
    ],
  },
  'q-L15-023-10': {
    vignette: { en: 'Pain keeps returning before the next as-needed dose is requested.', ar: 'ألم يعود باستمرار قبل طلب جرعة عند الحاجة التالية.' },
    optionRationales: [
      { en: 'Waiting for requests lets pain rebuild between every dose.', ar: 'انتظار طلبات يتيح ألماً يعيد بناء نفسه بين جرعات.' },
      { en: 'Correct — regular analgesia plus breakthrough doses prevents pain returning.', ar: 'صحيح — مسكن منتظم إضافة لجرعات اختراق يمنع عودة ألم.' },
      { en: 'Once daily leaves long uncovered gaps of suffering.', ar: 'مرة يومياً تترك فجوات طويلة غير مغطاة من معاناة.' },
      { en: 'Family requests support assessment but never replace regular dosing.', ar: 'طلبات أسرة تدعم تقييماً لكنها لا تحل محل جرعات منتظمة.' },
    ],
  },
  'q-L15-023-11': {
    vignette: { en: 'Exhausted relatives have not slept or eaten for days.', ar: 'أقارب منهكون لم يناموا أو يأكلوا منذ أيام.' },
    optionRationales: [
      { en: 'Sending family away removes their chance to be present.', ar: 'إبعاد الأسرة ينزع فرصتهم أن يكونوا حاضرين.' },
      { en: 'Correct — clear information, rest permission and practical help sustain families.', ar: 'صحيح — معلومات واضحة وإذن راحة ومساعدة عملية تسند أسراً.' },
      { en: 'Silence about prognosis fuels fear and sudden shock.', ar: 'صمت حول إنذار يغذي خوفاً وصدمة مفاجئة.' },
      { en: 'Keeping them busy avoids needs rather than meeting them.', ar: 'إشغالهم يتجنب حاجات بدلاً من تلبيتها.' },
    ],
  },
  'q-L15-023-12': {
    vignette: { en: 'A patient sleeps most of the day and breathes irregularly.', ar: 'مريض ينام معظم اليوم ويتنفس بغير انتظام.' },
    optionRationales: [
      { en: 'Rising appetite suggests recovery, not approaching death.', ar: 'شهية صاعدة توحي بتعافٍ، لا باقتراب موت.' },
      { en: 'Correct — drowsiness, falling intake and altered breathing mark dying.', ar: 'صحيح — نعاس ومدخول هابط وتنفس متغير يميز الاحتضار.' },
      { en: 'Improving mobility points away from the dying phase.', ar: 'حركة متحسنة تشير بعيداً عن مرحلة الاحتضار.' },
      { en: 'Blood pressure typically falls as death approaches instead.', ar: 'ضغط الدم ينخفض عادة مع اقتراب موت بدلاً من ذلك.' },
    ],
  },
  // quiz-NV-L15-024 — Breaking Bad News: Communication Frameworks and Support
  'q-L15-024-01': {
    vignette: { en: 'Scan results are ready and a patient waits anxiously outside.', ar: 'نتائج صورة جاهزة ومريض ينتظر بقلق في الخارج.' },
    optionRationales: [
      { en: 'Paperwork can wait until the patient understands the news.', ar: 'الأوراق تستطيع الانتظار حتى يفهم المريض الخبر.' },
      { en: 'Correct — baseline knowledge and wishes shape how news is given.', ar: 'صحيح — معرفة أساسية ورغبات تشكّل كيف يُعطى الخبر.' },
      { en: 'Family involvement follows patient wishes, not automatic calling.', ar: 'مشاركة أسرة تتبع رغبات مريض، لا اتصالاً تلقائياً.' },
      { en: 'Booking scans before discussion puts process before person.', ar: 'حجز صور قبل نقاش يضع إجراءً قبل شخص.' },
    ],
  },
  'q-L15-024-02': {
    vignette: { en: 'A corridor conversation risks strangers overhearing devastating news.', ar: 'محادثة ممر تخاطر بسماع غرباء خبراً مدمراً.' },
    optionRationales: [
      { en: 'A busy corridor offers neither privacy nor time.', ar: 'ممر مزدحم لا يقدم خصوصية ولا وقتاً.' },
      { en: 'Correct — private seated setting without interruptions protects dignity and reaction.', ar: 'صحيح — مكان خاص جلوساً بلا مقاطعات يحمي كرامة ورد فعل.' },
      { en: 'The nurses station is public and constantly interrupted.', ar: 'محطة تمريض عامة ومقاطعة باستمرار.' },
      { en: 'Waiting areas expose emotion to an unwanted audience.', ar: 'مناطق انتظار تعرّض عاطفة لجمهور غير مرغوب.' },
    ],
  },
  'q-L15-024-03': {
    vignette: { en: 'A clinician pauses before delivering a serious diagnosis aloud.', ar: 'طبيب يتوقف قبل إعطاء تشخيص خطير بصوت عالٍ.' },
    optionRationales: [
      { en: 'Blunt full disclosure without warning maximises shock impact.', ar: 'كشف كامل فظ بلا تحذير يعظم أثر صدمة.' },
      { en: 'Correct — signalling difficult news lets the patient prepare to listen.', ar: 'صحيح — إشارة لخبر صعب تتيح مريضاً يستعد للإصغاء.' },
      { en: 'Avoiding the topic leaves the patient unprepared entirely.', ar: 'تجنب موضوع يترك مريضاً غير مستعد تماماً.' },
      { en: 'Family first bypasses the patient right to know.', ar: 'أسرة أولاً تتجاوز حق مريض في معرفة.' },
    ],
  },
  'q-L15-024-04': {
    vignette: { en: 'Euphemisms leave a patient unsure whether cancer was mentioned.', ar: 'تلطيفات تترك مريضاً غير متأكد إن ذُكر سرطان.' },
    optionRationales: [
      { en: 'Coded wording forces decoding during an already hard moment.', ar: 'صياغة مشفرة تجبر فك شفرة أثناء لحظة صعبة أصلاً.' },
      { en: 'Correct — plain words are kinder and allow immediate clarifying questions.', ar: 'صحيح — كلمات بسيطة ألطف وتتيح أسئلة توضيح فورية.' },
      { en: 'Vague delay language hides truth the patient needs.', ar: 'لغة تأجيل غامضة تخفي حقيقة يحتاجها مريض.' },
      { en: 'Minimising wording understates seriousness and breeds confusion later.', ar: 'صياغة مصغرة تقلل خطورة وتولد ارتباكاً لاحقاً.' },
    ],
  },
  'q-L15-024-05': {
    vignette: { en: 'The headline lands and the room falls completely silent.', ar: 'يصل العنوان وتسقط الغرفة في صمت كامل.' },
    optionRationales: [
      { en: 'Flooding facts prevents emotional processing of the headline.', ar: 'إغراق حقائق يمنع معالجة عاطفية للعنوان.' },
      { en: 'Correct — pausing gives space for reaction that must come first.', ar: 'صحيح — توقف يعطي مساحة لرد فعل يجب أن يأتي أولاً.' },
      { en: 'Leaving abandons the patient with unprocessed devastating news.', ar: 'مغادرة تتخلى عن مريض بخبر مدمر غير معالج.' },
      { en: 'Changing subject signals discomfort and closes conversation down.', ar: 'تغيير موضوع يشير لانزعاج ويغلق محادثة.' },
    ],
  },
  'q-L15-024-06': {
    vignette: { en: 'A patient shouts that the team should have found it sooner.', ar: 'مريض يصرخ أن الفريق كان يجب أن يجده أبكر.' },
    optionRationales: [
      { en: 'Defending the team turns grief into an argument.', ar: 'دفاع عن فريق يحوّل حزناً إلى جدال.' },
      { en: 'Correct — acknowledging anger without defensiveness keeps relationship open.', ar: 'صحيح — إقرار غضب بلا دفاعية يبقي علاقة مفتوحة.' },
      { en: 'Leaving immediately confirms fears of abandonment after news.', ar: 'مغادرة فورية تؤكد مخاوف تخلي بعد خبر.' },
      { en: 'Ordering calm dismisses emotion and escalates distress further.', ar: 'أمر هدوء يرفض عاطفة ويصعّد ضيقاً أكثر.' },
    ],
  },
  'q-L15-024-07': {
    vignette: { en: 'A patient nods politely but looks lost and overwhelmed.', ar: 'مريض يومئ بأدب لكنه يبدو تائهاً ومثقلاً.' },
    optionRationales: [
      { en: 'Polite yes answers often hide complete misunderstanding underneath.', ar: 'إجابات نعم مهذبة تخفي غالباً سوء فهم كاملاً تحتها.' },
      { en: 'Correct — teach-back reveals whether message was actually received accurately.', ar: 'صحيح — إعادة شرح تكشف إن وصلت رسالة بدقة فعلاً.' },
      { en: 'Reading notes aloud tests hearing, not understanding achieved.', ar: 'قراءة ملاحظات بصوت تختبر سمعاً، لا فهماً محققاً.' },
      { en: 'Leaflets support conversation but never confirm understanding alone.', ar: 'منشورات تدعم محادثة لكنها لا تؤكد فهماً وحدها أبداً.' },
    ],
  },
  'q-L15-024-08': {
    vignette: { en: 'Relatives beg staff never to tell their father his diagnosis.', ar: 'أقارب يتوسلون طاقماً ألا يخبر أباهم تشخيصه أبداً.' },
    optionRationales: [
      { en: 'Agreeing immediately overrides the patient own information rights.', ar: 'موافقة فورية تتجاوز حقوق معلومات مريض نفسه.' },
      { en: 'Correct — explore reasons and ask patient what they want known.', ar: 'صحيح — استكشف أسباباً واسأل مريضاً عما يريد معرفته.' },
      { en: 'Forcing full disclosure ignores a possible wish not knowing.', ar: 'إجبار كشف كامل يتجاهل رغبة محتملة بعدم معرفة.' },
      { en: 'Refusing family discussion loses trust and useful context.', ar: 'رفض نقاش أسرة يفقد ثقة وسياقاً مفيداً.' },
    ],
  },
  'q-L15-024-09': {
    vignette: { en: 'A patient speaks little English and news is complex.', ar: 'مريض يتكلم إنجليزية قليلة وخبر معقد.' },
    optionRationales: [
      { en: 'Children face burden, inaccuracy and confidentiality breaches interpreting.', ar: 'أطفال يواجهون عبئاً وعدم دقة وخرق سرية بالترجمة.' },
      { en: 'Correct — professional interpreters protect accuracy and confidentiality for everyone.', ar: 'صحيح — مترجمون مهنيون يحمون دقة وسرية للجميع.' },
      { en: 'Another patient lacks training and breaches privacy badly.', ar: 'مريض آخر يفتقر تدريباً ويخرق خصوصية بشدة.' },
      { en: 'Saving time this way risks dangerous misunderstanding later.', ar: 'توفير وقت هكذا يخاطر بسوء فهم خطر لاحقاً.' },
    ],
  },
  'q-L15-024-10': {
    vignette: { en: 'The conversation ends and details already blur for the patient.', ar: 'تنتهي محادثة وتفاصيل تبهت أصلاً لدى مريض.' },
    optionRationales: [
      { en: 'Silent departure leaves questions and next steps unclear.', ar: 'مغادرة صامتة تترك أسئلة وخطوات تالية غير واضحة.' },
      { en: 'Correct — summary, written plan and chosen contacts reduce later confusion.', ar: 'صحيح — ملخص وخطة مكتوبة وجهات مختارة تقلل ارتباكاً لاحقاً.' },
      { en: 'Telling whole ward destroys confidentiality and patient trust.', ar: 'إخبار جناح كامل يدمر سرية وثقة مريض.' },
      { en: 'Avoidance after news feels like abandonment to patients.', ar: 'تجنب بعد خبر يبدو تخلياً لمرضى.' },
    ],
  },
  'q-L15-024-11': {
    vignette: { en: 'A patient asks whether honesty means giving up hope.', ar: 'مريض يسأل إن كان صدق يعني تخلياً عن أمل.' },
    optionRationales: [
      { en: 'Honesty can redirect hope rather than destroy it.', ar: 'صدق يستطيع إعادة توجيه أمل بدلاً من تدميره.' },
      { en: 'Correct — hope changes shape toward comfort, time and dignity.', ar: 'صحيح — أمل يغير شكله نحو راحة ووقت وكرامة.' },
      { en: 'Withholding information undermines decisions hope depends upon.', ar: 'حجب معلومات يقوّض قرارات يعتمد عليها أمل.' },
      { en: 'Statistics alone rarely answer what patients actually fear.', ar: 'إحصاءات وحدها نادراً تجيب ما يخشاه مرضى فعلاً.' },
    ],
  },
  'q-L15-024-12': {
    vignette: { en: 'Night staff need to know what a patient was told.', ar: 'طاقم ليل يحتاج معرفة ما قيل لمريض.' },
    optionRationales: [
      { en: 'No record guarantees inconsistent messages between team members.', ar: 'غياب سجل يضمن رسائل متناقضة بين أعضاء فريق.' },
      { en: 'Correct — attendees, discussion and agreed plan support continuity safely.', ar: 'صحيح — حضور ونقاش وخطة متفق عليها تدعم استمرارية بأمان.' },
      { en: 'Diagnosis alone omits understanding, wishes and plan details.', ar: 'تشخيص وحده يحذف فهماً ورغبات وتفاصيل خطة.' },
      { en: 'Opinion about reaction adds judgement without useful facts.', ar: 'رأي حول رد فعل يضيف حكماً بلا حقائق مفيدة.' },
    ],
  },
  // quiz-NV-L15-025 — Grief and Bereavement Support for Patients and Families
  'q-L15-025-01': {
    vignette: { en: 'A widow cries daily weeks after her husband death.', ar: 'أرملة تبكي يومياً بعد أسابيع من موت زوجها.' },
    optionRationales: [
      { en: 'Labelling normal grief illness pathologises a human response.', ar: 'وصف حزن طبيعي بمرض يمرض استجابة إنسانية.' },
      { en: 'Correct — grief is normal response to loss needing support.', ar: 'صحيح — حزن استجابة طبيعية لفقد تحتاج دعماً.' },
      { en: 'Weakness framing shames people for loving someone lost.', ar: 'تأطير ضعف يخجل ناساً لحب شخص مفقود.' },
      { en: 'Drugs do not treat ordinary grief or replace support.', ar: 'أدوية لا تعالج حزناً عادياً ولا تحل محل دعم.' },
    ],
  },
  'q-L15-025-02': {
    vignette: { en: 'A daughter grieves while her mother still lives.', ar: 'ابنة تحزن بينما أمها ما زالت حية.' },
    optionRationales: [
      { en: 'Grief often begins long before death actually occurs.', ar: 'حزن يبدأ غالباً قبل حدوث موت فعلاً بوقت.' },
      { en: 'Correct — anticipatory grief grows as approaching loss becomes real.', ar: 'صحيح — حزن استباقي ينمو مع صيرورة فقد مقترب حقيقياً.' },
      { en: 'Adults experience anticipatory grief as intensely as children.', ar: 'بالغون يختبرون حزناً استباقياً بشدة أطفال نفسها.' },
      { en: 'Expected deaths allow anticipatory grief; sudden ones prevent it.', ar: 'وفيات متوقعة تتيح حزناً استباقياً؛ ومفاجئة تمنعه.' },
    ],
  },
  'q-L15-025-03': {
    vignette: { en: 'Well-meaning words land badly on a newly bereaved family.', ar: 'كلمات حسنة نية تقع سيئاً على أسرة مفجوعة حديثاً.' },
    optionRationales: [
      { en: 'Simple sorrow acknowledges loss without minimising it away.', ar: 'أسف بسيط يقر بفقد دون تصغيره بعيداً.' },
      { en: 'Correct — at-least phrases minimise loss and close conversation down.', ar: 'صحيح — عبارات على الأقل تصغر فقداً وتغلق محادثة.' },
      { en: 'Inviting stories honours the person who has died.', ar: 'دعوة قصص تكرم شخصاً قد مات.' },
      { en: 'Offering presence gives family choice about company now.', ar: 'عرض حضور يعطي أسرة اختياراً حول رفقة الآن.' },
    ],
  },
  'q-L15-025-04': {
    vignette: { en: 'Neighbours want help but a bereaved man declines everything.', ar: 'جيران يريدون مساعدة لكن رجلاً مفجوعاً يرفض كل شيء.' },
    optionRationales: [
      { en: 'Vague offers require energy bereaved people rarely have.', ar: 'عروض غامضة تتطلب طاقة نادراً يملكها مفجوعون.' },
      { en: 'Correct — specific practical help is easier to accept gratefully.', ar: 'صحيح — مساعدة عملية محددة أسهل قبولاً بامتنان.' },
      { en: 'Move-on advice rushes grief and damages trust quickly.', ar: 'نصيحة تجاوز تعجّل حزناً وتضر ثقة سريعاً.' },
      { en: 'Avoidance leaves bereaved people isolated with practical burdens.', ar: 'تجنب يترك مفجوعين معزولين بأعباء عملية.' },
    ],
  },
  'q-L15-025-05': {
    vignette: { en: 'Years pass yet a father cannot work or function.', ar: 'سنوات تمر ومع ذلك أب لا يستطيع عملاً أو أداءً.' },
    optionRationales: [
      { en: 'Funeral tears are expected expression, not disorder evidence.', ar: 'دموع جنازة تعبير متوقع، لا دليل اضطراب.' },
      { en: 'Correct — prolonged intense grief with impaired functioning needs specialist referral.', ar: 'صحيح — حزن شديد مطول بأداء متضرر يحتاج إحالة اختصاصي.' },
      { en: 'Asking questions shows engagement, not complicated grief itself.', ar: 'طرح أسئلة يظهر انخراطاً، لا حزناً معقداً نفسه.' },
      { en: 'Older age of deceased does not prevent complicated grief.', ar: 'عمر متوفى أكبر لا يمنع حزناً معقداً.' },
    ],
  },
  'q-L15-025-06': {
    vignette: { en: 'A family receives shocking news of a violent death.', ar: 'أسرة تتلقى خبراً صادماً عن موت عنيف.' },
    optionRationales: [
      { en: 'Strong support protects against complicated grief developing later.', ar: 'دعم قوي يحمي ضد تطور حزن معقد لاحقاً.' },
      { en: 'Correct — sudden violent death removes preparation and adds trauma.', ar: 'صحيح — موت مفاجئ عنيف ينزع استعداداً ويضيف صدمة.' },
      { en: 'Previous well-managed bereavement usually builds coping confidence.', ar: 'فقد سابق مدار جيداً يبني عادة ثقة تأقلم.' },
      { en: 'Open communication helps families process loss together safely.', ar: 'تواصل مفتوح يساعد أسراً تعالج فقداً معاً بأمان.' },
    ],
  },
  'q-L15-025-07': {
    vignette: { en: 'A bereaved partner says life no longer feels worthwhile.', ar: 'شريك مفجوع يقول إن حياة لم تعد تستحق.' },
    optionRationales: [
      { en: 'Never asking misses risk that assessment should uncover.', ar: 'عدم سؤال أبداً يفوّت خطراً يجب كشفه بتقييم.' },
      { en: 'Correct — direct questions do not plant ideas; they enable help.', ar: 'صحيح — أسئلة مباشرة لا تزرع أفكاراً؛ بل تمكّن مساعدة.' },
      { en: 'Waiting for mention delays help for silent sufferers.', ar: 'انتظار ذكر يؤخر مساعدة لمعانين صامتين.' },
      { en: 'Any trained clinician can ask and escalate appropriately.', ar: 'أي سريري مدرب يستطيع سؤالاً وتصعيداً مناسباً.' },
    ],
  },
  'q-L15-025-08': {
    vignette: { en: 'A young child asks where grandmother has gone now.', ar: 'طفل صغير يسأل أين ذهبت جدة الآن.' },
    optionRationales: [
      { en: 'Sleep wording creates fear of sleeping and misunderstanding.', ar: 'صياغة نوم تخلق خوف نوم وسوء فهم.' },
      { en: 'Correct — simple honest words plus reassurance prevent blame and fear.', ar: 'صحيح — كلمات بسيطة صادقة إضافة لطمأنة تمنع لوماً وخوفاً.' },
      { en: 'Avoidance leaves children inventing scarier explanations alone.', ar: 'تجنب يترك أطفالاً يخترعون تفسيرات أخوف وحدهم.' },
      { en: 'Denying events destroys trust when truth emerges later.', ar: 'إنكار أحداث يدمر ثقة عند ظهور حقيقة لاحقاً.' },
    ],
  },
  'q-L15-025-09': {
    vignette: { en: 'A bereaved woman keeps losing keys and appointments lately.', ar: 'امرأة مفجوعة تستمر بفقد مفاتيح ومواعيد مؤخراً.' },
    optionRationales: [
      { en: 'Correct — forgetfulness and poor concentration commonly accompany normal grief.', ar: 'صحيح — نسيان وتركيز ضعيف يرافقان عادة حزناً طبيعياً.' },
      { en: 'Permanent inability to function signals complicated grief instead.', ar: 'عجز دائم عن أداء يشير لحزن معقد بدلاً من ذلك.' },
      { en: 'Emotion usually returns in waves, not absent forever.', ar: 'عاطفة تعود عادة بموجات، لا غائبة للأبد.' },
      { en: 'Months refusing food needs assessment beyond normal grief.', ar: 'شهور رفض طعام تحتاج تقييماً خارج حزن طبيعي.' },
    ],
  },
  'q-L15-025-10': {
    vignette: { en: 'Practical instructions vanish from a family memory within hours.', ar: 'تعليمات عملية تختفي من ذاكرة أسرة خلال ساعات.' },
    optionRationales: [
      { en: 'Records matter, but family reference is purpose here.', ar: 'سجلات مهمة، لكن مرجع أسرة هو غرض هنا.' },
      { en: 'Correct — acute grief impairs memory, so written steps remain usable.', ar: 'صحيح — حزن حاد يضعف ذاكرة، فخطوات مكتوبة تبقى قابلة استخدام.' },
      { en: 'Written information supplements conversation, never replaces speaking together.', ar: 'معلومات مكتوبة تكمل محادثة، لا تحل محل حديث معاً أبداً.' },
      { en: 'Helpfulness, not legal compulsion, drives giving written guidance.', ar: 'فائدة، لا إلزام قانوني، تقود إعطاء إرشاد مكتوب.' },
    ],
  },
  'q-L15-025-11': {
    vignette: { en: 'A family asks to wash and pray beside their relative.', ar: 'أسرة تطلب غسلاً وصلاة بجانب قريبهم.' },
    optionRationales: [
      { en: 'Ignoring ritual for efficiency wounds trust and grieving.', ar: 'تجاهل طقس لكفاءة يجرح ثقة وحزناً.' },
      { en: 'Correct — asking and accommodating rituals where safe supports grieving.', ar: 'صحيح — سؤال واستيعاب طقوس حيث آمن يدعم حزناً.' },
      { en: 'Standardising everyone erases beliefs families hold deeply dear.', ar: 'توحيد الجميع يمحو معتقدات تقدسها أسر بشدة.' },
      { en: 'Unsupported families may struggle with space and timing.', ar: 'أسر غير مدعومة قد تكافح مع مساحة وتوقيت.' },
    ],
  },
  'q-L15-025-12': {
    vignette: { en: 'Staff carry a difficult death into every following shift.', ar: 'طاقم يحمل موتاً صعباً إلى كل مناوبة تالية.' },
    optionRationales: [
      { en: 'Blame assignment silences emotion and learning after deaths.', ar: 'تخصيص لوم يسكت عاطفة وتعلماً بعد وفيات.' },
      { en: 'Correct — debriefing processes emotion and protects against burnout developing.', ar: 'صحيح — تفريغ يعالج عاطفة ويحمي ضد تطور احتراق.' },
      { en: 'Staffing reductions worsen pressure debriefing aims to relieve.', ar: 'تخفيضات طاقم تفاقم ضغطاً يهدف تفريغ لتخفيفه.' },
      { en: 'Supervision continues separately; debriefing complements it usefully.', ar: 'إشراف يستمر منفصلاً؛ وتفريغ يكمله بفائدة.' },
    ],
  },
  // quiz-NV-L15-026 — Advance Care Planning and End-of-Life Decision Making
  'q-L15-026-01': {
    vignette: { en: 'A form sits unsigned while values remain completely unexplored.', ar: 'استمارة تجلس غير موقعة بينما قيم تبقى غير مستكشفة تماماً.' },
    optionRationales: [
      { en: 'Paper records conversation; it is not planning itself.', ar: 'ورق يسجل محادثة؛ وليس تخطيطاً نفسه.' },
      { en: 'Correct — ongoing values conversation is substance of advance planning.', ar: 'صحيح — محادثة قيم مستمرة هي جوهر تخطيط مسبق.' },
      { en: 'Family may contribute, but patient values lead planning.', ar: 'أسرة قد تساهم، لكن قيم مريض تقود تخطيطاً.' },
      { en: 'Admission compulsion turns reflection into tick-box exercise instead.', ar: 'إلزام دخول يحوّل تأملاً إلى تمرين علامات بدلاً من ذلك.' },
    ],
  },
  'q-L15-026-02': {
    vignette: { en: 'A patient with early dementia still thinks clearly today.', ar: 'مريض بخرف مبكر ما زال يفكر بوضوح اليوم.' },
    optionRationales: [
      { en: 'Final hours leave neither capacity nor calm reflection.', ar: 'ساعات أخيرة لا تترك أهلية ولا تأملاً هادئاً.' },
      { en: 'Correct — early planning uses capacity while clear thinking remains.', ar: 'صحيح — تخطيط مبكر يستخدم أهلية بينما تفكير واضح يبقى.' },
      { en: 'After intubation patient voice may already be lost.', ar: 'بعد تنبيب قد يكون صوت مريض فُقد أصلاً.' },
      { en: 'Clinicians and nurses facilitate; lawyers are not required.', ar: 'سريريون وممرضون ييسرون؛ محامون غير مطلوبين.' },
    ],
  },
  'q-L15-026-03': {
    vignette: { en: 'Family demand dialysis a capacitous patient firmly refuses today.', ar: 'أسرة تطالب بغسيل يرفضه مريض ذو أهلية بحزم اليوم.' },
    optionRationales: [
      { en: 'Family wishes cannot override capacitous patient refusal legally.', ar: 'رغبات أسرة لا تستطيع تجاوز رفض مريض ذي أهلية قانونياً.' },
      { en: 'Correct — respect patient decision while supporting family discussion compassionately.', ar: 'صحيح — احترم قرار مريض مع دعم نقاش أسرة برحمة.' },
      { en: 'Silent delay deceives everyone and erodes trust badly.', ar: 'تأخير صامت يخدع الجميع ويآكل ثقة بشدة.' },
      { en: 'Waivers do not replace respecting autonomous refusal rights.', ar: 'تنازلات لا تحل محل احترام حقوق رفض مستقل.' },
    ],
  },
  'q-L15-026-04': {
    vignette: { en: 'A substitute decision maker personally wants every treatment continued.', ar: 'صانع قرار بديل يريد شخصياً استمرار كل علاج.' },
    optionRationales: [
      { en: 'Personal preference replaces patient voice with another person.', ar: 'تفضيل شخصي يستبدل صوت مريض بشخص آخر.' },
      { en: 'Correct — known wishes first, then best interests, guide substitutes.', ar: 'صحيح — رغبات معروفة أولاً، ثم مصالح فضلى، توجه بدلاء.' },
      { en: 'Medical advice informs decisions but cannot erase wishes.', ar: 'نصيحة طبية تعلم قرارات لكنها لا تمحو رغبات.' },
      { en: 'Cheapest option ignores values and patient best interests.', ar: 'خيار أرخص يتجاهل قيماً ومصالح مريض فضلى.' },
    ],
  },
  'q-L15-026-05': {
    vignette: { en: 'Relatives fear a resuscitation decision means care stops entirely.', ar: 'أقارب يخشون قرار إنعاش يعني توقف رعاية تماماً.' },
    optionRationales: [
      { en: 'All other care continues; only resuscitation attempt changes.', ar: 'كل رعاية أخرى تستمر؛ محاولة إنعاش فقط تتغير.' },
      { en: 'Correct — CPR not attempted, while comfort care continues fully.', ar: 'صحيح — إنعاش لا يُحاول، بينما رعاية راحة تستمر كاملة.' },
      { en: 'Discharge is separate decision based on place preferences.', ar: 'خروج قرار منفصل مبني على تفضيلات مكان.' },
      { en: 'Analgesia remains essential comfort care after such decisions.', ar: 'مسكن يبقى رعاية راحة أساسية بعد قرارات كهذه.' },
    ],
  },
  'q-L15-026-06': {
    vignette: { en: 'Future intensive care decisions may arrive without warning overnight.', ar: 'قرارات عناية مركزة مستقبلية قد تصل بلا تحذير ليلاً.' },
    optionRationales: [
      { en: 'Dressing choices can be decided whenever needed later.', ar: 'اختيارات ضمادة يمكن تقريرها متى احتيج لاحقاً.' },
      { en: 'Correct — artificial nutrition and intensive care need advance discussion.', ar: 'صحيح — تغذية اصطناعية وعناية مركزة تحتاجان نقاشاً مسبقاً.' },
      { en: 'Therapy schedules are routine arrangements, not advance decisions.', ar: 'جداول علاج ترتيبات روتينية، لا قرارات مسبقة.' },
      { en: 'Visiting hours are policy matters for ward management.', ar: 'ساعات زيارة أمور سياسة لإدارة جناح.' },
    ],
  },
  'q-L15-026-07': {
    vignette: { en: 'An ambulance crew arrives unaware of documented comfort wishes.', ar: 'طاقم إسعاف يصل غير واعٍ برغبات راحة موثقة.' },
    optionRationales: [
      { en: 'Statistics never justify sharing plans with emergency crews.', ar: 'إحصاءات لا تبرر أبداً مشاركة خطط مع طواقم طوارئ.' },
      { en: 'Correct — emergencies occur without usual team; accessible plans prevent unwanted treatment.', ar: 'صحيح — طوارئ تحدث بلا فريق معتاد؛ خطط متاحة تمنع علاجاً غير مرغوب.' },
      { en: 'Admission speed is minor beside respecting documented wishes.', ar: 'سرعة دخول صغيرة بجانب احترام رغبات موثقة.' },
      { en: 'Unknown plans cannot guide crews during urgent calls.', ar: 'خطط مجهولة لا تستطيع توجيه طواقم أثناء مكالمات عاجلة.' },
    ],
  },
  'q-L15-026-08': {
    vignette: { en: 'A patient hints at fears but nobody opens conversation.', ar: 'مريض يلمح لمخاوف لكن لا أحد يفتح محادثة.' },
    optionRationales: [
      { en: 'Deciding for patient destroys autonomy planning exists protecting.', ar: 'تقرير عن مريض يدمر استقلالية وُجد تخطيط لحمايتها.' },
      { en: 'Correct — nurses raise topic, answer questions and ensure recording.', ar: 'صحيح — ممرضون يطرحون موضوعاً ويجيبون أسئلة ويضمنون تسجيلاً.' },
      { en: 'Silent witnessing wastes nursing knowledge of patient values.', ar: 'شهادة صامتة تهدر معرفة تمريضية بقيم مريض.' },
      { en: 'Persuading family toward outcome replaces neutral facilitation role.', ar: 'إقناع أسرة نحو نتيجة يحل محل دور تيسير محايد.' },
    ],
  },
  'q-L15-026-09': {
    vignette: { en: 'Health deteriorates and old preferences may no longer fit.', ar: 'صحة تتدهور وتفضيلات قديمة قد لا تناسب بعد.' },
    optionRationales: [
      { en: 'Never reviewing freezes preferences from a different life.', ar: 'عدم مراجعة أبداً يجمد تفضيلات من حياة مختلفة.' },
      { en: 'Correct — significant health or circumstance change should trigger review.', ar: 'صحيح — تغير صحي أو ظرفي كبير يجب أن يطلق مراجعة.' },
      { en: 'Decade intervals miss illness changes happening far sooner.', ar: 'فواصل عقد تفوّت تغيرات مرض تحدث أبكر بكثير.' },
      { en: 'Discharge-only review misses deterioration during ongoing care.', ar: 'مراجعة خروج فقط تفوّت تدهوراً أثناء رعاية مستمرة.' },
    ],
  },
  'q-L15-026-10': {
    vignette: { en: 'Family demand resuscitation despite documented comfort-only wishes clearly recorded.', ar: 'أسرة تطالب بإنعاش رغم رغبات راحة فقط موثقة بوضوح.' },
    optionRationales: [
      { en: 'Family demand cannot silently override documented patient wishes.', ar: 'طلب أسرة لا يستطيع تجاوز رغبات مريض موثقة صامتاً.' },
      { en: 'Correct — raise documented wish with team and support discussion.', ar: 'صحيح — اطرح رغبة موثقة مع فريق وادعم نقاشاً.' },
      { en: 'Ignoring both leaves conflict to explode during crisis.', ar: 'تجاهل كليهما يترك نزاعاً ينفجر أثناء أزمة.' },
      { en: 'Changing records falsifies wishes and breaks professional trust.', ar: 'تغيير سجلات يزور رغبات ويكسر ثقة مهنية.' },
    ],
  },
  'q-L15-026-11': {
    vignette: { en: 'A form needs signing and patient cannot hold pen.', ar: 'استمارة تحتاج توقيعاً ومريض لا يستطيع مسك قلم.' },
    optionRationales: [
      { en: 'Explaining resuscitation supports informed advance planning conversations well.', ar: 'شرح إنعاش يدعم محادثات تخطيط مسبق مستنيرة جيداً.' },
      { en: 'Correct — signing for patient is misrepresentation and legally void.', ar: 'صحيح — توقيع عن مريض تضليل وباطل قانونياً.' },
      { en: 'Checking record ensures plan accessible when needed urgently.', ar: 'فحص سجل يضمن خطة متاحة عند حاجة عاجلة.' },
      { en: 'Explaining continuing comfort corrects common abandonment fears clearly.', ar: 'شرح راحة مستمرة يصحح مخاوف تخلي شائعة بوضوح.' },
    ],
  },
  'q-L15-026-12': {
    vignette: { en: 'A nurse opens planning talk with a frightened patient.', ar: 'ممرضة تفتح حديث تخطيط مع مريض خائف.' },
    optionRationales: [
      { en: 'Single technical choice frightens before values are explored.', ar: 'اختيار تقني واحد يخيف قبل استكشاف قيم.' },
      { en: 'Correct — values-based opening is gentler and more useful overall.', ar: 'صحيح — فتح مبني على قيم ألطف وأكثر فائدة عموماً.' },
      { en: 'Form-first opening reduces planning to paperwork completion exercise.', ar: 'فتح استمارة أولاً يقلل تخطيطاً لتمرين إكمال أوراق.' },
      { en: 'Everything wording is vague and pressures agreement unfairly.', ar: 'صياغة كل شيء غامضة وتضغط موافقة بغير عدل.' },
    ],
  },
  // quiz-NV-L15-027 — Rehabilitation Principles: Goals, Teams and the Recovery Journey
  'q-L15-027-01': {
    vignette: { en: 'After stroke a patient wants cooking for family again.', ar: 'بعد سكتة يريد مريض طبخاً لأسرة مجدداً.' },
    optionRationales: [
      { en: 'Bed rest causes deconditioning rehabilitation exists to reverse.', ar: 'راحة سرير تسبب فقد لياقة وُجد تأهيل لعكسه.' },
      { en: 'Correct — best function across body, activity and participation matters.', ar: 'صحيح — أفضل وظيفة عبر جسم ونشاط ومشاركة تهم.' },
      { en: 'Rehabilitation complements medical treatment rather than replacing it.', ar: 'تأهيل يكمل علاجاً طبياً بدلاً من استبداله.' },
      { en: 'Fast discharge without function invites readmission and dependence.', ar: 'خروج سريع بلا وظيفة يدعو إعادة دخول واعتماداً.' },
    ],
  },
  'q-L15-027-02': {
    vignette: { en: 'A goal simply says get better soon without detail.', ar: 'هدف يقول ببساطة تحسن قريباً بلا تفصيل.' },
    optionRationales: [
      { en: 'Family-only goals may miss what patient actually values.', ar: 'أهداف أسرة فقط قد تفوّت ما يقدّره مريض فعلاً.' },
      { en: 'Correct — patient-set measurable goals make progress visible and meaningful.', ar: 'صحيح — أهداف قابلة قياس يضعها مريض تجعل تقدماً مرئياً وذا معنى.' },
      { en: 'Vague goals cannot show whether therapy is working.', ar: 'أهداف غامضة لا تستطيع إظهار إن كان علاج يعمل.' },
      { en: 'Identical goals ignore differing lives, bodies and priorities.', ar: 'أهداف متطابقة تتجاهل حيوات وأجساداً وأولويات مختلفة.' },
    ],
  },
  'q-L15-027-03': {
    vignette: { en: 'A stroke patient coughs whenever sipping water at bedside.', ar: 'مريض سكتة يسعل كلما رشف ماء بجانب سرير.' },
    optionRationales: [
      { en: 'Dietitians plan nutrition once safe textures are known.', ar: 'أخصائيو تغذية يخططون غذاءً متى عُرفت قوامات آمنة.' },
      { en: 'Correct — speech and language therapy assesses swallowing and aspiration risk.', ar: 'صحيح — علاج نطق ولغة يقيّم بلعاً وخطر استنشاق.' },
      { en: 'Physiotherapists restore movement, not swallowing safety assessment.', ar: 'أخصائيو علاج طبيعي يستعيدون حركة، لا تقييم أمان بلع.' },
      { en: 'Pharmacists review medicines, not bedside swallow function testing.', ar: 'صيادلة يراجعون أدوية، لا اختبار وظيفة بلع سريرياً.' },
    ],
  },
  'q-L15-027-04': {
    vignette: { en: 'Therapy ends at noon but transfers continue all day.', ar: 'علاج ينتهي ظهراً لكن تنقلات تستمر طوال يوم.' },
    optionRationales: [
      { en: 'Therapist-only practice wastes most contact hours each day.', ar: 'ممارسة معالج فقط تهدر معظم ساعات اتصال يومياً.' },
      { en: 'Correct — nurses reinforce therapy through daily care into habit.', ar: 'صحيح — ممرضون يعززون علاجاً عبر رعاية يومية إلى عادة.' },
      { en: 'Therapists design plans; nurses carry them through shifts.', ar: 'معالجون يصممون خططاً؛ ممرضون يحملونها عبر مناوبات.' },
      { en: 'Restricting activity reverses gains therapy sessions just built.', ar: 'تقييد نشاط يعكس مكاسب بنتها جلسات علاج للتو.' },
    ],
  },
  'q-L15-027-05': {
    vignette: { en: 'A patient labelled unmotivated winces and has not opened bowels.', ar: 'مريض موصوف بغير متحمس يجفل ولم يفتح أمعاء.' },
    optionRationales: [
      { en: 'Correct — untreated pain, constipation or depression commonly block progress.', ar: 'صحيح — ألم أو إمساك أو اكتئاب غير معالج يعيق تقدماً عادة.' },
      { en: 'Supportive family usually encourages participation and practice daily.', ar: 'أسرة داعمة تشجع عادة مشاركة وممارسة يومياً.' },
      { en: 'Good sleep restores energy needed for therapy sessions.', ar: 'نوم جيد يستعيد طاقة لازمة لجلسات علاج.' },
      { en: 'Adequate nutrition fuels muscle rebuilding and recovery work.', ar: 'غذاء كافٍ يغذي إعادة بناء عضل وعمل تعافٍ.' },
    ],
  },
  'q-L15-027-06': {
    vignette: { en: 'Dressing takes long and staff are tempted to finish.', ar: 'لبس يأخذ وقتاً وطاقم يميل لإنهائه.' },
    optionRationales: [
      { en: 'Doing everything teaches dependence instead of rebuilding independence.', ar: 'فعل كل شيء يعلم اعتماداً بدلاً من إعادة بناء استقلال.' },
      { en: 'Correct — practising achievable tasks builds autonomy and confidence steadily.', ar: 'صحيح — ممارسة مهام قابلة إنجاز تبني استقلالية وثقة بثبات.' },
      { en: 'Deciding everything removes control rehabilitation should restore gradually.', ar: 'تقرير كل شيء ينزع تحكماً يجب أن يستعيده تأهيل تدريجياً.' },
      { en: 'Limiting choices shrinks participation in own recovery journey.', ar: 'تقييد اختيارات يصغر مشاركة في رحلة تعافٍ خاصة.' },
    ],
  },
  'q-L15-027-07': {
    vignette: { en: 'Progress stalls after infection and a patient despairs completely.', ar: 'تقدم يتوقف بعد عدوى ومريض ييأس تماماً.' },
    optionRationales: [
      { en: 'Steady fast recovery is exception, not rehabilitation rule.', ar: 'تعافٍ سريع ثابت استثناء، لا قاعدة تأهيل.' },
      { en: 'Correct — slow progress with normal setbacks needs expectation management.', ar: 'صحيح — تقدم بطيء بنكسات طبيعية يحتاج إدارة توقعات.' },
      { en: 'Gains continue well beyond early weeks with practice.', ar: 'مكاسب تستمر بعد أسابيع مبكرة بكثير مع ممارسة.' },
      { en: 'Age influences recovery but never determines it alone.', ar: 'عمر يؤثر تعافياً لكنه لا يحدده وحده أبداً.' },
    ],
  },
  'q-L15-027-08': {
    vignette: { en: 'Care plan allows transfer help from one assistant only.', ar: 'خطة رعاية تتيح مساعدة تنقل من مساعد واحد فقط.' },
    optionRationales: [
      { en: 'Extra help for speed undermines independence being rebuilt.', ar: 'مساعدة إضافية لسرعة تقوّض استقلالاً يعاد بناؤه.' },
      { en: 'Correct — following plan consistently lets patient regain independence safely.', ar: 'صحيح — اتباع خطة بثبات يتيح مريضاً يستعيد استقلالاً بأمان.' },
      { en: 'Lifting removes patient effort and risks staff injury.', ar: 'رفع ينزع جهد مريض ويخاطر بإصابة طاقم.' },
      { en: 'Delaying transfers loses practice opportunities throughout the day.', ar: 'تأخير تنقلات يفقد فرص ممارسة طوال يوم.' },
    ],
  },
  'q-L15-027-09': {
    vignette: { en: 'A stroke patient stops trying during every therapy session.', ar: 'مريض سكتة يتوقف عن محاولة أثناء كل جلسة علاج.' },
    optionRationales: [
      { en: 'Correct — post-stroke depression often appears as apathy and withdrawal.', ar: 'صحيح — اكتئاب بعد سكتة يظهر غالباً لامبالاة وانسحاباً.' },
      { en: 'Improved appetite is not typical depression presentation here.', ar: 'شهية محسنة ليست عرض اكتئاب نموذجياً هنا.' },
      { en: 'Increased energy points away from depressive low mood.', ar: 'طاقة متزايدة تشير بعيداً عن مزاج اكتئابي منخفض.' },
      { en: 'Better sleep rarely accompanies untreated post-stroke depression.', ar: 'نوم أفضل نادراً يرافق اكتئاباً غير معالج بعد سكتة.' },
    ],
  },
  'q-L15-027-10': {
    vignette: { en: 'Night staff repeat exercises already mastered that morning shift.', ar: 'طاقم ليل يكرر تمارين أُتقنت أصلاً مناوبة صباح.' },
    optionRationales: [
      { en: 'Billing records do not drive rehabilitation continuity decisions.', ar: 'سجلات فوترة لا تقود قرارات استمرارية تأهيل.' },
      { en: 'Correct — recorded achievements let next team continue without repeating.', ar: 'صحيح — إنجازات مسجلة تتيح فريقاً تالياً يستمر بلا تكرار.' },
      { en: 'Comparing patients discourages those recovering more slowly today.', ar: 'مقارنة مرضى تثبط من يتعافون أبطأ اليوم.' },
      { en: 'Optional recording breaks continuity functional gains depend upon.', ar: 'تسجيل اختياري يكسر استمرارية تعتمد عليها مكاسب وظيفية.' },
    ],
  },
  'q-L15-027-11': {
    vignette: { en: 'Goals range from joint movement to returning to employment.', ar: 'أهداف تتراوح من حركة مفصل إلى عودة لعمل.' },
    optionRationales: [
      { en: 'Joint range is body-level impairment goal, not participation.', ar: 'مدى مفصل هدف إعاقة مستوى جسم، لا مشاركة.' },
      { en: 'Correct — returning to work reconnects function with real life.', ar: 'صحيح — عودة لعمل تعيد ربط وظيفة بحياة حقيقية.' },
      { en: 'Reducing swelling is impairment change, not life participation.', ar: 'تقليل تورم تغير إعاقة، لا مشاركة حياة.' },
      { en: 'Grip strength is activity capacity, not participation itself.', ar: 'قوة قبضة قدرة نشاط، لا مشاركة نفسها.' },
    ],
  },
  'q-L15-027-12': {
    vignette: { en: 'Relatives watch sessions unsure how to help at home.', ar: 'أقارب يشاهدون جلسات غير متأكدين كيف يساعدون بيتاً.' },
    optionRationales: [
      { en: 'Criticism discourages patient effort and damages family teamwork.', ar: 'نقد يثبط جهد مريض ويضر عمل أسرة جماعياً.' },
      { en: 'Correct — trained family supporters multiply therapy beyond formal sessions.', ar: 'صحيح — داعمو أسرة مدربون يضاعفون علاجاً خارج جلسات رسمية.' },
      { en: 'Excluding family wastes practice support available at home.', ar: 'استبعاد أسرة يهدر دعم ممارسة متاحاً بيتاً.' },
      { en: 'Family decisions must not override patient own goals.', ar: 'قرارات أسرة يجب ألا تتجاوز أهداف مريض نفسه.' },
    ],
  },
};
