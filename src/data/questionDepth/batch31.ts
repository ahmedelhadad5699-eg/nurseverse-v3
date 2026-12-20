/**
 * Phase 31 question depth, batch 31 — quiz-NV-L14-019 (Haemorrhage
 * Control), quiz-NV-L14-020 (Head Injury), quiz-NV-L14-021 (Chest
 * Trauma), quiz-NV-L14-022 (Chest Drains), quiz-NV-L14-023 (Burns) and
 * quiz-NV-L14-024 (Poisoning and Overdose).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH31_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L14-019 — Haemorrhage Control
  'q-L14-019-01': {
    vignette: { en: 'A cyclist arrives with a deep forearm cut that is bleeding steadily through the first dressing.', ar: 'راكب دراجة يصل بجرح عميق في الساعد ينزف باستمرار عبر الضمادة الأولى.' },
    optionRationales: [
      { en: 'A tourniquet is reserved for life-threatening limb bleeding, not the first step for ordinary bleeding.', ar: 'العاصبة محفوظة لنزيف الطرف المهدد للحياة، وليست الخطوة الأولى للنزيف العادي.' },
      { en: 'Correct — firm direct pressure controls most external bleeding without risking limb ischaemia.', ar: 'صحيح — الضغط المباشر الثابت يسيطر على معظم النزيف الخارجي دون خطر إقفار الطرف.' },
      { en: 'Elevation alone rarely stops significant bleeding and must never replace direct pressure.', ar: 'الرفع وحده نادراً ما يوقف نزيفاً مهماً ويجب ألا يحل محل الضغط المباشر أبداً.' },
      { en: 'A cold compress may ease pain but does not compress the bleeding vessel enough to stop loss.', ar: 'الكمادة الباردة قد تخفف الألم لكنها لا تضغط الوعاء النازف بما يكفي لإيقاف الفقد.' },
    ],
  },
  'q-L14-019-02': {
    vignette: { en: 'A nurse packs a deep thigh wound with haemostatic gauze and a colleague wants to peek underneath.', ar: 'ممرضة تحشو جرحاً عميقاً في الفخذ بشاش موقف للنزيف وزميل يريد النظر تحته.' },
    optionRationales: [
      { en: 'Ten seconds gives the haemostatic agent no time to help a clot form and hold.', ar: 'عشر ثوانٍ لا تمنح العامل الموقف للنزيف وقتاً لمساعدة جلطة على التكون والثبات.' },
      { en: 'Correct — sustained pressure without lifting lets the agent and the forming clot do their work.', ar: 'صحيح — الضغط المستمر دون رفع يترك العامل والجلطة المتكونة يعملان كما يجب.' },
      { en: 'Repeated checks lift pressure and disrupt the fragile clot each time it is disturbed.', ar: 'الفحص المتكرر يرفع الضغط ويعطل الجلطة الهشة في كل مرة تُزعج فيها.' },
      { en: 'Holding far longer than needed delays reassessment and definitive care without added benefit.', ar: 'الإمساك أطول بكثير من اللازم يؤخر إعادة التقييم والرعاية النهائية دون فائدة إضافية.' },
    ],
  },
  'q-L14-019-03': {
    vignette: { en: 'A trauma patient keeps bleeding from a leg wound despite packing and hard direct pressure.', ar: 'مريض إصابة يستمر نزيفه من جرح في الساق رغم الحشو والضغط المباشر القوي.' },
    optionRationales: [
      { en: 'Most limb wounds stop with pressure, so a tourniquet for every wound causes needless ischaemia.', ar: 'معظم جروح الأطراف تتوقف بالضغط، لذا عاصبة لكل جرح تسبب إقفاراً بلا داعٍ.' },
      { en: 'Correct — uncontrolled life-threatening limb bleeding despite pressure and packing is the indication.', ar: 'صحيح — نزيف الطرف المهدد للحياة غير المسيطر عليه رغم الضغط والحشو هو الداعي.' },
      { en: 'Pain alone never justifies a tourniquet, which itself is usually very painful.', ar: 'الألم وحده لا يبرر العاصبة أبداً، وهي نفسها مؤلمة جداً عادة.' },
      { en: 'A small wound needs simple pressure and a dressing, not arterial occlusion.', ar: 'الجرح الصغير يحتاج ضغطاً بسيطاً وضمادة، لا إغلاقاً شريانياً.' },
    ],
  },
  'q-L14-019-04': {
    vignette: { en: 'A nurse prepares a tourniquet for uncontrolled bleeding below the knee of an injured worker.', ar: 'ممرضة تجهز عاصبة لنزيف غير مسيطر عليه أسفل ركبة عامل مصاب.' },
    optionRationales: [
      { en: 'Over the wound it cannot compress the artery properly and may worsen tissue damage.', ar: 'فوق الجرح لا تستطيع ضغط الشريان جيداً وقد تزيد تلف الأنسجة.' },
      { en: 'Over a joint the vessels are protected by bone and compression becomes ineffective.', ar: 'فوق مفصل تحمي العظام الأوعية ويصبح الضغط غير فعال.' },
      { en: 'Correct — above the wound and clear of a joint lets the tourniquet compress the artery effectively.', ar: 'صحيح — فوق الجرح وبعيداً عن مفصل يتيح للعاصبة ضغط الشريان بفعالية.' },
      { en: 'On the distal limb it sits beyond the bleeding point and cannot stop the flow.', ar: 'على الطرف البعيد تقع بعد نقطة النزيف ولا تستطيع إيقاف التدفق.' },
    ],
  },
  'q-L14-019-05': {
    vignette: { en: 'A tourniquet is tightened in the resuscitation bay and the team moves on to other tasks.', ar: 'تُشد عاصبة في منطقة الإنعاش وينتقل الفريق إلى مهام أخرى.' },
    optionRationales: [
      { en: 'Memory fails under pressure and across handovers, so the time must travel with the patient.', ar: 'الذاكرة تخذل تحت الضغط وعبر التسليمات، لذا يجب أن يرافق الوقت المريض.' },
      { en: 'Correct — a time recorded visibly on the patient prevents prolonged ischaemia and guides release.', ar: 'صحيح — وقت مسجل بوضوح على المريض يمنع الإقفار المطول ويوجه الإطلاق.' },
      { en: 'Notes written later may not be seen by the team deciding when to release it.', ar: 'ملاحظات تُكتب لاحقاً قد لا يراها الفريق الذي يقرر متى يطلقها.' },
      { en: 'Without a time nobody can judge ischaemia risk or plan safe release in hospital.', ar: 'دون وقت لا يستطيع أحد تقدير خطر الإقفار أو تخطيط إطلاق آمن في المستشفى.' },
    ],
  },
  'q-L14-019-06': {
    vignette: { en: 'A major haemorrhage protocol is activated for a patient bleeding heavily after a road collision.', ar: 'يُفعَّل بروتوكول نزيف كبير لمريض ينزف بشدة بعد حادث طريق.' },
    optionRationales: [
      { en: 'Red cells alone dilute clotting factors and platelets, worsening the bleeding problem.', ar: 'خلايا الدم الحمراء وحدها تخفف عوامل التخثر والصفائح، فتزيد مشكلة النزيف.' },
      { en: 'Correct — balanced replacement of red cells, plasma and platelets mimics whole blood and protects clotting.', ar: 'صحيح — التعويض المتوازن لخلايا الدم والبلازما والصفائح يحاكي الدم الكامل ويحمي التخثر.' },
      { en: 'Transfusion supports the patient but never replaces finding and stopping the bleeding source.', ar: 'نقل الدم يدعم المريض لكنه لا يحل أبداً محل إيجاد مصدر النزيف وإيقافه.' },
      { en: 'The aim is the opposite: restoring oxygen delivery while keeping the blood able to clot.', ar: 'الهدف هو العكس: استعادة توصيل الأكسجين مع إبقاء الدم قادراً على التخثر.' },
    ],
  },
  'q-L14-019-07': {
    vignette: { en: 'A bleeding trauma patient reaches hospital soon after injury and the team considers tranexamic acid.', ar: 'مريض إصابة نازف يصل المستشفى بعد الإصابة بوقت قصير والفريق يفكر في حمض الترانيكساميك.' },
    optionRationales: [
      { en: 'Correct — given early after injury it reduces death from bleeding; benefit fades with delay.', ar: 'صحيح — إعطاؤه مبكراً بعد الإصابة يقلل الوفاة من النزيف؛ والفائدة تتلاشى مع التأخير.' },
      { en: 'Very late use gives little benefit and may be harmful, so timing is everything here.', ar: 'الاستخدام المتأخر جداً يعطي فائدة ضئيلة وقد يضر، لذا التوقيت هو كل شيء هنا.' },
      { en: 'Waiting until after surgery misses the early window when clot breakdown is most active.', ar: 'الانتظار حتى بعد الجراحة يفوّت النافذة المبكرة حين يكون تحلل الجلطة أنشط ما يكون.' },
      { en: 'The benefit applies to bleeding trauma patients generally, not only to children.', ar: 'الفائدة تنطبق على مرضى إصابات النزيف عموماً، لا على الأطفال فقط.' },
    ],
  },
  'q-L14-019-08': {
    vignette: { en: 'During massive transfusion a patient develops a prolonged QT interval and weak clotting.', ar: 'أثناء نقل دم ضخم يظهر لدى مريض إطالة في فترة كيو تي وضعف في التخثر.' },
    optionRationales: [
      { en: 'Sodium is monitored generally, but it is not the electrolyte citrate binds during transfusion.', ar: 'الصوديوم يُراقب عموماً، لكنه ليس الكهرل الذي يرتبط به السترات أثناء النقل.' },
      { en: 'Correct — citrate in stored blood chelates calcium, causing arrhythmia and poor clotting if uncorrected.', ar: 'صحيح — السترات في الدم المخزن يخلب الكالسيوم، مسبباً اضطراب نظم وضعف تخثر إن لم يُصحح.' },
      { en: 'Chloride shifts can occur with fluids, yet they do not explain this transfusion picture.', ar: 'تغيرات الكلوريد قد تحدث مع السوائل، لكنها لا تفسر صورة النقل هذه.' },
      { en: 'Phosphate matters in other settings, not as the classic massive transfusion electrolyte.', ar: 'الفوسفات مهم في سياقات أخرى، لا ككهرل كلاسيكي لنقل الدم الضخم.' },
    ],
  },
  'q-L14-019-09': {
    vignette: { en: 'After a fall, a patient has a swelling abdomen, a racing pulse and no visible external bleeding.', ar: 'بعد سقوط، لدى مريض بطن منتفخ ونبض متسارع ولا نزيف خارجي ظاهر.' },
    optionRationales: [
      { en: 'Constipation does not explain tachycardia after trauma and would dangerously delay action.', ar: 'الإمساك لا يفسر تسارع النبض بعد إصابة وسيؤخر التصرف بشكل خطير.' },
      { en: 'Correct — the abdomen can hide large volumes of blood, so distension with tachycardia warns of concealed bleeding.', ar: 'صحيح — البطن قد يخفي كميات كبيرة من الدم، لذا الانتفاخ مع تسارع النبض ينذر بنزيف خفي.' },
      { en: 'A urinary infection would not produce this acute post-trauma picture of shock signs.', ar: 'عدوى بولية لن تنتج صورة علامات الصدمة الحادة هذه بعد الإصابة.' },
      { en: 'Anxiety is a diagnosis of exclusion and must never mask internal bleeding after trauma.', ar: 'القلق تشخيص بالاستبعاد ويجب ألا يحجب نزيفاً داخلياً بعد إصابة أبداً.' },
    ],
  },
  'q-L14-019-10': {
    vignette: { en: 'A patient with an unstable pelvic fracture is hypotensive and a binder is brought to the bedside.', ar: 'مريض بكسر حوض غير مستقر منخفض الضغط ويُحضر حزام حوض إلى جانب السرير.' },
    optionRationales: [
      { en: 'Pain relief may follow stabilisation, but it is not the reason the binder is applied.', ar: 'تخفيف الألم قد يتبع التثبيت، لكنه ليس سبب تطبيق الحزام.' },
      { en: 'Correct — closing the pelvis reduces the space available for bleeding and stabilises fracture fragments.', ar: 'صحيح — إغلاق الحوض يقلل الحيز المتاح للنزيف ويثبت شظايا الكسر.' },
      { en: 'A binder is a bridge to definitive care; it does not replace surgery or embolisation when needed.', ar: 'الحزام جسر للرعاية النهائية؛ ولا يحل محل الجراحة أو الانصمام عند الحاجة.' },
      { en: 'Infection prevention belongs to wound care, not to pelvic volume reduction.', ar: 'منع العدوى يخص العناية بالجروح، لا تقليل حجم الحوض.' },
    ],
  },
  'q-L14-019-11': {
    vignette: { en: 'A dressing looks dry, yet the patient remains tachycardic and urine output keeps falling.', ar: 'ضمادة تبدو جافة، لكن المريض يبقى متسارع النبض وإخراج البول يستمر في الانخفاض.' },
    optionRationales: [
      { en: 'Warm dry skin suggests adequate perfusion, so it argues against continuing blood loss.', ar: 'جلد دافئ جاف يوحي بتروية كافية، لذا ينفي استمرار فقد الدم.' },
      { en: 'Correct — persistent tachycardia with falling urine output signals continuing hypovolaemia from hidden loss.', ar: 'صحيح — تسارع نبض مستمر مع انخفاض إخراج البول يشير لنقص حجم مستمر من فقد خفي.' },
      { en: 'A normal blood pressure can be maintained until late, so it alone proves nothing.', ar: 'ضغط دم طبيعي قد يُحافظ عليه حتى وقت متأخر، لذا وحده لا يثبت شيئاً.' },
      { en: 'A settled patient is reassuring, whereas agitation and tachycardia would warn of shock.', ar: 'مريض هادئ مطمئن، بينما الهياج وتسارع النبض ينذران بالصدمة.' },
    ],
  },
  'q-L14-019-12': {
    vignette: { en: 'At a roadside scene, bright red blood spurts from a casualty thigh wound with every heartbeat.', ar: 'في موقع على الطريق، دم أحمر فاتح يتدفق من جرح فخذ مصاب مع كل نبضة.' },
    optionRationales: [
      { en: 'A dressing and waiting lets arterial bleeding continue unchecked while volume is lost fast.', ar: 'ضمادة وانتظار يتركان النزيف الشرياني يستمر دون سيطرة بينما يُفقد الحجم بسرعة.' },
      { en: 'Correct — uncontrolled arterial limb bleeding needs a tourniquet above the wound with the time recorded.', ar: 'صحيح — نزيف الطرف الشرياني غير المسيطر عليه يحتاج عاصبة فوق الجرح مع تسجيل الوقت.' },
      { en: 'Elevation cannot overcome arterial pressure and wastes the minutes that matter most.', ar: 'الرفع لا يتغلب على الضغط الشرياني ويضيع الدقائق الأهم.' },
      { en: 'Oral fluids do not stop bleeding and risk aspiration in a shocked casualty.', ar: 'السوائل الفموية لا توقف النزيف وتخاطر بالاستنشاق لدى مصاب في صدمة.' },
    ],
  },
  // quiz-NV-L14-020 — Head Injury
  'q-L14-020-01': {
    vignette: { en: 'A nurse scores a head-injured patient and wonders which GCS component predicts outcome best.', ar: 'ممرضة تقيّم مريض إصابة رأس وتتساءل أي مكوّن في مقياس غلاسكو يتنبأ بالنتيجة أفضل.' },
    optionRationales: [
      { en: 'Eye opening is useful, but it correlates less closely with outcome than motor response.', ar: 'فتح العين مفيد، لكنه يرتبط بالنتيجة أقل وثوقاً من الاستجابة الحركية.' },
      { en: 'Verbal response is often impossible to test in intubated patients and predicts less well.', ar: 'الاستجابة اللفظية غالباً يستحيل اختبارها في مرضى التنبيب وتتنبأ بشكل أضعف.' },
      { en: 'Correct — the best motor response correlates most closely with outcome after head injury.', ar: 'صحيح — أفضل استجابة حركية ترتبط أوثق ما يكون بالنتيجة بعد إصابة الرأس.' },
      { en: 'Pupil size is vital to check, but it is not a GCS component at all.', ar: 'حجم الحدقة حيوي للفحص، لكنه ليس مكوّناً في مقياس غلاسكو أصلاً.' },
    ],
  },
  'q-L14-020-02': {
    vignette: { en: 'A chart shows only a GCS total and the next nurse cannot tell what has changed overnight.', ar: 'سجل يظهر مجموع غلاسكو فقط والممرضة التالية لا تستطيع معرفة ما تغير ليلاً.' },
    optionRationales: [
      { en: 'A total alone conceals which function changed, hiding early deterioration from the team.', ar: 'المجموع وحده يخفي أي وظيفة تغيرت، فيحجب التدهور المبكر عن الفريق.' },
      { en: 'Correct — recording each component separately shows exactly which function is changing over time.', ar: 'صحيح — تسجيل كل مكوّن على حدة يظهر بالضبط أي وظيفة تتغير عبر الوقت.' },
      { en: 'Once a day is far too infrequent to catch an evolving intracranial bleed in time.', ar: 'مرة يومياً قليلة جداً لاكتشاف نزيف داخل الجمجمة متطور في الوقت المناسب.' },
      { en: 'Intubation limits verbal testing, but eye and motor components still need recording.', ar: 'التنبيب يحد اختبار اللفظ، لكن مكوّني العين والحركة ما زالا يحتاجان تسجيلاً.' },
    ],
  },
  'q-L14-020-03': {
    vignette: { en: 'A patient GCS falls during observation and the nurse decides whether to escalate urgently.', ar: 'مقياس غلاسكو لمريض ينخفض أثناء الملاحظة والممرضة تقرر التصعيد العاجل أم لا.' },
    optionRationales: [
      { en: 'A single eye-opening point can vary between observers and is not the defined trigger.', ar: 'نقطة فتح عين واحدة قد تختلف بين الملاحظين وليست المحفز المعرّف.' },
      { en: 'Correct — a drop of two or more points, or any motor drop, signals evolving injury needing urgent action.', ar: 'صحيح — انخفاض نقطتين أو أكثر، أو أي انخفاض حركي، يشير لإصابة متطورة تحتاج تصرفاً عاجلاً.' },
      { en: 'Waiting for a very low total misses deterioration that should have triggered imaging earlier.', ar: 'انتظار مجموع منخفض جداً يفوّت تدهوراً كان يجب أن يحفز التصوير أبكر.' },
      { en: 'Early change matters most; a late-only rule would ignore the golden hours for treatment.', ar: 'التغير المبكر أهم؛ وقاعدة المتأخر فقط ستتجاهل الساعات الذهبية للعلاج.' },
    ],
  },
  'q-L14-020-04': {
    vignette: { en: 'A head-injured patient blood pressure climbs while the pulse slows and breathing turns irregular.', ar: 'ضغط دم مريض إصابة رأس يرتفع بينما النبض يبطأ والتنفس يصبح غير منتظم.' },
    optionRationales: [
      { en: 'Hypotension with tachycardia describes shock, the opposite pattern to this response.', ar: 'انخفاض الضغط مع تسارع النبض يصف الصدمة، وهو عكس نمط هذه الاستجابة.' },
      { en: 'Correct — rising blood pressure with a slowing pulse is the Cushing response to raised intracranial pressure.', ar: 'صحيح — ارتفاع ضغط الدم مع بطء النبض هو استجابة كوشينغ لارتفاع الضغط داخل الجمجمة.' },
      { en: 'Fever with confusion points toward infection or metabolic causes, not this reflex.', ar: 'حمى مع ارتباك تشير لعدوى أو أسباب استقلابية، لا لهذا المنعكس.' },
      { en: 'Fast breathing with cyanosis suggests a breathing problem rather than raised pressure signs.', ar: 'تنفس سريع مع زرقة يوحي بمشكلة تنفس لا بعلامات ارتفاع الضغط.' },
    ],
  },
  'q-L14-020-05': {
    vignette: { en: 'A critical care nurse reviews why hypotension is so dangerous after a severe head injury.', ar: 'ممرضة رعاية حرجة تراجع لماذا انخفاض الضغط خطير جداً بعد إصابة رأس شديدة.' },
    optionRationales: [
      { en: 'Heart rate plays no part in the perfusion pressure equation for the brain.', ar: 'معدل القلب لا دور له في معادلة ضغط تروية الدماغ.' },
      { en: 'Correct — cerebral perfusion pressure is mean arterial pressure minus intracranial pressure.', ar: 'صحيح — ضغط التروية الدماغية هو متوسط الضغط الشرياني ناقص الضغط داخل الجمجمة.' },
      { en: 'Adding pressures together overstates perfusion and reverses the real relationship.', ar: 'جمع الضغطين يبالغ في التروية ويعكس العلاقة الحقيقية.' },
      { en: 'Intracranial pressure alone says nothing about the pressure driving blood into the brain.', ar: 'الضغط داخل الجمجمة وحده لا يقول شيئاً عن الضغط الدافع للدم إلى الدماغ.' },
    ],
  },
  'q-L14-020-06': {
    vignette: { en: 'A nurse positions a patient with raised intracranial pressure and checks the neck alignment.', ar: 'ممرضة تضع مريضاً بارتفاع ضغط داخل الجمجمة وتتحقق من محاذاة الرقبة.' },
    optionRationales: [
      { en: 'Flat with legs up impedes venous drainage from the head and raises pressure further.', ar: 'الاستلقاء مع رفع الساقين يعيق التصريف الوريدي من الرأس ويرفع الضغط أكثر.' },
      { en: 'Correct — head up with a neutral neck aids venous drainage and lowers intracranial pressure.', ar: 'صحيح — رفع الرأس مع رقبة محايدة يساعد التصريف الوريدي ويخفض الضغط داخل الجمجمة.' },
      { en: 'Tight collars and ties obstruct jugular drainage and can raise pressure dangerously.', ar: 'الأطواق والربطات الضيقة تعيق تصريف الوداجي وقد ترفع الضغط بشكل خطير.' },
      { en: 'Stopping fluids entirely risks hypotension, which itself worsens brain perfusion.', ar: 'إيقاف السوائل تماماً يخاطر بانخفاض الضغط، الذي نفسه يزيد تروية الدماغ سوءاً.' },
    ],
  },
  'q-L14-020-07': {
    vignette: { en: 'A head-injured patient oxygen falls and carbon dioxide rises while awaiting a scan.', ar: 'أكسجين مريض إصابة رأس ينخفض وثاني أكسيد الكربون يرتفع أثناء انتظار تصوير.' },
    optionRationales: [
      { en: 'Correct — hypoxia and hypercapnia dilate cerebral vessels, raising pressure and worsening secondary injury.', ar: 'صحيح — نقص الأكسجة وفرط ثاني أكسيد الكربون يوسعان أوعية الدماغ، فيرفعان الضغط ويزيدان الإصابة الثانوية.' },
      { en: 'Vasodilation increases intracranial blood volume, so pressure rises rather than falls.', ar: 'توسع الأوعية يزيد حجم الدم داخل الجمجمة، لذا الضغط يرتفع لا ينخفض.' },
      { en: 'The injured brain is exquisitely sensitive to oxygen and carbon dioxide changes.', ar: 'الدماغ المصاب حساس للغاية لتغيرات الأكسجين وثاني أكسيد الكربون.' },
      { en: 'Perfusion becomes less controlled and oedema worsens, so this never helps the brain.', ar: 'التروية تصبح أقل تحكماً والوذمة تسوء، لذا هذا لا يساعد الدماغ أبداً.' },
    ],
  },
  'q-L14-020-08': {
    vignette: { en: 'A talkative head-injury patient gradually goes quiet and drowsy during routine observations.', ar: 'مريض إصابة رأس ثرثار يصبح تدريجياً صامتاً ونعساناً أثناء ملاحظات روتينية.' },
    optionRationales: [
      { en: 'Asking for food shows interaction and alertness, which is reassuring rather than alarming.', ar: 'طلب الطعام يظهر تفاعلاً ويقظة، وهو مطمئن لا مقلق.' },
      { en: 'Correct — a talking patient becoming quiet and drowsy is often the earliest sign of rising pressure.', ar: 'صحيح — مريض يتكلم يصبح صامتاً ونعساناً غالباً أبكر علامة لارتفاع الضغط.' },
      { en: 'An improving headache suggests recovery, provided other observations stay reassuring.', ar: 'صداع يتحسن يوحي بالتعافي، بشرط بقاء الملاحظات الأخرى مطمئنة.' },
      { en: 'Normal pupils are reassuring, although they never exclude deterioration on their own.', ar: 'حدقتان طبيعيتان مطمئنتان، رغم أنهما لا تنفيان التدهور وحدهما أبداً.' },
    ],
  },
  'q-L14-020-09': {
    vignette: { en: 'An older man on warfarin bumps his head at home, feels fine and wants to leave.', ar: 'رجل مسن على الوارفارين يصطدم رأسه في المنزل، يشعر بخير ويريد المغادرة.' },
    optionRationales: [
      { en: 'Feeling fine does not exclude bleeding when anticoagulation lets a bleed expand slowly.', ar: 'الشعور بخير لا ينفي النزيف حين يسمح مضاد التخثر لنزيف بالتوسع ببطء.' },
      { en: 'Correct — anticoagulation after a head strike needs urgent assessment, imaging and observation.', ar: 'صحيح — مضاد التخثر بعد اصطدام رأس يحتاج تقييماً عاجلاً وتصويراً وملاحظة.' },
      { en: 'Routine reversal without assessment is not the step; imaging and senior review come first.', ar: 'عكس روتيني دون تقييم ليس الخطوة؛ التصوير ومراجعة الأقدم يأتيان أولاً.' },
      { en: 'Symptoms may appear only after significant bleeding, so waiting at home is unsafe.', ar: 'الأعراض قد تظهر فقط بعد نزيف مهم، لذا الانتظار في المنزل غير آمن.' },
    ],
  },
  'q-L14-020-10': {
    vignette: { en: 'Fluids are prescribed for a head-injured patient and the nurse checks the type before hanging.', ar: 'تُوصف سوائل لمريض إصابة رأس والممرضة تتحقق من النوع قبل التعليق.' },
    optionRationales: [
      { en: 'Isotonic crystalloid keeps water where it belongs and is an accepted choice here.', ar: 'بلوراني متساوي التوتر يبقي الماء حيث ينتمي وهو خيار مقبول هنا.' },
      { en: 'Correct — hypotonic fluids shift water into brain cells and worsen cerebral oedema.', ar: 'صحيح — السوائل منخفضة التوتر تنقل الماء إلى خلايا الدماغ وتزيد الوذمة الدماغية.' },
      { en: 'Blood products treat bleeding and anaemia; they are not the fluid to avoid.', ar: 'منتجات الدم تعالج النزيف وفقر الدم؛ وليست السائل الواجب تجنبه.' },
      { en: 'Balanced crystalloid is isotonic in effect and does not drive water into brain cells.', ar: 'البلوراني المتوازن متساوي التوتر في تأثيره ولا يدفع الماء إلى خلايا الدماغ.' },
    ],
  },
  'q-L14-020-11': {
    vignette: { en: 'A patient with a mild head injury is discharged with written advice for the family.', ar: 'مريض بإصابة رأس خفيفة يُخرَّج مع نصائح مكتوبة للعائلة.' },
    optionRationales: [
      { en: 'Contact sports risk a second injury before recovery and must wait for clearance.', ar: 'رياضات الاحتكاك تخاطر بإصابة ثانية قبل التعافي ويجب أن تنتظر الإذن.' },
      { en: 'Correct — worsening headache, vomiting, drowsiness or weakness mean return immediately for reassessment.', ar: 'صحيح — صداع متفاقم أو قيء أو نعاس أو ضعف يعني العودة فوراً لإعادة التقييم.' },
      { en: 'Sleep is allowed; a responsible adult checks the patient rather than banning rest.', ar: 'النوم مسموح؛ وبالغ مسؤول يفحص المريض بدل حظر الراحة.' },
      { en: 'Aspirin increases bleeding risk and is the wrong analgesic after head injury.', ar: 'الأسبرين يزيد خطر النزيف وهو المسكن الخاطئ بعد إصابة الرأس.' },
    ],
  },
  'q-L14-020-12': {
    vignette: { en: 'A head-injured patient suddenly stiffens and shakes on the ward while staff rush in.', ar: 'مريض إصابة رأس يتصلب ويرتجف فجأة في الجناح بينما يهرع الطاقم.' },
    optionRationales: [
      { en: 'Restraining limbs causes fractures and soft tissue injury without stopping the seizure.', ar: 'تقييد الأطراف يسبب كسوراً وإصابات أنسجة رخوة دون إيقاف النوبة.' },
      { en: 'Correct — protect the airway, time the seizure, give oxygen and call for help.', ar: 'صحيح — احمِ مجرى الهواء، وقّت النوبة، أعطِ الأكسجين واطلب المساعدة.' },
      { en: 'Objects in the mouth break teeth and obstruct the airway; nothing goes in.', ar: 'أشياء في الفم تكسر الأسنان وتسد مجرى الهواء؛ لا شيء يدخل.' },
      { en: 'Leaving the patient alone risks airway obstruction, injury and a missed prolonged seizure.', ar: 'ترك المريض وحده يخاطر بانسداد مجرى الهواء والإصابة ونوبة مطولة فائتة.' },
    ],
  },
  // quiz-NV-L14-021 — Chest Trauma
  'q-L14-021-01': {
    vignette: { en: 'After a stab wound, a patient becomes hypotensive with no breath sounds on the injured side.', ar: 'بعد جرح طعني، يصبح مريض منخفض الضغط دون أصوات تنفس في الجانب المصاب.' },
    optionRationales: [
      { en: 'Bilateral crackles suggest fluid in both lungs, not air under pressure on one side.', ar: 'خراخر ثنائية توحي بسائل في الرئتين، لا بهواء تحت ضغط في جانب واحد.' },
      { en: 'Correct — absent breath sounds on one side with tracheal deviation and hypotension is tension pneumothorax.', ar: 'صحيح — غياب أصوات التنفس في جانب مع انحراف الرغامى وانخفاض الضغط هو استرواح صدر توتري.' },
      { en: 'A productive cough points to airway secretions or infection, not a tension picture.', ar: 'سعال منتج يشير لإفرازات مجرى هواء أو عدوى، لا لصورة توتر.' },
      { en: 'Bradycardia with hypertension belongs to raised intracranial pressure, not chest tension.', ar: 'بطء النبض مع ارتفاع الضغط يخص ارتفاع الضغط داخل الجمجمة، لا توتر الصدر.' },
    ],
  },
  'q-L14-021-02': {
    vignette: { en: 'A deteriorating chest trauma patient has a shifted trachea and distended neck veins.', ar: 'مريض إصابة صدر متدهور لديه رغامى منزاحة وأوردة رقبة منتفخة.' },
    optionRationales: [
      { en: 'Waiting for imaging in a clinical tension pneumothorax can be fatal within minutes.', ar: 'انتظار التصوير في استرواح صدر توتري سريري قد يكون قاتلاً خلال دقائق.' },
      { en: 'Correct — immediate decompression by a trained clinician relieves pressure obstructing venous return and ventilation.', ar: 'صحيح — إزالة الضغط فوراً بيد طبيب مدرب تخفف ضغطاً يعيق العود الوريدي والتهوية.' },
      { en: 'A nebuliser treats bronchospasm and does nothing for air trapped under pressure.', ar: 'البخاخ يعالج تشنج القصبات ولا يفعل شيئاً لهواء محبوس تحت ضغط.' },
      { en: 'Antibiotics have no role in the immediate relief of a tension pneumothorax.', ar: 'المضادات الحيوية لا دور لها في التخفيف الفوري لاسترواح صدر توتري.' },
    ],
  },
  'q-L14-021-03': {
    vignette: { en: 'Air bubbles through an open chest wound as a casualty struggles to breathe at the scene.', ar: 'هواء يفقع عبر جرح صدر مفتوح بينما مصاب يكافح للتنفس في الموقع.' },
    optionRationales: [
      { en: 'An airtight non-vented seal traps air and can create a tension pneumothorax.', ar: 'ختم محكم غير منفّس يحبس الهواء وقد يخلق استرواح صدر توترياً.' },
      { en: 'Correct — a vented chest seal lets air escape while limiting air entry through the wound.', ar: 'صحيح — ختم صدر منفّس يترك الهواء يهرب مع حد دخول الهواء عبر الجرح.' },
      { en: 'Cling film alone is an improvised cover without a reliable venting mechanism.', ar: 'غشاء لاصق وحده غطاء مرتجل دون آلية تنفيس موثوقة.' },
      { en: 'Saline-soaked gauze neither seals nor vents the wound in a controlled way.', ar: 'شاش مبلل بالمحلول الملحي لا يختم الجرح ولا ينفّسه بطريقة مضبوطة.' },
    ],
  },
  'q-L14-021-04': {
    vignette: { en: 'A chest drain immediately fills with blood after insertion in a shocked trauma patient.', ar: 'مصرف صدر يمتلئ فوراً بالدم بعد الإدخال لدى مريض إصابة في صدمة.' },
    optionRationales: [
      { en: 'That small initial volume is well below the threshold defining a massive haemothorax.', ar: 'ذلك الحجم الأولي الصغير أقل بكثير من العتبة المعرّفة لتدمي صدر ضخم.' },
      { en: 'This volume is significant yet still below the classic massive haemothorax definition.', ar: 'هذا الحجم مهم لكنه ما زال دون تعريف تدمي الصدر الضخم الكلاسيكي.' },
      { en: 'Correct — a very large immediate drainage, or rapid ongoing hourly loss, defines massive haemothorax.', ar: 'صحيح — تصريف فوري كبير جداً، أو فقد ساعي سريع مستمر، يعرّف تدمي الصدر الضخم.' },
      { en: 'A tiny daily volume suggests resolving drainage, the opposite of massive bleeding.', ar: 'حجم يومي ضئيل يوحي بتصريف يزول، وهو عكس نزيف ضخم.' },
    ],
  },
  'q-L14-021-05': {
    vignette: { en: 'A segment of a patient chest wall moves inward as the rest of the chest expands.', ar: 'قطعة من جدار صدر مريض تتحرك للداخل بينما بقية الصدر تتمدد.' },
    optionRationales: [
      { en: 'Symmetrical expansion is normal and excludes a detached flail segment.', ar: 'التمدد المتماثل طبيعي وينفي قطعة سائبة منفصلة.' },
      { en: 'Correct — paradoxical movement of the detached segment is the hallmark of flail chest.', ar: 'صحيح — الحركة المتناقضة للقطعة المنفصلة هي علامة الصدر السائب المميزة.' },
      { en: 'Absent sounds on both sides point elsewhere, not to a flail segment sign.', ar: 'غياب الأصوات في الجانبين يشير لمكان آخر، لا لعلامة قطعة سائبة.' },
      { en: 'A silent chest suggests severe airflow failure, not the movement sign described.', ar: 'صدر صامت يوحي بفشل تدفق هواء شديد، لا بعلامة الحركة الموصوفة.' },
    ],
  },
  'q-L14-021-06': {
    vignette: { en: 'A patient with bruised lung tissue looks comfortable on day one after a steering wheel injury.', ar: 'مريض بنسيج رئة مكدم يبدو مرتاحاً في اليوم الأول بعد إصابة عجلة قيادة.' },
    optionRationales: [
      { en: 'Infection is a later concern; the early danger is worsening gas exchange.', ar: 'العدوى قلق لاحق؛ والخطر المبكر هو تدهور تبادل الغازات.' },
      { en: 'Correct — contusion oedema and bleeding progress over the next day or two, causing delayed hypoxia.', ar: 'صحيح — وذمة الكدمة ونزيفها يتقدمان عبر اليوم أو اليومين التاليين، مسببين نقص أكسجة متأخراً.' },
      { en: 'Rib fractures take weeks to heal and do not explain the monitoring window.', ar: 'كسور الأضلاع تحتاج أسابيع للشفاء ولا تفسر نافذة المراقبة.' },
      { en: 'Pain often worsens before it settles and is not why oxygen is watched.', ar: 'الألم غالباً يسوء قبل أن يستقر وليس سبب مراقبة الأكسجين.' },
    ],
  },
  'q-L14-021-07': {
    vignette: { en: 'After a penetrating chest injury, heart sounds fade and neck veins stand out prominently.', ar: 'بعد إصابة صدر نافذة، تخفت أصوات القلب وتبرز أوردة الرقبة بوضوح.' },
    optionRationales: [
      { en: 'Warm skin with hypertension is the opposite of a heart unable to fill.', ar: 'جلد دافئ مع ارتفاع ضغط عكس قلب عاجز عن الامتلاء.' },
      { en: 'Correct — muffled heart sounds, hypotension and distended neck veins form the classic tamponade triad.', ar: 'صحيح — أصوات قلب مكتومة وانخفاض ضغط وأوردة رقبة منتفخة تشكل ثلاثي الاندحاس الكلاسيكي.' },
      { en: 'Bilateral crackles indicate lung fluid, not fluid compressing the heart.', ar: 'خراخر ثنائية تشير لسائل رئة، لا لسائل يضغط القلب.' },
      { en: 'Loud sounds argue against pericardial fluid muffling the heart.', ar: 'أصوات عالية تنفي سائل تأمور يكتم القلب.' },
    ],
  },
  'q-L14-021-08': {
    vignette: { en: 'A breathless patient with rib fractures keeps trying to sit up despite being laid flat.', ar: 'مريض ضيق النفس بكسور أضلاع يحاول الجلوس باستمرار رغم إرقاده مسطحاً.' },
    optionRationales: [
      { en: 'Flat supine restricts diaphragm movement and usually worsens breathlessness after chest injury.', ar: 'الاستلقاء المسطح يقيد حركة الحجاب الحاجز وعادة يزيد ضيق النفس بعد إصابة الصدر.' },
      { en: 'Correct — sitting up, leaning forward if needed, improves diaphragm movement and ventilation.', ar: 'صحيح — الجلوس، مع الميل للأمام عند الحاجة، يحسّن حركة الحجاب الحاجز والتهوية.' },
      { en: 'Prone positioning is a specialist ventilation strategy, not first aid for chest trauma.', ar: 'وضع الانبطاح استراتيجية تهوية تخصصية، لا إسعاف أولي لإصابة الصدر.' },
      { en: 'Head-down tilt pushes abdominal contents against the diaphragm and worsens breathing.', ar: 'إمالة الرأس لأسفل تدفع محتويات البطن ضد الحجاب الحاجز وتزيد التنفس سوءاً.' },
    ],
  },
  'q-L14-021-09': {
    vignette: { en: 'Hourly observations after chest trauma show breathing quickening as saturation drifts down.', ar: 'ملاحظات ساعية بعد إصابة صدر تظهر تنفساً يتسارع بينما التشبع ينخفض تدريجياً.' },
    optionRationales: [
      { en: 'Mild bruising is expected and, alone, does not signal failing gas exchange.', ar: 'كدمة خفيفة متوقعة، ووحدها لا تشير لفشل تبادل الغازات.' },
      { en: 'Correct — rising respiratory rate with falling saturation warns of worsening contusion, pneumothorax or bleeding.', ar: 'صحيح — ارتفاع معدل التنفس مع انخفاض التشبع ينذر بتدهور كدمة أو استرواح أو نزيف.' },
      { en: 'A dry cough is common after chest injury and far less concerning than these trends.', ar: 'سعال جاف شائع بعد إصابة الصدر وأقل قلقاً بكثير من هذه الاتجاهات.' },
      { en: 'Stable blood pressure is reassuring but can persist while oxygenation deteriorates.', ar: 'ضغط دم مستقر مطمئن لكنه قد يستمر بينما الأكسجة تتدهور.' },
    ],
  },
  'q-L14-021-10': {
    vignette: { en: 'After a high-speed deceleration crash, arm blood pressures differ and the mediastinum looks wide.', ar: 'بعد حادث تباطؤ عالي السرعة، ضغطا الذراعين يختلفان والمنصف يبدو واسعاً.' },
    optionRationales: [
      { en: 'Ankle swelling has no connection to aortic disruption after deceleration.', ar: 'تورم الكاحل لا علاقة له بتمزق الأبهر بعد التباطؤ.' },
      { en: 'Correct — chest pain, unequal arm pressures and a widened mediastinum suggest aortic injury needing urgent imaging.', ar: 'صحيح — ألم صدر وضغطا ذراعين غير متساويين ومنصف واسع توحي بإصابة أبهر تحتاج تصويراً عاجلاً.' },
      { en: 'Abdominal tenderness points to abdominal injury rather than the thoracic aorta.', ar: 'إيلام البطن يشير لإصابة بطنية لا للأبهر الصدري.' },
      { en: 'A rash is unrelated to traumatic aortic wall disruption.', ar: 'طفح لا علاقة له بتمزق جدار الأبهر الرضحي.' },
    ],
  },
  'q-L14-021-11': {
    vignette: { en: 'A curious colleague keeps lifting a chest seal to look at the wound underneath.', ar: 'زميل فضولي يرفع ختم صدر باستمرار لينظر إلى الجرح تحته.' },
    optionRationales: [
      { en: 'High-flow oxygen supports oxygenation and is standard while assessment continues.', ar: 'أكسجين عالي التدفق يدعم الأكسجة وهو معتاد أثناء استمرار التقييم.' },
      { en: 'Sitting the patient up aids ventilation and is a safe, helpful action.', ar: 'إجلاس المريض يساعد التهوية وهو تصرف آمن ومفيد.' },
      { en: 'Correct — repeatedly removing the seal lets air back in and can recreate the pneumothorax.', ar: 'صحيح — إزالة الختم مراراً تترك الهواء يعود وقد تعيد خلق الاسترواح.' },
      { en: 'Continuous monitoring catches deterioration early and is always appropriate here.', ar: 'المراقبة المستمرة تكتشف التدهور مبكراً ومناسبة دائماً هنا.' },
    ],
  },
  'q-L14-021-12': {
    vignette: { en: 'Four chest trauma patients wait, and one grows agitated as breathing speeds up markedly.', ar: 'أربعة مرضى إصابة صدر ينتظرون، وواحد يزداد هياجاً بينما التنفس يتسارع بوضوح.' },
    optionRationales: [
      { en: 'Rib pain with normal observations can wait behind patients showing deterioration signs.', ar: 'ألم أضلاع بملاحظات طبيعية يمكن أن ينتظر خلف مرضى بعلامات تدهور.' },
      { en: 'Correct — agitation, rising respiratory rate and absent unilateral sounds suggest developing pneumo- or haemothorax.', ar: 'صحيح — هياج وارتفاع معدل تنفس وغياب أصوات أحادية توحي باسترواح أو تدمي صدر متطور.' },
      { en: 'Requesting food indicates comfort and alertness, not an escalation trigger.', ar: 'طلب الطعام يشير لراحة ويقظة، لا لمحفز تصعيد.' },
      { en: 'A small abrasion needs simple care and never outranks breathing deterioration.', ar: 'سحجة صغيرة تحتاج عناية بسيطة ولا تتقدم أبداً على تدهور التنفس.' },
    ],
  },
  // quiz-NV-L14-022 — Chest Drains
  'q-L14-022-01': {
    vignette: { en: 'A patient asks why a tube in the chest will help the collapsed lung expand again.', ar: 'مريض يسأل لماذا أنبوب في الصدر سيساعد الرئة المنخمصة على التمدد مجدداً.' },
    optionRationales: [
      { en: 'Oxygen is delivered by mask or nasal cannula, never through a chest drain.', ar: 'الأكسجين يُعطى بقناع أو قنية أنفية، لا عبر مصرف صدر أبداً.' },
      { en: 'Correct — removing air or fluid restores negative pleural pressure so the lung re-expands.', ar: 'صحيح — إزالة الهواء أو السائل تعيد الضغط الجنبي السلبي فيتمدد الرئة مجدداً.' },
      { en: 'Lung volume is measured by spirometry, not by a drainage tube.', ar: 'حجم الرئة يُقاس بقياس التنفس، لا بأنبوب تصريف.' },
      { en: 'Infection prevention matters, but it is not the purpose of the drain.', ar: 'منع العدوى مهم، لكنه ليس غرض المصرف.' },
    ],
  },
  'q-L14-022-02': {
    vignette: { en: 'A student watches bubbles rise through water in the drainage unit and asks its function.', ar: 'طالب يراقب فقاعات تصعد عبر ماء في وحدة التصريف ويسأل عن وظيفتها.' },
    optionRationales: [
      { en: 'Nothing is filtered; the water is a seal, not a cleaning device.', ar: 'لا شيء يُرشَّح؛ الماء ختم، لا جهاز تنظيف.' },
      { en: 'Correct — the underwater seal is a one-way valve letting air out but not back in.', ar: 'صحيح — الختم تحت الماء صمام أحادي الاتجاه يترك الهواء يخرج لا يعود.' },
      { en: 'Pressure is judged by the column and swing, but gauging is not its purpose.', ar: 'الضغط يُقدَّر بالعمود والتأرجح، لكن القياس ليس غرضه.' },
      { en: 'Suction, when used, comes from a separate regulated source, not the water.', ar: 'الشفط، عند استخدامه، يأتي من مصدر منظم منفصل، لا من الماء.' },
    ],
  },
  'q-L14-022-03': {
    vignette: { en: 'During a bed move, a drainage unit ends up resting on the mattress beside the patient.', ar: 'أثناء نقل سرير، تنتهي وحدة تصريف مستقرة على المرتبة بجانب المريض.' },
    optionRationales: [
      { en: 'Above the chest, fluid can flow back toward the pleural space instead of draining.', ar: 'فوق الصدر، قد يتدفق السائل عائداً نحو الحيز الجنبي بدل التصريف.' },
      { en: 'Correct — upright and below chest level keeps gravity drainage and the seal protected.', ar: 'صحيح — قائمة وأسفل مستوى الصدر تبقي تصريف الجاذبية والختم محميين.' },
      { en: 'Lying flat spills the seal water and destroys the one-way valve effect.', ar: 'الاستلقاء المسطح يسكب ماء الختم ويدمر تأثير الصمام الأحادي.' },
      { en: 'On the lap it risks tipping, kinking and rising above chest level.', ar: 'على الحضن تخاطر بالانقلاب والانثناء والارتفاع فوق مستوى الصدر.' },
    ],
  },
  'q-L14-022-04': {
    vignette: { en: 'Soon after drain insertion for pneumothorax, the water seal chamber bubbles with each breath.', ar: 'بعد إدخال مصرف لاسترواح صدر بقليل، حجرة الختم المائي تفقع مع كل نفس.' },
    optionRationales: [
      { en: 'A blocked tube stops bubbling and swinging rather than causing bubbles.', ar: 'أنبوب مسدود يوقف الفقاعات والتأرجح بدل التسبب بفقاعات.' },
      { en: 'Correct — early bubbling means air escaping from the pleural space, which is expected.', ar: 'صحيح — فقاعات مبكرة تعني هواء يهرب من الحيز الجنبي، وهو متوقع.' },
      { en: 'Bubbling is air movement, not a sign of infection in the drain.', ar: 'الفقاعات حركة هواء، لا علامة عدوى في المصرف.' },
      { en: 'Full expansion is suggested when bubbling stops and imaging confirms re-expansion.', ar: 'التمدد الكامل يُوحى به حين تتوقف الفقاعات ويؤكد التصوير إعادة التمدد.' },
    ],
  },
  'q-L14-022-05': {
    vignette: { en: 'Fluid in the drain tube rises and falls gently in time with the patient breathing.', ar: 'سائل في أنبوب المصرف يرتفع وينخفض بلطف مع تنفس المريض.' },
    optionRationales: [
      { en: 'Correct — swinging with respiration shows the tube is patent and communicating with the pleural space.', ar: 'صحيح — التأرجح مع التنفس يظهر أن الأنبوب سالك ويتواصل مع الحيز الجنبي.' },
      { en: 'Swinging reflects pressure changes, not infection of the lung tissue.', ar: 'التأرجح يعكس تغيرات ضغط، لا عدوى نسيج الرئة.' },
      { en: 'Suction decisions rest on air leak and expansion, not on normal swinging.', ar: 'قرارات الشفط تعتمد على تسرب الهواء والتمدد، لا على تأرجح طبيعي.' },
      { en: 'Removal needs resolved leak, expansion and senior review, not merely swinging fluid.', ar: 'الإزالة تحتاج زوال التسرب والتمدد ومراجعة أقدم، لا مجرد سائل متأرجح.' },
    ],
  },
  'q-L14-022-06': {
    vignette: { en: 'A bubbling drain annoys a patient who asks for the tube to be clamped shut.', ar: 'مصرف يفقع يزعج مريضاً يطلب إغلاق الأنبوب بمشبك.' },
    optionRationales: [
      { en: 'Observing bubbling is essential, since its pattern reveals the air leak behaviour.', ar: 'ملاحظة الفقاعات أساسية، لأن نمطها يكشف سلوك تسرب الهواء.' },
      { en: 'Correct — clamping a bubbling drain traps air and can rapidly produce tension pneumothorax.', ar: 'صحيح — إغلاق مصرف يفقع يحبس الهواء وقد ينتج استرواح صدر توترياً بسرعة.' },
      { en: 'Careful repositioning to avoid kinks is safe and often helpful.', ar: 'إعادة وضع حذرة لتجنب الانثناء آمنة ومفيدة غالباً.' },
      { en: 'Documenting bubbling, swing and drainage is core nursing care for drains.', ar: 'توثيق الفقاعات والتأرجح والتصريف عناية تمريضية أساسية للمصارف.' },
    ],
  },
  'q-L14-022-07': {
    vignette: { en: 'A chest drain tubing disconnects during transfer and the insertion site is exposed.', ar: 'أنبوب مصرف صدر ينفصل أثناء النقل وموقع الإدخال ينكشف.' },
    optionRationales: [
      { en: 'Blind reinsertion injures lung and vessels and introduces infection; never attempt it.', ar: 'إعادة إدخال عمياء تجرح الرئة والأوعية وتدخل عدوى؛ لا تحاولها أبداً.' },
      { en: 'Correct — cover with an occlusive dressing taped on three sides and call for help at once.', ar: 'صحيح — غطِّ بضمادة سادة ملصقة من ثلاث جهات واطلب المساعدة فوراً.' },
      { en: 'Clamping and waiting traps air while the underlying problem remains untreated.', ar: 'الإغلاق والانتظار يحبسان الهواء بينما المشكلة الأساسية تبقى دون علاج.' },
      { en: 'Leaving it open lets air enter the pleural space with every inspiration.', ar: 'تركه مفتوحاً يترك الهواء يدخل الحيز الجنبي مع كل شهيق.' },
    ],
  },
  'q-L14-022-08': {
    vignette: { en: 'Hours after drain removal, a patient breathlessness grows and breath sounds fade on that side.', ar: 'بعد إزالة مصرف بساعات، ضيق نفس مريض يزداد وأصوات التنفس تخفت في ذلك الجانب.' },
    optionRationales: [
      { en: 'Mild site soreness is expected after removal and settles with simple analgesia.', ar: 'إيلام موقع خفيف متوقع بعد الإزالة ويزول بمسكن بسيط.' },
      { en: 'Correct — increasing breathlessness with reduced breath sounds suggests recurrent pneumothorax needing urgent review.', ar: 'صحيح — ضيق نفس متزايد مع نقص أصوات التنفس يوحي باسترواح متكرر يحتاج مراجعة عاجلة.' },
      { en: 'A clean dry dressing is exactly what a healing removal site should show.', ar: 'ضمادة نظيفة جافة هي بالضبط ما يجب أن يظهره موقع إزالة يشفى.' },
      { en: 'A normal respiratory rate is reassuring and argues against recurrence.', ar: 'معدل تنفس طبيعي مطمئن وينفي التكرار.' },
    ],
  },
  'q-L14-022-09': {
    vignette: { en: 'A patient with a chest drain lies flat and breathes shallowly to avoid site pain.', ar: 'مريض بمصرف صدر يستلقي مسطحاً ويتنفس بسطحية لتجنب ألم الموقع.' },
    optionRationales: [
      { en: 'Flat bed rest reduces ventilation of the affected lung and invites atelectasis.', ar: 'راحة سرير مسطحة تقلل تهوية الرئة المصابة وتدعو لانخماص.' },
      { en: 'Correct — deep breathing and sitting up improve ventilation and help the lung re-expand.', ar: 'صحيح — تنفس عميق وجلوس يحسّنان التهوية ويساعدان الرئة على إعادة التمدد.' },
      { en: 'Night clamping risks tension pneumothorax while the patient is least observed.', ar: 'إغلاق ليلي يخاطر باسترواح توتري بينما المريض أقل ملاحظة.' },
      { en: 'Fluid restriction has no role in helping a lung re-expand.', ar: 'تقييد السوائل لا دور له في مساعدة رئة على إعادة التمدد.' },
    ],
  },
  'q-L14-022-10': {
    vignette: { en: 'A drain keeps filling with fresh blood hour after hour following chest trauma.', ar: 'مصرف يستمر بالامتلاء بدم طازج ساعة بعد ساعة عقب إصابة صدر.' },
    optionRationales: [
      { en: 'A modest first-hour volume is commonly seen and watched rather than escalated alone.', ar: 'حجم ساعة أولى متواضع يُرى عادة ويُراقب بدل التصعيد وحده.' },
      { en: 'Correct — rapid ongoing hourly drainage suggests active bleeding that may need surgical control.', ar: 'صحيح — تصريف ساعي سريع مستمر يوحي بنزيف نشط قد يحتاج سيطرة جراحية.' },
      { en: 'A trickle suggests drainage is settling, not active haemorrhage.', ar: 'تنقيط بطيء يوحي بتصريف يستقر، لا بنزيف نشط.' },
      { en: 'No drainage raises blockage questions, but it is not the bleeding escalation sign.', ar: 'لا تصريف يثير أسئلة انسداد، لكنه ليس علامة تصعيد النزيف.' },
    ],
  },
  'q-L14-022-11': {
    vignette: { en: 'Crackling swelling spreads under the skin around a chest drain insertion site.', ar: 'تورم مفرقع ينتشر تحت الجلد حول موقع إدخال مصرف صدر.' },
    optionRationales: [
      { en: 'Infection causes redness, heat and pain, not crackling air under skin.', ar: 'العدوى تسبب احمراراً وحرارة وألماً، لا هواء مفرقعاً تحت الجلد.' },
      { en: 'Correct — surgical emphysema means air tracking into subcutaneous tissue, often from a leak.', ar: 'صحيح — انتفاخ جراحي يعني هواء يتتبع إلى نسيج تحت الجلد، غالباً من تسرب.' },
      { en: 'Allergy produces itch and rash rather than palpable subcutaneous air.', ar: 'الحساسية تنتج حكة وطفحاً بدل هواء محسوس تحت الجلد.' },
      { en: 'Fluid overload causes dependent oedema and crackles, not crackling skin.', ar: 'فرط السوائل يسبب وذمة معتمدة وخراخر، لا جلداً مفرقعاً.' },
    ],
  },
  'q-L14-022-12': {
    vignette: { en: 'A clamped drain patient becomes acutely breathless with a silent chest on the drained side.', ar: 'مريض مصرف مغلق يصبح ضيق النفس حاداً بصدر صامت في الجانب المصرّف.' },
    optionRationales: [
      { en: 'Continuing transfer delays treatment of a probable tension pneumothorax.', ar: 'مواصلة النقل تؤخر علاج استرواح توتري محتمل.' },
      { en: 'Correct — unclamp the drain immediately and call for urgent help; clamping caused this picture.', ar: 'صحيح — افتح المصرف فوراً واطلب مساعدة عاجلة؛ الإغلاق سبب هذه الصورة.' },
      { en: 'Sedation suppresses breathing drive and masks deterioration without treating cause.', ar: 'التهدئة تكبت دافع التنفس وتحجب التدهور دون علاج السبب.' },
      { en: 'Longer clamping traps more air and deepens the tension physiology.', ar: 'إغلاق أطول يحبس هواء أكثر ويعمّق فسيولوجيا التوتر.' },
    ],
  },
  // quiz-NV-L14-023 — Burns
  'q-L14-023-01': {
    vignette: { en: 'A burn wound looks white and dry, yet the patient reports surprisingly little pain there.', ar: 'جرح حرق يبدو أبيض وجافاً، لكن المريض يبلغ عن ألم قليل بشكل مفاجئ هناك.' },
    optionRationales: [
      { en: 'Redness with intense pain describes a superficial burn with intact nerve endings.', ar: 'احمرار مع ألم شديد يصف حرقاً سطحياً بنهايات عصبية سليمة.' },
      { en: 'Blisters with severe pain indicate partial-thickness injury, not full thickness.', ar: 'بثور مع ألم شديد تشير لإصابة جزئية السماكة، لا كاملة السماكة.' },
      { en: 'Correct — white or charred dry skin that may be painless marks full-thickness destruction of nerves.', ar: 'صحيح — جلد أبيض أو متفحم جاف قد يكون بلا ألم يدل على تدمير كامل السماكة للأعصاب.' },
      { en: 'Superficial peeling is the mildest injury and heals without grafting.', ar: 'تقشر سطحي أخف إصابة ويشفى دون تطعيم.' },
    ],
  },
  'q-L14-023-02': {
    vignette: { en: 'A nurse estimates burn size using the rule of nines for an adult with a burned leg.', ar: 'ممرضة تقدّر حجم حرق بقاعدة التسعات لبالغ بساق محروقة.' },
    optionRationales: [
      { en: 'That figure belongs to one arm in an adult, not to a whole leg.', ar: 'ذلك الرقم يخص ذراعاً واحدة في بالغ، لا ساقاً كاملة.' },
      { en: 'Correct — each adult leg represents about eighteen percent of body surface area.', ar: 'صحيح — كل ساق بالغ تمثل نحو ثمانية عشر بالمئة من مساحة سطح الجسم.' },
      { en: 'This overstates a leg and would inflate calculated fluid needs dangerously.', ar: 'هذا يبالغ في ساق وسيضخم احتياجات السوائل المحسوبة بشكل خطير.' },
      { en: 'That share would be both legs together, not one leg alone.', ar: 'تلك الحصة ستكون الساقين معاً، لا ساقاً واحدة وحدها.' },
    ],
  },
  'q-L14-023-03': {
    vignette: { en: 'Patchy small burns are scattered across a patient back and need a quick size estimate.', ar: 'حروق صغيرة مبقعة متناثرة على ظهر مريض وتحتاج تقدير حجم سريعاً.' },
    optionRationales: [
      { en: 'Depth is judged by appearance, sensation and blanching, never by palm size.', ar: 'العمق يُحكم بالمظهر والإحساس والابيضاض، لا بحجم الكف أبداً.' },
      { en: 'Correct — the patient palm approximates one percent of surface area for small patchy burns.', ar: 'صحيح — كف المريض تقارب واحداً بالمئة من مساحة السطح لحروق صغيرة مبقعة.' },
      { en: 'Fluid needs follow from total area and weight, not from the palm itself.', ar: 'احتياجات السوائل تتبع المساحة الكلية والوزن، لا الكف نفسه.' },
      { en: 'Pain is scored by patient report, unrelated to palm measurement.', ar: 'الألم يُقيَّم ببلاغ المريض، ولا علاقة له بقياس الكف.' },
    ],
  },
  'q-L14-023-04': {
    vignette: { en: 'A house fire survivor has soot at the mouth and a voice turning hoarse by the hour.', ar: 'ناجٍ من حريق منزل لديه سخام عند الفم وصوت يبحّ ساعة بعد ساعة.' },
    optionRationales: [
      { en: 'A forearm burn alone says nothing about airway involvement from smoke.', ar: 'حرق ساعد وحده لا يقول شيئاً عن إصابة مجرى الهواء بالدخان.' },
      { en: 'Correct — soot around the mouth with hoarseness and stridor warns of inhalation injury and airway oedema.', ar: 'صحيح — سخام حول الفم مع بحة وصرير ينذر بإصابة استنشاق ووذمة مجرى هواء.' },
      { en: 'Mild sunburn involves no smoke exposure and no airway risk.', ar: 'حرق شمس خفيف لا يتضمن تعرضاً للدخان ولا خطر مجرى هواء.' },
      { en: 'A dry cough after exercise is a common benign finding, not inhalation injury.', ar: 'سعال جاف بعد تمرين نتيجة حميدة شائعة، لا إصابة استنشاق.' },
    ],
  },
  'q-L14-023-05': {
    vignette: { en: 'A burned patient arrives hours after the fire and fluid calculations are being checked.', ar: 'مريض محروق يصل بعد الحريق بساعات وحسابات السوائل تُراجع.' },
    optionRationales: [
      { en: 'Arrival time ignores fluid already lost since the burn occurred.', ar: 'وقت الوصول يتجاهل سائلاً فُقد أصلاً منذ حدوث الحرق.' },
      { en: 'Correct — capillary leak starts at injury, so resuscitation timing runs from the moment of burning.', ar: 'صحيح — تسرب الشعيرات يبدأ عند الإصابة، لذا توقيت الإنعاش يسري من لحظة الحرق.' },
      { en: 'Dressing changes are wound care events, unrelated to resuscitation timing.', ar: 'تغييرات الضماد أحداث عناية جروح، لا علاقة لها بتوقيت الإنعاش.' },
      { en: 'ICU admission may come late and cannot anchor the fluid schedule.', ar: 'دخول العناية المركزة قد يأتي متأخراً ولا يستطيع تثبيت جدول السوائل.' },
    ],
  },
  'q-L14-023-06': {
    vignette: { en: 'A burn resuscitation chart front-loads fluids during the earliest phase after injury.', ar: 'مخطط إنعاش حروق يقدّم السوائل أثناء المرحلة الأبكر بعد الإصابة.' },
    optionRationales: [
      { en: 'Correct — half the first day volume is given in the first eight hours from injury, when leak is greatest.', ar: 'صحيح — نصف حجم اليوم الأول يُعطى في الساعات الثماني الأولى من الإصابة، حين التسرب أعظم.' },
      { en: 'Spreading evenly under-resuscitates early, when capillary leak peaks.', ar: 'التوزيع المتساوي ينقص الإنعاش مبكراً، حين تسرب الشعيرات يبلغ ذروته.' },
      { en: 'Giving half late misses the leak phase and risks burn shock.', ar: 'إعطاء النصف متأخراً يفوّت مرحلة التسرب ويخاطر بصدمة الحرق.' },
      { en: 'Front-loading everything into two hours risks overload without matching physiology.', ar: 'تقديم كل شيء في ساعتين يخاطر بفرط حمل دون مطابقة الفسيولوجيا.' },
    ],
  },
  'q-L14-023-07': {
    vignette: { en: 'Hourly urine output guides whether burn fluid resuscitation is keeping pace with losses.', ar: 'إخراج بول ساعي يوجه ما إذا كان إنعاش سوائل الحرق يواكب الفقد.' },
    optionRationales: [
      { en: 'That output is far too low and signals inadequate renal perfusion.', ar: 'ذلك الإخراج منخفض جداً ويشير لتروية كلوية غير كافية.' },
      { en: 'Correct — the adult target balances adequate perfusion against harm from over-resuscitation.', ar: 'صحيح — هدف البالغ يوازن تروية كافية ضد ضرر فرط الإنعاش.' },
      { en: 'Chasing a very high output drives excess fluid and oedema complications.', ar: 'مطاردة إخراج عالٍ جداً تدفع سائلاً زائداً ومضاعفات وذمة.' },
      { en: 'Without a target, resuscitation becomes guesswork in either direction.', ar: 'دون هدف، يصبح الإنعاش تخميناً في أي اتجاه.' },
    ],
  },
  'q-L14-023-08': {
    vignette: { en: 'A kitchen scald has just happened and a bystander reaches for ice and butter.', ar: 'سمط مطبخ حدث للتو ومارّ يمد يده للثلج والزبدة.' },
    optionRationales: [
      { en: 'Ice causes vasoconstriction and further tissue injury on burned skin.', ar: 'الثلج يسبب تضيق أوعية وإصابة نسيج إضافية على جلد محروق.' },
      { en: 'Correct — cool running water for a sustained period limits depth progression safely.', ar: 'صحيح — ماء جارٍ بارد لفترة مستمرة يحد تقدم العمق بأمان.' },
      { en: 'Butter or oil traps heat and contaminates the wound before assessment.', ar: 'الزبدة أو الزيت يحبس الحرارة ويلوث الجرح قبل التقييم.' },
      { en: 'Popping blisters removes a natural barrier and invites infection.', ar: 'فقء البثور يزيل حاجزاً طبيعياً ويدعو للعدوى.' },
    ],
  },
  'q-L14-023-09': {
    vignette: { en: 'A burn encircles the chest and breathing grows harder as swelling increases.', ar: 'حرق يطوّق الصدر والتنفس يصعب مع ازدياد التورم.' },
    optionRationales: [
      { en: 'A small superficial forearm burn is usually managed locally with dressings.', ar: 'حرق ساعد سطحي صغير يُدار عادة محلياً بضمادات.' },
      { en: 'Correct — a circumferential chest burn restricts expansion and may need specialist care and escharotomy.', ar: 'صحيح — حرق صدر مطوّق يقيد التمدد وقد يحتاج رعاية تخصصية وبضع خشارة.' },
      { en: 'Sunburn, however sore, does not need a specialist burns centre.', ar: 'حرق الشمس، مهما آلم، لا يحتاج مركز حروق تخصصياً.' },
      { en: 'A minor adult hand scald is assessed locally unless deeper features emerge.', ar: 'سمط يد بالغ بسيط يُقيَّم محلياً ما لم تظهر سمات أعمق.' },
    ],
  },
  'q-L14-023-10': {
    vignette: { en: 'A major burn patient shivers in a cool room while dressings are being changed.', ar: 'مريض حرق كبير يرتجف في غرفة باردة أثناء تغيير الضمادات.' },
    optionRationales: [
      { en: 'Comfort matters, but warmth protects clotting and perfusion, not pain alone.', ar: 'الراحة مهمة، لكن الدفء يحمي التخثر والتروية، لا الألم وحده.' },
      { en: 'Correct — heat loss is great after burns and hypothermia worsens coagulopathy and shock.', ar: 'صحيح — فقد الحرارة كبير بعد الحروق وانخفاض الحرارة يزيد اعتلال التخثر والصدمة.' },
      { en: 'Healing speed is not the immediate reason for active warming.', ar: 'سرعة الشفاء ليست السبب الفوري للتدفئة النشطة.' },
      { en: 'Blisters form from burn depth, not from patient temperature.', ar: 'البثور تتكون من عمق الحرق، لا من حرارة المريض.' },
    ],
  },
  'q-L14-023-11': {
    vignette: { en: 'A confused fire survivor shows a reassuring saturation reading on the pulse oximeter.', ar: 'ناجي حريق مرتبك يظهر قراءة تشبع مطمئنة على مقياس التأكسج النبضي.' },
    optionRationales: [
      { en: 'Standard oximetry cannot distinguish carboxyhaemoglobin, so the reading misleads.', ar: 'قياس التأكسج المعتاد لا يميز كربوكسي الهيموغلوبين، لذا القراءة تضلل.' },
      { en: 'Correct — suspect carbon monoxide poisoning and give high-flow oxygen despite the normal reading.', ar: 'صحيح — اشتبه بتسمم أول أكسيد الكربون وأعطِ أكسجيناً عالي التدفق رغم القراءة الطبيعية.' },
      { en: 'Sedation masks confusion assessment and depresses breathing in a poisoned patient.', ar: 'التهدئة تحجب تقييم الارتباك وتكبت التنفس لدى مريض مسموم.' },
      { en: 'Withholding oxygen prolongs carbon monoxide binding and tissue hypoxia.', ar: 'حجب الأكسجين يطيل ارتباط أول أكسيد الكربون ونقص أكسجة الأنسجة.' },
    ],
  },
  'q-L14-023-12': {
    vignette: { en: 'Burn fluids run generously and limbs swell tightly while breathing becomes laboured.', ar: 'سوائل حرق تسري بسخاء وأطراف تتورم بشدة بينما التنفس يصبح مجهداً.' },
    optionRationales: [
      { en: 'Dehydration is the risk of too little fluid, the opposite problem here.', ar: 'الجفاف خطر سائل قليل جداً، وهو عكس المشكلة هنا.' },
      { en: 'Correct — excess fluid leaks into tissues, causing oedema, compartment syndrome and respiratory failure.', ar: 'صحيح — سائل زائد يتسرب للأنسجة، مسبباً وذمة ومتلازمة حيز وفشل تنفس.' },
      { en: 'Urine output may rise, but tissue oedema harm accompanies that apparent gain.', ar: 'إخراج البول قد يرتفع، لكن ضرر وذمة الأنسجة يرافق ذلك المكسب الظاهر.' },
      { en: 'Over-resuscitation impairs wound perfusion through oedema rather than speeding healing.', ar: 'فرط الإنعاش يضعف تروية الجرح عبر الوذمة بدل تسريع الشفاء.' },
    ],
  },
  // quiz-NV-L14-024 — Poisoning and Overdose
  'q-L14-024-01': {
    vignette: { en: 'An unconscious patient arrives after an unknown ingestion and the team gathers around.', ar: 'مريض فاقد الوعي يصل بعد ابتلاع مجهول والفريق يتجمع حوله.' },
    optionRationales: [
      { en: 'Identifying the poison matters, but a blocked airway kills before any name helps.', ar: 'تحديد السم مهم، لكن مجرى هواء مسدوداً يقتل قبل أن يفيد أي اسم.' },
      { en: 'Correct — airway, breathing and circulation with glucose and temperature come before identification.', ar: 'صحيح — مجرى الهواء والتنفس والدورة مع الغلوكوز والحرارة تأتي قبل التحديد.' },
      { en: 'Charcoal in an unprotected airway risks aspiration and is never the first step.', ar: 'فحم في مجرى هواء غير محمي يخاطر بالاستنشاق وليس الخطوة الأولى أبداً.' },
      { en: 'Toxicology screens rarely change immediate resuscitation and must not delay it.', ar: 'فحوص السموم نادراً ما تغير الإنعاش الفوري ويجب ألا تؤخره.' },
    ],
  },
  'q-L14-024-02': {
    vignette: { en: 'A drowsy patient breathes slowly with pinpoint pupils after being found with drug paraphernalia.', ar: 'مريض نعسان يتنفس ببطء بحدقتين دبوسيتين بعد العثور عليه مع أدوات مخدرات.' },
    optionRationales: [
      { en: 'Anticholinergic toxicity dilates pupils and dries skin, the opposite picture.', ar: 'سمية مضادات الكولين توسع الحدقتين وتجفف الجلد، وهي عكس الصورة.' },
      { en: 'Correct — pinpoint pupils, respiratory depression and reduced consciousness form the opioid toxidrome.', ar: 'صحيح — حدقتان دبوسيتان وكبت تنفس ونقص وعي تشكل متلازمة سمية الأفيون.' },
      { en: 'Sympathomimetic toxicity causes agitation, sweating and dilated pupils instead.', ar: 'سمية المحاكيات الودية تسبب هياجاً وتعرقاً وحدقتين متسعتين بدلاً من ذلك.' },
      { en: 'Alcohol withdrawal produces tremor, agitation and tachycardia, not this triad.', ar: 'انسحاب الكحول ينتج رعاشاً وهياجاً وتسارع نبض، لا هذا الثلاثي.' },
    ],
  },
  'q-L14-024-03': {
    vignette: { en: 'An agitated patient has dry hot flushed skin, wide pupils and a racing pulse.', ar: 'مريض هائج لديه جلد جاف حار محمر وحدقتان واسعتان ونبض متسارع.' },
    optionRationales: [
      { en: 'Cholinergic toxicity makes secretions pour and pupils shrink, opposite findings.', ar: 'سمية الكولين تجعل الإفرازات تنهمر والحدقتين تنكمشان، وهي نتائج معاكسة.' },
      { en: 'Correct — dry hot skin, dilated pupils and agitation define anticholinergic toxicity.', ar: 'صحيح — جلد جاف حار وحدقتان متسعتان وهياج تعرّف سمية مضادات الكولين.' },
      { en: 'Opioid toxicity slows breathing and constricts pupils rather than agitating.', ar: 'سمية الأفيون تبطئ التنفس وتقبض الحدقتين بدل الهياج.' },
      { en: 'Sedative toxicity depresses consciousness and breathing without dry flushed skin.', ar: 'سمية المهدئات تكبت الوعي والتنفس دون جلد جاف محمر.' },
    ],
  },
  'q-L14-024-04': {
    vignette: { en: 'A patient swallowed a corrosive cleaner and charcoal is suggested by a junior colleague.', ar: 'مريض ابتلع منظفاً أكّالاً ويُقترح الفحم من زميل مبتدئ.' },
    optionRationales: [
      { en: 'Charcoal may be considered early in paracetamol overdose with a protected airway.', ar: 'الفحم قد يُنظر فيه مبكراً في جرعة باراسيتامول زائدة بمجرى هواء محمي.' },
      { en: 'Correct — charcoal does not bind corrosives and obscures endoscopy, adding risk without benefit.', ar: 'صحيح — الفحم لا يرتبط بالأكّالات ويحجب التنظير، مضيفاً خطراً دون فائدة.' },
      { en: 'Aspirin overdose is a setting where charcoal may help if given safely and early.', ar: 'جرعة الأسبرين الزائدة سياق قد يساعد فيه الفحم إن أُعطي بأمان ومبكراً.' },
      { en: 'Carbamazepine overdose is another possible charcoal indication with airway protection.', ar: 'جرعة الكاربامازيبين الزائدة داعٍ محتمل آخر للفحم مع حماية مجرى الهواء.' },
    ],
  },
  'q-L14-024-05': {
    vignette: { en: 'A family member asks whether making an overdose patient vomit at home would help.', ar: 'فرد عائلة يسأل ما إذا كان جعل مريض جرعة زائدة يتقيأ في المنزل سيساعد.' },
    optionRationales: [
      { en: 'Routine induced vomiting harms more patients than it could ever help.', ar: 'قيء مستحث روتيني يضر مرضى أكثر مما قد يساعد أبداً.' },
      { en: 'Correct — induced vomiting risks aspiration and oesophageal injury, especially with corrosives and hydrocarbons.', ar: 'صحيح — القيء المستحث يخاطر بالاستنشاق وإصابة المريء، خاصة مع الأكّالات والهيدروكربونات.' },
      { en: 'Corrosives burn again on the way up, making vomiting especially dangerous.', ar: 'الأكّالات تحرق مجدداً في طريق الصعود، جاعلة القيء خطيراً بشكل خاص.' },
      { en: 'First-line care is resuscitation and poison centre advice, not emesis.', ar: 'الرعاية الأولى إنعاش ونصيحة مركز سموم، لا قيء.' },
    ],
  },
  'q-L14-024-06': {
    vignette: { en: 'A patient wakes after naloxone, then drifts back into slow shallow breathing an hour later.', ar: 'مريض يستيقظ بعد النالوكسون، ثم يعود لتنفس بطيء سطحي بعد ساعة.' },
    optionRationales: [
      { en: 'Absorption is not the issue; the antagonist simply wears off first.', ar: 'الامتصاص ليس المشكلة؛ المضاد ببساطة يزول أولاً.' },
      { en: 'Correct — naloxone duration is shorter than many opioids, so respiratory depression can return.', ar: 'صحيح — مدة النالوكسون أقصر من أفيونات كثيرة، لذا كبت التنفس قد يعود.' },
      { en: 'Tolerance explains dose needs in chronic use, not recurrence after reversal.', ar: 'التحمل يفسر احتياجات الجرعة في الاستخدام المزمن، لا التكرار بعد العكس.' },
      { en: 'Oxygen supports the patient and does not inactivate naloxone.', ar: 'الأكسجين يدعم المريض ولا يعطل النالوكسون.' },
    ],
  },
  'q-L14-024-07': {
    vignette: { en: 'A timed paracetamol level comes back high and the antidote chart is opened.', ar: 'مستوى باراسيتامول موقوت يعود مرتفعاً ومخطط الترياق يُفتح.' },
    optionRationales: [
      { en: 'Naloxone reverses opioids and has no effect on paracetamol liver injury.', ar: 'النالوكسون يعكس الأفيونات ولا تأثير له على إصابة كبد الباراسيتامول.' },
      { en: 'Correct — N-acetylcysteine replenishes glutathione and protects the liver, best started early.', ar: 'صحيح — إن أسيتيل سيستئين يجدد الغلوتاثيون ويحمي الكبد، والأفضل بدؤه مبكراً.' },
      { en: 'Flumazenil reverses benzodiazepines and carries seizure risks of its own.', ar: 'الفلومازينيل يعكس البنزوديازيبينات ويحمل مخاطر نوبات خاصة به.' },
      { en: 'Atropine treats cholinergic and bradycardic problems, not paracetamol toxicity.', ar: 'الأتروبين يعالج مشاكل كولينية وبطء نبض، لا سمية الباراسيتامول.' },
    ],
  },
  'q-L14-024-08': {
    vignette: { en: 'Gastric lavage is proposed for a patient who drank a corrosive substance.', ar: 'غسيل معدة يُقترح لمريض شرب مادة أكّالة.' },
    optionRationales: [
      { en: 'Even there lavage is rarely used now, but corrosives are the absolute contraindication.', ar: 'حتى هناك الغسيل نادر الاستخدام الآن، لكن الأكّالات هي المانع المطلق.' },
      { en: 'Correct — lavage after corrosives risks perforating an already injured oesophagus or stomach.', ar: 'صحيح — الغسيل بعد الأكّالات يخاطر بثقب مريء أو معدة مصابين أصلاً.' },
      { en: 'Iron overdose management follows poison centre advice; it is not this absolute ban.', ar: 'إدارة جرعة الحديد الزائدة تتبع نصيحة مركز السموم؛ وليست هذا الحظر المطلق.' },
      { en: 'Large aspirin overdose needs specialist advice, distinct from the corrosive rule.', ar: 'جرعة أسبرين زائدة كبيرة تحتاج نصيحة تخصصية، متميزة عن قاعدة الأكّالات.' },
    ],
  },
  'q-L14-024-09': {
    vignette: { en: 'A medically stable patient after intentional overdose asks to go home the same evening.', ar: 'مريض مستقر طبياً بعد جرعة زائدة مقصودة يطلب الذهاب للمنزل في المساء نفسه.' },
    optionRationales: [
      { en: 'Knowing the poison does not assess the risk of a repeat attempt.', ar: 'معرفة السم لا تقيّم خطر محاولة متكررة.' },
      { en: 'Correct — a mental health risk assessment and follow-up plan must precede discharge.', ar: 'صحيح — تقييم مخاطر صحة نفسية وخطة متابعة يجب أن يسبقا الخروج.' },
      { en: 'Family involvement helps, but alone it replaces no formal risk assessment.', ar: 'إشراك العائلة يساعد، لكنه وحده لا يحل محل تقييم مخاطر رسمي.' },
      { en: 'A disclaimer protects nobody and leaves repetition risk unaddressed.', ar: 'إخلاء مسؤولية لا يحمي أحداً ويترك خطر التكرار دون معالجة.' },
    ],
  },
  'q-L14-024-10': {
    vignette: { en: 'After naloxone, a patient is awake and the nurse plans the observation chart frequency.', ar: 'بعد النالوكسون، مريض مستيقظ والممرضة تخطط تكرار مخطط الملاحظة.' },
    optionRationales: [
      { en: 'Glucose matters in overdose generally, but recurrence of respiratory depression is key here.', ar: 'الغلوكوز مهم في الجرعة الزائدة عموماً، لكن تكرار كبت التنفس هو الأساس هنا.' },
      { en: 'Correct — respiratory rate and conscious level watch for recurrence as naloxone wears off.', ar: 'صحيح — معدل التنفس ومستوى الوعي يراقبان التكرار مع زوال النالوكسون.' },
      { en: 'Urine output does not warn of returning opioid respiratory depression.', ar: 'إخراج البول لا ينذر بعودة كبت تنفس الأفيون.' },
      { en: 'Body weight informs dosing calculations, not post-naloxone safety monitoring.', ar: 'وزن الجسم يفيد حسابات الجرعات، لا مراقبة سلامة ما بعد النالوكسون.' },
    ],
  },
  'q-L14-024-11': {
    vignette: { en: 'A chemical splash victim arrives clutching a burning eye that is streaming with tears.', ar: 'ضحية رذاذ كيميائي تصل ممسكة بعين محترقة تفيض بالدموع.' },
    optionRationales: [
      { en: 'Testing acuity first lets the chemical keep burning the cornea meanwhile.', ar: 'اختبار الحدة أولاً يترك الكيميائي يواصل حرق القرنية في الأثناء.' },
      { en: 'Correct — copious irrigation immediately stops ongoing chemical injury; assessment follows.', ar: 'صحيح — ري غزير فوراً يوقف إصابة كيميائية مستمرة؛ والتقييم يتبع.' },
      { en: 'A patch traps chemical against the eye and worsens the burn.', ar: 'رقعة تحبس الكيميائي ضد العين وتزيد الحرق سوءاً.' },
      { en: 'Analgesia can follow irrigation; pain relief never precedes removing the chemical.', ar: 'المسكن قد يتبع الري؛ وتخفيف الألم لا يسبق إزالة الكيميائي أبداً.' },
    ],
  },
  'q-L14-024-12': {
    vignette: { en: 'A nurse phones the poison information service about a child who swallowed tablets.', ar: 'ممرضة تتصل بخدمة معلومات السموم عن طفل ابتلع أقراصاً.' },
    optionRationales: [
      { en: 'An address helps logistics but tells the service nothing about toxicity risk.', ar: 'عنوان يساعد اللوجستيات لكنه لا يقول للخدمة شيئاً عن خطر السمية.' },
      { en: 'Correct — substance, amount, time and weight with symptoms determine risk and specific advice.', ar: 'صحيح — المادة والكمية والوقت والوزن مع الأعراض تحدد الخطر والنصيحة المحددة.' },
      { en: 'Insurance details have no bearing on toxicological risk assessment.', ar: 'تفاصيل التأمين لا تأثير لها على تقييم مخاطر السموم.' },
      { en: 'Family history rarely changes acute poisoning management decisions.', ar: 'تاريخ العائلة نادراً ما يغير قرارات إدارة التسمم الحاد.' },
    ],
  },
};
