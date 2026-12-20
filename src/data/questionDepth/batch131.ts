/**
 * Phase 131 question depth, batch 131 — quiz-NV-L04-039 (Assessing Falls Risk and Planning Prevention), quiz-NV-L04-040 (Handover at the Bedside: Involving the Patient), quiz-NV-L04-041 (Clinical Integration and Case Synthesis in Health Assessment), quiz-NV-L04-042 (Health Assessment Review, Exam Preparation and Safety Synthesis), quiz-NV-L05-001 (Hygiene Care and Bed Bathing), quiz-NV-L05-002 (Oral Care for Dependent Patients).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH131_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L04-039 — Assessing Falls Risk and Planning Prevention — Practice Questions
  'q-L04-039-01': {
    vignette: { en: 'New sedative prescribed overnight changes a patient mobility risk profile.', ar: 'مهدئ جديد موصوف ليلاً يغير ملف خطر حركة مريض.' },
    optionRationales: [
      { en: 'Admission-only assessment misses later medicine and condition changes.', ar: 'تقييم دخول فقط يفوّت تغيرات أدوية وحالة لاحقة.' },
      { en: 'Waiting for fall uses harm as trigger, too late.', ar: 'انتظار سقوط يستخدم ضرراً محفزاً بعد فوات أوان.' },
      { en: 'Weekly rhythm ignores sudden changes between scheduled reassessments.', ar: 'إيقاع أسبوعي يتجاهل تغيرات مفاجئة بين إعادة تقييم مجدولة.' },
      { en: 'Correct — reassess after any condition or medicine change.', ar: 'صحيح — أعد تقييماً بعد أي تغير حالة أو دواء.' },
    ],
  },
  'q-L04-039-02': {
    vignette: { en: 'Bathroom floor stays wet after shower on elderly care ward.', ar: 'يبقى أرض حمام مبللاً بعد دش بعنبر مسنين.' },
    optionRationales: [
      { en: 'Correct — wet floor is environmental, extrinsic and fixable immediately.', ar: 'صحيح — أرض مبلل بيئي خارجي وقابل إصلاح فوراً.' },
      { en: 'Muscle weakness belongs to patient body, intrinsic factor.', ar: 'ضعف عضلات ينتمي جسم مريض عاملاً داخلياً.' },
      { en: 'Low vision is patient sensory impairment, intrinsic risk.', ar: 'ضعف بصر إعاقة حسية مريض وخطر داخلي.' },
      { en: 'Postural hypotension is physiological patient factor, not environment.', ar: 'انخفاض ضغط وضعي عامل فسيولوجي مريض لا بيئة.' },
    ],
  },
  'q-L04-039-03': {
    vignette: { en: 'Night staff plan safer toileting for a confused older patient.', ar: 'يخطط عاملو ليل تبولاً آمن لمريض مسن مشوش.' },
    optionRationales: [
      { en: 'Restraint increases agitation, injury and deconditioning risk overnight.', ar: 'تقييد يزيد هياجاً وإصابة وخطر ضعف ليلي.' },
      { en: 'Correct — call bell reachable, bed lowest reduces unassisted attempts.', ar: 'صحيح — جرس نداء بمتناول وسرير أخفض يقللان محاولات دون مساعدة.' },
      { en: 'Dark bathroom hides hazards and encourages unseen unsafe walking.', ar: 'حمام مظلم يخفي مخاطر ويشجع مشياً غير آمن غير مرئي.' },
      { en: 'Removing aid makes walking less stable, not more independent.', ar: 'إزالة مساعد يجعل مشياً أقل ثباتاً لا استقلالاً أكبر.' },
    ],
  },
  'q-L04-039-04': {
    vignette: { en: 'Confused patient pulls harder against wrist restraints, becoming agitated.', ar: 'مريض مشوش يشد بقوة ضد قيود معصم ويهيج.' },
    optionRationales: [
      { en: 'Cost is not clinical reason restraints are avoided.', ar: 'تكلفة ليست سبباً سريرياً لتجنب قيود.' },
      { en: 'Restrained patients need more supervision, not none at all.', ar: 'مرضى مقيدون يحتاجون إشرافاً أكثر لا معدوماً.' },
      { en: 'Correct — restraints increase injury, agitation, delirium and deconditioning.', ar: 'صحيح — قيود تزيد إصابة وهياجاً وهذياناً وضعفاً.' },
      { en: 'Restraint use requires documentation and review, never undocumented practice.', ar: 'استخدام قيد يتطلب توثيقاً ومراجعة لا ممارسة غير موثقة.' },
    ],
  },
  'q-L04-039-05': {
    vignette: { en: 'Diuretic patient dizzy standing, urgently needing toilet at night.', ar: 'مريض مدر بول دوار واقفاً يحتاج حماماً عاجلاً ليلاً.' },
    optionRationales: [
      { en: 'Walking faster worsens postural dizziness and fall risk.', ar: 'مشي أسرع يفاقم دوخة وضعية وخطر سقوط.' },
      { en: 'Stopping prescribed diuretic without order exceeds nursing authority.', ar: 'إيقاف مدر موصوف دون أمر يتجاوز صلاحية تمريض.' },
      { en: 'Recording alone leaves dizzy patient walking unsupervised to toilet.', ar: 'تسجيل وحده يترك مريضاً دواراً يمشي دون إشراف لحمام.' },
      { en: 'Correct — check lying standing pressure; plan toileting assistance.', ar: 'صحيح — افحص ضغط استلقاء ووقوف وخطط مساعدة تبول.' },
    ],
  },
  'q-L04-039-06': {
    vignette: { en: 'Four patients compared for combined intrinsic and treatment risks.', ar: 'أربعة مرضى يقارنون لمخاطر داخلية وعلاجية مجتمعة.' },
    optionRationales: [
      { en: 'Correct — confusion, previous fall and night sedative combine highest.', ar: 'صحيح — تشوش وسقوط سابق ومهدئ ليل يجتمعون الأعلى خطراً.' },
      { en: 'Healed ankle sprain leaves little ongoing falls risk.', ar: 'التواء كاحل ملتئم يترك خطر سقوط مستمراً ضئيلاً.' },
      { en: 'Awaiting blood test alone adds no mobility risk factor.', ar: 'انتظار فحص دم وحده لا يضيف عامل خطر حركة.' },
      { en: 'Stable chronic illness without aids is comparatively lower risk.', ar: 'مرض مزمن مستقر دون مساعدات خطر أقل نسبياً.' },
    ],
  },
  'q-L04-039-07': {
    vignette: { en: 'Patient found on floor after unwitnessed fall beside bed.', ar: 'وُجد مريض على أرض بعد سقوط غير مشهود بجانب سرير.' },
    optionRationales: [
      { en: 'Immediate lifting may worsen fracture or spinal injury unseen.', ar: 'رفع فوري قد يفاقم كسراً أو إصابة عمود غير مرئية.' },
      { en: 'Correct — assess injury, consciousness without moving; call for help.', ar: 'صحيح — قيّم إصابة ووعياً دون تحريك واطلب مساعدة.' },
      { en: 'Documentation before assessment delays detecting injury needing urgent care.', ar: 'توثيق قبل تقييم يؤخر كشف إصابة تحتاج رعاية عاجلة.' },
      { en: 'Why they got up matters later, after injury assessment.', ar: 'لماذا نهض يهم لاحقاً بعد تقييم إصابة.' },
    ],
  },
  'q-L04-039-08': {
    vignette: { en: 'Warfarin patient headache and drowsy after striking head falling.', ar: 'مريض وارفارين صداع ونعاس بعد ضرب رأس بسقوط.' },
    optionRationales: [
      { en: 'Small forearm bruise needs observation, not most urgent attention.', ar: 'كدمة ساعد صغيرة تحتاج ملاحظة لا انتباهاً أعجل.' },
      { en: 'Mild knee soreness is assessed after excluding head injury.', ar: 'وجع ركبة خفيف يقيم بعد استبعاد إصابة رأس.' },
      { en: 'Correct — anticoagulation, headache, drowsiness warn intracranial bleeding risk.', ar: 'صحيح — مضاد تخثر وصداع ونعاس يحذرون خطر نزف داخل جمجمة.' },
      { en: 'Pillow request is comfort issue, not urgent post-fall finding.', ar: 'طلب وسادة قضية راحة لا نتيجة عاجلة بعد سقوط.' },
    ],
  },
  'q-L04-039-09': {
    vignette: { en: 'Confused patient repeatedly climbs over bed rails at night.', ar: 'مريض مشوش يتسلق حواجز سرير مراراً ليلاً.' },
    optionRationales: [
      { en: 'Wrist restraints increase agitation and injury during climbing attempts.', ar: 'قيود معصم تزيد هياجاً وإصابة أثناء محاولات تسلق.' },
      { en: 'Four rails invite climbing higher and falling further.', ar: 'أربعة حواجز تدعو تسلقاً أعلى وسقوطاً أبعد.' },
      { en: 'Nightly sedative may worsen delirium and next-day falls.', ar: 'مهدئ ليلي قد يفاقم هذياناً وسقوط يوم تالٍ.' },
      { en: 'Correct — treat agitation cause; sensor plus closer supervision safer.', ar: 'صحيح — عالج سبب هياج وحساس مع إشراف أقرب آمن.' },
    ],
  },
  'q-L04-039-10': {
    vignette: { en: 'Hip replacement patient falls, severe pain, leg appears shortened.', ar: 'مريض استبدال ورك يسقط ألم شديد وساق تبدو مقصرة.' },
    optionRationales: [
      { en: 'Correct — keep still, escalate suspected fracture or dislocation urgently.', ar: 'صحيح — أبقِ ساكناً وصعّد كسراً أو خلعاً مشتبهاً عاجلاً.' },
      { en: 'Walking test may displace fracture or prosthesis further.', ar: 'اختبار مشي قد يزيح كسراً أو بدلة أكثر.' },
      { en: 'Traction without assessment risks neurovascular damage to leg.', ar: 'شد دون تقييم يخاطر بضرر عصبي وعائي لساق.' },
      { en: 'Tomorrow reassessment abandons likely fracture or dislocation tonight.', ar: 'إعادة تقييم غداً تتخلى عن كسر أو خلع مرجح الليلة.' },
    ],
  },
  'q-L04-039-11': {
    vignette: { en: 'Night fall despite documented high risk and bell plan.', ar: 'سقوط ليلي رغم خطر عالٍ موثق وخطة جرس.' },
    optionRationales: [
      { en: 'Discipline hunt misses system gap between plan and delivery.', ar: 'بحث انضباط يفوّت فجوة نظام بين خطة وتنفيذ.' },
      { en: 'Correct — ask whether plan was carried out, what missing.', ar: 'صحيح — اسأل هل نفذت خطة وما كان ناقصاً.' },
      { en: 'Documentation necessity is settled; delivery gap is question.', ar: 'ضرورة توثيق محسومة وفجوة تنفيذ هي سؤال.' },
      { en: 'Moving ward relocates risk without learning system lesson.', ar: 'نقل عنبر ينقل خطراً دون تعلم درس نظام.' },
    ],
  },
  'q-L04-039-12': {
    vignette: { en: 'Older patient no previous falls wants toilet alone night.', ar: 'مريض مسن دون سقوط سابق يريد حماماً وحده ليلاً.' },
    optionRationales: [
      { en: 'Forbidding walking undermines autonomy and invites secret attempts.', ar: 'منع مشي يقوض استقلالاً ويدعو محاولات سرية.' },
      { en: 'Restraint for toilet independence is disproportionate and harmful.', ar: 'قيد لاستقلال حمام غير متناسب وضار بالمريض.' },
      { en: 'Correct — negotiate assistance, lit clear path, reassess risk together.', ar: 'صحيح — تفاوض مساعدة ومساراً مضاء واضحاً وأعد تقييم خطر معاً.' },
      { en: 'Removing aid punishes independence and destabilises any attempt.', ar: 'إزالة مساعد يعاقب استقلالاً ويزعزع أي محاولة مشي.' },
    ],
  },
  // quiz-NV-L04-040 — Handover at the Bedside: Involving the Patient — Practice Questions
  'q-L04-040-01': {
    vignette: { en: 'Patient overhears plan and spots wrong allergy mentioned aloud.', ar: 'يسمع مريض خطة ويلاحظ حساسية خاطئة مذكورة بصوت عالٍ.' },
    optionRationales: [
      { en: 'Correct — patient hears plan and can correct errors immediately.', ar: 'صحيح — يسمع مريض خطة ويستطيع تصحيح أخطاء فوراً.' },
      { en: 'Speed may vary; participation and error catching are benefit.', ar: 'سرعة قد تتغير ومشاركة وكشف خطأ هما فائدة.' },
      { en: 'Documentation still required after bedside handover conversation ends.', ar: 'توثيق ما يزال مطلوباً بعد انتهاء محادثة تسليم سريري.' },
      { en: 'Visitors informed incidentally; patient participation is main purpose.', ar: 'زوار يعلمون عرضاً ومشاركة مريض هدف رئيسي.' },
    ],
  },
  'q-L04-040-02': {
    vignette: { en: 'Bedside handover needs short complete predictable structure each shift.', ar: 'تسليم سريري يحتاج هيكلاً قصيراً كاملاً متوقعاً كل وردية.' },
    optionRationales: [
      { en: 'Free narrative depends memory and omits essential elements variably.', ar: 'سرد حر يعتمد ذاكرة ويحذف عناصر أساسية بتغير.' },
      { en: 'Correct — SBAR moves situation, background, assessment, recommendation completely.', ar: 'صحيح — SBAR ينتقل موقفاً وخلفية وتقييماً وتوصية بكمال.' },
      { en: 'Reading plan aloud buries current assessment and actions.', ar: 'قراءة خطة بصوت عالٍ تدفن تقييماً حالياً وأفعالاً.' },
      { en: 'Task list omits background, assessment and patient involvement.', ar: 'قائمة مهام تحذف خلفية وتقييماً ومشاركة مريض.' },
    ],
  },
  'q-L04-040-03': {
    vignette: { en: 'Two nurses verify identity and allergies before medicines given.', ar: 'تتحقق ممرضتان هوية وحساسيات قبل إعطاء أدوية.' },
    optionRationales: [
      { en: 'Occupation is social detail, not bedside safety check.', ar: 'مهنة تفصيل اجتماعي لا فحص سلامة سريري.' },
      { en: 'Ward menu affects meals, not wrong-patient error prevention.', ar: 'قائمة عنبر تؤثر وجبات لا منع خطأ مريض خاطئ.' },
      { en: 'Correct — identification band and allergy status verified together.', ar: 'صحيح — سوار تعريف وحالة حساسية يتحققان معاً.' },
      { en: 'Visitor list is administrative, unrelated medicine safety checks.', ar: 'قائمة زوار إدارية لا صلة لها بفحوص سلامة دواء.' },
    ],
  },
  'q-L04-040-04': {
    vignette: { en: 'Patient declines bedside handover, preferring privacy from neighbouring beds.', ar: 'يرفض مريض تسليماً سريرياً مفضلاً خصوصية عن أسرّة مجاورة.' },
    optionRationales: [
      { en: 'Policy insistence overrides patient control over own information.', ar: 'إصرار سياسة يتجاوز تحكم مريض بمعلوماته الخاصة.' },
      { en: 'Visitors hearing instead worsens privacy patient just refused.', ar: 'سماع زوار بدلاً يفاقم خصوصية رفضها مريض تواً.' },
      { en: 'Skipping handover entirely endangers continuity of care badly.', ar: 'تخطي تسليم كلياً يعرض استمرارية رعاية لخطر شديد.' },
      { en: 'Correct — respect decision; hand over away from bed.', ar: 'صحيح — احترم قراراً وسلم بعيداً عن سرير.' },
    ],
  },
  'q-L04-040-05': {
    vignette: { en: 'Patient corrects operated leg side during bedside handover discussion.', ar: 'يصحح مريض جانب ساق معملة أثناء نقاش تسليم سريري.' },
    optionRationales: [
      { en: 'Correct — check record and correct handover immediately before care.', ar: 'صحيح — افحص سجلاً وصحح تسليماً فوراً قبل رعاية.' },
      { en: 'Reassuring record right dismisses patient knowledge own body.', ar: 'طمأنة سجل صحيح تستبعد معرفة مريض بجسمه.' },
      { en: 'Continuing unchecked risks wrong-side care based erroneous handover.', ar: 'استمرار دون فحص يخاطر برعاية جانب خاطئ بناء تسليم خاطئ.' },
      { en: 'Family confirmation cannot override record check and patient correction.', ar: 'تأكيد عائلة لا يتجاوز فحص سجل وتصحيح مريض.' },
    ],
  },
  'q-L04-040-06': {
    vignette: { en: 'New cancer diagnosis not yet discussed with patient themselves.', ar: 'تشخيص سرطان جديد لم يناقش بعد مع مريض نفسه.' },
    optionRationales: [
      { en: 'Quiet bedside mention risks accidental disclosure without treating team.', ar: 'ذكر سريري هادئ يخاطر بكشف عرضي دون فريق معالج.' },
      { en: 'Correct — discuss away bedside; say only what patient knows.', ar: 'صحيح — ناقش بعيد سرير وقل فقط ما يعرفه مريض.' },
      { en: 'Telling during handover usurps disclosure responsibility and setting.', ar: 'إخبار أثناء تسليم يغتصب مسؤولية كشف وإطاره.' },
      { en: 'Omitting entirely leaves incoming nurse unaware sensitive pending disclosure.', ar: 'حذف كلي يترك ممرضة قادمة غير عالمة بكشف حساس معلق.' },
    ],
  },
  'q-L04-040-07': {
    vignette: { en: 'Isolation precautions for resistant organism restrict room entry time.', ar: 'احتياطات عزل لكائن مقاوم تقيد وقت دخول غرفة.' },
    optionRationales: [
      { en: 'Asleep settled patient can still receive quiet bedside check.', ar: 'مريض نائم مستقر يمكنه تلقي فحص سريري هادئ.' },
      { en: 'Patient question is involvement benefit, not reason move.', ar: 'سؤال مريض فائدة مشاركة لا سبب نقل.' },
      { en: 'Correct — isolation discussion happens outside without lingering inside room.', ar: 'صحيح — نقاش عزل يحدث خارجاً دون بقاء داخل غرفة.' },
      { en: 'Visitor presence managed by consent, not automatic relocation.', ar: 'حضور زائر يدار بموافقة لا نقل تلقائي.' },
    ],
  },
  'q-L04-040-08': {
    vignette: { en: 'Whole ward handover finishes promptly without skipping safety checks.', ar: 'ينتهي تسليم عنبر كامل بسرعة دون تخطي فحوص سلامة.' },
    optionRationales: [
      { en: 'Long bed discussions make whole-ward coverage impossible timely.', ar: 'نقاشات سرير طويلة تجعل تغطية عنبر كامل مستحيلة بوقتها.' },
      { en: 'Skipping safety checks trades speed for wrong-patient risk.', ar: 'تخطي فحوص سلامة يبادل سرعة بخطر مريض خاطئ.' },
      { en: 'Complex-only handover abandons routine patients needing safety checks.', ar: 'تسليم معقد فقط يتخلى عن مرضى روتينيين يحتاجون فحوص سلامة.' },
      { en: 'Correct — fixed structure, few minutes per patient, efficient.', ar: 'صحيح — هيكل ثابت ودقائق قليلة لكل مريض بكفاءة.' },
    ],
  },
  'q-L04-040-09': {
    vignette: { en: 'Incoming nurse introduced; patient invited add anything important missing.', ar: 'تُقدم ممرضة قادمة ويُدعى مريض إضافة أي مهم ناقص.' },
    optionRationales: [
      { en: 'Correct — introduces colleague and invites patient contribution directly.', ar: 'صحيح — يقدم زميلة ويدعو مساهمة مريض مباشرة.' },
      { en: 'Wait quietly excludes patient from own care conversation.', ar: 'انتظر بهدوء يستبعد مريضاً من محادثة رعايته.' },
      { en: 'Need not listen dismisses participation bedside handover creates.', ar: 'لا حاجة إصغاء يستبعد مشاركة يخلقها تسليم سريري.' },
      { en: 'Desk talk removes patient correction opportunity entirely today.', ar: 'كلام مكتب يزيل فرصة تصحيح مريض كلياً اليوم.' },
    ],
  },
  'q-L04-040-10': {
    vignette: { en: 'Incoming nurse spots unmentioned pressure area during bedside check.', ar: 'تلاحظ ممرضة قادمة منطقة ضغط غير مذكورة بفحص سريري.' },
    optionRationales: [
      { en: 'After-round mention delays plan update and pressure relief.', ar: 'ذكر بعد جولة يؤخر تحديث خطة وتخفيف ضغط.' },
      { en: 'Correct — inspect together, document, add to care plan immediately.', ar: 'صحيح — افحص معاً ووثق وأضف لخطة رعاية فوراً.' },
      { en: 'Assuming known repeats omission second eyes meant catch.', ar: 'افتراض معروف يكرر إغفالاً قصدت عيون ثانية كشفه.' },
      { en: 'Silent notes recording leaves team unaware new finding.', ar: 'تسجيل ملاحظات صامت يترك فريقاً غير عالم بنتيجة جديدة.' },
    ],
  },
  'q-L04-040-11': {
    vignette: { en: 'Delirium patient grows agitated as handover voices continue bedside.', ar: 'مريض هذيان يهيج بينما تستمر أصوات تسليم بجانب سرير.' },
    optionRationales: [
      { en: 'Full bedside continuation adds stimulation worsening delirium agitation.', ar: 'استمرار سريري كامل يضيف تحفيزاً يفاقم هياج هذيان.' },
      { en: 'Restraint to finish handover harms patient for staff convenience.', ar: 'قيد لإنهاء تسليم يؤذي مريضاً لراحة عاملين.' },
      { en: 'Correct — shorten bedside part, move rest, reassess agitation cause.', ar: 'صحيح — اختصر جزء سريري وانقل بقية وأعد تقييم سبب هياج.' },
      { en: 'Skipping completely loses essential information incoming nurse needs.', ar: 'تخطي كلي يفقد معلومة أساسية تحتاجها ممرضة قادمة.' },
    ],
  },
  'q-L04-040-12': {
    vignette: { en: 'Family member answers every handover question for patient present.', ar: 'فرد عائلة يجيب كل سؤال تسليم عن مريض حاضر.' },
    optionRationales: [
      { en: 'Family account may differ patient own experience and wishes.', ar: 'رواية عائلة قد تختلف تجربة مريض ورغباته.' },
      { en: 'Expelling family is disproportionate; redirect questions instead gently.', ar: 'طرد عائلة غير متناسب وأعد توجيه أسئلة بلطف بدلاً.' },
      { en: 'Documenting family words as patient falsifies information source.', ar: 'توثيق كلمات عائلة كمريض يزور مصدر معلومة.' },
      { en: 'Correct — address patient directly; confirm their own account.', ar: 'صحيح — خاطب مريضاً مباشرة وأكد روايته الخاصة.' },
    ],
  },
  // quiz-NV-L04-041 — Clinical Integration and Case Synthesis in Health Assessment — Practice Questions
  'q-L04-041-01': {
    vignette: { en: 'Findings form pattern pointing priority rather than isolated list.', ar: 'تشكل نتائج نمطاً يشير أولوية لا قائمة معزولة.' },
    optionRationales: [
      { en: 'Ordered listing shows sequence, not pattern guiding priority.', ar: 'سرد مرتب يظهر تسلسلاً لا نمطاً يوجه أولوية.' },
      { en: 'Correct — grouping findings into pattern that guides priority action.', ar: 'صحيح — تجميع نتائج بنمط يوجه فعل أولوية.' },
      { en: 'Recording only stores data without synthesising clinical meaning.', ar: 'تسجيل فقط يخزن بيانات دون تركيب معنى سريري.' },
      { en: 'Waiting diagnosis delays acting on dangerous pattern recognised.', ar: 'انتظار تشخيص يؤخر تصرفاً بنمط خطير متعرف.' },
    ],
  },
  'q-L04-041-02': {
    vignette: { en: 'Hypothesis checked for findings that should accompany it present.', ar: 'تُفحص فرضية لنتائج يجب أن تصاحبها حاضرة.' },
    optionRationales: [
      { en: 'Backward reasoning uses history findings, not avoids taking.', ar: 'تفكير عكسي يستخدم نتائج تاريخ لا يتجنب أخذه.' },
      { en: 'It tests hypothesis; confirmation still needs appropriate evidence.', ar: 'يختبر فرضية وتأكيد ما يزال يحتاج دليلاً مناسباً.' },
      { en: 'Correct — check findings expected if hypothesis were right.', ar: 'صحيح — افحص نتائج متوقعة إن كانت فرضية صحيحة.' },
      { en: 'Listing order is documentation, not hypothesis testing reasoning.', ar: 'ترتيب سرد توثيق لا تفكير اختبار فرضية.' },
    ],
  },
  'q-L04-041-03': {
    vignette: { en: 'Confusion fluctuates across hours with inattention in hospital patient.', ar: 'تشوش يتقلب عبر ساعات مع عدم انتباه بمريض مستشفى.' },
    optionRationales: [
      { en: 'Gradual two-year decline fits dementia course, not delirium.', ar: 'تراجع تدريجي سنتين يناسب مسار خرف لا هذياناً.' },
      { en: 'Stable year memory loss suggests chronic dementia pattern.', ar: 'فقد ذاكرة مستقر سنة يوحي نمط خرف مزمن.' },
      { en: 'Family history raises risk, does not distinguish presentation.', ar: 'تاريخ عائلي يرفع خطراً ولا يميز عرضاً.' },
      { en: 'Correct — fluctuating confusion over hours signatures delirium presentation.', ar: 'صحيح — تشوش متقلب عبر ساعات يميز عرض هذيان.' },
    ],
  },
  'q-L04-041-04': {
    vignette: { en: 'One sentence orients listener before detailed questions begin discussion.', ar: 'جملة واحدة توجه مستمعاً قبل بدء أسئلة مفصلة نقاشاً.' },
    optionRationales: [
      { en: 'Correct — who patient is, key findings, likely problem.', ar: 'صحيح — من المريض ونتائج رئيسية ومشكلة مرجحة.' },
      { en: 'Full history cannot fit orienting one-sentence presentation purpose.', ar: 'تاريخ كامل لا يناسب هدف عرض جملة موجهة.' },
      { en: 'Every observation buries key findings listener needs first.', ar: 'كل قياس يدفن نتائج رئيسية يحتاجها مستمع أولاً.' },
      { en: 'Next week plan follows problem identification, not opening.', ar: 'خطة أسبوع تالٍ تتبع تحديد مشكلة لا افتتاحاً.' },
    ],
  },
  'q-L04-041-05': {
    vignette: { en: 'Fever productive cough with low saturation threatens oxygenation now.', ar: 'حمى سعال منتج مع تشبع منخفض يهدد أكسجة الآن.' },
    optionRationales: [
      { en: 'Documenting continuing leaves hypoxia untreated while round proceeds.', ar: 'توثيق واستمرار يترك نقص أكسجة دون علاج أثناء جولة.' },
      { en: 'Correct — prescribed oxygen and escalate review; hypoxia immediate threat.', ar: 'صحيح — أكسجين موصوف وصعّد مراجعة فنقص أكسجة تهديد فوري.' },
      { en: 'Ordering imaging yourself exceeds role and delays oxygen.', ar: 'طلب تصوير بنفسك يتجاوز دوراً ويؤخر أكسجيناً.' },
      { en: 'Next observations waiting lets hypoxia worsen unassisted meanwhile.', ar: 'انتظار قياسات تالية يدع نقص أكسجة يتفاقم دون مساعدة.' },
    ],
  },
  'q-L04-041-06': {
    vignette: { en: 'Chest pain positional and pleuritic, eased leaning forward sitting.', ar: 'ألم صدر وضعي جنبي يخف انحناء أماماً جالساً.' },
    optionRationales: [
      { en: 'Jaw radiation points infarction pattern, not pericarditis discrimination.', ar: 'إشعاع فك يشير نمط احتشاء لا تمييز التهاب تأمور.' },
      { en: 'Rest relief fits exertional ischaemia more than pericarditis.', ar: 'خفوت راحة يناسب إقفار جهد أكثر التهاب تأمور.' },
      { en: 'Correct — worse inspiration, relieved sitting forward discriminates pericarditis.', ar: 'صحيح — أسوأ شهيقاً ويخف جلوساً أماماً يميز التهاب تأمور.' },
      { en: 'Sweating nausea accompany infarction commonly, less discriminating here.', ar: 'تعرق غثيان يصاحبان احتشاء عادة أقل تمييزاً هنا.' },
    ],
  },
  'q-L04-041-07': {
    vignette: { en: 'Unilateral leg swelling follows long-haul flight yesterday evening.', ar: 'تورم ساق أحادي يتبع رحلة طويلة مساء أمس.' },
    optionRationales: [
      { en: 'Massage may dislodge possible deep vein clot dangerously.', ar: 'تدليك قد يزيح جلطة وريد عميق محتملة خطيراً.' },
      { en: 'Warm compress day wait delays clot assessment needed.', ar: 'كمادة دافئة وانتظار يوم يؤخر تقييم جلطة لازماً.' },
      { en: 'Heart failure usually bilateral; unilateral post-flight suggests clot.', ar: 'فشل قلب عادة ثنائي وأحادي بعد رحلة يوحي جلطة.' },
      { en: 'Correct — escalate possible clot assessment; avoid massaging leg.', ar: 'صحيح — صعّد تقييم جلطة محتملة وتجنب تدليك ساق.' },
    ],
  },
  'q-L04-041-08': {
    vignette: { en: 'Older patient fever dysuria and new confusion cluster together.', ar: 'مريض مسن حمى عسر تبول وتشوش جديد يتجمعون معاً.' },
    optionRationales: [
      { en: 'Correct — urinary infection older adult commonly presents confusion.', ar: 'صحيح — عدوى بولية بمسن تعرض تشوشاً عادة.' },
      { en: 'Headache ankle earwax share no single coherent process.', ar: 'صداع كاحل شمع أذن لا يتشاركون عملية متماسكة.' },
      { en: 'Rash healed fracture myopia are unrelated scattered findings.', ar: 'طفح كسر ملتئم قصر نظر نتائج متناثرة غير مرتبطة.' },
      { en: 'Constipation tinnitus scar form no recognised clinical pattern.', ar: 'إمساك طنين ندبة لا يشكلون نمطاً سريرياً معروفاً.' },
    ],
  },
  'q-L04-041-09': {
    vignette: { en: 'Handover names likely problem alongside supporting findings presented clearly.', ar: 'يسمي تسليم مشكلة مرجحة بجانب نتائج داعمة معروضة بوضوح.' },
    optionRationales: [
      { en: 'Findings still needed testing named hypothesis against evidence.', ar: 'نتائج ما تزال لازمة اختبار فرضية مسماة مقابل دليل.' },
      { en: 'Correct — listener can act and test reasoning quickly.', ar: 'صحيح — يستطيع مستمع تصرفاً واختبار تفكير بسرعة.' },
      { en: 'Naming hypothesis invites alternatives, not prevents other diagnoses.', ar: 'تسمية فرضية تدعو بدائل لا تمنع تشخيصات أخرى.' },
      { en: 'Documentation remains required whatever handover hypothesis stated aloud.', ar: 'توثيق يبقى مطلوباً مهما ذُكرت فرضية تسليم.' },
    ],
  },
  'q-L04-041-10': {
    vignette: { en: 'Known heart failure bilateral oedema raised jugular pressure cough.', ar: 'فشل قلب معروف وذمة ثنائية ضغط وريدي مرتفع سعال.' },
    optionRationales: [
      { en: 'Family asthma history weakly tests decompensation versus infection.', ar: 'تاريخ ربو عائلي يختبر بضعف تدهوراً مقابل عدوى.' },
      { en: 'Recent travel tests clot risk, not heart failure decompensation.', ar: 'سفر حديث يختبر خطر جلطة لا تدهور فشل قلب.' },
      { en: 'Correct — orthopnoea and weight trend support decompensation hypothesis.', ar: 'صحيح — ضيق استلقاء واتجاه وزن يدعمان فرضية تدهور.' },
      { en: 'Glasses wearing is irrelevant to fluid overload pattern.', ar: 'لبس نظارة لا صلة له بنمط حمل سوائل زائد.' },
    ],
  },
  'q-L04-041-11': {
    vignette: { en: 'Expected finding absent although other cues support working hypothesis.', ar: 'نتيجة متوقعة غائبة رغم إشارات أخرى تدعم فرضية عاملة.' },
    optionRationales: [
      { en: 'Ignoring gap protects hypothesis from information challenging it.', ar: 'تجاهل فجوة يحمي فرضية من معلومة تتحداها.' },
      { en: 'Instant abandonment overreacts; absence may have explanation.', ar: 'تخلٍ فوري مبالغة وقد يكون لغياب تفسير.' },
      { en: 'Documenting absent finding anyway fabricates examination data falsely.', ar: 'توثيق نتيجة غائبة رغم ذلك يختلق بيانات فحص زوراً.' },
      { en: 'Correct — ask why absent; keep hypothesis provisional meanwhile.', ar: 'صحيح — اسأل لماذا غائبة وأبقِ فرضية مؤقتة بالأثناء.' },
    ],
  },
  'q-L04-041-12': {
    vignette: { en: 'Chest pain labelled musculoskeletal before ischaemia features sought deliberately.', ar: 'ألم صدر يسمى عضلياً هيكلياً قبل بحث سمات إقفار عمداً.' },
    optionRationales: [
      { en: 'Correct — deliberately seek ischaemia features before settling benign explanation.', ar: 'صحيح — ابحث عمداً سمات إقفار قبل استقرار تفسير حميد.' },
      { en: 'Reassurance moving on risks missed cardiac event presentation.', ar: 'طمأنة ومضي يخاطر بحدث قلبي فائت العرض.' },
      { en: 'Analgesia morning wait delays excluding dangerous cardiac cause.', ar: 'مسكن وانتظار صباح يؤخر استبعاد سبب قلبي خطير.' },
      { en: 'Recording confirmed benign closes reasoning prematurely without testing.', ar: 'تسجيل حميد مؤكد يغلق تفكيراً مبكراً دون اختبار.' },
    ],
  },
  // quiz-NV-L04-042 — Health Assessment Review, Exam Preparation and Safety Synthesis — Practice Questions
  'q-L04-042-01': {
    vignette: { en: 'Student closes notes and tries recalling deterioration signs unaided.', ar: 'يغلق طالب ملاحظات ويحاول تذكر علامات تدهور دون مساعدة.' },
    optionRationales: [
      { en: 'Re-reading feels familiar but produces weak retention without recall.', ar: 'إعادة قراءة تبدو مألوفة وتنتج احتفاظاً ضعيفاً دون استرجاع.' },
      { en: 'Highlighting marks pages, not memory retrieval or feedback.', ar: 'تظليل يعلم صفحات لا استرجاع ذاكرة أو تغذية راجعة.' },
      { en: 'Correct — self-testing after closing notes is active recall.', ar: 'صحيح — اختبار ذاتي بعد إغلاق ملاحظات استرجاع نشط.' },
      { en: 'Watching twice remains passive exposure without retrieval practice.', ar: 'مشاهدة مرتين تبقى تعرضاً سلبياً دون ممارسة استرجاع.' },
    ],
  },
  'q-L04-042-02': {
    vignette: { en: 'Abdominal examination sequence must protect bowel sounds from palpation.', ar: 'يجب أن يحمي تسلسل فحص بطن أصوات أمعاء من جس.' },
    optionRationales: [
      { en: 'Palpating first alters bowel sounds before auscultation hears them.', ar: 'جس أولاً يغير أصوات أمعاء قبل سماعها إصغاء.' },
      { en: 'Palpation before auscultation still disturbs bowel sound assessment.', ar: 'جس قبل إصغاء ما يزال يزعج تقييم أصوات أمعاء.' },
      { en: 'Percussing palpating first both precede inspection and auscultation wrongly.', ar: 'قرع وجس أولاً كلاهما يسبقان معاينة وإصغاء خطأ.' },
      { en: 'Correct — inspect, auscultate, percuss, palpate preserves bowel sounds.', ar: 'صحيح — عاين وأصغِ واقرع واجسس يحفظ أصوات أمعاء.' },
    ],
  },
  'q-L04-042-03': {
    vignette: { en: 'Assessment begins while patient airway breathing circulation uncertain stability.', ar: 'يبدأ تقييم بينما استقرار مجرى هواء وتنفس ودورة غير مؤكد.' },
    optionRationales: [
      { en: 'Correct — airway breathing circulation first; physiological stability before everything.', ar: 'صحيح — مجرى هواء تنفس دورة أولاً واستقرار فسيولوجي قبل كل شيء.' },
      { en: 'Family history matters only once patient physiologically safe.', ar: 'تاريخ عائلي يهم فقط عندما يصبح مريض آمناً فسيولوجياً.' },
      { en: 'Skin assessment follows life-threatening airway breathing circulation checks.', ar: 'تقييم جلد يتبع فحوص مجرى هواء وتنفس ودورة مهددة حياة.' },
      { en: 'Discharge planning irrelevant until immediate physiology stabilised safely.', ar: 'تخطيط خروج غير ذي صلة حتى يستقر فسيولوجيا فورياً بأمان.' },
    ],
  },
  'q-L04-042-04': {
    vignette: { en: 'Safety aims list identification deterioration infection and one impostor.', ar: 'قائمة أهداف سلامة تشمل تعريفاً وتدهوراً وعدوى ودخيلاً واحداً.' },
    optionRationales: [
      { en: 'Accurate identification prevents wrong-patient care, a genuine safety aim.', ar: 'تعريف صحيح يمنع رعاية مريض خاطئ هدف سلامة حقيقي.' },
      { en: 'Correct — timely documentation matters, not among four clinical safety aims.', ar: 'صحيح — توثيق بوقته يهم وليس بين أهداف سلامة سريرية أربعة.' },
      { en: 'Early deterioration detection is core assessment safety aim.', ar: 'كشف تدهور مبكر هدف سلامة تقييم أساسي.' },
      { en: 'Infection prevention belongs among clinical safety aims listed.', ar: 'منع عدوى ينتمي أهداف سلامة سريرية مذكورة.' },
    ],
  },
  'q-L04-042-05': {
    vignette: { en: 'Long exam stem hides actual question in final line.', ar: 'ساق امتحان طويل يخفي سؤالاً فعلياً بسطر أخير.' },
    optionRationales: [
      { en: 'Age context helps later; question focus comes first.', ar: 'سياق عمر يساعد لاحقاً وتركيز سؤال يأتي أولاً.' },
      { en: 'Vital signs matter once knowing what question asks.', ar: 'علامات حيوية تهم بعد معرفة ما يسأله سؤال.' },
      { en: 'Correct — read last line first, see what is asked.', ar: 'صحيح — اقرأ سطراً أخيراً أولاً واعرف ما يُسأل.' },
      { en: 'Options first invite true statement not answering question.', ar: 'خيارات أولاً تدعو عبارة صحيحة لا تجيب سؤالاً.' },
    ],
  },
  'q-L04-042-06': {
    vignette: { en: 'Stable patient, two reasonable options, time for systematic assessment.', ar: 'مريض مستقر وخياران معقولان ووقت لتقييم منهجي.' },
    optionRationales: [
      { en: 'Treating before assessing wastes stable time guiding treatment.', ar: 'علاج قبل تقييم يهدر وقت استقرار يوجه علاجاً.' },
      { en: 'Next shift waiting abandons assessment opportunity available now.', ar: 'انتظار وردية تالية يتخلى عن فرصة تقييم متاحة الآن.' },
      { en: 'Delegating decision avoids judgement question expects nurse make.', ar: 'تفويض قرار يتجنب حكماً يتوقع سؤال أن تصنعه ممرضة.' },
      { en: 'Correct — assess before treating when patient stable enough.', ar: 'صحيح — قيّم قبل علاج عندما يكون مريض مستقراً كفاية.' },
    ],
  },
  'q-L04-042-07': {
    vignette: { en: 'Topic feels familiar reading, never recalled from memory alone.', ar: 'موضوع يبدو مألوفاً قراءة ولم يسترجع ذاكرة وحده أبداً.' },
    optionRationales: [
      { en: 'Correct — familiarity illusion exposed only by hardest memory testing.', ar: 'صحيح — وهم ألفة يكشفه فقط اختبار ذاكرة أصعب.' },
      { en: 'Recently studied topic may already be retrievable reliably.', ar: 'موضوع مدروس حديثاً قد يكون قابل استرجاع بثقة.' },
      { en: 'Easiest reading gives comfort, not weakest knowledge location.', ar: 'قراءة أسهل تعطي راحة لا موقع معرفة أضعف.' },
      { en: 'Fewest pages measures length, not recall weakness hidden.', ar: 'صفحات أقل تقيس طولاً لا ضعف استرجاع مخفياً.' },
    ],
  },
  'q-L04-042-08': {
    vignette: { en: 'Student repeatedly reverses stethoscope side under exam pressure conditions.', ar: 'يكرر طالب عكس جانب سماعة تحت ضغط امتحان.' },
    optionRationales: [
      { en: 'Re-reading chapter is passive; sequence needs overlearned practice.', ar: 'إعادة قراءة فصل سلبية وتسلسل يحتاج ممارسة مفرطة تعلم.' },
      { en: 'Correct — write sequence repeatedly until reliable under pressure.', ar: 'صحيح — اكتب تسلسلاً مراراً حتى يثبت تحت ضغط.' },
      { en: 'Avoiding auscultation questions leaves weakness untested and unrepaired.', ar: 'تجنب أسئلة إصغاء يترك ضعفاً دون اختبار أو إصلاح.' },
      { en: 'Memorising options fails when question wording changes slightly.', ar: 'حفظ خيارات يفشل عندما تتغير صياغة سؤال قليلاً.' },
    ],
  },
  'q-L04-042-09': {
    vignette: { en: 'Deterioration question mixes trivial findings with early warning signs.', ar: 'سؤال تدهور يخلط نتائج تافهة بعلامات تحذير مبكرة.' },
    optionRationales: [
      { en: 'Dry mouth is minor beside respiratory and consciousness change.', ar: 'جفاف فم ثانوي بجانب تغير تنفس ووعي.' },
      { en: 'Healed scar is historical, not deterioration warning sign.', ar: 'ندبة ملتئمة تاريخية لا علامة تحذير تدهور.' },
      { en: 'Correct — rising respiratory rate, new confusion earliest reliable warnings.', ar: 'صحيح — معدل تنفس صاعد وتشوش جديد تحذيرات مبكرة موثوقة.' },
      { en: 'Blanket request is comfort need, not physiological priority.', ar: 'طلب بطانية حاجة راحة لا أولوية فسيولوجية.' },
    ],
  },
  'q-L04-042-10': {
    vignette: { en: 'Unstable patient needs urgent review after immediate stabilising actions.', ar: 'مريض غير مستقر يحتاج مراجعة عاجلة بعد أفعال تثبيت فورية.' },
    optionRationales: [
      { en: 'Unclear diagnosis alone may need assessment before escalation.', ar: 'تشخيص غير واضح وحده قد يحتاج تقييماً قبل تصعيد.' },
      { en: 'Family request alone does not define urgent medical review.', ar: 'طلب عائلة وحده لا يعرف مراجعة طبية عاجلة.' },
      { en: 'Shift ending is scheduling, not clinical escalation indication.', ar: 'انتهاء وردية جدولة لا دلالة تصعيد سريرية.' },
      { en: 'Correct — unstable, beyond scope, urgent review after stabilising actions.', ar: 'صحيح — غير مستقر خارج نطاق مراجعة عاجلة بعد تثبيت.' },
    ],
  },
  'q-L04-042-11': {
    vignette: { en: 'Normal findings recited perfectly, scenario deterioration still missed completely.', ar: 'نتائج طبيعية تُسمع كاملة وتدهور سيناريو ما يزال يفوت.' },
    optionRationales: [
      { en: 'Correct — applying knowledge changing situation, not recalling it, gap.', ar: 'صحيح — تطبيق معرفة بموقف متغير لا تذكرها هو فجوة.' },
      { en: 'Memorisation demonstrably strong; transfer to trend recognition weak.', ar: 'حفظ قوي بوضوح ونقل لتمييز اتجاه ضعيف.' },
      { en: 'Reading speed does not explain missing changing trend.', ar: 'سرعة قراءة لا تفسر فوّت اتجاه متغير.' },
      { en: 'More textbook detail adds recall, not scenario application.', ar: 'تفصيل كتاب أكثر يضيف تذكراً لا تطبيق سيناريو.' },
    ],
  },
  'q-L04-042-12': {
    vignette: { en: 'Safety examination preparation spaced across weeks with mixed questions.', ar: 'تحضير امتحان سلامة موزع أسابيع مع أسئلة مختلطة.' },
    optionRationales: [
      { en: 'One long night session crams without spacing or transfer.', ar: 'جلسة ليل طويلة واحدة تحشو دون توزيع أو نقل.' },
      { en: 'Correct — spaced blocks, mixed questions, review every error.', ar: 'صحيح — كتل موزعة وأسئلة مختلطة ومراجعة كل خطأ.' },
      { en: 'Summaries only give familiarity illusion without recall testing.', ar: 'ملخصات فقط تعطي وهم ألفة دون اختبار استرجاع.' },
      { en: 'Normal values without cases fails deterioration scenario transfer.', ar: 'قيم طبيعية دون حالات تفشل نقل سيناريو تدهور.' },
    ],
  },
  // quiz-NV-L05-001 — Hygiene Care and Bed Bathing — Practice Questions
  'q-L05-001-01': {
    vignette: { en: 'Bed bath reveals sacral redness hidden under patient all week.', ar: 'يكشف حمام سرير احمرار عجز مخفياً تحت مريض أسبوعاً.' },
    optionRationales: [
      { en: 'Clean linen is by-product, not main nursing reason.', ar: 'بياضات نظيفة منتج جانبي لا سبب تمريضي رئيسي.' },
      { en: 'Correct — full skin inspection and assessment during bed bath.', ar: 'صحيح — فحص جلد كامل وتقييم أثناء حمام سرير.' },
      { en: 'Energy saving matters, but skin assessment opportunity dominates.', ar: 'توفير طاقة يهم لكن فرصة تقييم جلد تهيمن.' },
      { en: 'Policy frequency cannot replace clinical purpose skin inspection.', ar: 'تكرار سياسة لا يستبدل هدفاً سريرياً فحص جلد.' },
    ],
  },
  'q-L05-001-02': {
    vignette: { en: 'Bathing sequence moves clean areas toward dirtiest area last.', ar: 'تسلسل استحمام ينتقل مناطق نظيفة نحو أقذر منطقة أخيراً.' },
    optionRationales: [
      { en: 'Face washed early with clean water and cloth.', ar: 'وجه يغسل مبكراً بماء وقماش نظيفين.' },
      { en: 'Arms are cleaner areas washed before perineal care.', ar: 'ذراعان مناطق أنظف تغسلان قبل رعاية عجان.' },
      { en: 'Correct — perineum last, separate cloth and water needed.', ar: 'صحيح — عجان أخيراً ويحتاج قماشاً وماء منفصلين.' },
      { en: 'Back washed during turn before final perineal care.', ar: 'ظهر يغسل أثناء تقليب قبل رعاية عجان أخيرة.' },
    ],
  },
  'q-L05-001-03': {
    vignette: { en: 'Equipment gathered first so exposed patient never left waiting.', ar: 'تُجمع معدات أولاً حتى لا يترك مريض مكشوف منتظراً.' },
    optionRationales: [
      { en: 'Highest bed endangers patient and strains nurse back.', ar: 'سرير أعلى يعرض مريضاً لخطر ويجهد ظهر ممرضة.' },
      { en: 'Open curtains destroy privacy during intimate bed bathing.', ar: 'ستائر مفتوحة تدمر خصوصية أثناء حمام سرير حميم.' },
      { en: 'Chair sitting may violate movement restrictions unknown yet.', ar: 'جلوس كرسي قد ينتهك قيود حركة مجهولة بعد.' },
      { en: 'Correct — check movement restrictions; gather all equipment first.', ar: 'صحيح — افحص قيود حركة واجمع كل معدات أولاً.' },
    ],
  },
  'q-L05-001-04': {
    vignette: { en: 'Sacral redness remains after fingertip pressure released during bath.', ar: 'يبقى احمرار عجز بعد تحرير ضغط إصبع أثناء حمام.' },
    optionRationales: [
      { en: 'Correct — non-blanching sacral redness is early pressure injury; escalate.', ar: 'صحيح — احمرار عجز غير مبيض إصابة ضغط مبكرة فصعّد.' },
      { en: 'Years-old mole is baseline finding unless changed recently.', ar: 'شامة سنوات نتيجة أساس ما لم تتغير حديثاً.' },
      { en: 'Dry elbows need moisturising, not urgent escalation alone.', ar: 'مرفقان جافان يحتاجان ترطيباً لا تصعيداً عاجلاً وحده.' },
      { en: 'Warmer room request is comfort, not skin injury.', ar: 'طلب غرفة أدفأ راحة لا إصابة جلد.' },
    ],
  },
  'q-L05-001-05': {
    vignette: { en: 'New hip replacement patient needs washing without dislocating prosthesis.', ar: 'مريض استبدال ورك جديد يحتاج غسلاً دون خلع بدلة.' },
    optionRationales: [
      { en: 'Free turning may breach hip precautions and dislocate joint.', ar: 'تقليب حر قد ينتهك احتياطات ورك ويخلع مفصلاً.' },
      { en: 'Correct — follow prescribed movement precautions washing and turning.', ar: 'صحيح — اتبع احتياطات حركة موصوفة غسلاً وتقليباً.' },
      { en: 'Operated side lying may violate precautions and cause pain.', ar: 'استلقاء جانب معمل قد ينتهك احتياطات ويسبب ألماً.' },
      { en: 'Skipping back perineal care risks skin breakdown infection.', ar: 'تخطي رعاية ظهر وعجان يخاطر بانهيار جلد وعدوى.' },
    ],
  },
  'q-L05-001-06': {
    vignette: { en: 'Patient proudly washes own face and hands unaided today.', ar: 'يغسل مريض بفخر وجهه ويديه دون مساعدة اليوم.' },
    optionRationales: [
      { en: 'Doing everything saves minutes, costs dignity and function.', ar: 'فعل كل شيء يوفر دقائق ويكلف كرامة ووظيفة.' },
      { en: 'Self-washing with hand hygiene is not infection refusal reason.', ar: 'غسل ذاتي بنظافة يدين ليس سبب رفض عدوى.' },
      { en: 'Correct — let them self-care; assist unreachable areas only.', ar: 'صحيح — دعهم رعاية ذاتية وساعد مناطق لا تصل فقط.' },
      { en: 'Shift-end waiting leaves hygiene and assessment undone meanwhile.', ar: 'انتظار نهاية وردية يترك نظافة وتقييماً دون إنجاز.' },
    ],
  },
  'q-L05-001-07': {
    vignette: { en: 'Moisture trapped groin folds after bath in immobile patient.', ar: 'رطوبة محبوسة ثنايا أربية بعد حمام بمريض غير متحرك.' },
    optionRationales: [
      { en: 'Laundry reduction is trivial beside skin breakdown risk.', ar: 'تقليل غسيل تافه بجانب خطر انهيار جلد.' },
      { en: 'Warming faster is comfort, not fold drying purpose.', ar: 'تدفئة أسرع راحة لا هدف تجفيف ثنايا.' },
      { en: 'Muscle wasting prevented by mobilisation nutrition, not drying.', ar: 'ضمور عضلات يمنع بحركة وتغذية لا تجفيف.' },
      { en: 'Correct — trapped moisture promotes infection and skin breakdown.', ar: 'صحيح — رطوبة محبوسة تعزز عدوى وانهيار جلد.' },
    ],
  },
  'q-L05-001-08': {
    vignette: { en: 'Basin water cool soiled halfway through bed bath procedure.', ar: 'ماء حوض بارد متسخ منتصف إجراء حمام سرير.' },
    optionRationales: [
      { en: 'Correct — change water before continuing; comfort and contamination.', ar: 'صحيح — غير ماء قبل استمرار لراحة وتلوث.' },
      { en: 'Finishing same water spreads contamination and chills patient.', ar: 'إنهاء بماء نفسه ينشر تلوثاً ويبرد مريضاً.' },
      { en: 'Hot water added basin risks scalding uneven temperature.', ar: 'ماء ساخن مضاف حوض يخاطر بحرق حرارة غير متساوية.' },
      { en: 'Dry cloth cannot clean soiled skin effectively safely.', ar: 'قماش جاف لا ينظف جلداً متسخاً بفعالية وأمان.' },
    ],
  },
  'q-L05-001-09': {
    vignette: { en: 'One foot cool pale weak pulse compared other side.', ar: 'قدم واحدة باردة شاحبة نبض ضعيف مقارنة جانب آخر.' },
    optionRationales: [
      { en: 'Warm pink skin indicates adequate perfusion, reassuring finding.', ar: 'جلد دافئ وردي يدل تروية كافية نتيجة مطمئنة.' },
      { en: 'Correct — cool pale foot weak pulse suggests reduced arterial flow.', ar: 'صحيح — قدم باردة شاحبة نبض ضعيف توحي تدفق شرياني منخفض.' },
      { en: 'Healed scar is old injury, not circulation problem.', ar: 'ندبة ملتئمة إصابة قديمة لا مشكلة دورة دموية.' },
      { en: 'Fine arm hair growth is normal variation finding.', ar: 'نمو شعر ذراع ناعم تباين طبيعي نتيجة.' },
    ],
  },
  'q-L05-001-10': {
    vignette: { en: 'Patient cries ashamed during intimate washing by unfamiliar nurse.', ar: 'يبكي مريض خجلاً أثناء غسل حميم بممرضة غير مألوفة.' },
    optionRationales: [
      { en: 'Finishing silently ignores distress and removes patient control.', ar: 'إنهاء صامت يتجاهل ضيقاً ويزيل تحكم مريض.' },
      { en: 'Routine explanation dismisses shame feeling patient just expressed.', ar: 'شرح روتين يستبعد شعور خجل عبره مريض تواً.' },
      { en: 'Correct — pause, cover, acknowledge, ask how proceed together.', ar: 'صحيح — توقف وغطِّ واعترف واسأل كيف نمضي معاً.' },
      { en: 'Unexplained colleague swap may deepen shame and confusion.', ar: 'تبديل زميل غير مفسر قد يعمق خجلاً وارتباكاً.' },
    ],
  },
  'q-L05-001-11': {
    vignette: { en: 'Dementia patient agitated by unfamiliar bathing routine and voices.', ar: 'مريض خرف يهيج بروتين استحمام وأصوات غير مألوفة.' },
    optionRationales: [
      { en: 'Holding and rushing increases distress injury and resistance.', ar: 'إمساك وعجلة يزيدان ضيقاً وإصابة ومقاومة.' },
      { en: 'Sedative every bath risks delirium falls oversedation harm.', ar: 'مهدئ كل حمام يخاطر بهذيان وسقوط وتهدئة زائدة.' },
      { en: 'Bathing asleep violates consent dignity and startles patient.', ar: 'استحمام نائماً ينتهك موافقة وكرامة ويفزع مريضاً.' },
      { en: 'Correct — simplify, familiar routine, stop if distress rises.', ar: 'صحيح — بسّط وروتين مألوف وتوقف إن ارتفع ضيق.' },
    ],
  },
  'q-L05-001-12': {
    vignette: { en: 'Unexplained thigh bruise found frail patient during bed bath.', ar: 'كدمة فخذ غير مفسرة وجدت مريض واهن أثناء حمام.' },
    optionRationales: [
      { en: 'Correct — document precisely, inform nurse charge, safeguarding process follow.', ar: 'صحيح — وثق بدقة وأبلغ ممرضة مسؤولة واتبع عملية حماية.' },
      { en: 'Assuming transfer origin may hide harm requiring safeguarding.', ar: 'افتراض مصدر نقل قد يخفي أذى يتطلب حماية.' },
      { en: 'Old bruise vague label loses size site timing evidence.', ar: 'كدمة قديمة وصف غامض يفقد دليل حجم وموقع وتوقيت.' },
      { en: 'Family explanation alone cannot replace safeguarding process assessment.', ar: 'شرح عائلة وحده لا يستبدل تقييم عملية حماية.' },
    ],
  },
  // quiz-NV-L05-002 — Oral Care for Dependent Patients — Practice Questions
  'q-L05-002-01': {
    vignette: { en: 'Dependent patient oral bacteria aspirated into lungs during sleep.', ar: 'بكتيريا فم مريض معتمد تُستنشق رئتين أثناء نوم.' },
    optionRationales: [
      { en: 'Appearance improves, but pneumonia prevention is main importance.', ar: 'مظهر يتحسن لكن منع التهاب رئة أهمية رئيسية.' },
      { en: 'Hospital mouth care supplements, never replaces home brushing habits.', ar: 'رعاية فم مستشفى تكمل ولا تستبدل عادات فرشاة منزل.' },
      { en: 'Correct — reduces aspiration pneumonia risk from oral bacteria.', ar: 'صحيح — يقلل خطر التهاب رئة استنشاقي من بكتيريا فم.' },
      { en: 'Weekly care leaves bacterial load building dangerous days.', ar: 'رعاية أسبوعية تترك حمل بكتيريا يبني أياماً خطيرة.' },
    ],
  },
  'q-L05-002-02': {
    vignette: { en: 'Patient cannot swallow; mouth care fluid threatens airway aspiration.', ar: 'مريض لا يستطيع بلعاً وسائل رعاية فم يهدد استنشاق مجرى.' },
    optionRationales: [
      { en: 'Flat back open mouth pools fluid toward airway.', ar: 'ظهر مسطح فم مفتوح يجمع سائلاً نحو مجرى هواء.' },
      { en: 'Upright without suction still risks aspirating pooled fluid.', ar: 'منتصب دون شفط ما يزال يخاطر باستنشاق سائل متجمع.' },
      { en: 'Standing sink impossible unsafe dependent non-swallowing patient.', ar: 'وقوف مغسلة مستحيل غير آمن لمريض معتمد لا يبلع.' },
      { en: 'Correct — semi-upright side-lying head low, suction ready protects airway.', ar: 'صحيح — شبه منتصب جانبي رأس منخفض وشفط جاهز يحمي مجرى.' },
    ],
  },
  'q-L05-002-03': {
    vignette: { en: 'Dentures cleaned over basin lined towel preventing breakage drops.', ar: 'أطقم أسنان تنظف فوق حوض مبطن منشفة منع كسر سقوط.' },
    optionRationales: [
      { en: 'Correct — protected basin, avoid hot water warping dentures.', ar: 'صحيح — حوض محمي وتجنب ماء ساخن يعوج أطقم.' },
      { en: 'Hot water warps denture material rather than sterilising safely.', ar: 'ماء ساخن يعوج مادة طقم بدل تعقيم بأمان.' },
      { en: 'Drinking glass contamination and breakage risk cleaning dentures.', ar: 'كوب شرب خطر تلوث وكسر بتنظيف أطقم.' },
      { en: 'Dependent patient may need nurse help cleaning dentures.', ar: 'مريض معتمد قد يحتاج مساعدة ممرضة تنظيف أطقم.' },
    ],
  },
  'q-L05-002-04': {
    vignette: { en: 'Nil by mouth patient mouth dries faster without fluids.', ar: 'مريض ممنوع فموياً يجف فمه أسرع دون سوائل.' },
    optionRationales: [
      { en: 'Waiting request leaves dry mouth colonised between asks.', ar: 'انتظار طلب يترك فماً جافاً مستعمراً بين طلبات.' },
      { en: 'Correct — at least twice daily, often more frequent care.', ar: 'صحيح — مرتين يومياً على الأقل ورعاية أكثر تكراراً غالباً.' },
      { en: 'Weekly care guarantees dryness cracking bacterial overgrowth meanwhile.', ar: 'رعاية أسبوعية تضمن جفافاً تشققاً فرط بكتيريا بالأثناء.' },
      { en: 'Not eating increases dryness, so care needed more.', ar: 'عدم أكل يزيد جفافاً فالرعاية لازمة أكثر.' },
    ],
  },
  'q-L05-002-05': {
    vignette: { en: 'Chemotherapy patient painful mouth ulcer breaks mucosal barrier protection.', ar: 'مريض علاج كيميائي قرحة فم مؤلمة تكسر حاجز مخاطي.' },
    optionRationales: [
      { en: 'Strong antiseptic irritates ulcerated mucosa and worsens pain.', ar: 'مطهر قوي يهيج مخاطاً متقرحاً ويفاقم ألماً.' },
      { en: 'Hard brush scrubbing traumatises ulcer, invites bleeding infection.', ar: 'فرك فرشاة صلبة يصدم قرحة ويدعو نزفاً عدوى.' },
      { en: 'Correct — report ulcer; gentle frequent care bland rinse.', ar: 'صحيح — أبلغ قرحة ورعاية لطيفة متكررة غسول خفيف.' },
      { en: 'Expected ignoring misses infection portal mucosal breakdown creates.', ar: 'تجاهل متوقع يفوّت بوابة عدوى يخلقها انهيار مخاطي.' },
    ],
  },
  'q-L05-002-06': {
    vignette: { en: 'Persistent white mouth patch neither scrapes off nor heals.', ar: 'بقعة فم بيضاء مستمرة لا تكشط ولا تلتئم.' },
    optionRationales: [
      { en: 'Coated tongue fasting commonly expected, monitor hydration care.', ar: 'لسان مغطى صيام متوقع عادة وراقب ترطيب رعاية.' },
      { en: 'Mild dryness managed routine mouth care moistening measures.', ar: 'جفاف خفيف يدار رعاية فم روتينية ترطيب.' },
      { en: 'Old missing molar is baseline dental history finding.', ar: 'ضرس مفقود قديم نتيجة تاريخ أسنان أساسية.' },
      { en: 'Correct — persistent white patch needs infection malignancy assessment.', ar: 'صحيح — بقعة بيضاء مستمرة تحتاج تقييم عدوى وخباثة.' },
    ],
  },
  'q-L05-002-07': {
    vignette: { en: 'Nasogastric tube rubs nostril, mouth stays open dry daily.', ar: 'أنبوب أنفي معدي يحتك منخر وفم يبقى مفتوحاً جافاً.' },
    optionRationales: [
      { en: 'Correct — nostril lips friction dryness need additional regular care.', ar: 'صحيح — احتكاك منخر شفاه جفاف يحتاج رعاية منتظمة إضافية.' },
      { en: 'Ears unaffected tube route; nostril mouth need care.', ar: 'أذنان غير متأثرتين مسار أنبوب ومنخر فم يحتاجان رعاية.' },
      { en: 'Hair care unrelated tube friction pressure damage prevention.', ar: 'رعاية شعر لا صلة لها بمنع ضرر احتكاك أنبوب.' },
      { en: 'Feet distant tube site; local nostril care matters.', ar: 'قدمان بعيدتان موقع أنبوب ورعاية منخر موضعية تهم.' },
    ],
  },
  'q-L05-002-08': {
    vignette: { en: 'Tracheostomy suctioning may draw oral secretions into airway below.', ar: 'شفط فغر رغامي قد يسحب إفرازات فم لمجرى أسفل.' },
    optionRationales: [
      { en: 'Water instilled stoma risks aspiration infection airway irritation.', ar: 'ماء مقطر فغرة يخاطر باستنشاق عدوى تهيج مجرى.' },
      { en: 'Correct — clean mouth first reducing bacterial load suctioned airway.', ar: 'صحيح — نظف فماً أولاً تقليل حمل بكتيريا مشفوط مجرى.' },
      { en: 'Removing tracheostomy tube endangers airway patency catastrophically quickly.', ar: 'إزالة أنبوب فغر رغامي تعرض سالكية مجرى لخطر كارثي.' },
      { en: 'Hot drink aspiration risk, unrelated suction preparation safety.', ar: 'مشروب ساخن خطر استنشاق لا صلة له بتحضير شفط.' },
    ],
  },
  'q-L05-002-09': {
    vignette: { en: 'Weak hands cannot grip toothbrush, plaque coats mouth surfaces.', ar: 'يدان ضعيفتان لا تمسكان فرشاة ولويحة تغطي أسطح فم.' },
    optionRationales: [
      { en: 'Mouthwash alone cannot mechanically remove plaque surfaces adherent.', ar: 'غسول وحده لا يزيل ميكانيكياً لويحة أسطح ملتصقة.' },
      { en: 'Weekly family brushing leaves plaque bacteria building daily.', ar: 'فرش عائلة أسبوعي يترك لويحة بكتيريا تبني يومياً.' },
      { en: 'Correct — soft swab adapted brush, clean all mouth surfaces.', ar: 'صحيح — مسحة ناعمة فرشاة مكيفة ونظف كل أسطح فم.' },
      { en: 'Chewing gum choking risk, no mechanical plaque cleaning.', ar: 'علكة خطر اختناق دون تنظيف لويحة ميكانيكي.' },
    ],
  },
  'q-L05-002-10': {
    vignette: { en: 'Advanced dementia patient clenches teeth refusing mouth care now.', ar: 'مريض خرف متقدم يطبق أسنان رافضاً رعاية فم الآن.' },
    optionRationales: [
      { en: 'Forcing spatula injures mouth teeth and destroys trust.', ar: 'فرض ملعقة يؤذي فماً أسنان ويدمر ثقة.' },
      { en: 'Permanent stopping guarantees plaque aspiration pneumonia risk rising.', ar: 'إيقاف دائم يضمن صعود خطر لويحة التهاب رئة استنشاقي.' },
      { en: 'Dentist cannot replace daily nursing mouth care needs.', ar: 'طبيب أسنان لا يستبدل حاجات رعاية فم تمريضية يومية.' },
      { en: 'Correct — calm settled time, small swab, clean possible gently.', ar: 'صحيح — وقت هادئ مستقر مسحة صغيرة نظف ممكناً بلطف.' },
    ],
  },
  'q-L05-002-11': {
    vignette: { en: 'Very low platelets, gums bleed with minimal mouth trauma.', ar: 'صفائح منخفضة جداً لثة تنزف بصدمة فم ضئيلة.' },
    optionRationales: [
      { en: 'Correct — very soft brush foam swabs, avoid flossing, report bleeding.', ar: 'صحيح — فرشاة ناعمة جداً مسحات رغوة تجنب خيط وأبلغ نزفاً.' },
      { en: 'Firm brushing traumatises gums provoking prolonged bleeding episode.', ar: 'فرش قوي يصدم لثة مستفزاً نوبة نزف مطولة.' },
      { en: 'Flossing cuts gum tissue severe thrombocytopenia bleeding risk.', ar: 'خيط يقطع نسيج لثة خطر نزف نقص صفائح شديد.' },
      { en: 'Firm toothpick punctures mucosa inviting bleeding infection entry.', ar: 'عود أسنان صلب يثقب مخاطاً داعياً نزفاً دخول عدوى.' },
    ],
  },
  'q-L05-002-12': {
    vignette: { en: 'Stroke dysphagia patient eating soon, oral bacteria aspiration risk.', ar: 'مريض سكتة عسر بلع يأكل قريباً خطر استنشاق بكتيريا فم.' },
    optionRationales: [
      { en: 'Large rinses after meals volume aspirated dysphagia patient.', ar: 'غسولات كبيرة بعد وجبات حجم يستنشق بمريض عسر بلع.' },
      { en: 'Correct — suction ready, small volume, side-lying, clean before meals.', ar: 'صحيح — شفط جاهز حجم صغير جانبي ونظف قبل وجبات.' },
      { en: 'Morning only leaves bacterial load rebuilding before later meals.', ar: 'صباح فقط يترك حمل بكتيريا يعيد بناء قبل وجبات لاحقة.' },
      { en: 'Hard brush plenty water traumatises aspirates dysphagia mouth.', ar: 'فرشاة صلبة ماء وفير يصدم ويستنشق فم عسر بلع.' },
    ],
  },
};
