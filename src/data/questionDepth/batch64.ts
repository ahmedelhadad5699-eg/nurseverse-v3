/**
 * Phase 64 question depth, batch 64 — quiz-NV-L01-002 (Florence
 * Nightingale), quiz-NV-L01-003 (ICN Definition of Nursing),
 * quiz-NV-L01-004 (Professional Nursing Roles), quiz-NV-L01-005 (Scope
 * of Practice), quiz-NV-L07-001 (Macronutrients: Carbohydrates,
 * Proteins and Fats in Health) and quiz-NV-L07-002 (Micronutrients:
 * Vitamins and Minerals for Nursing Practice).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH64_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L01-002 — Florence Nightingale
  'q-002-01': {
    vignette: { en: 'Soldiers crowd into filthy wards far from the battlefield.', ar: 'جنود يزدحمون في أجنحة قذرة بعيداً عن ساحة معركة.' },
    optionRationales: [
      { en: 'Wounds killed fewer men than ward infections did there.', ar: 'جروح قتلت رجالاً أقل مما فعلته عدوى أجنحة هناك.' },
      { en: 'Correct — typhus, cholera and dysentery caused most soldier deaths.', ar: 'صحيح — تيفوس وكوليرا ودوسنتاريا سببت معظم وفيات جنود.' },
      { en: 'Surgeon shortage was not the main mortality driver found.', ar: 'نقص جراحين لم يكن محرك وفيات رئيسي وُجد.' },
      { en: 'Cold worsened conditions, but infection drove the death toll.', ar: 'برد فاقم ظروفاً، لكن عدوى قادت حصيلة موت.' },
    ],
  },
  'q-002-02': {
    vignette: { en: 'Nightingale reorganises a chaotic military hospital ward by ward.', ar: 'نايتنجيل تعيد تنظيم مستشفى عسكري فوضوي جناحاً بعد جناح.' },
    optionRationales: [
      { en: 'Surgery and anaesthesia belonged to medical officers, not her reforms.', ar: 'جراحة وتخدير خصا ضباطاً طبيين، لا إصلاحاتها.' },
      { en: 'Correct — cleaning, ventilation, laundry, nutrition and disciplined rounds transformed wards.', ar: 'صحيح — تنظيف وتهوية وغسيل وتغذية وجولات منضبطة حولت أجنحة.' },
      { en: 'Medicine manufacturing played no part in her hospital reforms.', ar: 'تصنيع دواء لم يلعب دوراً في إصلاحات مستشفاها.' },
      { en: 'Ambulance driving was never her organised reform focus.', ar: 'قيادة إسعاف لم تكن تركيز إصلاحها المنظم أبداً.' },
    ],
  },
  'q-002-03': {
    vignette: { en: 'A rose-shaped chart confronts politicians with preventable death data.', ar: 'مخطط على شكل وردة يواجه سياسيين ببيانات موت قابل لمنع.' },
    optionRationales: [
      { en: 'Decoration was never purpose of her mortality diagrams.', ar: 'زخرفة لم تكن غرض مخططات وفياتها أبداً.' },
      { en: 'Correct — visualised mortality forced government reform officials could not ignore.', ar: 'صحيح — وفيات مصورة أجبرت إصلاح حكومة لم يستطع مسؤولون تجاهله.' },
      { en: 'Ward mapping was not what polar diagrams displayed.', ar: 'رسم أجنحة لم يكن ما عرضته مخططات قطبية.' },
      { en: 'Working hours tracking misses her cause-of-death visualisation entirely.', ar: 'تتبع ساعات عمل يفوت تصويرها سبب موت كلياً.' },
    ],
  },
  'q-002-04': {
    vignette: { en: 'Fresh air and quiet surround a recovering patient bedside.', ar: 'هواء نقي وهدوء يحيطان بسرير مريضة تتعافى.' },
    optionRationales: [
      { en: 'Medicine-based cure describes medical treatment, not her nursing model.', ar: 'شفاء قائم على دواء يصف علاجاً طبياً، لا نموذج تمريضها.' },
      { en: 'Correct — arrange conditions so nature can act toward healing.', ar: 'صحيح — رتب ظروفاً لتعمل طبيعة نحو شفاء.' },
      { en: 'Diagnostic testing belongs to later medical technology developments.', ar: 'فحص تشخيصي ينتمي لتطورات تقنية طبية لاحقة.' },
      { en: 'Visitor limits are minor beside air, water and cleanliness.', ar: 'حدود زوار بسيطة بجانب هواء وماء ونظافة.' },
    ],
  },
  'q-002-05': {
    vignette: { en: 'Ward hygiene audits check ventilation and cleaning standards monthly.', ar: 'تدقيقات نظافة جناح تفحص معايير تهوية وتنظيف شهرياً.' },
    optionRationales: [
      { en: 'Correct — infection control and hygiene descend directly from environmental model.', ar: 'صحيح — مكافحة عدوى ونظافة تنحدران مباشرة من نموذج بيئي.' },
      { en: 'Billing systems have no lineage from environmental nursing theory.', ar: 'أنظمة فوترة لا نسب لها من نظرية تمريض بيئي.' },
      { en: 'Medical imaging developed through physics, not ward environment.', ar: 'تصوير طبي تطور عبر فيزياء، لا بيئة جناح.' },
      { en: 'Pharmacy stock control is logistics unrelated to her model.', ar: 'ضبط مخزون صيدلية لوجستيات لا علاقة لها بنموذجها.' },
    ],
  },
  'q-002-06': {
    vignette: { en: 'Probationer nurses attend lectures between supervised ward practice shifts.', ar: 'ممرضات تحت تدريب يحضرن محاضرات بين ورديات ممارسة جناح مشرفاً عليها.' },
    optionRationales: [
      { en: 'Her school replaced informal religious apprenticeship patterns deliberately.', ar: 'مدرستها استبدلت أنماط تلمذة دينية غير رسمية عمداً.' },
      { en: 'Correct — formal admission, supervised practice, lectures and examinations persist today.', ar: 'صحيح — قبول رسمي وممارسة مشرفاً عليها ومحاضرات وامتحانات تستمر اليوم.' },
      { en: 'Unassessed self-study contradicts her structured training school design.', ar: 'دراسة ذاتية دون تقييم تناقض تصميم مدرسة تدريبها المنظم.' },
      { en: 'She trained nurses as professionals, not physician assistants.', ar: 'دربت ممرضات كمهنيات، لا مساعدات أطباء.' },
    ],
  },
  'q-002-07': {
    vignette: { en: 'Hands are cleaned before every single patient contact made.', ar: 'أيدٍ تُنظف قبل كل اتصال مريضة واحد يُجرى.' },
    optionRationales: [
      { en: 'Correct — hand hygiene lives her infection-prevention legacy daily.', ar: 'صحيح — نظافة يد تعيش إرث منع عدوى لديها يومياً.' },
      { en: 'Marketing never created infection prevention practice standards.', ar: 'تسويق لم يخلق معايير ممارسة منع عدوى أبداً.' },
      { en: 'Evidence, not personal habit, grounds hand hygiene practice.', ar: 'دليل، لا عادة شخصية، يؤسس ممارسة نظافة يد.' },
      { en: 'Insurance requirements followed safety evidence, not invented it.', ar: 'متطلبات تأمين تبعت دليل سلامة، لم تخترعه.' },
    ],
  },
  'q-002-08': {
    vignette: { en: 'Victorian society dismisses nursing as unskilled domestic service work.', ar: 'مجتمع فيكتوري يرفض تمريضاً كعمل خدمة منزلية غير ماهر.' },
    optionRationales: [
      { en: 'She fought precisely against that unskilled domestic label.', ar: 'حاربت بالضبط ضد وصف منزلي غير ماهر ذلك.' },
      { en: 'Correct — skilled profession requiring educated practitioners was her insistence.', ar: 'صحيح — مهنة ماهرة تتطلب ممارسات متعلمات كان إصرارها.' },
      { en: 'Nursing stood independently, not as failed-doctor branch work.', ar: 'تمريض وقف مستقلاً، لا عمل فرع أطباء فاشلين.' },
      { en: 'Her schools made nursing permanent peacetime professional work.', ar: 'مدارسها جعلت تمريضاً عملاً مهنياً دائماً وقت سلم.' },
    ],
  },
  'q-002-09': {
    vignette: { en: 'A lamp moves slowly between beds through the night.', ar: 'مصباح يتحرك ببطء بين أسرّة عبر ليل.' },
    optionRationales: [
      { en: 'Correct — nightly rounds symbolise vigilance watching over patients continuously.', ar: 'صحيح — جولات ليلية ترمز ليقظة تراقب مرضى باستمرار.' },
      { en: 'Electricity saving trivialises emblem of watchful nursing presence.', ar: 'توفير كهرباء يبسط شعار حضور تمريض يقظ.' },
      { en: 'Daytime work continued; lamp rounds added night vigilance.', ar: 'عمل نهاري استمر؛ جولات مصباح أضافت يقظة ليلية.' },
      { en: 'Military discipline misses compassionate watchfulness symbol represents.', ar: 'انضباط عسكري يفوت يقظة رحيمة يمثلها رمز.' },
    ],
  },
  'q-002-10': {
    vignette: { en: 'A quality dashboard displays infection trends for ward managers.', ar: 'لوحة جودة تعرض اتجاهات عدوى لمديرات أجنحة.' },
    optionRationales: [
      { en: 'Ward maps organised space, not outcome improvement data.', ar: 'خرائط أجنحة نظمت مساحة، لا بيانات تحسين نتائج.' },
      { en: 'Correct — statistical mortality charts measured outcomes to drive change.', ar: 'صحيح — مخططات وفيات إحصائية قاست نتائج لقيادة تغيير.' },
      { en: 'Personal letters persuaded individuals, not systematic quality measurement.', ar: 'خطابات شخصية أقنعت أفراداً، لا قياس جودة منظماً.' },
      { en: 'Lamp symbolises vigilance, not data-driven improvement logic.', ar: 'مصباح يرمز ليقظة، لا منطق تحسين قائم على بيانات.' },
    ],
  },
  'q-002-11': {
    vignette: { en: 'Her environmental model lists air, water, light and quiet.', ar: 'نموذجها البيئي يدرج هواء وماء وضوء وهدوء.' },
    optionRationales: [
      { en: 'Fresh air and ventilation sit centrally in her model.', ar: 'هواء نقي وتهوية يجلسان مركزياً في نموذجها.' },
      { en: 'Pure water and cleanliness were core environmental elements.', ar: 'ماء نقي ونظافة كانا عنصرين بيئيين أساسيين.' },
      { en: 'Correct — antibiotic therapy arrived decades after her model.', ar: 'صحيح — علاج مضاد حيوي وصل عقوداً بعد نموذجها.' },
      { en: 'Quiet and nutrition both belonged to her environmental conditions.', ar: 'هدوء وتغذية انتميا لظروفها البيئية.' },
    ],
  },
  'q-002-12': {
    vignette: { en: 'Infections rise on a unit and leaders plan response.', ar: 'عدوى ترتفع في وحدة وقادة يخططون استجابة.' },
    optionRationales: [
      { en: 'Blame without measurement hides environmental causes driving infections.', ar: 'لوم دون قياس يخفي أسباباً بيئية تقود عدوى.' },
      { en: 'Correct — measure rates and conditions first, then act on data.', ar: 'صحيح — قس معدلات وظروفاً أولاً ثم تصرف بناء على بيانات.' },
      { en: 'Immediate closure skips diagnosing causes measurement would reveal.', ar: 'إغلاق فوري يتخطى تشخيص أسباب سيكشفها قياس.' },
      { en: 'Waiting months lets preventable infections keep harming patients.', ar: 'انتظار أشهر يتيح عدوى قابلة لمنع تواصل إيذاء مرضى.' },
    ],
  },
  // quiz-NV-L01-003 — ICN Definition of Nursing
  'q-003-01': {
    vignette: { en: 'Healthy schoolchildren receive nursing care at a community clinic.', ar: 'أطفال مدارس أصحاء يتلقون رعاية تمريض في عيادة مجتمع.' },
    optionRationales: [
      { en: 'Illness-only wording would exclude prevention and health promotion.', ar: 'صياغة مرض فقط ستستبعد منعاً وتعزيز صحة.' },
      { en: 'Correct — sick or well anchors prevention inside nursing definition.', ar: 'صحيح — مريض أو سليم يرسو منعاً داخل تعريف تمريض.' },
      { en: 'Children and older adults both fall within definition.', ar: 'أطفال ومسنون يقعون داخل تعريف.' },
      { en: 'Homes, schools and communities host nursing خارج hospitals.', ar: 'بيوت ومدارس ومجتمعات تستضيف تمريضاً خارج مستشفيات.' },
    ],
  },
  'q-003-02': {
    vignette: { en: 'A nurse independently reprioritises care after assessing deterioration signs.', ar: 'ممرضة تعيد ترتيب رعاية مستقلاً بعد تقييم علامات تدهور.' },
    optionRationales: [
      { en: 'Autonomy coexists with teamwork; isolation is not required.', ar: 'استقلالية تتعايش مع عمل فريق؛ عزلة غير مطلوبة.' },
      { en: 'Correct — independent judgement within nursing scope defines professional autonomy.', ar: 'صحيح — حكم مستقل داخل نطاق تمريض يعرّف استقلالية مهنية.' },
      { en: 'Prescribing authority depends on role and law, not autonomy alone.', ar: 'صلاحية وصف تعتمد دوراً وقانوناً، لا استقلالية وحدها.' },
      { en: 'Questioning unsafe orders differs from ignoring medical orders.', ar: 'تشكيك أوامر غير آمنة يختلف عن تجاهل أوامر طبية.' },
    ],
  },
  'q-003-03': {
    vignette: { en: 'Vaccines are given to healthy children at school today.', ar: 'لقاحات تُعطى لأطفال أصحاء في مدرسة اليوم.' },
    optionRationales: [
      { en: 'Restoring health treats existing illness, not future risk.', ar: 'استعادة صحة تعالج مرضاً موجوداً، لا خطراً مستقبلياً.' },
      { en: 'No suffering exists yet for alleviation to address.', ar: 'لا معاناة موجودة بعد ليعالجها تخفيف.' },
      { en: 'Correct — immunisation prevents illness before it ever starts.', ar: 'صحيح — تحصين يمنع مرضاً قبل أن يبدأ أبداً.' },
      { en: 'Diagnosing disease is medical scope, not vaccination purpose.', ar: 'تشخيص مرض نطاق طبي، لا غرض تطعيم.' },
    ],
  },
  'q-003-04': {
    vignette: { en: 'A newly diagnosed patient practises insulin injection technique supervised.', ar: 'مريضة مشخّصة حديثاً تتدرب تقنية حقن إنسولين بإشراف.' },
    optionRationales: [
      { en: 'Correct — self-care teaching keeping her healthy is health promotion.', ar: 'صحيح — تعليم رعاية ذاتية يبقيها صحية تعزيز صحة.' },
      { en: 'Diabetes already exists; teaching manages rather than prevents it.', ar: 'سكري موجود أصلاً؛ تعليم يديره بدلاً من منعه.' },
      { en: 'Restoration focus misses empowerment purpose of self-injection teaching.', ar: 'تركيز استعادة يفوت غرض تمكين تعليم حقن ذاتي.' },
      { en: 'Comfort matters, but skill-building defines this teaching role.', ar: 'راحة تهم، لكن بناء مهارة يعرّف دور تعليم هذا.' },
    ],
  },
  'q-003-05': {
    vignette: { en: 'A dying patient is repositioned gently and comforted overnight.', ar: 'مريضة محتضرة يعاد وضعها بلطف وتُراح طوال ليل.' },
    optionRationales: [
      { en: 'Documentation records care without itself relieving her suffering.', ar: 'توثيق يسجل رعاية دون تخفيف معاناتها نفسه.' },
      { en: 'Correct — comfort, dignity and freedom from pain alleviate suffering.', ar: 'صحيح — راحة وكرامة وحرية من ألم تخفف معاناة.' },
      { en: 'Laboratory ordering investigates disease rather than comforting her.', ar: 'طلب مختبر يحقق مرضاً بدلاً من إراحتها.' },
      { en: 'Shift scheduling organises staff, not patient suffering relief.', ar: 'جدولة ورديات تنظم طاقماً، لا تخفيف معاناة مريضة.' },
    ],
  },
  'q-003-06': {
    vignette: { en: 'An allergy band is checked before antibiotic administration begins.', ar: 'سوار حساسية يُفحص قبل بدء إعطاء مضاد حيوي.' },
    optionRationales: [
      { en: 'Correct — allergy checking prevents harm before it can happen.', ar: 'صحيح — فحص حساسية يمنع ضرراً قبل حدوثه.' },
      { en: 'Antibiotic restores health; check itself is preventive layer.', ar: 'مضاد حيوي يستعيد صحة؛ فحص نفسه طبقة وقائية.' },
      { en: 'Bedside safety checking is practice, not research activity.', ar: 'فحص سلامة سريري ممارسة، لا نشاط بحث.' },
      { en: 'Administration organises services, not bedside allergy prevention.', ar: 'إدارة تنظم خدمات، لا منع حساسية سريري.' },
    ],
  },
  'q-003-07': {
    vignette: { en: 'Family, nurse, pharmacist and physician plan discharge together today.', ar: 'عائلة وممرضة وصيدلية وطبيب يخططون خروجاً معاً اليوم.' },
    optionRationales: [
      { en: 'Collaboration extends far خارج nursing colleagues alone here.', ar: 'تعاون يمتد بعيداً خارج زميلات تمريض وحدهن هنا.' },
      { en: 'Correct — patients, families and wider health team collaborate together.', ar: 'صحيح — مرضى وعائلات وفريق صحة أوسع يتعاونون معاً.' },
      { en: 'Management partnership is only one small collaboration slice.', ar: 'شراكة إدارة شريحة تعاون صغيرة واحدة فقط.' },
      { en: 'Definition makes collaboration core, never optional extra behaviour.', ar: 'تعريف يجعل تعاوناً أساسياً، لا سلوكاً إضافياً اختيارياً أبداً.' },
    ],
  },
  'q-003-08': {
    vignette: { en: 'One medication round includes teaching, checking and calming anxiety.', ar: 'جولة دواء واحدة تشمل تعليماً وفحصاً وتهدئة قلق.' },
    optionRationales: [
      { en: 'Correct — restore, promote, prevent and alleviate appear together routinely.', ar: 'صحيح — استعادة وتعزيز ومنع وتخفيف تظهر معاً روتينياً.' },
      { en: 'Teaching and comfort prove rounds exceed technical tasks.', ar: 'تعليم وراحة يثبتان جولات تتجاوز مهام تقنية.' },
      { en: 'Roles overlap within minutes, not one per shift.', ar: 'أدوار تتداخل خلال دقائق، لا واحد لكل وردية.' },
      { en: 'Complementary roles reinforce rather than contradict each other.', ar: 'أدوار متكاملة تعزز بدلاً من تناقض بعضها.' },
    ],
  },
  'q-003-09': {
    vignette: { en: 'Nurses work in schools, homes, clinics and hospital wards.', ar: 'ممرضات يعملن في مدارس وبيوت وعيادات وأجنحة مستشفى.' },
    optionRationales: [
      { en: 'Hospital-only wording excludes community nursing definition explicitly includes.', ar: 'صياغة مستشفى فقط تستبعد تمريض مجتمع يشمله تعريف صراحة.' },
      { en: 'Correct — all ages, families, groups, communities, every setting included.', ar: 'صحيح — كل أعمار وعائلات ومجموعات ومجتمعات وكل بيئة مشمولة.' },
      { en: 'Health promotion continues after cure into wellness maintenance.', ar: 'تعزيز صحة يستمر بعد شفاء إلى حفاظ عافية.' },
      { en: 'Promotion is named core role, never excluded from nursing.', ar: 'تعزيز دور أساسي مسمى، لا مستبعد من تمريض أبداً.' },
    ],
  },
  'q-003-10': {
    vignette: { en: 'Market shoppers get blood pressure screening and referral advice.', ar: 'متسوقو سوق يحصلون فحص ضغط دم ونصيحة إحالة.' },
    optionRationales: [
      { en: 'Correct — screening prevents illness while encouraging healthy follow-up promotion.', ar: 'صحيح — فحص يمنع مرضاً بينما يشجع متابعة صحية تعزيزية.' },
      { en: 'Suffering relief is not screening purpose at market.', ar: 'تخفيف معاناة ليس غرض فحص في سوق.' },
      { en: 'No diagnosed illness is being restored through screening.', ar: 'لا مرض مشخص يُستعاد عبر فحص.' },
      { en: 'Community screening is textbook nursing outside hospital walls.', ar: 'فحص مجتمع تمريض نموذجي خارج جدران مستشفى.' },
    ],
  },
  'q-003-11': {
    vignette: { en: 'Well people attend clinics for prevention and health teaching.', ar: 'أشخاص أصحاء يحضرون عيادات لمنع وتعليم صحة.' },
    optionRationales: [
      { en: 'Union membership has nothing to do with definition wording.', ar: 'عضوية نقابة لا علاقة لها بصياغة تعريف.' },
      { en: 'Correct — prevention and promotion are nursing work, not extras.', ar: 'صحيح — منع وتعزيز عمل تمريض، لا إضافات.' },
      { en: 'Full hospitals do not explain including well people.', ar: 'مستشفيات ممتلئة لا تفسر شمول أصحاء.' },
      { en: 'Wording length is irrelevant beside role scope meaning.', ar: 'طول صياغة لا علاقة له بجانب معنى نطاق دور.' },
    ],
  },
  'q-003-12': {
    vignette: { en: 'Four activities are tested against the ICN role checklist.', ar: 'أربعة أنشطة تُختبر ضد قائمة أدوار مجلس تمريض دولي.' },
    optionRationales: [
      { en: 'Wound-care teaching promotes health and prevents infection complications.', ar: 'تعليم رعاية جرح يعزز صحة ويمنع مضاعفات عدوى.' },
      { en: 'Comforting frightened children clearly alleviates suffering before surgery.', ar: 'إراحة أطفال خائفين تخفف معاناة بوضوح قبل جراحة.' },
      { en: 'Correct — selling souvenirs serves none of four nursing roles.', ar: 'صحيح — بيع تذكارات لا يخدم أياً من أدوار تمريض أربعة.' },
      { en: 'Fall-risk screening prevents injury in older community members.', ar: 'فحص خطر سقوط يمنع إصابة في مسني مجتمع.' },
    ],
  },
  // quiz-NV-L01-004 — Professional Nursing Roles
  'q-004-01': {
    vignette: { en: 'A subtle breathing change is noticed before monitors alarm.', ar: 'تغير تنفس خفيف يُلاحظ قبل إنذار شاشات.' },
    optionRationales: [
      { en: 'Routine completion misses significance she recognised and acted upon.', ar: 'إكمال روتيني يفوت أهمية تعرفت عليها وتصرفت بناء عليها.' },
      { en: 'Correct — recognising what matters and responding is clinical judgement.', ar: 'صحيح — تعرف ما يهم واستجابة حكم سريري.' },
      { en: 'Administrative work organises services, not bedside deterioration recognition.', ar: 'عمل إداري ينظم خدمات، لا تعرف تدهور سريري.' },
      { en: 'Social visiting lacks assessment and timely clinical response.', ar: 'زيارة اجتماعية تفتقر تقييماً واستجابة سريرية في وقتها.' },
    ],
  },
  'q-004-02': {
    vignette: { en: 'Insulin teaching ends and understanding must be confirmed safely.', ar: 'تعليم إنسولين ينتهي وفهم يجب تأكيده بأمان.' },
    optionRationales: [
      { en: 'Polite yes answers routinely hide dangerous misunderstanding underneath.', ar: 'إجابات نعم مهذبة تخفي روتينياً سوء فهم خطيراً تحتها.' },
      { en: 'Correct — demonstration and explanation back verify real understanding directly.', ar: 'صحيح — عرض وشرح راجع يتحققان فهماً حقيقياً مباشرة.' },
      { en: 'Leaflets alone cannot confirm she can inject safely.', ar: 'منشورات وحدها لا تؤكد قدرتها على حقن بأمان.' },
      { en: 'Family understanding cannot substitute for patient own competence.', ar: 'فهم عائلة لا يستبدل كفاءة مريضة نفسها.' },
    ],
  },
  'q-004-03': {
    vignette: { en: 'After full explanation, a competent patient refuses blood transfusion.', ar: 'بعد شرح كامل، مريضة كفؤة ترفض نقل دم.' },
    optionRationales: [
      { en: 'Insistence overrides autonomy advocacy exists to protect daily.', ar: 'إصرار يتجاوز استقلالية وُجدت مناصرة لحمايتها يومياً.' },
      { en: 'Correct — respect informed refusal, support her and notify team.', ar: 'صحيح — احترم رفضاً مستنيراً وادعمها وأبلغ فريقاً.' },
      { en: 'Family cannot overrule competent adult treatment refusal decisions.', ar: 'عائلة لا تستطيع نقض قرارات رفض علاج بالغة كفؤة.' },
      { en: 'Treating during sleep would be unlawful assault, not advocacy.', ar: 'علاج أثناء نوم سيكون اعتداء غير قانوني، لا مناصرة.' },
    ],
  },
  'q-004-04': {
    vignette: { en: 'Several patients need care and the team awaits direction.', ar: 'مرضى عدة يحتاجون رعاية وفريق ينتظر توجيهاً.' },
    optionRationales: [
      { en: 'Correct — prioritising patients and coordinating team is everyday leadership.', ar: 'صحيح — ترتيب أولويات مرضى وتنسيق فريق قيادة يومية.' },
      { en: 'Unquestioning obedience abandons professional judgement leadership requires constantly.', ar: 'طاعة دون سؤال تهجر حكماً مهنياً تتطلبه قيادة باستمرار.' },
      { en: 'Doing everything alone wastes team and delays care.', ar: 'فعل كل شيء وحدها يهدر فريقاً ويؤخر رعاية.' },
      { en: 'Waiting passively leaves deteriorating patients without coordinated response.', ar: 'انتظار سلبي يترك مرضى متدهورين دون استجابة منسقة.' },
    ],
  },
  'q-004-05': {
    vignette: { en: 'A prescribed amount looks far خارج the safe range.', ar: 'كمية موصوفة تبدو بعيدة خارج نطاق آمن.' },
    optionRationales: [
      { en: 'Orders never transfer responsibility for administering unsafe medicines.', ar: 'أوامر لا تنقل مسؤولية إعطاء أدوية غير آمنة أبداً.' },
      { en: 'Correct — hold it and clarify with prescriber before administration.', ar: 'صحيح — احتجزه ووضح مع واصف قبل إعطاء.' },
      { en: 'Independent adjustment exceeds scope and may still harm.', ar: 'تعديل مستقل يتجاوز نطاقاً وقد يضر رغم ذلك.' },
      { en: 'Patient preference cannot validate an unsafe prescribed amount.', ar: 'تفضيل مريضة لا يصدق كمية موصوفة غير آمنة.' },
    ],
  },
  'q-004-06': {
    vignette: { en: 'Medicine giving includes explanation, wishes check and therapy coordination.', ar: 'إعطاء دواء يشمل شرحاً وفحص رغبات وتنسيق علاج.' },
    optionRationales: [
      { en: 'Teaching and coordination exceed clinician role alone here.', ar: 'تعليم وتنسيق يتجاوزان دور سريرية وحده هنا.' },
      { en: 'Correct — clinician, educator, advocate and leader overlap in one act.', ar: 'صحيح — سريرية ومعلمة ومناصرة وقائدة تتداخل في فعل واحد.' },
      { en: 'Administration misses bedside advocacy and clinical administration elements.', ar: 'إدارة تفوت مناصرة سريرية وعناصر إعطاء سريري.' },
      { en: 'Research and technician labels ignore teaching and advocacy.', ar: 'أوصاف بحث وتقنية تتجاهل تعليماً ومناصرة.' },
    ],
  },
  'q-004-07': {
    vignette: { en: 'Teaching materials assume fluent reading in a second language.', ar: 'مواد تعليم تفترض قراءة بطلاقة بلغة ثانية.' },
    optionRationales: [
      { en: 'Nurse convenience cannot define whether patients understand teaching.', ar: 'راحة ممرضة لا تعرّف إن فهم مرضى تعليماً.' },
      { en: 'Correct — culture, language and health literacy shape actual understanding.', ar: 'صحيح — ثقافة ولغة ومحو أمية صحية تشكل فهماً فعلياً.' },
      { en: 'Jargon impresses professionals while confusing patients needing clarity.', ar: 'مصطلحات تبهر مهنيين بينما تشوش مرضى يحتاجون وضوحاً.' },
      { en: 'Fast delivery sacrifices comprehension teaching exists to create.', ar: 'تقديم سريع يضحي بفهم وُجد تعليم لخلقه.' },
    ],
  },
  'q-004-08': {
    vignette: { en: 'Her safety concern is dismissed by the immediate team.', ar: 'قلق سلامتها يرفضه فريق مباشر.' },
    optionRationales: [
      { en: 'Silence leaves the unsafe situation free to harm.', ar: 'صمت يترك موقفاً غير آمن حراً ليؤذي.' },
      { en: 'Correct — escalate through chain of command and document concern.', ar: 'صحيح — صعّد عبر سلسلة قيادة ووثق قلقاً.' },
      { en: 'Social media breaches confidentiality without protecting patient now.', ar: 'وسائل تواصل تخرق سرية دون حماية مريضة الآن.' },
      { en: 'Resigning abandons advocacy patient still needs from her.', ar: 'استقالة تهجر مناصرة ما زالت تحتاجها مريضة منها.' },
    ],
  },
  'q-004-09': {
    vignette: { en: 'Wound edges look redder and warmer than yesterday morning.', ar: 'حواف جرح تبدو أكثر احمراراً ودفئاً من صباح أمس.' },
    optionRationales: [
      { en: 'Correct — assessing infection signs is clinician role clinical judgement.', ar: 'صحيح — تقييم علامات عدوى حكم سريري لدور سريرية.' },
      { en: 'Explaining care to family is educator role work.', ar: 'شرح رعاية لعائلة عمل دور معلمة.' },
      { en: 'Demonstrating dressing change teaches a practical self-care skill.', ar: 'عرض تغيير ضماد يعلم مهارة رعاية ذاتية عملية.' },
      { en: 'Hand hygiene teaching is education, not wound assessment.', ar: 'تعليم نظافة يد تعليم، لا تقييم جرح.' },
    ],
  },
  'q-004-10': {
    vignette: { en: 'A discharged patient manages medicines and warning signs confidently.', ar: 'مريضة خارجة تدير أدوية وعلامات تحذير بثقة.' },
    optionRationales: [
      { en: 'Documentation speed does not keep patients safely home.', ar: 'سرعة توثيق لا تبقي مرضى بأمان في بيت.' },
      { en: 'Correct — self-management control at home prevents avoidable readmissions.', ar: 'صحيح — ضبط إدارة ذاتية في بيت يمنع إعادة دخول قابلة لتجنب.' },
      { en: 'Follow-up remains necessary alongside good patient education.', ar: 'متابعة تبقى لازمة بجانب تعليم مريضة جيد.' },
      { en: 'Workload effects are secondary to patient self-management gains.', ar: 'آثار عبء ثانوية أمام مكاسب إدارة مريضة ذاتية.' },
    ],
  },
  'q-004-11': {
    vignette: { en: 'A new graduate defers all decisions to charge nurses.', ar: 'خريجة جديدة تؤجل كل قرارات لممرضات مسؤولات.' },
    optionRationales: [
      { en: 'Waiting for promotion wastes daily leadership patients need.', ar: 'انتظار ترقية يهدر قيادة يومية يحتاجها مرضى.' },
      { en: 'Correct — prioritising, delegating and coordinating constitute leadership every shift.', ar: 'صحيح — ترتيب أولويات وتفويض وتنسيق يشكلون قيادة كل وردية.' },
      { en: 'Leadership is embedded throughout professional nursing role expectations.', ar: 'قيادة مدمجة عبر توقعات دور تمريض مهني.' },
      { en: 'Bedside nurses coordinate care constantly without manager titles.', ar: 'ممرضات سريريات ينسقن رعاية باستمرار دون ألقاب مديرة.' },
    ],
  },
  'q-004-12': {
    vignette: { en: 'Exam blueprint categories are mapped against nursing role descriptions.', ar: 'فئات مخطط امتحان تُرسم ضد أوصاف أدوار تمريض.' },
    optionRationales: [
      { en: 'Correct — physiological integrity and safe effective care cover clinician role.', ar: 'صحيح — سلامة فسيولوجية ورعاية آمنة فعالة تغطيان دور سريرية.' },
      { en: 'Billing codes belong to administration, not clinical judgement.', ar: 'رموز فوترة تنتمي لإدارة، لا حكم سريري.' },
      { en: 'Hospital architecture never tests bedside clinician competence directly.', ar: 'عمارة مستشفى لا تختبر كفاءة سريرية سريرية مباشرة أبداً.' },
      { en: 'Marketing outreach sits outside clinician role examination content.', ar: 'تواصل تسويقي يجلس خارج محتوى امتحان دور سريرية.' },
    ],
  },
  // quiz-NV-L01-005 — Scope of Practice
  'q-005-01': {
    vignette: { en: 'A colleague urges a task facility policy clearly forbids.', ar: 'زميلة تحث على مهمة تحظرها سياسة منشأة بوضوح.' },
    optionRationales: [
      { en: 'Legal permission is a required filter before performing tasks.', ar: 'إذن قانوني مرشح مطلوب قبل أداء مهام.' },
      { en: 'Facility policy permission is equally required alongside law.', ar: 'إذن سياسة منشأة مطلوب بالمثل بجانب قانون.' },
      { en: 'Personal competence must also be proven before safe performance.', ar: 'كفاءة شخصية يجب إثباتها أيضاً قبل أداء آمن.' },
      { en: 'Correct — colleague approval never overrides policy or law prohibitions.', ar: 'صحيح — موافقة زميلة لا تتجاوز حظر سياسة أو قانون أبداً.' },
    ],
  },
  'q-005-02': {
    vignette: { en: 'Breath sounds worsen and deterioration needs reporting promptly today.', ar: 'أصوات تنفس تسوء وتدهور يحتاج إبلاغاً فورياً اليوم.' },
    optionRationales: [
      { en: 'Medical diagnosis sits outside registered nurse scope boundaries.', ar: 'تشخيص طبي يجلس خارج حدود نطاق ممرضة مسجلة.' },
      { en: 'Correct — assessing breath sounds and reporting deterioration is core practice.', ar: 'صحيح — تقييم أصوات تنفس وإبلاغ تدهور ممارسة أساسية.' },
      { en: 'Antibiotic prescribing requires specific authority خارج general registration.', ar: 'وصف مضاد حيوي يتطلب صلاحية محددة خارج تسجيل عام.' },
      { en: 'Surgery is medical scope, never general nursing practice.', ar: 'جراحة نطاق طبي، لا ممارسة تمريض عامة أبداً.' },
    ],
  },
  'q-005-03': {
    vignette: { en: 'Delegation rights are listed on a ward teaching poster.', ar: 'حقوق تفويض مدرجة على ملصق تعليم جناح.' },
    optionRationales: [
      { en: 'Right task is genuinely one delegation right listed.', ar: 'مهمة صحيحة حق تفويض مدرج فعلاً.' },
      { en: 'Right person is genuinely one delegation right listed.', ar: 'شخص صحيح حق تفويض مدرج فعلاً.' },
      { en: 'Correct — right room is invented; circumstance belongs instead.', ar: 'صحيح — غرفة صحيحة مخترعة؛ ظرف ينتمي بدلاً.' },
      { en: 'Supervision and evaluation complete the recognised delegation rights.', ar: 'إشراف وتقييم يكملان حقوق تفويض معروفة.' },
    ],
  },
  'q-005-04': {
    vignette: { en: 'Severe swallowing difficulty makes mealtimes risky for this patient.', ar: 'صعوبة بلع شديدة تجعل أوقات وجبات خطرة لهذه مريضة.' },
    optionRationales: [
      { en: 'Task preference is irrelevant beside aspiration risk assessment.', ar: 'تفضيل مهمة لا علاقة له بجانب تقييم خطر استنشاق.' },
      { en: 'Correct — unstable circumstance needs nursing assessment during feeding itself.', ar: 'صحيح — ظرف غير مستقر يحتاج تقييم تمريض أثناء إطعام نفسه.' },
      { en: 'Assistants feed stable patients safely under appropriate delegation.', ar: 'مساعدون يطعمون مرضى مستقرين بأمان تحت تفويض مناسب.' },
      { en: 'Delegation limits exist precisely for high-risk judgement tasks.', ar: 'حدود تفويض موجودة بالضبط لمهام حكم عالية خطورة.' },
    ],
  },
  'q-005-05': {
    vignette: { en: 'A delegated task is completed by a nursing assistant.', ar: 'مهمة مفوضة تُكمل بواسطة مساعدة تمريض.' },
    optionRationales: [
      { en: 'Doing transfers, but outcome accountability remains with delegator.', ar: 'فعل ينتقل، لكن مساءلة نتيجة تبقى مع مفوضة.' },
      { en: 'Correct — delegating nurse supervises and owns outcome accountability always.', ar: 'صحيح — ممرضة مفوضة تشرف وتملك مساءلة نتيجة دائماً.' },
      { en: 'Patients never carry professional accountability for delegated care.', ar: 'مرضى لا يحملون مساءلة مهنية عن رعاية مفوضة أبداً.' },
      { en: 'Unowned outcomes are exactly what delegation rules prevent.', ar: 'نتائج بلا مالك هي بالضبط ما تمنعه قواعد تفويض.' },
    ],
  },
  'q-005-06': {
    vignette: { en: 'A student is asked to give intravenous medicine alone.', ar: 'طالبة تُطلب إعطاء دواء وريدي وحدها.' },
    optionRationales: [
      { en: 'Initiative never justifies practising خارج student scope unsupervised.', ar: 'مبادرة لا تبرر ممارسة خارج نطاق طالبة دون إشراف أبداً.' },
      { en: 'Correct — decline politely, explain limit and request supervision instead.', ar: 'صحيح — ارفض بلطف واشرح حداً واطلب إشرافاً بدلاً.' },
      { en: 'Secrecy compounds scope breach with dishonesty toward supervisors.', ar: 'سرية تضاعف خرق نطاق بعدم صدق نحو مشرفين.' },
      { en: 'Another student shares same scope limit and risk.', ar: 'طالبة أخرى تشارك حد نطاق وخطراً نفسيهما.' },
    ],
  },
  'q-005-07': {
    vignette: { en: 'A stable patient needs routine observations recorded this afternoon.', ar: 'مريضة مستقرة تحتاج ملاحظات روتينية مسجلة بعد ظهر اليوم.' },
    optionRationales: [
      { en: 'Initial assessment requires nursing judgement assistants cannot delegate-receive.', ar: 'تقييم أولي يتطلب حكم تمريض لا يتلقاه مساعدون بتفويض.' },
      { en: 'Correct — routine vital signs for stable patients fit assistant scope.', ar: 'صحيح — علامات حيوية روتينية لمرضى مستقرين تناسب نطاق مساعدة.' },
      { en: 'Insulin adjustment is prescribing judgement خارج assistant scope.', ar: 'تعديل إنسولين حكم وصف خارج نطاق مساعدة.' },
      { en: 'Care planning decisions remain registered nurse professional responsibility.', ar: 'قرارات تخطيط رعاية تبقى مسؤولية مهنية لممرضة مسجلة.' },
    ],
  },
  'q-005-08': {
    vignette: { en: 'An unfamiliar procedure is requested during a busy shift.', ar: 'إجراء غير مألوف يُطلب أثناء وردية مزدحمة.' },
    optionRationales: [
      { en: 'First-attempt improvisation on patients endangers safety and licence.', ar: 'ارتجال محاولة أولى على مرضى يعرض سلامة وترخيصاً.' },
      { en: 'Correct — check policy, obtain supervision or training, then document.', ar: 'صحيح — افحص سياسة واحصل إشرافاً أو تدريباً ثم وثق.' },
      { en: 'Refusing all novelty forever prevents supervised competence growth.', ar: 'رفض كل جدة للأبد يمنع نمو كفاءة مشرفاً عليها.' },
      { en: 'Videos alone never establish competence for unsupervised practice.', ar: 'فيديوهات وحدها لا تثبت كفاءة لممارسة دون إشراف أبداً.' },
    ],
  },
  'q-005-09': {
    vignette: { en: 'She documents being pressured to work خارج her scope.', ar: 'توثق تعرضها لضغط عمل خارج نطاقها.' },
    optionRationales: [
      { en: 'Image protection is not documentation primary safety purpose.', ar: 'حماية صورة ليست غرض سلامة رئيسي لتوثيق.' },
      { en: 'Correct — records protect patient and nurse and drive system fixes.', ar: 'صحيح — سجلات تحمي مريضة وممرضة وتقود إصلاحات نظام.' },
      { en: 'Documentation is professional duty, never optional after incidents.', ar: 'توثيق واجب مهني، لا اختياري بعد حوادث أبداً.' },
      { en: 'Requester protection alone ignores patient and system learning.', ar: 'حماية طالبة وحدها تتجاهل تعلم مريضة ونظام.' },
    ],
  },
  'q-005-10': {
    vignette: { en: 'Student and registered nurse scopes are compared during orientation.', ar: 'نطاقا طالبة وممرضة مسجلة يقارنان أثناء توجيه.' },
    optionRationales: [
      { en: 'Age does not determine legal practice scope boundaries.', ar: 'عمر لا يحدد حدود نطاق ممارسة قانوني.' },
      { en: 'Correct — education, licensure and proven competence define scope differences.', ar: 'صحيح — تعليم وترخيص وكفاءة مثبتة تعرّف فروق نطاق.' },
      { en: 'Physical attributes never expand professional practice authority legally.', ar: 'صفات جسدية لا توسع صلاحية ممارسة مهنية قانونياً أبداً.' },
      { en: 'Staff friendships cannot substitute for licence and competence.', ar: 'صداقات طاقم لا تستبدل ترخيصاً وكفاءة.' },
    ],
  },
  'q-005-11': {
    vignette: { en: 'Delegated observations need clear reporting thresholds given beforehand clearly.', ar: 'ملاحظات مفوضة تحتاج عتبات إبلاغ واضحة معطاة مسبقاً بوضوح.' },
    optionRationales: [
      { en: 'Vagueness leaves assistants guessing what deserves urgent reporting.', ar: 'غموض يترك مساعدين يخمنون ما يستحق إبلاغاً عاجلاً.' },
      { en: 'Correct — clear instructions state what to report and when.', ar: 'صحيح — تعليمات واضحة تذكر ما يُبلغ ومتى.' },
      { en: 'Avoided communication is how delegated care becomes unsafe.', ar: 'تواصل متجنب هو كيف تصبح رعاية مفوضة غير آمنة.' },
      { en: 'Jargon obscures instructions assistants must act upon accurately.', ar: 'مصطلحات تحجب تعليمات يجب أن يتصرف مساعدون بناء عليها بدقة.' },
    ],
  },
  'q-005-12': {
    vignette: { en: 'She refuses a request clearly outside her legal scope.', ar: 'ترفض طلباً خارج نطاقها القانوني بوضوح.' },
    optionRationales: [
      { en: 'Lawful boundary-holding is obedience to professional regulation itself.', ar: 'حفاظ حدود قانوني طاعة لتنظيم مهني نفسه.' },
      { en: 'Correct — refusing out-of-scope work is professional patient-safety behaviour.', ar: 'صحيح — رفض عمل خارج نطاق سلوك سلامة مريضة مهني.' },
      { en: 'Protecting patients from unqualified practice is diligent work.', ar: 'حماية مرضى من ممارسة غير مؤهلة عمل مجتهد.' },
      { en: 'Regulators expect boundary-holding; dismissal threats contradict professional standards.', ar: 'منظمون يتوقعون حفاظ حدود؛ تهديدات فصل تناقض معايير مهنية.' },
    ],
  },
  // quiz-NV-L07-001 — Macronutrients: Carbohydrates, Proteins and Fats in Health
  'q-L07-001-01': {
    vignette: { en: 'Food labels compare energy density across the main macronutrients.', ar: 'ملصقات طعام تقارن كثافة طاقة عبر مغذيات كبيرة رئيسية.' },
    optionRationales: [
      { en: 'Carbohydrate provides less energy density than fat provides.', ar: 'كربوهيدرات توفر كثافة طاقة أقل مما توفره دهون.' },
      { en: 'Correct — fat is the most energy-dense macronutrient by weight.', ar: 'صحيح — دهون مغذٍ كبير أكثف طاقة بالوزن.' },
      { en: 'Protein matches carbohydrate energy density, below fat substantially.', ar: 'بروتين يطابق كثافة طاقة كربوهيدرات، دون دهون بكثير.' },
      { en: 'Fibre contributes little usable energy compared with fat.', ar: 'ألياف تساهم طاقة قابلة لاستخدام قليلة مقارنة بدهون.' },
    ],
  },
  'q-L07-001-02': {
    vignette: { en: 'The brain demands a steady fuel supply during fasting.', ar: 'دماغ يتطلب إمداد وقود ثابتاً أثناء صيام.' },
    optionRationales: [
      { en: 'Saturated fat is not the brain preferred everyday fuel.', ar: 'دهون مشبعة ليست وقود دماغ مفضلاً يومياً.' },
      { en: 'Albumin transports substances; it does not fuel brain cells.', ar: 'ألبومين ينقل مواد؛ لا يغذي خلايا دماغ.' },
      { en: 'Correct — glucose is the preferred fuel for brain tissue.', ar: 'صحيح — جلوكوز وقود مفضل لنسيج دماغ.' },
      { en: 'Vitamin D regulates calcium, not cerebral energy supply.', ar: 'فيتامين د ينظم كالسيوم، لا إمداد طاقة دماغية.' },
    ],
  },
  'q-L07-001-03': {
    vignette: { en: 'Some vitamins dissolve in dietary fat and store in liver.', ar: 'فيتامينات بعضها يذوب في دهون غذائية ويخزن في كبد.' },
    optionRationales: [
      { en: 'Those named vitamins dissolve in water, not fat.', ar: 'فيتامينات مسماة تلك تذوب في ماء، لا دهون.' },
      { en: 'Both named nutrients are water-soluble, requiring regular intake.', ar: 'مغذيان مسميان كلاهما ذواب ماء، يتطلبان تناولاً منتظماً.' },
      { en: 'Only one of that pair is fat-soluble actually.', ar: 'واحد فقط من ذلك زوج ذواب دهون فعلاً.' },
      { en: 'Correct — the fat-soluble group needs dietary fat for absorption.', ar: 'صحيح — مجموعة ذوابة دهون تحتاج دهوناً غذائية لامتصاص.' },
    ],
  },
  'q-L07-001-04': {
    vignette: { en: 'A nutrition chart compares energy yield across macronutrient types.', ar: 'مخطط تغذية يقارن عائد طاقة عبر أنواع مغذيات كبيرة.' },
    optionRationales: [
      { en: 'Correct — protein energy density matches carbohydrate and trails fat.', ar: 'صحيح — كثافة طاقة بروتين تطابق كربوهيدرات وتتأخر عن دهون.' },
      { en: 'That understates protein energy yield compared with carbohydrate.', ar: 'ذلك يقلل عائد طاقة بروتين مقارنة بكربوهيدرات.' },
      { en: 'That figure belongs to another energy source entirely.', ar: 'ذلك رقم ينتمي لمصدر طاقة آخر كلياً.' },
      { en: 'Highest density belongs to fat, not to protein.', ar: 'كثافة أعلى تنتمي لدهون، لا لبروتين.' },
    ],
  },
  'q-L07-001-05': {
    vignette: { en: 'Swollen ankles accompany very low serum albumin results today.', ar: 'كاحلان متورمان يرافقان نتائج ألبومين مصل منخفضة جداً اليوم.' },
    optionRationales: [
      { en: 'Glucose storage belongs to glycogen in liver and muscle.', ar: 'تخزين جلوكوز ينتمي لجليكوجين في كبد وعضلات.' },
      { en: 'Correct — oncotic pressure from albumin holds fluid inside vessels.', ar: 'صحيح — ضغط جرمي من ألبومين يمسك سائلاً داخل أوعية.' },
      { en: 'Oxygen carriage is haemoglobin work inside red cells.', ar: 'حمل أكسجين عمل هيموجلوبين داخل خلايا حمراء.' },
      { en: 'Fat digestion needs bile and pancreatic lipase enzymes.', ar: 'هضم دهون يحتاج صفراء وإنزيمات ليباز بنكرياسية.' },
    ],
  },
  'q-L07-001-06': {
    vignette: { en: 'Pale bulky greasy stools float and smell foul repeatedly.', ar: 'براز شاحب ضخم دهني يطفو ويشم كريهاً مراراً.' },
    optionRationales: [
      { en: 'Sodium malabsorption does not produce greasy bulky stools.', ar: 'سوء امتصاص صوديوم لا ينتج برازاً دهنياً ضخماً.' },
      { en: 'Vitamin deficiency follows malabsorption rather than causing steatorrhoea.', ar: 'نقص فيتامين يتبع سوء امتصاص بدلاً من تسبب دهنية براز.' },
      { en: 'Correct — steatorrhoea signals fat passing unabsorbed through gut.', ar: 'صحيح — دهنية براز تشير لدهون تمر غير ممتصة عبر أمعاء.' },
      { en: 'Water malabsorption causes diarrhoea without greasy pale bulk.', ar: 'سوء امتصاص ماء يسبب إسهالاً دون ضخامة شاحبة دهنية.' },
    ],
  },
  'q-L07-001-07': {
    vignette: { en: 'Breakfast cooking fat is swapped to protect heart health.', ar: 'دهن طبخ فطور يُبدل لحماية صحة قلب.' },
    optionRationales: [
      { en: 'Adding cream raises saturated fat instead of lowering it.', ar: 'إضافة قشدة ترفع دهوناً مشبعة بدلاً من خفضها.' },
      { en: 'Frying fish adds saturated fat grilling avoids largely.', ar: 'قلي سمك يضيف دهوناً مشبعة يتجنبها شوي غالباً.' },
      { en: 'Palm oil is more saturated than olive oil.', ar: 'زيت نخيل أكثر تشبعاً من زيت زيتون.' },
      { en: 'Correct — replacing butter with olive oil cuts saturated fat.', ar: 'صحيح — استبدال زبدة بزيت زيتون يقطع دهوناً مشبعة.' },
    ],
  },
  'q-L07-001-08': {
    vignette: { en: 'A deep pressure injury needs tissue rebuilding over weeks.', ar: 'إصابة ضغط عميقة تحتاج إعادة بناء نسيج عبر أسابيع.' },
    optionRationales: [
      { en: 'Correct — wound healing raises protein requirements for tissue repair.', ar: 'صحيح — شفاء جرح يرفع متطلبات بروتين لإصلاح نسيج.' },
      { en: 'Resting healthy adults need only ordinary maintenance protein intake.', ar: 'بالغون أصحاء مستريحون يحتاجون تناول بروتين صيانة عادياً فقط.' },
      { en: 'Brief fasting for tests creates no repair demand.', ar: 'صيام قصير لفحوص لا يخلق طلب إصلاح.' },
      { en: 'Mild hypertension alone does not raise protein needs.', ar: 'ارتفاع ضغط خفيف وحده لا يرفع احتياجات بروتين.' },
    ],
  },
  'q-L07-001-09': {
    vignette: { en: 'Dietary guidance limits free sugars in everyday food choices.', ar: 'إرشاد غذائي يحد سكريات حرة في خيارات طعام يومية.' },
    optionRationales: [
      { en: 'Stricter target brings further benefit خارج main recommendation.', ar: 'هدف أشد يجلب فائدة إضافية خارج توصية رئيسية.' },
      { en: 'Correct — guidance keeps free sugars a small energy share.', ar: 'صحيح — إرشاد يبقي سكريات حرة حصة طاقة صغيرة.' },
      { en: 'That share far exceeds recommended free sugar limits.', ar: 'تلك حصة تتجاوز حدود سكر حر موصى بها بكثير.' },
      { en: 'Such dominance of sugars would crowd out nutritious foods.', ar: 'هيمنة سكريات كهذه ستزاحم أطعمة مغذية.' },
    ],
  },
  'q-L07-001-10': {
    vignette: { en: 'Kidney disease without dialysis prompts dietitian macronutrient review carefully.', ar: 'مرض كلى دون غسيل يدفع مراجعة أخصائية تغذية مغذيات بحذر.' },
    optionRationales: [
      { en: 'Carbohydrate usually supplies energy sparing protein breakdown instead.', ar: 'كربوهيدرات توفر طاقة عادة تحفظ تحلل بروتين بدلاً.' },
      { en: 'Vitamins are micronutrients, not the restricted macronutrient here.', ar: 'فيتامينات مغذيات دقيقة، لا مغذٍ كبير مقيد هنا.' },
      { en: 'Correct — protein breakdown produces urea kidneys struggle to clear.', ar: 'صحيح — تحلل بروتين ينتج يوريا تكافح كلى لتصفيتها.' },
      { en: 'Unsaturated fat supports energy without urea production burden.', ar: 'دهون غير مشبعة تدعم طاقة دون عبء إنتاج يوريا.' },
    ],
  },
  'q-L07-001-11': {
    vignette: { en: 'Fever after surgery coincides with barely touched meal trays.', ar: 'حمى بعد جراحة تتزامن مع صواني وجبات بالكاد لمست.' },
    optionRationales: [
      { en: 'Waiting worsens malnutrition while fever raises nutritional demand.', ar: 'انتظار يفاقم سوء تغذية بينما ترفع حمى طلباً غذائياً.' },
      { en: 'Starving healing tissue delays recovery and invites complications.', ar: 'تجويع نسيج يشفى يؤخر تعافياً ويدعو مضاعفات.' },
      { en: 'Clear tea alone cannot meet healing energy needs.', ar: 'شاي صافٍ وحده لا يلبي احتياجات طاقة شفاء.' },
      { en: 'Correct — document intake and refer early to the dietitian.', ar: 'صحيح — وثق تناولاً وأحل مبكراً لأخصائية تغذية.' },
    ],
  },
  'q-L07-001-12': {
    vignette: { en: 'Diabetes teaching covers spreading carbohydrates across daily meals evenly.', ar: 'تعليم سكري يغطي توزيع كربوهيدرات عبر وجبات يومية بالتساوي.' },
    optionRationales: [
      { en: 'Correct — whole-grain carbohydrates spread evenly stabilise glucose responses.', ar: 'صحيح — كربوهيدرات حبوب كاملة موزعة بالتساوي تثبت استجابات جلوكوز.' },
      { en: 'Eliminating carbohydrates entirely is unsustainable and risks hypoglycaemia.', ar: 'إلغاء كربوهيدرات كلياً غير مستدام ويخاطر بهبوط سكر.' },
      { en: 'Loading dinner alone spikes glucose after that meal.', ar: 'تحميل عشاء وحده يرفع جلوكوز بعد تلك وجبة.' },
      { en: 'Fruit juice delivers rapid sugars without fibre protection.', ar: 'عصير فاكهة يقدم سكريات سريعة دون حماية ألياف.' },
    ],
  },
  // quiz-NV-L07-002 — Micronutrients: Vitamins and Minerals for Nursing Practice
  'q-L07-002-01': {
    vignette: { en: 'Bleeding gums and slow wound healing suggest a deficiency.', ar: 'لثة نازفة وشفاء جرح بطيء يوحيان بنقص.' },
    optionRationales: [
      { en: 'That deficiency causes night blindness, not bleeding gums.', ar: 'ذلك نقص يسبب عمى ليلياً، لا لثة نازفة.' },
      { en: 'Clotting factor problems differ from scurvy collagen failure.', ar: 'مشاكل عوامل تخثر تختلف عن فشل كولاجين إسقربوط.' },
      { en: 'Correct — collagen formation needs this vitamin; deficiency causes scurvy.', ar: 'صحيح — تكوين كولاجين يحتاج هذا فيتامين؛ نقص يسبب إسقربوطاً.' },
      { en: 'Bone softening follows that deficiency, not gum bleeding.', ar: 'لين عظام يتبع ذلك نقصاً، لا نزيف لثة.' },
    ],
  },
  'q-L07-002-02': {
    vignette: { en: 'Pale tired patients prompt questions about haemoglobin building blocks.', ar: 'مرضى شاحبون متعبون يدفعون أسئلة عن لبنات بناء هيموجلوبين.' },
    optionRationales: [
      { en: 'Iodine builds thyroid hormones, not haemoglobin oxygen carriers.', ar: 'يود يبني هرمونات درقية، لا حاملات أكسجين هيموجلوبين.' },
      { en: 'Zinc supports immunity and healing خارج haemoglobin synthesis.', ar: 'زنك يدعم مناعة وشفاء خارج تخليق هيموجلوبين.' },
      { en: 'Sodium balances fluid; it never forms haemoglobin core.', ar: 'صوديوم يوازن سائلاً؛ لا يشكل قلب هيموجلوبين أبداً.' },
      { en: 'Correct — iron sits at haemoglobin core carrying oxygen.', ar: 'صحيح — حديد يجلس قلب هيموجلوبين حاملاً أكسجين.' },
    ],
  },
  'q-L07-002-03': {
    vignette: { en: 'Clotting factors cannot mature without a dietary vitamin present.', ar: 'عوامل تخثر لا تنضج دون فيتامين غذائي حاضر.' },
    optionRationales: [
      { en: 'Correct — clotting factor production requires this fat-soluble vitamin.', ar: 'صحيح — إنتاج عوامل تخثر يتطلب هذا فيتامين ذواب دهون.' },
      { en: 'Collagen support differs from clotting factor activation work.', ar: 'دعم كولاجين يختلف عن عمل تنشيط عوامل تخثر.' },
      { en: 'Energy metabolism coenzyme roles do not make clotting factors.', ar: 'أدوار إنزيم مساعد أيض طاقة لا تصنع عوامل تخثر.' },
      { en: 'Vision and epithelial roles leave clotting to others.', ar: 'أدوار رؤية وظهارة تترك تخثراً لآخرين.' },
    ],
  },
  'q-L07-002-04': {
    vignette: { en: 'A woman planning pregnancy asks about preventive vitamin supplementation.', ar: 'امرأة تخطط حملاً تسأل عن مكمل فيتامين وقائي.' },
    optionRationales: [
      { en: 'Bone deformity prevention belongs to another vitamin pathway.', ar: 'منع تشوه عظام ينتمي لمسار فيتامين آخر.' },
      { en: 'Correct — preconception folate lowers neural tube defect risk.', ar: 'صحيح — فولات قبل حمل تخفض خطر عيوب أنبوب عصبي.' },
      { en: 'Night vision problems reflect a different vitamin deficiency.', ar: 'مشاكل رؤية ليلية تعكس نقص فيتامين مختلف.' },
      { en: 'Thyroid enlargement follows mineral deficiency, not folate lack.', ar: 'تضخم درقية يتبع نقص معدن، لا نقص فولات.' },
    ],
  },
  'q-L07-002-05': {
    vignette: { en: 'Confusion and unsteady gait follow long alcohol use disorder.', ar: 'تشوش ومشية غير ثابتة يتبعان اضطراب استخدام كحول طويلاً.' },
    optionRationales: [
      { en: 'Antioxidant roles do not explain this neurological emergency picture.', ar: 'أدوار مضادة أكسدة لا تفسر صورة طارئ عصبي هذه.' },
      { en: 'Scurvy features differ from confusion with ataxia presentation.', ar: 'سمات إسقربوط تختلف عن عرض تشوش مع ترنح.' },
      { en: 'Correct — thiamine deficiency causes Wernicke encephalopathy needing urgent replacement.', ar: 'صحيح — نقص ثيامين يسبب اعتلال فيرنيكه يحتاج تعويضاً عاجلاً.' },
      { en: 'Vision deficiency signs are absent from this presentation.', ar: 'علامات نقص رؤية غائبة عن هذا عرض.' },
    ],
  },
  'q-L07-002-06': {
    vignette: { en: 'Spinach worries a patient whose anticoagulant effect needs stability.', ar: 'سبانخ تقلق مريضة يحتاج أثر مضاد تخثرها استقراراً.' },
    optionRationales: [
      { en: 'Stopping greens swings intake and destabilises anticoagulant control.', ar: 'إيقاف خضار يرجح تناولاً ويزعزع ضبط مضاد تخثر.' },
      { en: 'Doubling greens equally swings effect toward clotting risk.', ar: 'مضاعفة خضار ترجح أثراً بالمثل نحو خطر تخثر.' },
      { en: 'Supplementing against prescription undermines intended anticoagulation effect directly.', ar: 'مكمل ضد وصفة يقوض أثر مضاد تخثر مقصوداً مباشرة.' },
      { en: 'Correct — consistent vitamin intake keeps anticoagulant effect predictable daily.', ar: 'صحيح — تناول فيتامين ثابت يبقي أثر مضاد تخثر قابلاً لتنبؤ يومياً.' },
    ],
  },
  'q-L07-002-07': {
    vignette: { en: 'Tingling feet accompany pernicious anaemia under clinic review today.', ar: 'وخز قدمين يرافق فقر دم خبيثاً تحت مراجعة عيادة اليوم.' },
    optionRationales: [
      { en: 'Correct — myelin damage from this deficiency causes peripheral neuropathy.', ar: 'صحيح — ضرر ميالين من هذا نقص يسبب اعتلال أعصاب طرفية.' },
      { en: 'Gum bleeding would point toward that deficiency instead.', ar: 'نزيف لثة سيشير نحو ذلك نقص بدلاً.' },
      { en: 'Calcium problems cause cramps and bone issues differently.', ar: 'مشاكل كالسيوم تسبب تشنجات ومشاكل عظام بشكل مختلف.' },
      { en: 'Taste and healing changes suggest zinc issues more.', ar: 'تغيرات طعم وشفاء توحي بمشاكل زنك أكثر.' },
    ],
  },
  'q-L07-002-08': {
    vignette: { en: 'Oral iron begins and stool changes surprise the patient.', ar: 'حديد فموي يبدأ وتغيرات براز تفاجئ مريضة.' },
    optionRationales: [
      { en: 'Milk and antacids reduce iron absorption when combined.', ar: 'حليب ومضادات حموضة تقلل امتصاص حديد عند جمعها.' },
      { en: 'Correct — dark stools and constipation are expected iron effects.', ar: 'صحيح — براز داكن وإمساك آثار حديد متوقعة.' },
      { en: 'Expected darkening differs from bleeding; stopping loses treatment.', ar: 'اسوداد متوقع يختلف عن نزيف؛ إيقاف يفقد علاجاً.' },
      { en: 'Constipation commonly occurs, so diarrhoea-only teaching misleads her.', ar: 'إمساك يحدث شائعاً، لذا تعليم إسهال فقط يضللها.' },
    ],
  },
  'q-L07-002-09': {
    vignette: { en: 'Bones weaken when calcium absorption from gut falls chronically.', ar: 'عظام تضعف حين ينخفض امتصاص كالسيوم من أمعاء مزمناً.' },
    optionRationales: [
      { en: 'Clotting roles dominate there, not intestinal calcium absorption.', ar: 'أدوار تخثر تهيمن هناك، لا امتصاص كالسيوم معوي.' },
      { en: 'Amino acid metabolism roles leave calcium absorption elsewhere.', ar: 'أدوار أيض أحماض أمينية تترك امتصاص كالسيوم في مكان آخر.' },
      { en: 'Correct — this vitamin increases intestinal calcium absorption for bone.', ar: 'صحيح — هذا فيتامين يزيد امتصاص كالسيوم معوياً لعظام.' },
      { en: 'Antioxidant protection does not drive calcium uptake mechanisms.', ar: 'حماية مضادة أكسدة لا تقود آليات امتصاص كالسيوم.' },
    ],
  },
  'q-L07-002-10': {
    vignette: { en: 'Supplement shelves hold megadose bottles promising rapid health transformation.', ar: 'رفوف مكملات تحمل زجاجات جرعات ضخمة تعد بتحول صحة سريع.' },
    optionRationales: [
      { en: 'Water-soluble excess is largely excreted in urine daily.', ar: 'فائض ذواب ماء يُطرح غالباً في بول يومياً.' },
      { en: 'Citrus fruit quantities never reach toxic supplement territory.', ar: 'كميات فاكهة حمضية لا تصل منطقة مكمل سام أبداً.' },
      { en: 'Ordinary ranges of water-soluble vitamins rarely accumulate dangerously.', ar: 'نطاقات عادية لفيتامينات ذوابة ماء نادراً ما تتراكم بخطر.' },
      { en: 'Correct — fat-soluble vitamins accumulate in liver toward toxicity.', ar: 'صحيح — فيتامينات ذوابة دهون تتراكم في كبد نحو سمية.' },
    ],
  },
  'q-L07-002-11': {
    vignette: { en: 'A vegan patient reports fatigue with numb hands recently.', ar: 'مريضة نباتية تبلغ إجهاداً مع يدي خدر حديثاً.' },
    optionRationales: [
      { en: 'Correct — animal-food vitamin absence risks deficiency with neuropathy.', ar: 'صحيح — غياب فيتامين طعام حيواني يخاطر بنقص مع اعتلال أعصاب.' },
      { en: 'Clotting vitamin testing would not explain numb hands.', ar: 'فحص فيتامين تخثر لن يفسر يدي خدر.' },
      { en: 'Urine glucose screens diabetes, not vegan deficiency neuropathy.', ar: 'جلوكوز بول يفحص سكرياً، لا اعتلال نقص نباتي.' },
      { en: 'Amylase investigates pancreas, unrelated to her symptoms here.', ar: 'أميلاز يحقق بنكرياساً، لا علاقة له بأعراضها هنا.' },
    ],
  },
  'q-L07-002-12': {
    vignette: { en: 'Nutritional assessment notes pallor with unusual nail shape changes.', ar: 'تقييم تغذية يلاحظ شحوباً مع تغيرات شكل أظافر غير عادية.' },
    optionRationales: [
      { en: 'Bleeding gums with corkscrew hairs signal another deficiency.', ar: 'لثة نازفة مع شعر لولبي تشير لنقص آخر.' },
      { en: 'Correct — pallor, fatigue and spoon nails suggest iron deficiency.', ar: 'صحيح — شحوب وإجهاد وأظافر ملعقية توحي بنقص حديد.' },
      { en: 'Night blindness points toward a fat-soluble vitamin deficiency.', ar: 'عمى ليلي يشير نحو نقص فيتامين ذواب دهون.' },
      { en: 'Bowed legs reflect childhood bone mineralisation failure instead.', ar: 'سيقان مقوسة تعكس فشل تمعدن عظام طفولة بدلاً.' },
    ],
  },
};
