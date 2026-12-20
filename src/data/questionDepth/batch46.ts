/**
 * Phase 46 question depth, batch 46 — quiz-NV-L16-006 (Building
 * Effective Nursing Teams), quiz-NV-L16-007 (Conflict Management in
 * the Nursing Team), quiz-NV-L16-008 (Change Management in Clinical
 * Practice), quiz-NV-L16-009 (Staffing Models and Safe Workload
 * Management), quiz-NV-L16-010 (Time Management and Clinical
 * Prioritisation) and quiz-NV-L16-011 (Charge Nurse Role and Shift
 * Leadership).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH46_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L16-006 — Building Effective Nursing Teams
  'q-L16-006-01': {
    vignette: { en: 'A newly formed ward team argues about who owns each task.', ar: 'فريق جناح جديد التكوين يتجادل حول من يملك كل مهمة.' },
    optionRationales: [
      { en: 'Early role friction is expected development, not a prediction of failure.', ar: 'احتكاك الأدوار المبكر تطور متوقع، لا تنبؤ بالفشل.' },
      { en: 'Correct — storming is the normal stage where roles and power are negotiated.', ar: 'صحيح — العاصفة مرحلة طبيعية تُتفاوض فيها الأدوار والقوة.' },
      { en: 'Disagreement about roles is team behaviour, not a personality diagnosis.', ar: 'الخلاف حول الأدوار سلوك فريق، لا تشخيص شخصية.' },
      { en: 'Replacing members restarts development and wastes the learning underway.', ar: 'استبدال الأعضاء يعيد التطور من البداية ويهدر التعلم الجاري.' },
    ],
  },
  'q-L16-006-02': {
    vignette: { en: 'A junior nurse hesitates before questioning a senior decision.', ar: 'ممرضة صغيرة تتردد قبل التشكيك في قرار كبير.' },
    optionRationales: [
      { en: 'Safety means speaking about errors, not believing none will happen.', ar: 'السلامة تعني الكلام عن الأخطاء، لا اعتقاد أنها لن تحدث.' },
      { en: 'Correct — staff can raise concerns without punishment or humiliation.', ar: 'صحيح — يستطيع الطاقم إثارة المخاوف دون عقاب أو إهانة.' },
      { en: 'Fair workload matters, but it is not this shared belief.', ar: 'عدالة عبء العمل مهمة، لكنها ليست هذا الاعتقاد المشترك.' },
      { en: 'Agreement is not promised; respectful hearing is the point.', ar: 'الاتفاق غير موعود؛ والإصغاء المحترم هو المقصود.' },
    ],
  },
  'q-L16-006-03': {
    vignette: { en: 'During a resuscitation, instructions are shouted across a noisy room.', ar: 'أثناء إنعاش، تُصرخ التعليمات عبر غرفة صاخبة.' },
    optionRationales: [
      { en: 'Unnamed requests belong to nobody and are easily lost entirely.', ar: 'طلبات بلا اسم لا تخص أحداً وتضيع بسهولة تماماً.' },
      { en: 'Correct — a named receiver repeating back closes the communication loop.', ar: 'صحيح — مستقبِل مسمى يكرر الطلب يغلق حلقة التواصل.' },
      { en: 'Paper scraps are slow, losable and give no confirmation back.', ar: 'قصاصات الورق بطيئة وقابلة للضياع ولا تعطي تأكيداً.' },
      { en: 'Volume does not confirm who heard or who owns it.', ar: 'علو الصوت لا يؤكد من سمع أو من يملك المهمة.' },
    ],
  },
  'q-L16-006-04': {
    vignette: { en: 'The shift starts with a short team huddle at the board.', ar: 'تبدأ الوردية باجتماع فريق قصير عند اللوحة.' },
    optionRationales: [
      { en: 'A briefing supplements the record; it never replaces documentation.', ar: 'الإحاطة تكمل السجل؛ ولا تستبدل التوثيق أبداً.' },
      { en: 'Correct — briefings build a shared plan and surface risks early.', ar: 'صحيح — الإحاطات تبني خطة مشتركة وتظهر المخاطر مبكراً.' },
      { en: 'Pay decisions are unrelated to a clinical shift briefing.', ar: 'قرارات الرواتب لا علاقة لها بإحاطة وردية سريرية.' },
      { en: 'Handover still transfers patient detail the briefing cannot carry.', ar: 'التسليم ما زال ينقل تفاصيل مريض لا تحملها الإحاطة.' },
    ],
  },
  'q-L16-006-05': {
    vignette: { en: 'A manager wonders why nobody reports near misses anymore.', ar: 'مديرة تتساءل لماذا لم يعد أحد يبلغ عن الحوادث القريبة.' },
    optionRationales: [
      { en: 'Punishing reporters teaches silence and hides future safety risks.', ar: 'معاقبة المبلغين تعلّم الصمت وتخفي مخاطر سلامة مستقبلية.' },
      { en: 'Correct — leaders admitting uncertainty make speaking up feel safe.', ar: 'صحيح — اعتراف القادة بعدم اليقين يجعل الكلام آمناً.' },
      { en: 'Performed certainty discourages questions and challenge from staff.', ar: 'يقين مُدّعى يثبط الأسئلة والتحدي من الطاقم.' },
      { en: 'Distance from frontline staff removes trust and information flow.', ar: 'البعد عن طاقم الخط الأمامي يزيل الثقة وتدفق المعلومات.' },
    ],
  },
  'q-L16-006-06': {
    vignette: { en: 'Allergy status keeps vanishing from handover every single week.', ar: 'حالة الحساسية تستمر بالاختفاء من التسليم كل أسبوع.' },
    optionRationales: [
      { en: 'Blaming individuals leaves the faulty process unchanged each time.', ar: 'لوم الأفراد يترك العملية المعيبة دون تغيير كل مرة.' },
      { en: 'Correct — a structured tool plus shared audit fixes the process.', ar: 'صحيح — أداة منظمة مع تدقيق مشترك تصلح العملية.' },
      { en: 'Longer shifts add fatigue without fixing the omission itself.', ar: 'ورديات أطول تضيف إجهاداً دون إصلاح الإغفال نفسه.' },
      { en: 'Less documentation removes safety information patients still need.', ar: 'توثيق أقل يزيل معلومات سلامة ما زال المرضى يحتاجونها.' },
    ],
  },
  'q-L16-006-07': {
    vignette: { en: 'Falls drop after a project two staff nurses led together.', ar: 'ينخفض السقوط بعد مشروع قادته ممرضتا طاقم معاً.' },
    optionRationales: [
      { en: 'Claiming team success personally destroys trust and future effort.', ar: 'ادعاء نجاح الفريق شخصياً يدمر الثقة والجهد المستقبلي.' },
      { en: 'Correct — naming contributors upward shares credit where it belongs.', ar: 'صحيح — تسمية المساهمين للأعلى تشارك الفضل حيث ينتمي.' },
      { en: 'Praising only those present erases absent contributors unfairly.', ar: 'مدح الحاضرين فقط يمحو مساهمين غائبين بغير عدل.' },
      { en: 'Withholding praise weakens the behaviours worth repeating again.', ar: 'حجب المدح يضعف السلوكيات الجديرة بالتكرار مجدداً.' },
    ],
  },
  'q-L16-006-08': {
    vignette: { en: 'The team gathers after a chaotic, understaffed night shift.', ar: 'يجتمع الفريق بعد وردية ليل فوضوية ناقصة الطاقم.' },
    optionRationales: [
      { en: 'Blame questions silence people and hide system causes.', ar: 'أسئلة اللوم تسكت الناس وتخفي أسباب النظام.' },
      { en: 'Correct — asking what worked, surprised and changes drives learning.', ar: 'صحيح — سؤال ما نجح وفاجأ ويتغير يقود التعلم.' },
      { en: 'General complaining names no cause and produces no change.', ar: 'الشكوى العامة لا تسمي سبباً ولا تنتج تغييراً.' },
      { en: 'Discipline focus turns a debrief into a threat.', ar: 'تركيز التأديب يحول التفريغ إلى تهديد.' },
    ],
  },
  'q-L16-006-09': {
    vignette: { en: 'Everyone on rounds describes the same plan for one patient.', ar: 'كل من في الجولة يصف الخطة نفسها لمريض واحد.' },
    optionRationales: [
      { en: 'Personalities can differ while understanding of care aligns.', ar: 'الشخصيات قد تختلف بينما فهم الرعاية يتوافق.' },
      { en: 'Correct — a shared mental model is a common situation picture.', ar: 'صحيح — النموذج العقلي المشترك صورة موقف مشتركة.' },
      { en: 'Healthy teams still debate decisions within a shared plan.', ar: 'فرق سليمة ما زالت تناقش القرارات داخل خطة مشتركة.' },
      { en: 'Shift patterns are scheduling, not shared clinical understanding.', ar: 'أنماط الورديات جدولة، لا فهم سريري مشترك.' },
    ],
  },
  'q-L16-006-10': {
    vignette: { en: 'On one unit, nobody knows who owns deteriorating patients.', ar: 'في وحدة واحدة، لا أحد يعرف من يملك المرضى المتدهورين.' },
    optionRationales: [
      { en: 'Clear roles strengthen coordination rather than undermining performance.', ar: 'أدوار واضحة تقوي التنسيق بدلاً من تقويض الأداء.' },
      { en: 'Correct — unclear accountability and fear erode safety and coordination.', ar: 'صحيح — مساءلة غامضة وخوف يقوضان السلامة والتنسيق.' },
      { en: 'Regular briefings align priorities and strengthen the team.', ar: 'إحاطات منتظمة توائم الأولويات وتقوي الفريق.' },
      { en: 'Educator access builds competence that supports team performance.', ar: 'وصول المعلم يبني كفاءة تدعم أداء الفريق.' },
    ],
  },
  'q-L16-006-11': {
    vignette: { en: 'A colleague is quietly drowning under an unsafe assignment.', ar: 'زميلة تغرق بهدوء تحت تكليف غير آمن.' },
    optionRationales: [
      { en: 'Silence leaves both colleague and patients at risk.', ar: 'الصمت يترك الزميلة والمرضى معاً في خطر.' },
      { en: 'Correct — discreet help plus raising workload protects everyone involved.', ar: 'صحيح — مساعدة سرية مع إثارة عبء العمل تحمي الجميع.' },
      { en: 'Gossip spreads embarrassment without solving the workload problem.', ar: 'النميمة تنشر الإحراج دون حل مشكلة عبء العمل.' },
      { en: 'Struggling under load is not automatically incompetence to report.', ar: 'المعاناة تحت الحمل ليست تلقائياً عدم كفاءة للإبلاغ.' },
    ],
  },
  'q-L16-006-12': {
    vignette: { en: 'During a surge, staff swap tasks without waiting for orders.', ar: 'أثناء موجة ضغط، يتبادل الطاقم المهام دون انتظار أوامر.' },
    optionRationales: [
      { en: 'Avoiding all conflict signals fear, not mature performance.', ar: 'تجنب كل خلاف يشير لخوف، لا أداء ناضج.' },
      { en: 'Correct — performing teams coordinate and adjust roles by themselves.', ar: 'صحيح — فرق الأداء تنسق وتعدل الأدوار بنفسها.' },
      { en: 'Leader-only decisions show dependence, not team maturity.', ar: 'قرارات القائد وحده تظهر اعتماداً، لا نضج فريق.' },
      { en: 'Meeting-only communication is far too slow for care.', ar: 'تواصل الاجتماعات فقط بطيء جداً للرعاية.' },
    ],
  },
  // quiz-NV-L16-007 — Conflict Management in the Nursing Team
  'q-L16-007-01': {
    vignette: { en: 'Two nurses debate transport timing for a discharge today.', ar: 'ممرضتان تناقشان توقيت نقل لخروج اليوم.' },
    optionRationales: [
      { en: 'Correct — task conflict about the work can improve the plan.', ar: 'صحيح — خلاف المهمة حول العمل قد يحسن الخطة.' },
      { en: 'Respectful disagreement lacks the repeated belittling of bullying.', ar: 'خلاف محترم يفتقر لإهانة التنمر المتكررة.' },
      { en: 'Debating a plan does not break the chain of command.', ar: 'مناقشة خطة لا تكسر سلسلة القيادة.' },
      { en: 'Professional disagreement alone never justifies disciplinary action.', ar: 'خلاف مهني وحده لا يبرر إجراء تأديبياً أبداً.' },
    ],
  },
  'q-L16-007-02': {
    vignette: { en: 'In an arrest, a colleague hesitates over a needed medicine.', ar: 'في توقف قلب، يتردد زميل بشأن دواء لازم.' },
    optionRationales: [
      { en: 'Avoiding delays treatment when seconds decide the outcome.', ar: 'التجنب يؤخر العلاج حين تقرر الثواني النتيجة.' },
      { en: 'Accommodating harmony sacrifices the patient during an emergency.', ar: 'مجاملة الانسجام تضحي بالمريض أثناء طارئ.' },
      { en: 'Correct — competing asserts the need clearly and acts immediately.', ar: 'صحيح — المنافسة تؤكد الحاجة بوضوح وتتصرف فوراً.' },
      { en: 'Compromising a prescribed amount endangers the arrested patient.', ar: 'المساومة على كمية موصوفة تعرض مريض التوقف للخطر.' },
    ],
  },
  'q-L16-007-03': {
    vignette: { en: 'A nurse prepares to raise repeated late pain relief.', ar: 'ممرضة تستعد لإثارة تأخر متكرر في تسكين الألم.' },
    optionRationales: [
      { en: 'Always statements accuse character and trigger immediate defensiveness.', ar: 'عبارات دائماً تتهم الشخصية وتثير دفاعية فورية.' },
      { en: 'Correct — specific facts plus an invitation keep focus on causes.', ar: 'صحيح — حقائق محددة مع دعوة تبقي التركيز على الأسباب.' },
      { en: 'Anonymous everyone claims feel like gossip, not evidence.', ar: 'ادعاءات الجميع المجهولة تبدو نميمة، لا دليلاً.' },
      { en: 'Attacking caring motives makes the person the problem.', ar: 'مهاجمة دوافع الاهتمام تجعل الشخص هو المشكلة.' },
    ],
  },
  'q-L16-007-04': {
    vignette: { en: 'A senior nurse mocks a student in front of patients.', ar: 'ممرضة كبيرة تسخر من طالبة أمام المرضى.' },
    optionRationales: [
      { en: 'Calling bullying a clash leaves the student unprotected.', ar: 'تسمية التنمر صداماً تترك الطالبة دون حماية.' },
      { en: 'Correct — challenge it, document incidents and report formally.', ar: 'صحيح — تحدَّه ووثق الحوادث وأبلغ رسمياً.' },
      { en: 'Thicker skin advice blames the target, not behaviour.', ar: 'نصيحة جلد أسمك تلوم المستهدفة، لا السلوك.' },
      { en: 'Moving the student punishes her and hides the conduct.', ar: 'نقل الطالبة يعاقبها ويخفي السلوك.' },
    ],
  },
  'q-L16-007-05': {
    vignette: { en: 'Two units both need the same treatment room mornings.', ar: 'وحدتان تحتاجان غرفة العلاج نفسها صباحاً.' },
    optionRationales: [
      { en: 'Splitting wants evenly describes compromise, not collaboration.', ar: 'تقسيم الرغبات بالتساوي يصف مساومة، لا تعاوناً.' },
      { en: 'Correct — collaborating seeks a solution meeting both needs fully.', ar: 'صحيح — التعاون يبحث حلاً يلبي الحاجتين كاملاً.' },
      { en: 'Avoidance leaves both needs unmet and festering.', ar: 'التجنب يترك الحاجتين دون تلبية وتتفاقمان.' },
      { en: 'Speed is not the defining feature of collaborating.', ar: 'السرعة ليست السمة المعرفة للتعاون.' },
    ],
  },
  'q-L16-007-06': {
    vignette: { en: 'A manager states the rota problem, then pauses deliberately.', ar: 'مديرة تعرض مشكلة الجدول، ثم تتوقف عمداً.' },
    optionRationales: [
      { en: 'Review dates come after actions are agreed together.', ar: 'تواريخ المراجعة تأتي بعد الاتفاق على إجراءات معاً.' },
      { en: 'Correct — next, invite and hear the other person view.', ar: 'صحيح — بعدها ادعُ واسمع وجهة نظر الشخص الآخر.' },
      { en: 'Options generated before listening miss underlying interests entirely.', ar: 'خيارات تولد قبل الإصغاء تفوت المصالح الكامنة تماماً.' },
      { en: 'Documenting an outcome requires agreement reached first.', ar: 'توثيق نتيجة يتطلب اتفاقاً يتحقق أولاً.' },
    ],
  },
  'q-L16-007-07': {
    vignette: { en: 'After a rude exchange, a nurse forgets a vital check.', ar: 'بعد تبادل فظ، تنسى ممرضة فحصاً حيوياً.' },
    optionRationales: [
      { en: 'Correct — incivility raises errors and degrades team communication.', ar: 'صحيح — الفظاظة ترفع الأخطاء وتدهور تواصل الفريق.' },
      { en: 'Revenue gains are not the safety concern described.', ar: 'مكاسب الإيرادات ليست قلق السلامة الموصوف.' },
      { en: 'Stays lengthen when communication and cognition suffer.', ar: 'الإقامات تطول حين يعاني التواصل والإدراك.' },
      { en: 'Rudeness drives staff away rather than retaining them.', ar: 'الفظاظة تطرد الطاقم بدلاً من الاحتفاظ به.' },
    ],
  },
  'q-L16-007-08': {
    vignette: { en: 'Two nurses request the same holiday week in August.', ar: 'ممرضتان تطلبان أسبوع الإجازة نفسه في أغسطس.' },
    optionRationales: [
      { en: 'Seniority without discussion breeds resentment and ignores interests.', ar: 'أقدمية دون نقاش تولد استياء وتتجاهل المصالح.' },
      { en: 'Correct — exploring interests opens options like splitting or swapping.', ar: 'صحيح — استكشاف المصالح يفتح خيارات كالتقسيم أو التبديل.' },
      { en: 'Refusing both punishes everyone and solves nothing fairly.', ar: 'رفض الاثنتين يعاقب الجميع ولا يحل شيئاً بعدل.' },
      { en: 'Secret lots feel arbitrary and destroy trust quickly.', ar: 'قرعة سرية تبدو تعسفية وتدمر الثقة سريعاً.' },
    ],
  },
  'q-L16-007-09': {
    vignette: { en: 'Exhausted night staff squabble over a trivial cupboard arrangement.', ar: 'طاقم ليل مرهق يتشاجر على ترتيب خزانة تافه.' },
    optionRationales: [
      { en: 'Impairment at work is a safety issue never avoided.', ar: 'ضعف أثناء العمل قضية سلامة لا تُتجنب أبداً.' },
      { en: 'Correct — trivial issues can wait for a calmer moment.', ar: 'صحيح — قضايا تافهة يمكنها انتظار لحظة أهدأ.' },
      { en: 'Medication errors require reporting, not strategic avoidance.', ar: 'أخطاء الدواء تتطلب إبلاغاً، لا تجنباً استراتيجياً.' },
      { en: 'Ignored safety concerns must escalate, never be avoided.', ar: 'مخاوف سلامة متجاهلة يجب تصعيدها، لا تجنبها أبداً.' },
    ],
  },
  'q-L16-007-10': {
    vignette: { en: 'A difficult conversation ends with warm words only.', ar: 'محادثة صعبة تنتهي بكلمات دافئة فقط.' },
    optionRationales: [
      { en: 'Vague promises cannot be checked or followed up.', ar: 'وعود غامضة لا يمكن فحصها أو متابعتها.' },
      { en: 'Correct — specific agreed action with review date enables follow-up.', ar: 'صحيح — إجراء محدد متفق عليه مع تاريخ مراجعة يمكّن المتابعة.' },
      { en: 'Warnings punish rather than build agreed change.', ar: 'تحذيرات تعاقب بدلاً من بناء تغيير متفق عليه.' },
      { en: 'Silence agreements bury recurrence until it explodes.', ar: 'اتفاقات الصمت تدفن التكرار حتى ينفجر.' },
    ],
  },
  'q-L16-007-11': {
    vignette: { en: 'One debate improves a plan; another turns personal.', ar: 'نقاش واحد يحسن خطة؛ وآخر يصبح شخصياً.' },
    optionRationales: [
      { en: 'Work debate often improves decisions rather than harming.', ar: 'نقاش العمل يحسن القرارات غالباً بدلاً من الإضرار.' },
      { en: 'Correct — task conflict helps; relationship conflict usually harms.', ar: 'صحيح — خلاف المهمة يساعد؛ وخلاف العلاقة يضر غالباً.' },
      { en: 'Personal conflict erodes trust instead of building it.', ar: 'خلاف شخصي يقوض الثقة بدلاً من بنائها.' },
      { en: 'Suppressing task debate loses better clinical decisions.', ar: 'قمع نقاش المهمة يفقد قرارات سريرية أفضل.' },
    ],
  },
  'q-L16-007-12': {
    vignette: { en: 'A physician raises his voice at the bedside publicly.', ar: 'طبيب يرفع صوته عند السرير علناً.' },
    optionRationales: [
      { en: 'Shouting back escalates and frightens the patient further.', ar: 'الصراخ رداً يصعد ويخيف المريض أكثر.' },
      { en: 'Correct — stay calm, move privately, then address it afterwards.', ar: 'صحيح — ابق هادئاً وانتقل لخصوصية ثم عالجه بعدها.' },
      { en: 'Silent apology leaves the behaviour free to repeat.', ar: 'اعتذار صامت يترك السلوك حراً للتكرار.' },
      { en: 'Complaining sideways changes nothing through proper channels.', ar: 'شكوى جانبية لا تغير شيئاً عبر قنوات سليمة.' },
    ],
  },
  // quiz-NV-L16-008 — Change Management in Clinical Practice
  'q-L16-008-01': {
    vignette: { en: 'A sound new falls bundle stalls within a month.', ar: 'حزمة سقوط جديدة سليمة تتعثر خلال شهر.' },
    optionRationales: [
      { en: 'Evidence existed; people were never brought along properly.', ar: 'الدليل وُجد؛ والناس لم يُصطحبوا بشكل سليم.' },
      { en: 'Correct — poor engagement and communication sink most change efforts.', ar: 'صحيح — انخراط وتواصل ضعيفان يغرقان معظم جهود التغيير.' },
      { en: 'Visible leadership support helps change rather than hindering.', ar: 'دعم قيادة ظاهر يساعد التغيير بدلاً من إعاقته.' },
      { en: 'Training builds competence change depends on heavily.', ar: 'التدريب يبني كفاءة يعتمد عليها التغيير كثيراً.' },
    ],
  },
  'q-L16-008-02': {
    vignette: { en: 'A leader plans the first step of Kotter sequence.', ar: 'قائدة تخطط الخطوة الأولى من تسلسل كوتر.' },
    optionRationales: [
      { en: 'Short-term wins arrive midway, after barriers are removed.', ar: 'مكاسب قصيرة المدى تأتي منتصفاً، بعد إزالة العوائق.' },
      { en: 'Correct — Kotter begins by creating a sense of urgency.', ar: 'صحيح — يبدأ كوتر بخلق إحساس بالإلحاح.' },
      { en: 'Anchoring in culture is the final Kotter stage.', ar: 'الترسيخ في الثقافة مرحلة كوتر الأخيرة.' },
      { en: 'Barrier removal follows vision and communication stages.', ar: 'إزالة العوائق تتبع مرحلتي الرؤية والتواصل.' },
    ],
  },
  'q-L16-008-03': {
    vignette: { en: 'Checklist use fades once launch posters come down.', ar: 'استخدام قائمة الفحص يبهت بمجرد نزول ملصقات الإطلاق.' },
    optionRationales: [
      { en: 'Laziness labels ignore missing reinforcement and system design.', ar: 'وصف الكسل يتجاهل تعزيزاً مفقوداً وتصميم نظام.' },
      { en: 'Correct — unanchored change decays without support after launch.', ar: 'صحيح — تغيير غير مرسخ يتحلل دون دعم بعد الإطلاق.' },
      { en: 'Length was not the mechanism behind fading compliance.', ar: 'الطول لم يكن آلية بهتان الالتزام.' },
      { en: 'Compliance mattered; sustaining systems were simply absent.', ar: 'الالتزام كان مهماً؛ وأنظمة الاستدامة غابت ببساطة.' },
    ],
  },
  'q-L16-008-04': {
    vignette: { en: 'Nurses push back hard against new electronic charting.', ar: 'ممرضات يدفعن بقوة ضد توثيق إلكتروني جديد.' },
    optionRationales: [
      { en: 'Disciplining resistance silences information leaders badly need.', ar: 'تأديب المقاومة يسكت معلومات يحتاجها القادة بشدة.' },
      { en: 'Correct — resistance signals workload, competence or autonomy concerns.', ar: 'صحيح — المقاومة تشير لمخاوف عبء أو كفاءة أو استقلالية.' },
      { en: 'Pushback alone does not prove old system superiority.', ar: 'الدفع وحده لا يثبت تفوق النظام القديم.' },
      { en: 'Cancelling wastes evidence; concerns should shape implementation.', ar: 'الإلغاء يهدر الدليل؛ والمخاوف يجب تشكيل التنفيذ.' },
    ],
  },
  'q-L16-008-05': {
    vignette: { en: 'A new practice must survive after project funding ends.', ar: 'ممارسة جديدة يجب أن تنجو بعد انتهاء تمويل المشروع.' },
    optionRationales: [
      { en: 'One email fades quickly and embeds nothing permanently.', ar: 'بريد واحد يبهت سريعاً ولا يرسخ شيئاً دائماً.' },
      { en: 'Correct — policy, documentation embedding and audit hard-wire practice.', ar: 'صحيح — سياسة وترسيخ توثيق وتدقيق يثبتون الممارسة.' },
      { en: 'Removing reminders invites drift back to old habits.', ar: 'إزالة التذكيرات تدعو الانجراف لعادات قديمة.' },
      { en: 'Stopping after a trial prevents any refreezing occurring.', ar: 'التوقف بعد تجربة يمنع أي إعادة تجميد.' },
    ],
  },
  'q-L16-008-06': {
    vignette: { en: 'Three initiatives launch while two remain unfinished already.', ar: 'ثلاث مبادرات تنطلق بينما اثنتان غير منتهيتين أصلاً.' },
    optionRationales: [
      { en: 'More simultaneous initiatives deepen exhaustion and cynicism further.', ar: 'مبادرات متزامنة أكثر تعمق الإنهاك والسخرية أكثر.' },
      { en: 'Correct — finishing current initiatives first protects capacity and trust.', ar: 'صحيح — إنهاء المبادرات الحالية أولاً يحمي القدرة والثقة.' },
      { en: 'Excluding staff removes ownership change desperately needs.', ar: 'استبعاد الطاقم يزيل ملكية يحتاجها التغيير بشدة.' },
      { en: 'Weekly plan changes prevent learning or stable adoption.', ar: 'تغييرات خطة أسبوعية تمنع التعلم أو تبنياً مستقراً.' },
    ],
  },
  'q-L16-008-07': {
    vignette: { en: 'A leader wants proof the change is working soon.', ar: 'قائدة تريد دليلاً أن التغيير يعمل قريباً.' },
    optionRationales: [
      { en: 'Distant strategic plans cannot motivate week to week.', ar: 'خطط استراتيجية بعيدة لا تحفز أسبوعاً بعد أسبوع.' },
      { en: 'Correct — a measurable early improvement shared builds belief.', ar: 'صحيح — تحسن مبكر قابل للقياس مشترك يبني الإيمان.' },
      { en: 'Promises without results convince nobody for long.', ar: 'وعود دون نتائج لا تقنع أحداً طويلاً.' },
      { en: 'Mission statements describe purpose, not achieved improvement.', ar: 'بيانات مهمة تصف غرضاً، لا تحسناً محققاً.' },
    ],
  },
  'q-L16-008-08': {
    vignette: { en: 'Staff are invited onto a redesign group this week.', ar: 'الطاقم مدعو لمجموعة إعادة تصميم هذا الأسبوع.' },
    optionRationales: [
      { en: 'Need is usually set by evidence and safety.', ar: 'الحاجة تحددها عادة الأدلة والسلامة.' },
      { en: 'Correct — staff best design how change works locally.', ar: 'صحيح — الطاقم يصمم أفضل كيف يعمل التغيير محلياً.' },
      { en: 'Hospital budgets sit beyond unit redesign groups.', ar: 'ميزانيات المستشفى خارج مجموعات إعادة تصميم الوحدة.' },
      { en: 'Dismissal choices are never an engagement activity.', ar: 'خيارات الفصل ليست نشاط انخراط أبداً.' },
    ],
  },
  'q-L16-008-09': {
    vignette: { en: 'Extra charting lands entirely on nursing assistants shoulders.', ar: 'توثيق إضافي يقع كاملاً على أكتاف مساعدي التمريض.' },
    optionRationales: [
      { en: 'Correct — burden shifted downhill may exceed assistants role.', ar: 'صحيح — عبء منقول للأسفل قد يتجاوز دور المساعدين.' },
      { en: 'Efficiency bought by unfair burden is not free.', ar: 'كفاءة مشتراة بعبء غير عادل ليست مجانية.' },
      { en: 'Total documentation grew; it merely changed hands.', ar: 'التوثيق الكلي نما؛ فقط غير الأيدي.' },
      { en: 'Nurse autonomy gains nothing from burden shifting.', ar: 'استقلالية الممرضة لا تكسب شيئاً من نقل العبء.' },
    ],
  },
  'q-L16-008-10': {
    vignette: { en: 'Before moving practice, a leader questions comfortable routines.', ar: 'قبل تحريك الممارسة، قائدة تشكك في روتين مريح.' },
    optionRationales: [
      { en: 'Unfreezing concerns readiness, not replacing the workforce.', ar: 'فك التجميد يخص الجاهزية، لا استبدال القوى العاملة.' },
      { en: 'Correct — unfreezing loosens equilibrium so people ready themselves.', ar: 'صحيح — فك التجميد يرخي التوازن ليستعد الناس.' },
      { en: 'Budgets are unrelated to Lewin readiness stage.', ar: 'الميزانيات لا علاقة لها بمرحلة جاهزية لوين.' },
      { en: 'Care continues while readiness for change builds.', ar: 'الرعاية تستمر بينما تبنى جاهزية التغيير.' },
    ],
  },
  'q-L16-008-11': {
    vignette: { en: 'Rumours spread faster than official change announcements do.', ar: 'الشائعات تنتشر أسرع من إعلانات التغيير الرسمية.' },
    optionRationales: [
      { en: 'False reassurance collapses trust when reality appears.', ar: 'طمأنينة كاذبة تنهار الثقة حين يظهر الواقع.' },
      { en: 'Correct — honest explanation including unknowns builds leader credibility.', ar: 'صحيح — شرح صادق يشمل المجهول يبني مصداقية القائد.' },
      { en: 'Late announcement feels imposed and fuels resistance.', ar: 'إعلان متأخر يبدو مفروضاً ويغذي المقاومة.' },
      { en: 'Hidden difficulties surface later as apparent betrayal.', ar: 'صعوبات مخفية تظهر لاحقاً كخيانة ظاهرة.' },
    ],
  },
  'q-L16-008-12': {
    vignette: { en: 'Compliance holds only while managers watch the ward.', ar: 'الالتزام يصمد فقط بينما يراقب المديرون الجناح.' },
    optionRationales: [
      { en: 'Threats rarely embed values into lasting culture.', ar: 'التهديدات نادراً ما ترسخ قيماً في ثقافة دائمة.' },
      { en: 'Correct — coerced compliance fades once monitoring stops.', ar: 'صحيح — التزام قسري يبهت بمجرد توقف المراقبة.' },
      { en: 'Fear suppresses engagement rather than raising it.', ar: 'الخوف يقمع الانخراط بدلاً من رفعه.' },
      { en: 'Surface compliance does not reliably improve outcomes.', ar: 'التزام سطحي لا يحسن النتائج بموثوقية.' },
    ],
  },
  // quiz-NV-L16-009 — Staffing Models and Safe Workload Management
  'q-L16-009-01': {
    vignette: { en: 'Two wards have equal beds but very different patients.', ar: 'جناحان لهما أسرّة متساوية لكن مرضى مختلفون جداً.' },
    optionRationales: [
      { en: 'Bed count ignores how sick each patient is.', ar: 'عدد الأسرّة يتجاهل مدى مرض كل مريض.' },
      { en: 'Correct — acuity, dependency and skill mix determine safe staffing.', ar: 'صحيح — الحدة والاعتماد ومزيج المهارة يحددون توظيفاً آمناً.' },
      { en: 'Unit age says nothing about tonight workload.', ar: 'عمر الوحدة لا يقول شيئاً عن عبء الليلة.' },
      { en: 'Weekday alone cannot capture patient dependency levels.', ar: 'يوم الأسبوع وحده لا يلتقط مستويات اعتماد المرضى.' },
    ],
  },
  'q-L16-009-02': {
    vignette: { en: 'Each nurse now carries far more patients than before.', ar: 'كل ممرضة تحمل الآن مرضى أكثر بكثير من قبل.' },
    optionRationales: [
      { en: 'Satisfaction falls when care is missed under overload.', ar: 'الرضا ينخفض حين تفوت الرعاية تحت الحمل الزائد.' },
      { en: 'Correct — higher ratios link to errors, falls and mortality.', ar: 'صحيح — نسب أعلى ترتبط بأخطاء وسقوط ووفيات.' },
      { en: 'Documentation burden grows with more patients assigned.', ar: 'عبء التوثيق ينمو مع مرضى مكلفين أكثر.' },
      { en: 'Orientation needs time overload cannot provide safely.', ar: 'التوجيه يحتاج وقتاً لا يوفره الحمل الزائد بأمان.' },
    ],
  },
  'q-L16-009-03': {
    vignette: { en: 'One nurse owns a care plan across every shift.', ar: 'ممرضة واحدة تملك خطة رعاية عبر كل وردية.' },
    optionRationales: [
      { en: 'Functional nursing splits tasks, not plan accountability.', ar: 'تمريض وظيفي يقسم المهام، لا مساءلة الخطة.' },
      { en: 'Correct — primary nursing gives ongoing accountability for the plan.', ar: 'صحيح — تمريض أولي يعطي مساءلة مستمرة عن الخطة.' },
      { en: 'Team nursing shares care under a team leader.', ar: 'تمريض فريق يشارك الرعاية تحت قائد فريق.' },
      { en: 'Rotating case staff breaks continuous plan ownership.', ar: 'طاقم حالة متناوب يكسر ملكية خطة مستمرة.' },
    ],
  },
  'q-L16-009-04': {
    vignette: { en: 'Short staffing means some planned care cannot happen.', ar: 'نقص الطاقم يعني بعض رعاية مخططة لا يمكن حدوثها.' },
    optionRationales: [
      { en: 'Falsifying records endangers patients and professional registration.', ar: 'تزوير السجلات يعرض المرضى والتسجيل المهني للخطر.' },
      { en: 'Correct — prioritise by risk, document omissions, hand over.', ar: 'صحيح — رتب بالخطورة ووثق الإغفالات وسلّم.' },
      { en: 'Leaving without handover abandons patients and colleagues.', ar: 'المغادرة دون تسليم تهجر المرضى والزملاء.' },
      { en: 'Skipping assessments hides deterioration needing early action.', ar: 'تخطي التقييمات يخفي تدهوراً يحتاج إجراء مبكراً.' },
    ],
  },
  'q-L16-009-05': {
    vignette: { en: 'Assistants each do fragments; nobody sees whole patients.', ar: 'المساعدون كل يفعل أجزاء؛ لا أحد يرى مرضى كاملين.' },
    optionRationales: [
      { en: 'Correct — fragmented care and unclear accountability are main risks.', ar: 'صحيح — رعاية مجزأة ومساءلة غامضة مخاطر رئيسية.' },
      { en: 'Fragmentation reduces continuity rather than making it excessive.', ar: 'التجزئة تقلل الاستمرارية بدلاً من جعلها مفرطة.' },
      { en: 'Assistants scope limits autonomy, not expands it.', ar: 'نطاق المساعدين يحد الاستقلالية، لا يوسعها.' },
      { en: 'Admission speed is not the principal safety risk.', ar: 'سرعة الدخول ليست خطر السلامة الرئيسي.' },
    ],
  },
  'q-L16-009-06': {
    vignette: { en: 'On short shifts, repositioning and checks quietly disappear.', ar: 'في ورديات ناقصة، تغيير الوضع والفحوص تختفي بهدوء.' },
    optionRationales: [
      { en: 'Break length is not the harm mechanism described.', ar: 'طول الاستراحة ليس آلية الضرر الموصوفة.' },
      { en: 'Correct — missed care and late deterioration recognition cause harm.', ar: 'صحيح — رعاية فائتة وتعرف متأخر على تدهور يسببان ضرراً.' },
      { en: 'Complaints reflect harm rather than causing it.', ar: 'الشكاوى تعكس الضرر بدلاً من التسبب فيه.' },
      { en: 'Equipment failure is unrelated to staffing levels.', ar: 'فشل المعدات لا علاقة له بمستويات التوظيف.' },
    ],
  },
  'q-L16-009-07': {
    vignette: { en: 'A fixed ratio is proposed for every unit type.', ar: 'نسبة ثابتة مقترحة لكل نوع وحدة.' },
    optionRationales: [
      { en: 'No ratio guarantees safety across differing acuity levels.', ar: 'لا نسبة تضمن سلامة عبر مستويات حدة مختلفة.' },
      { en: 'Correct — ratios need adjustment for acuity and skill mix.', ar: 'صحيح — النسب تحتاج تعديلاً للحدة ومزيج المهارة.' },
      { en: 'Evidence links ratios to outcomes quite strongly.', ar: 'الدليل يربط النسب بالنتائج بقوة كبيرة.' },
      { en: 'General wards also suffer when ratios stretch.', ar: 'أجنحة عامة تعاني أيضاً حين تتمدد النسب.' },
    ],
  },
  'q-L16-009-08': {
    vignette: { en: 'One nurse gives all medicines; another does dressings.', ar: 'ممرضة تعطي كل الأدوية؛ وأخرى تفعل الضمادات.' },
    optionRationales: [
      { en: 'Whole-group accountability describes a different delivery model.', ar: 'مساءلة مجموعة كاملة تصف نموذج تقديم مختلفاً.' },
      { en: 'Correct — functional nursing divides work by task function.', ar: 'صحيح — تمريض وظيفي يقسم العمل بوظيفة المهمة.' },
      { en: 'Following one patient throughout describes primary nursing.', ar: 'متابعة مريض واحد طوالاً تصف تمريضاً أولياً.' },
      { en: 'Advanced practitioners are not required for functional work.', ar: 'ممارسون متقدمون غير مطلوبين لعمل وظيفي.' },
    ],
  },
  'q-L16-009-09': {
    vignette: { en: 'A nurse is handed a load she cannot cover.', ar: 'ممرضة تُسلّم حملاً لا تستطيع تغطيته.' },
    optionRationales: [
      { en: 'Hoping silently leaves risk undocumented and unaddressed.', ar: 'الأمل بصمت يترك خطراً غير موثق وغير معالج.' },
      { en: 'Correct — state concern, request help, document and escalate.', ar: 'صحيح — اعرض القلق واطلب مساعدة ووثق وصعّد.' },
      { en: 'Refusing dialogue blocks adjustment of the assignment.', ar: 'رفض الحوار يمنع تعديل التكليف.' },
      { en: 'Families should not carry professional escalation duties.', ar: 'العائلات لا يجب أن تحمل واجبات تصعيد مهنية.' },
    ],
  },
  'q-L16-009-10': {
    vignette: { en: 'Headcount matches, but every nurse is newly qualified.', ar: 'العدد يطابق، لكن كل ممرضة مؤهلة حديثاً.' },
    optionRationales: [
      { en: 'Total numbers ignore experience and qualification blend.', ar: 'أعداد كلية تتجاهل مزيج خبرة ومؤهل.' },
      { en: 'Correct — skill mix is blend of roles and experience.', ar: 'صحيح — مزيج المهارة مزيج أدوار وخبرة.' },
      { en: 'Gender balance is not a staffing competence measure.', ar: 'توازن الجنس ليس مقياس كفاءة توظيف.' },
      { en: 'Shift counts describe rota, not team capability.', ar: 'أعداد الورديات تصف جدولاً، لا قدرة فريق.' },
    ],
  },
  'q-L16-009-11': {
    vignette: { en: 'Managers ask what actually reduces workload harm most.', ar: 'مديرون يسألون ما يقلل ضرر عبء العمل فعلاً أكثر.' },
    optionRationales: [
      { en: 'More documentation steals time from patient surveillance.', ar: 'توثيق أكثر يسرق وقتاً من مراقبة المرضى.' },
      { en: 'Correct — acuity-matched staffing protects surveillance and escalation time.', ar: 'صحيح — توظيف مطابق للحدة يحمي وقت مراقبة وتصعيد.' },
      { en: 'Shorter handover loses information safety depends on.', ar: 'تسليم أقصر يفقد معلومات تعتمد عليها السلامة.' },
      { en: 'Extra meetings pull nurses away from bedside.', ar: 'اجتماعات إضافية تسحب الممرضات بعيداً عن السرير.' },
    ],
  },
  'q-L16-009-12': {
    vignette: { en: 'The acuity tool recommends more nurses than rostered.', ar: 'أداة الحدة توصي بممرضات أكثر من المجدولات.' },
    optionRationales: [
      { en: 'Cutting observations hides deterioration in high-acuity patients.', ar: 'قطع الملاحظات يخفي تدهوراً في مرضى حدة عالية.' },
      { en: 'Correct — raise discrepancy early and request staffing adjustment.', ar: 'صحيح — أثر التباين مبكراً واطلب تعديل توظيف.' },
      { en: 'Premature discharge transfers risk to the patient.', ar: 'خروج مبكر ينقل الخطر للمريض.' },
      { en: 'Waiting for harm wastes the warning given.', ar: 'انتظار الضرر يهدر التحذير المعطى.' },
    ],
  },
  // quiz-NV-L16-010 — Time Management and Clinical Prioritisation
  'q-L16-010-01': {
    vignette: { en: 'Four tasks wait while one patient breathes harder suddenly.', ar: 'أربع مهام تنتظر بينما مريض يتنفس بصعوبة فجأة.' },
    optionRationales: [
      { en: 'Diet teaching can wait while breathing is assessed.', ar: 'تعليم حمية يمكنه الانتظار بينما يقيم التنفس.' },
      { en: 'Correct — new breathlessness needs assessment before routine tasks.', ar: 'صحيح — ضيق نفس جديد يحتاج تقييماً قبل مهام روتينية.' },
      { en: 'Routine dressings rarely outrank breathing problems clinically.', ar: 'ضمادات روتينية نادراً ما تتفوق على مشاكل تنفس سريرياً.' },
      { en: 'Documentation follows stabilising the unstable patient first.', ar: 'التوثيق يتبع تثبيت المريض غير المستقر أولاً.' },
    ],
  },
  'q-L16-010-02': {
    vignette: { en: 'A student recites the assessment sequence from memory aloud.', ar: 'طالبة تتلو تسلسل التقييم من الذاكرة بصوت عالٍ.' },
    optionRationales: [
      { en: 'Correct — airway, breathing, circulation, disability, then exposure follow.', ar: 'صحيح — مجرى هواء وتنفس ودورة وإعاقة ثم تعرض تتبع.' },
      { en: 'Circulation before breathing reverses life-threat priority order.', ar: 'دورة قبل تنفس تعكس ترتيب أولوية تهديد الحياة.' },
      { en: 'Breathing assessment needs a patent airway first.', ar: 'تقييم تنفس يحتاج مجرى هواء مفتوحاً أولاً.' },
      { en: 'Circulation first skips airway and breathing threats.', ar: 'دورة أولاً تتخطى تهديدات مجرى وتنفس.' },
    ],
  },
  'q-L16-010-03': {
    vignette: { en: 'Discharge teaching is vital but scheduled for later.', ar: 'تعليم خروج حيوي لكنه مجدول لاحقاً.' },
    optionRationales: [
      { en: 'Pain call bells demand prompt response, not scheduling.', ar: 'أجراس ألم تتطلب استجابة فورية، لا جدولة.' },
      { en: 'Correct — discharge teaching is important yet schedulable beforehand.', ar: 'صحيح — تعليم خروج مهم لكنه قابل للجدولة مسبقاً.' },
      { en: 'A corridor fall is urgent and important immediately.', ar: 'سقوط ممر عاجل ومهم فوراً.' },
      { en: 'Urgent physician queries cannot sit in planned time.', ar: 'استفسارات طبيب عاجلة لا تجلس في وقت مخطط.' },
    ],
  },
  'q-L16-010-04': {
    vignette: { en: 'Interruptions scatter a nurse between rooms all morning.', ar: 'مقاطعات تبعثر ممرضة بين الغرف طوال الصباح.' },
    optionRationales: [
      { en: 'Ignoring requests endangers patients needing timely help.', ar: 'تجاهل طلبات يعرض مرضى يحتاجون مساعدة في وقتها.' },
      { en: 'Correct — batching tasks and writing requests prevents memory loss.', ar: 'صحيح — تجميع مهام وكتابة طلبات يمنع فقدان ذاكرة.' },
      { en: 'Faster work with less checking invites clinical errors.', ar: 'عمل أسرع بفحص أقل يدعو أخطاء سريرية.' },
      { en: 'Avoiding colleagues breaks teamwork patients rely on.', ar: 'تجنب زملاء يكسر عمل فريق يعتمد عليه المرضى.' },
    ],
  },
  'q-L16-010-05': {
    vignette: { en: 'Two bells ring: water request and new confusion.', ar: 'جرسان يرنان: طلب ماء وتشوش جديد.' },
    optionRationales: [
      { en: 'Quick tasks must not outrank possible physiological deterioration.', ar: 'مهام سريعة لا يجب أن تتفوق على تدهور فسيولوجي محتمل.' },
      { en: 'Correct — new agitation needs nurse assessment for causes.', ar: 'صحيح — هياج جديد يحتاج تقييم ممرضة لأسباب.' },
      { en: 'Assistants cannot assess causes of new confusion.', ar: 'المساعدون لا يستطيعون تقييم أسباب تشوش جديد.' },
      { en: 'Waiting risks missing hypoxia or low glucose.', ar: 'الانتظار يخاطر بفوات نقص أكسجين أو جلوكوز منخفض.' },
    ],
  },
  'q-L16-010-06': {
    vignette: { en: 'A patient is woken hourly for separate small tasks.', ar: 'مريض يوقظ كل ساعة لمهام صغيرة منفصلة.' },
    optionRationales: [
      { en: 'Hourly waking destroys rest recovery depends upon heavily.', ar: 'إيقاظ كل ساعة يدمر راحة يعتمد عليها التعافي كثيراً.' },
      { en: 'Correct — grouping care into planned contacts allows rest.', ar: 'صحيح — تجميع رعاية في اتصالات مخططة يسمح براحة.' },
      { en: 'End-of-shift bunching delays time-critical care badly.', ar: 'تجميع نهاية وردية يؤخر رعاية حساسة وقتاً بشدة.' },
      { en: 'Spreading tasks multiplies travel and sleep disruption.', ar: 'نشر مهام يضاعف سفراً واضطراب نوم.' },
    ],
  },
  'q-L16-010-07': {
    vignette: { en: 'Mid-shift, a nurse realises everything is slipping badly.', ar: 'منتصف وردية، ممرضة تدرك كل شيء ينزلق بشدة.' },
    optionRationales: [
      { en: 'Skipped documentation creates omissions nobody can see.', ar: 'توثيق متخطى يخلق إغفالات لا يراها أحد.' },
      { en: 'Correct — ask help and reprioritise remaining work by risk.', ar: 'صحيح — اطلب مساعدة وأعد ترتيب عمل متبقٍ بالخطورة.' },
      { en: 'Working through breaks deepens fatigue and error risk.', ar: 'عمل عبر استراحات يعمق إجهاداً وخطر خطأ.' },
      { en: 'Assessment delegation exceeds assistant scope of practice.', ar: 'تفويض تقييم يتجاوز نطاق ممارسة مساعد.' },
    ],
  },
  'q-L16-010-08': {
    vignette: { en: 'A breathless patient also worries about missing family.', ar: 'مريض ضيق نفس يقلق أيضاً بشأن افتقاد عائلة.' },
    optionRationales: [
      { en: 'Self-actualisation sits atop hierarchy, addressed last clinically.', ar: 'تحقيق ذات يجلس قمة هرم، يعالج أخيراً سريرياً.' },
      { en: 'Correct — physiological needs precede higher needs in prioritisation.', ar: 'صحيح — احتياجات فسيولوجية تسبق احتياجات أعلى في أولوية.' },
      { en: 'Safety needs rank second and matter greatly.', ar: 'احتياجات سلامة ترتب ثانية وتهم كثيراً.' },
      { en: 'Hierarchy guides prioritisation across all nursing fields.', ar: 'هرم يوجه أولوية عبر كل مجالات تمريض.' },
    ],
  },
  'q-L16-010-09': {
    vignette: { en: 'Charting lags while discharge teaching time approaches fast.', ar: 'توثيق يتأخر بينما وقت تعليم خروج يقترب سريعاً.' },
    optionRationales: [
      { en: 'Cancelling teaching sends patient home unprepared dangerously.', ar: 'إلغاء تعليم يرسل مريضاً للبيت غير مستعد بخطر.' },
      { en: 'Correct — protect teaching, fit essential documentation around it.', ar: 'صحيح — احمِ تعليماً ولائم توثيقاً أساسياً حوله.' },
      { en: 'Handing both over abandons time-bound essential work.', ar: 'تسليم الاثنين يهجر عملاً أساسياً مرتبطاً بوقت.' },
      { en: 'Assistants cannot deliver discharge medication teaching independently.', ar: 'مساعدون لا يستطيعون تقديم تعليم دواء خروج مستقلاً.' },
    ],
  },
  'q-L16-010-10': {
    vignette: { en: 'A non-essential request arrives during a deterioration response.', ar: 'طلب غير أساسي يصل أثناء استجابة تدهور.' },
    optionRationales: [
      { en: 'Unpleasant tasks still belong to professional practice.', ar: 'مهام غير سارة ما زالت تنتمي لممارسة مهنية.' },
      { en: 'Correct — declining protects deteriorating patient from delayed care.', ar: 'صحيح — الرفض يحمي مريضاً متدهوراً من رعاية متأخرة.' },
      { en: 'New colleagues deserve support, not automatic refusal.', ar: 'زملاء جدد يستحقون دعماً، لا رفضاً تلقائياً.' },
      { en: 'Personal preference never justifies declining needed work.', ar: 'تفضيل شخصي لا يبرر رفض عمل لازم أبداً.' },
    ],
  },
  'q-L16-010-11': {
    vignette: { en: 'Interrupted repeatedly, a nurse trusts memory until evening.', ar: 'مقاطعة متكرراً، ممرضة تثق بذاكرة حتى مساء.' },
    optionRationales: [
      { en: 'Memory fails under interruption and omissions stay invisible.', ar: 'ذاكرة تفشل تحت مقاطعة وإغفالات تبقى خفية.' },
      { en: 'Correct — real-time charting or live lists reveal omissions.', ar: 'صحيح — توثيق فوري أو قوائم حية تكشف إغفالات.' },
      { en: 'Pre-charting records care not yet given falsely.', ar: 'توثيق مسبق يسجل رعاية لم تعط بعد زيفاً.' },
      { en: 'Colleague signatures falsify accountability for your care.', ar: 'توقيعات زميل تزيف مساءلة عن رعايتك.' },
    ],
  },
  'q-L16-010-12': {
    vignette: { en: 'A stable patient rings constantly for minor requests.', ar: 'مريض مستقر يرن باستمرار لطلبات صغيرة.' },
    optionRationales: [
      { en: 'Ignoring bells risks missing genuine new deterioration.', ar: 'تجاهل أجراس يخاطر بفوات تدهور جديد حقيقي.' },
      { en: 'Correct — scheduled rounds addressing unmet needs reduce calls.', ar: 'صحيح — جولات مجدولة تعالج احتياجات غير ملباة تقلل نداءات.' },
      { en: 'Moving units punishes need without solving cause.', ar: 'نقل وحدات يعاقب حاجة دون حل سبب.' },
      { en: 'Ordering silence damages trust and hides anxiety.', ar: 'أمر صمت يضر ثقة ويخفي قلقاً.' },
    ],
  },
  // quiz-NV-L16-011 — Charge Nurse Role and Shift Leadership
  'q-L16-011-01': {
    vignette: { en: 'A charge nurse takes the heaviest bedside load herself.', ar: 'ممرضة مسؤولة تأخذ أثقل حمل سريري بنفسها.' },
    optionRationales: [
      { en: 'Personal bedside load removes unit-wide coordination capacity.', ar: 'حمل سريري شخصي يزيل قدرة تنسيق وحدة كاملة.' },
      { en: 'Correct — coordinating safe care and flow defines charge role.', ar: 'صحيح — تنسيق رعاية آمنة وتدفق يعرف دور مسؤول.' },
      { en: 'Auditing documentation is minor beside live coordination.', ar: 'تدقيق توثيق صغير بجانب تنسيق حي.' },
      { en: 'Supply ordering supports care but is not central.', ar: 'طلب إمدادات يدعم رعاية لكنه ليس مركزياً.' },
    ],
  },
  'q-L16-011-02': {
    vignette: { en: 'Assignments give one nurse every unstable patient tonight.', ar: 'تكليفات تعطي ممرضة كل مريض غير مستقر الليلة.' },
    optionRationales: [
      { en: 'Stable patients with nearby resource support new nurses.', ar: 'مرضى مستقرون مع مورد قريب يدعمون ممرضات جدد.' },
      { en: 'Correct — concentrating unstable patients creates unmanageable assignment risk.', ar: 'صحيح — تركيز مرضى غير مستقرين يخلق خطر تكليف لا يدار.' },
      { en: 'Balancing acuity spreads risk fairly across staff.', ar: 'موازنة حدة تنشر خطراً بعدل عبر طاقم.' },
      { en: 'Lighter return loads protect nurse and patients.', ar: 'أحمال عودة أخف تحمي ممرضة ومرضى.' },
    ],
  },
  'q-L16-011-03': {
    vignette: { en: 'A bedside nurse reports sudden patient deterioration now.', ar: 'ممرضة سرير تبلغ تدهور مريض مفاجئ الآن.' },
    optionRationales: [
      { en: 'Paperwork first delays help deterioration urgently needs.', ar: 'أوراق أولاً تؤخر مساعدة يحتاجها تدهور عاجلاً.' },
      { en: 'Correct — attend patient and activate escalation immediately.', ar: 'صحيح — احضر للمريض وفعّل تصعيداً فوراً.' },
      { en: 'Waiting for callbacks wastes irreplaceable treatment time.', ar: 'انتظار ردود يهدر وقت علاج لا يعوض.' },
      { en: 'Reassignment alone does not treat the deterioration.', ar: 'إعادة تكليف وحدها لا تعالج التدهور.' },
    ],
  },
  'q-L16-011-04': {
    vignette: { en: 'A charge nurse with full load misses every escalation.', ar: 'ممرضة مسؤولة بحمل كامل تفوت كل تصعيد.' },
    optionRationales: [
      { en: 'Charge nurses are usually experienced, capable clinicians.', ar: 'ممرضات مسؤولات عادة سريريات خبيرات قادرات.' },
      { en: 'Correct — coordination and escalation require available attention.', ar: 'صحيح — تنسيق وتصعيد يتطلبان انتباهاً متاحاً.' },
      { en: 'Bedside help remains allowed when genuinely needed.', ar: 'مساعدة سريرية تبقى مسموحة حين تلزم فعلاً.' },
      { en: 'Patient preference is not the staffing rationale.', ar: 'تفضيل مريض ليس مبرر توظيف.' },
    ],
  },
  'q-L16-011-05': {
    vignette: { en: 'Staff are overwhelmed while charge stays in office.', ar: 'طاقم مرهق بينما مسؤول يبقى في مكتب.' },
    optionRationales: [
      { en: 'Office isolation removes help staff need most.', ar: 'عزلة مكتب تزيل مساعدة يحتاجها طاقم أكثر.' },
      { en: 'Correct — visible approachable help with prioritising supports staff.', ar: 'صحيح — مساعدة ظاهرة سهلة بترتيب أولويات تدعم طاقماً.' },
      { en: 'Banning help requests silences safety concerns dangerously.', ar: 'حظر طلبات مساعدة يسكت مخاوف سلامة بخطر.' },
      { en: 'Public criticism humiliates and destroys team trust.', ar: 'نقد علني يهين ويدمر ثقة فريق.' },
    ],
  },
  'q-L16-011-06': {
    vignette: { en: 'Morning huddle identifies likely discharges before noon today.', ar: 'اجتماع صباح يحدد خروجات محتملة قبل ظهر اليوم.' },
    optionRationales: [
      { en: 'Discharge documentation remains essential regardless of timing.', ar: 'توثيق خروج يبقى أساسياً بغض نظر توقيت.' },
      { en: 'Correct — early anticipation prevents bottlenecks and matches staffing.', ar: 'صحيح — توقع مبكر يمنع اختناقات ويطابق توظيفاً.' },
      { en: 'Planning creates flow, not additional physical beds.', ar: 'تخطيط يخلق تدفقاً، لا أسرّة مادية إضافية.' },
      { en: 'Handover still transfers essential patient information safely.', ar: 'تسليم ما زال ينقل معلومات مريض أساسية بأمان.' },
    ],
  },
  'q-L16-011-07': {
    vignette: { en: 'A nurse cries after a brutal family conversation.', ar: 'ممرضة تبكي بعد محادثة عائلة قاسية.' },
    optionRationales: [
      { en: 'Ignoring distress risks errors and nurse wellbeing.', ar: 'تجاهل ضيق يخاطر بأخطاء ورفاه ممرضة.' },
      { en: 'Correct — private check-in, brief cover and support help.', ar: 'صحيح — اطمئنان خاص وتغطية قصيرة ودعم يساعدون.' },
      { en: 'Public announcement exposes private distress without consent.', ar: 'إعلان علني يعرض ضيقاً خاصاً دون موافقة.' },
      { en: 'Immediate sending home may exceed actual need.', ar: 'إرسال بيت فوري قد يتجاوز حاجة فعلية.' },
    ],
  },
  'q-L16-011-08': {
    vignette: { en: 'A charge nurse scans live risks during shift.', ar: 'ممرضة مسؤولة تمسح مخاطر حية أثناء وردية.' },
    optionRationales: [
      { en: 'Past education attendance cannot guide live intervention.', ar: 'حضور تعليم ماضٍ لا يوجه تدخلاً حياً.' },
      { en: 'Correct — overdue medicines, falls and deterioration need action.', ar: 'صحيح — أدوية متأخرة وسقوط وتدهور يحتاجون إجراء.' },
      { en: 'Quarterly satisfaction is retrospective, not actionable now.', ar: 'رضا ربع سنوي استرجاعي، لا قابل إجراء الآن.' },
      { en: 'Last week discharges do not signal current risk.', ar: 'خروجات أسبوع ماضٍ لا تشير لخطر حالي.' },
    ],
  },
  'q-L16-011-09': {
    vignette: { en: 'A nurse worries but delays telling charge nurse.', ar: 'ممرضة تقلق لكنها تؤخر إخبار ممرضة مسؤولة.' },
    optionRationales: [
      { en: 'Incident reports follow action, never precede escalation.', ar: 'تقارير حوادث تتبع إجراء، لا تسبق تصعيداً أبداً.' },
      { en: 'Correct — raise early; charge escalates further if needed.', ar: 'صحيح — أثر مبكراً؛ مسؤول يصعد أكثر إن لزم.' },
      { en: 'Next shift delay lets risk harm patients.', ar: 'تأخير وردية قادمة يترك خطراً يضر مرضى.' },
      { en: 'Families are not the clinical escalation route.', ar: 'عائلات ليست مسار تصعيد سريري.' },
    ],
  },
  'q-L16-011-10': {
    vignette: { en: 'Protected coordination time begins; routine tasks beckon temptingly.', ar: 'وقت تنسيق محمي يبدأ؛ مهام روتينية تغري.' },
    optionRationales: [
      { en: 'Routine questions can be delegated or scheduled later.', ar: 'أسئلة روتينية يمكن تفويضها أو جدولتها لاحقاً.' },
      { en: 'Correct — review sickest patients, escalation plans, admissions readiness.', ar: 'صحيح — راجع أشد مرضى وخطط تصعيد وجاهزية دخول.' },
      { en: 'Restocking wastes scarce coordination attention unnecessarily.', ar: 'إعادة تخزين تهدر انتباه تنسيق نادراً دون لزوم.' },
      { en: 'Completing others charts undermines accountability and coordination.', ar: 'إكمال سجلات آخرين يقوض مساءلة وتنسيقاً.' },
    ],
  },
  'q-L16-011-11': {
    vignette: { en: 'A nurse believes her assignment is clinically unsafe.', ar: 'ممرضة تعتقد تكليفها غير آمن سريرياً.' },
    optionRationales: [
      { en: 'Leaving abandons patients and escalates conflict dangerously.', ar: 'مغادرة تهجر مرضى وتصعد خلافاً بخطر.' },
      { en: 'Correct — discuss concern privately and request assignment review.', ar: 'صحيح — ناقش قلقاً بخصوصية واطلب مراجعة تكليف.' },
      { en: 'Sideways complaining changes nothing and spreads resentment.', ar: 'شكوى جانبية لا تغير شيئاً وتنشر استياء.' },
      { en: 'Providing unsafe care silently breaches professional duty.', ar: 'تقديم رعاية غير آمنة بصمت يخرق واجباً مهنياً.' },
    ],
  },
  'q-L16-011-12': {
    vignette: { en: 'An escalation was sent upward an hour ago.', ar: 'تصعيد أُرسل للأعلى قبل ساعة.' },
    optionRationales: [
      { en: 'Unfollowed escalation may have produced no action.', ar: 'تصعيد غير متابع قد لم ينتج إجراء.' },
      { en: 'Correct — confirming action resulted closes the escalation loop.', ar: 'صحيح — تأكيد نتج إجراء يغلق حلقة تصعيد.' },
      { en: 'Initial call documentation does not confirm outcome.', ar: 'توثيق مكالمة أولية لا يؤكد نتيجة.' },
      { en: 'Ward clerks cannot own clinical escalation follow-up.', ar: 'كتبة جناح لا يملكون متابعة تصعيد سريري.' },
    ],
  },
};
