/**
 * Phase 144 question depth, batch 144 — quiz-NV-L06-037 (Medication Reconciliation on Admission and Discharge — Practice Questions), quiz-NV-L06-038 (Administering Medications to Older Adults — Practice Questions), quiz-NV-L06-039 (Safe Storage and Handling of Medications — Practice Questions), quiz-NV-L06-040 (Medication Administration Record and Handover — Practice Questions), quiz-NV-L06-041 (Clinical Integration and Case Synthesis in Pharmacology and Medication Safety — Practice Questions), quiz-NV-L06-042 (Pharmacology Review, Exam Preparation and Safety Synthesis — Practice Questions).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH144_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L06-037 — Medication Reconciliation on Admission and Discharge — Practice Questions
  'q-L06-037-01': {
    vignette: { en: 'Ward nurse reconciles a transferred patient list again at handover.', ar: 'ممرضة جناح تراجع قائمة أدوية مريض منقول مجدداً عند التسليم.' },
    optionRationales: [
      { en: 'discharge-only checking misses admission and transfer omissions entirely', ar: 'فحص الخروج فقط يفوت إغفالات الدخول والنقل تماماً' },
      { en: 'Correct — every care transition risks omission or duplication, so reconcile each time', ar: 'صحيح — كل انتقال رعاية يعرض للإغفال أو التكرار فتراجع القائمة كل مرة' },
      { en: 'admission-only checking misses changes made during the stay', ar: 'فحص الدخول فقط يفوت تغييرات حدثت أثناء الإقامة بالمستشفى' },
      { en: 'yearly review is far too infrequent for hospital transitions', ar: 'مراجعة سنوية نادرة جداً مقارنة بانتقالات المستشفى المتكررة' },
    ],
  },
  'q-L06-037-02': {
    vignette: { en: 'Admission nurse asks a patient to show every medicine box brought in.', ar: 'ممرضة دخول تطلب من مريض إظهار كل علب أدوية أحضرها معه.' },
    optionRationales: [
      { en: 'relative memory misses non-prescribed items and recent stops', ar: 'ذاكرة قريب تفوت أدوية دون وصفة وإيقافات حديثة مهمة' },
      { en: 'old printed list may predate several changes in therapy', ar: 'قائمة مطبوعة قديمة قد تسبق تغييرات علاجية عديدة لاحقة' },
      { en: 'Correct — actual medicines reveal what is really taken, including bought items', ar: 'صحيح — أدوية فعلية تكشف ما يؤخذ حقاً شاملة المشتراة دون وصفة' },
      { en: 'admission clerk records details but cannot verify actual use', ar: 'موظف دخول يسجل بيانات لكنه لا يتحقق من الاستخدام الفعلي' },
    ],
  },
  'q-L06-037-03': {
    vignette: { en: 'Doctor stops a long-term drug; nurse checks the chart entry carefully.', ar: 'طبيب يوقف دواءً طويل الأمد وممرضة تراجع قيد المخطط بعناية.' },
    optionRationales: [
      { en: 'no explanation invites another clinician to restart it by habit', ar: 'غياب تفسير يدعو طبيباً آخر لإعادته بدافع العادة' },
      { en: 'signature alone never explains why therapy was stopped', ar: 'توقيع وحده لا يفسر أبداً سبب إيقاف العلاج للمريض' },
      { en: 'next appointment date says nothing about the stopping decision', ar: 'تاريخ موعد تالٍ لا يقول شيئاً عن قرار الإيقاف' },
      { en: 'Correct — recorded reason prevents habitual restarting and recreating the problem', ar: 'صحيح — سبب مسجل يمنع إعادة معتادة وتكرار المشكلة الأصلية مجدداً' },
    ],
  },
  'q-L06-037-04': {
    vignette: { en: 'Discharged patient takes tablets from both old and new lists.', ar: 'مريض خرج يأخذ أقراصاً من قائمتين قديمة وجديدة معاً.' },
    optionRationales: [
      { en: 'Correct — two lists at home cause double dosing and readmission', ar: 'صحيح — قائمتان بالمنزل تسببان جرعة مضاعفة وإعادة دخول مستشفى' },
      { en: 'early discharge alone is not this classic duplication trap', ar: 'خروج مبكر وحده ليس فخ التكرار الكلاسيكي هذا' },
      { en: 'one missed appointment rarely explains readmission by itself', ar: 'موعد فائت واحد نادراً يفسر إعادة دخول وحده' },
      { en: 'using one pharmacy actually improves continuity and safety', ar: 'استخدام صيدلية واحدة يحسن الاستمرارية والسلامة فعلياً' },
    ],
  },
  'q-L06-037-05': {
    vignette: { en: 'Confused patient arrives without any medication history available tonight.', ar: 'مريض مشوش يصل دون أي تاريخ أدوية متاح الليلة بالمستشفى.' },
    optionRationales: [
      { en: 'guessing usual drugs risks omission, duplication and interactions', ar: 'تخمين أدوية معتادة يعرض لإغفال وتكرار وتفاعلات خطيرة' },
      { en: 'Correct — pharmacy, care home and family doctor each hold part', ar: 'صحيح — صيدلية ودار رعاية وطبيب أسرة كلٌّ يحمل جزءاً' },
      { en: 'waiting passively delays essential medicines and invites omission', ar: 'انتظار سلبي يؤخر أدوية أساسية ويدعو لإغفالها تماماً' },
      { en: 'previous patient list belongs to someone else entirely', ar: 'قائمة مريض سابق تخص شخصاً آخر تماماً لا هذا' },
    ],
  },
  'q-L06-037-06': {
    vignette: { en: 'Reconciled chart shows two drugs from the same class listed.', ar: 'مخطط مراجع يظهر دواءين من الفئة نفسها مدرجين معاً.' },
    optionRationales: [
      { en: 'giving both duplicates therapy and risks toxicity quickly', ar: 'إعطاء الاثنين يكرر علاجاً ويعرض لسمية سريعة خطيرة' },
      { en: 'stopping one silently hides the decision from the team', ar: 'إيقاف واحد بصمت يخفي القرار عن فريق الرعاية' },
      { en: 'Correct — flagging duplication lets prescriber review intended therapy safely', ar: 'صحيح — تنبيه للتكرار يتيح واصفاً مراجعة علاج مقصود بأمان' },
      { en: 'ignoring duplication leaves a common reconciliation error uncorrected', ar: 'تجاهل تكرار يترك خطأ مراجعة شائعاً دون تصحيح' },
    ],
  },
  'q-L06-037-07': {
    vignette: { en: 'Transfer nurse compares lists for a patient with many medicines.', ar: 'ممرضة نقل تقارن قوائم لمريض لديه أدوية كثيرة جداً.' },
    optionRationales: [
      { en: 'no medicines means almost nothing to reconcile or miss', ar: 'غياب أدوية يعني لا شيء تقريباً لمراجعته أو إغفاله' },
      { en: 'single inhaler carries far less interaction and omission risk', ar: 'بخاخ واحد يحمل خطر تفاعل وإغفال أقل بكثير' },
      { en: 'dressing visit involves minimal medication reconciliation risk overall', ar: 'زيارة ضماد تنطوي خطر مراجعة أدوية ضئيل إجمالاً' },
      { en: 'Correct — polypharmacy plus transfer multiplies interaction and omission risks greatly', ar: 'صحيح — تعدد أدوية مع نقل يضاعف مخاطر تفاعل وإغفال كثيراً' },
    ],
  },
  'q-L06-037-08': {
    vignette: { en: 'Patient hands nurse loose unlabelled tablets from a coat pocket.', ar: 'مريض يسلم ممرضة أقراصاً سائبة دون ملصق من جيب معطف.' },
    optionRationales: [
      { en: 'Correct — pharmacy identification avoids guessing from tablet appearance alone', ar: 'صحيح — تعريف صيدلية يتجنب تخميناً من مظهر قرص وحده' },
      { en: 'giving them as before assumes identity nobody has verified', ar: 'إعطاؤها كالسابق يفترض هوية لم يتحقق منها أحد' },
      { en: 'silent discarding loses information and patient property without record', ar: 'تخلص صامت يفقد معلومة وممتلكات مريض دون سجل' },
      { en: 'assuming vitamins could miss a potent prescribed drug entirely', ar: 'افتراض فيتامينات قد يفوت دواءً موصوفاً قوياً تماماً' },
    ],
  },
  'q-L06-037-09': {
    vignette: { en: 'Discharge nurse sends the final list to community pharmacy today.', ar: 'ممرضة خروج ترسل قائمة نهائية لصيدلية مجتمع اليوم مباشرة.' },
    optionRationales: [
      { en: 'sales are irrelevant to safe continuity of supply', ar: 'مبيعات لا علاقة لها باستمرارية إمداد آمنة للمريض' },
      { en: 'Correct — next supply then matches current plan, preventing old-list dispensing', ar: 'صحيح — إمداد تالٍ يطابق خطة حالية مانعاً صرف قائمة قديمة' },
      { en: 'patient copy is still needed alongside pharmacy copy', ar: 'نسخة مريض ما تزال لازمة بجانب نسخة صيدلية' },
      { en: 'shared list prevents duplication and gaps after discharge', ar: 'قائمة مشتركة تمنع تكراراً وفجوات بعد خروج مريض' },
    ],
  },
  'q-L06-037-10': {
    vignette: { en: 'Long-term steroid patient arrives; new chart omits the steroid.', ar: 'مريض ستيرويد طويل الأمد يصل ومخطط جديد يغفل الستيرويد.' },
    optionRationales: [
      { en: 'assuming deliberate stop risks dangerous abrupt steroid withdrawal', ar: 'افتراض إيقاف مقصود يعرض لانسحاب ستيرويد مفاجئ خطير' },
      { en: 'waiting a week allows adrenal insufficiency to develop', ar: 'انتظار أسبوع يسمح قصوراً كظرياً بالتطور لدى مريض' },
      { en: 'Correct — immediate reporting prevents adrenal crisis from sudden cessation', ar: 'صحيح — إبلاغ فوري يمنع أزمة كظرية من إيقاف مفاجئ للدواء' },
      { en: 'double dose later cannot undo withdrawal harm safely', ar: 'جرعة مضاعفة لاحقاً لا تلغي ضرر انسحاب بأمان' },
    ],
  },
  'q-L06-037-11': {
    vignette: { en: 'Discharge team cross-checks final list against administered doses recorded.', ar: 'فريق خروج يقارن قائمة نهائية بجرعات معطاة مسجلة فعلاً.' },
    optionRationales: [
      { en: 'verbal summary alone is easily forgotten or misheard', ar: 'ملخص شفهي وحده ينسى أو يسمع خطأ بسهولة' },
      { en: 'old home list ignores changes made during admission', ar: 'قائمة منزل قديمة تتجاهل تغييرات أثناء دخول مستشفى' },
      { en: 'chart photocopy may include stopped or withheld items', ar: 'نسخة مخطط قد تشمل بنوداً موقوفة أو محجوبة أصلاً' },
      { en: 'Correct — checking against actual administration ensures an accurate final list', ar: 'صحيح — مقارنة بإعطاء فعلي تضمن قائمة نهائية دقيقة وآمنة' },
    ],
  },
  'q-L06-037-12': {
    vignette: { en: 'Patient describes a white heart tablet but cannot name it.', ar: 'مريض يصف قرص قلب أبيض لكنه لا يعرف اسمه.' },
    optionRationales: [
      { en: 'Correct — records and own supply identify it without wrong substitution', ar: 'صحيح — سجلات وإمداد خاص يعرفانه دون استبدال خاطئ خطير' },
      { en: 'choosing a common heart drug is pure dangerous guessing', ar: 'اختيار دواء قلب شائع تخمين خطير محض تماماً' },
      { en: 'giving none may omit essential cardiac therapy entirely', ar: 'عدم إعطاء شيء قد يغفل علاج قلب أساسياً تماماً' },
      { en: 'patient guessing cannot safely identify a cardiac medicine', ar: 'تخمين مريض لا يعرف دواء قلب بأمان أبداً' },
    ],
  },
  // quiz-NV-L06-038 — Administering Medications to Older Adults — Practice Questions
  'q-L06-038-01': {
    vignette: { en: 'Older patient accumulates a drug dose tolerated when younger.', ar: 'مريض مسن يراكم جرعة دواء تحملها حين كان أصغر.' },
    optionRationales: [
      { en: 'muscle mass usually falls, not rises, with ageing', ar: 'كتلة عضلات تنخفض عادة لا ترتفع مع تقدم عمر' },
      { en: 'body water tends to fall, concentrating some drugs', ar: 'ماء جسم يميل انخفاضاً مركزاً بعض أدوية بالدم' },
      { en: 'Correct — reduced kidney and liver clearance raises blood levels', ar: 'صحيح — انخفاض تصفية كلى وكبد يرفع مستويات دم الدواء' },
      { en: 'stomach acid does not always increase with age', ar: 'حمض معدة لا يرتفع دائماً مع تقدم العمر' },
    ],
  },
  'q-L06-038-02': {
    vignette: { en: 'Older inpatient becomes unsteady after a night-time sedative dose.', ar: 'مريض مسن مقيم يفقد توازنه بعد جرعة مهدئ ليلية.' },
    optionRationales: [
      { en: 'inhaled saline has no sedating effect on balance', ar: 'محلول ملحي مستنشق بلا تأثير مهدئ على توازن' },
      { en: 'topical emollients act locally without impairing gait reflexes', ar: 'مرطبات موضعية تعمل محلياً دون إضعاف مشي وردود فعل' },
      { en: 'oral rehydration salts restore fluid, not sedation risk', ar: 'أملاح إماهة فموية تستعيد سوائل لا خطر تهدئة' },
      { en: 'Correct — sedatives impair gait and reflexes, increasing falls risk', ar: 'صحيح — مهدئات تضعف مشياً وردود فعل رافعة خطر سقوط' },
    ],
  },
  'q-L06-038-03': {
    vignette: { en: 'Older patient on anticholinergic drugs reports dry mouth and retention.', ar: 'مريض مسن على أدوية مضادة كولين يشكو جفاف فم واحتباساً.' },
    optionRationales: [
      { en: 'Correct — blocking acetylcholine causes confusion, dryness and urinary retention', ar: 'صحيح — حجب أسيتيل كولين يسبب تشوشاً وجفافاً واحتباس بول واضحاً' },
      { en: 'diarrhoea and sweating suggest cholinergic excess, opposite effect', ar: 'إسهال وتعرق يشيران فرط كوليني وهو تأثير معاكس' },
      { en: 'bradycardia alone misses the classic anticholinergic symptom cluster', ar: 'بطء قلب وحده يفوت عنقود أعراض مضاد كولين كلاسيكي' },
      { en: 'hair growth is not an anticholinergic drug effect', ar: 'نمو شعر ليس تأثيراً لدواء مضاد كولين معروفاً' },
    ],
  },
  'q-L06-038-04': {
    vignette: { en: 'Team reviews antipsychotic use for a patient with dementia.', ar: 'فريق يراجع استخدام مضاد ذهان لمريض مصاب بخرف.' },
    optionRationales: [
      { en: 'routine use exposes all patients to stroke risk', ar: 'استخدام روتيني يعرض كل مرضى لخطر سكتة دماغية' },
      { en: 'Correct — clear indication, lowest dose, shortest time limits harm', ar: 'صحيح — داعٍ واضح وأقل جرعة وأقصر مدة يحد ضرراً' },
      { en: 'mild anxiety does not justify antipsychotic risks here', ar: 'قلق خفيف لا يبرر مخاطر مضاد ذهان هنا' },
      { en: 'high dose long term maximises cerebrovascular and mortality risk', ar: 'جرعة عالية طويلة تعظم خطر أوعية دماغية ووفيات' },
    ],
  },
  'q-L06-038-05': {
    vignette: { en: 'Previously alert older patient turns confused after new sedative.', ar: 'مريض مسن يقظ سابقاً يتشوش بعد مهدئ جديد أعطي له.' },
    optionRationales: [
      { en: 'assuming dementia misses a reversible drug cause entirely', ar: 'افتراض خرف يفوت سبب دواء قابلاً لعكس تماماً' },
      { en: 'second sedative deepens confusion and falls risk further', ar: 'مهدئ ثانٍ يعمق تشوشاً وخطر سقوط أكثر بعد' },
      { en: 'Correct — new confusion after new drug demands review reporting', ar: 'صحيح — تشوش جديد بعد دواء جديد يستدعي إبلاغاً لمراجعة' },
      { en: 'restraint worsens distress without treating the drug cause', ar: 'تقييد يفاقم ضيقاً دون علاج سبب دوائي أصلاً' },
    ],
  },
  'q-L06-038-06': {
    vignette: { en: 'Older patient has repeated low glucose on long-acting sulfonylurea.', ar: 'مريض مسن لديه انخفاض سكر متكرر على سلفونيل يوريا طويلة.' },
    optionRationales: [
      { en: 'increasing dose worsens prolonged hypoglycaemia danger considerably more', ar: 'زيادة جرعة تفاقم خطر نقص سكر مطول كثيراً أكثر' },
      { en: 'ignoring recurrent lows risks falls and serious harm', ar: 'تجاهل انخفاضات متكررة يعرض لسقوط وضرر خطير جداً' },
      { en: 'adding another agent compounds hypoglycaemia risk even further', ar: 'إضافة عامل آخر يضاعف خطر نقص سكر أكثر' },
      { en: 'Correct — review of drug and dose prevents further prolonged episodes', ar: 'صحيح — مراجعة دواء وجرعة تمنع نوبات مطولة أخرى لاحقة' },
    ],
  },
  'q-L06-038-07': {
    vignette: { en: 'Pharmacist reviews each medicine on an older patient list.', ar: 'صيدلي يراجع كل دواء بقائمة مريض مسن مقيم.' },
    optionRationales: [
      { en: 'Correct — indication and dose questions test ongoing appropriateness directly', ar: 'صحيح — أسئلة داعٍ وجرعة تختبر ملاءمة مستمرة مباشرة فعلاً' },
      { en: 'price alone says nothing about clinical appropriateness here', ar: 'سعر وحده لا يقول شيئاً عن ملاءمة سريرية' },
      { en: 'full box may signal non-adherence, not appropriateness', ar: 'علبة ممتلئة قد تشير عدم التزام لا ملاءمة' },
      { en: 'leaflet reading does not validate indication or dose', ar: 'قراءة نشرة لا تثبت داعياً ولا جرعة مناسبة' },
    ],
  },
  'q-L06-038-08': {
    vignette: { en: 'Prescriber deprescribes medicines sequentially for an older patient review.', ar: 'واصف يوقف أدوية بالتتابع لمراجعة مريض مسن مقيم.' },
    optionRationales: [
      { en: 'saving money is not the clinical reason here', ar: 'توفير مال ليس سبباً سريرياً هنا لوقف متتابع' },
      { en: 'Correct — one change at a time reveals each effect', ar: 'صحيح — تغيير واحد كل مرة يكشف تأثير كل دواء' },
      { en: 'paperwork reduction does not justify sequential deprescribing approach', ar: 'تقليل أوراق لا يبرر نهج إيقاف متتابع للأدوية' },
      { en: 'avoiding discussion undermines shared decisions with patient', ar: 'تجنب نقاش يقوض قرارات مشتركة مع مريض مسن' },
    ],
  },
  'q-L06-038-09': {
    vignette: { en: 'Older patient cannot open a child-resistant medicine container at home.', ar: 'مريض مسن لا يستطيع فتح علبة دواء مقاومة أطفال بالمنزل.' },
    optionRationales: [
      { en: 'forcing it risks injury and still may fail', ar: 'إجبارها يعرض لإصابة وقد يفشل رغم ذلك تماماً' },
      { en: 'lid left off endangers visiting children in home', ar: 'غطاء متروك مفتوحاً يعرض أطفالاً زائرين بالمنزل لخطر' },
      { en: 'Correct — easier container plus carer teaching restores actual access', ar: 'صحيح — علبة أسهل مع تعليم مقدم رعاية يستعيد وصولاً فعلياً' },
      { en: 'stopping drug sacrifices needed therapy for packaging problem', ar: 'إيقاف دواء يضحي علاجاً لازماً لمشكلة تغليف فقط' },
    ],
  },
  'q-L06-038-10': {
    vignette: { en: 'Anticoagulated older patient falls and strikes their head hard.', ar: 'مريض مسن على مضاد تخثر يسقط ويضرب رأسه بقوة.' },
    optionRationales: [
      { en: 'double dose increases intracranial bleeding risk after head injury', ar: 'جرعة مضاعفة ترفع خطر نزف داخل جمجمة بعد إصابة' },
      { en: 'sending home misses delayed intracranial haemorrhage signs entirely', ar: 'إرسال منزل يفوت علامات نزف داخل جمجمة متأخر تماماً' },
      { en: 'ice alone cannot detect bleeding inside the skull', ar: 'ثلج وحده لا يكشف نزفاً داخل جمجمة مريض' },
      { en: 'Correct — assessment, escalation and monitoring detect early bleeding signs', ar: 'صحيح — تقييم وتصعيد ومراقبة تكشف علامات نزف مبكرة خطيرة' },
    ],
  },
  'q-L06-038-11': {
    vignette: { en: 'Older patient takes anticoagulant plus a newly bought painkiller.', ar: 'مريض مسن يأخذ مضاد تخثر مع مسكن اشتراه حديثاً.' },
    optionRationales: [
      { en: 'Correct — NSAID injures gastric mucosa while anticoagulation prevents clotting', ar: 'صحيح — مضاد التهاب يؤذي مخاطية معدة ومضاد تخثر يمنع تجلطاً' },
      { en: 'vitamin plus statin does not create bleeding synergy', ar: 'فيتامين مع ستاتين لا يخلق تآزر نزف خطيراً' },
      { en: 'inhaler plus nasal spray act locally, minimal bleeding', ar: 'بخاخ مع رذاذ أنف يعملان محلياً بنزف ضئيل' },
      { en: 'laxative plus softener does not impair clotting mechanisms', ar: 'ملين مع ملطف براز لا يضعف آليات تجلط' },
    ],
  },
  'q-L06-038-12': {
    vignette: { en: 'Family struggles with a four-times-daily medicine regimen at home.', ar: 'أسرة تعاني نظام دواء أربع مرات يومياً بالمنزل يومياً.' },
    optionRationales: [
      { en: 'changing timing alone may break drug level requirements', ar: 'تغيير توقيت وحده قد يكسر متطلبات مستوى دواء' },
      { en: 'Correct — prescriber discussion keeps pharmacology while simplifying licensed regimen', ar: 'صحيح — نقاش واصف يحفظ دوائية مع تبسيط نظام مرخص' },
      { en: 'halving doses undermines therapeutic levels without prescriber agreement', ar: 'تنصيف جرعات يقوض مستويات علاجية دون اتفاق واصف' },
      { en: 'refusing discussion leaves an unworkable regimen unchanged', ar: 'رفض نقاش يترك نظاماً غير عملي دون تغيير' },
    ],
  },
  // quiz-NV-L06-039 — Safe Storage and Handling of Medications — Practice Questions
  'q-L06-039-01': {
    vignette: { en: 'Nurse chooses storage for medicines on a sunny ward shelf.', ar: 'ممرضة تختار تخزين أدوية على رف جناح مشمس.' },
    optionRationales: [
      { en: 'bathroom heat and humidity degrade most stored medicines', ar: 'حرارة حمام ورطوبته تفسد معظم أدوية مخزنة هناك' },
      { en: 'freezing destroys many formulations unless specifically directed otherwise', ar: 'تجميد يدمر تركيبات كثيرة ما لم يوجه تحديداً بخلافه' },
      { en: 'direct sunlight accelerates degradation and reduces drug efficacy', ar: 'ضوء شمس مباشر يسرع تدهوراً ويقلل فعالية دواء' },
      { en: 'Correct — cool, dry, dark storage protects potency over time', ar: 'صحيح — تخزين بارد جاف مظلم يحمي فعالية عبر زمن' },
    ],
  },
  'q-L06-039-02': {
    vignette: { en: 'Ward medicine fridge contains staff lunches beside vaccine boxes.', ar: 'ثلاجة أدوية جناح تحوي غداء طاقم بجانب علب لقاحات.' },
    optionRationales: [
      { en: 'Correct — thermometer verifies stability; food risks temperature fluctuation contamination', ar: 'صحيح — ميزان حرارة يتحقق استقراراً وطعام يعرض لتقلب وتلوث' },
      { en: 'food storage compromises medicine fridge temperature control badly', ar: 'تخزين طعام يقوض ضبط حرارة ثلاجة أدوية بشدة' },
      { en: 'open door lets temperature rise outside safe range', ar: 'باب مفتوح يرفع حرارة خارج نطاق آمن مطلوب' },
      { en: 'no monitoring hides excursions that damage stored medicines', ar: 'غياب مراقبة يخفي انحرافات تتلف أدوية مخزنة بالثلاجة' },
    ],
  },
  'q-L06-039-03': {
    vignette: { en: 'Stock check finds expired tablets still on the ward shelf.', ar: 'فحص مخزون يجد أقراصاً منتهية ما تزال على رف جناح.' },
    optionRationales: [
      { en: 'using expired stock first risks ineffective treatment harm', ar: 'استخدام مخزون منتهٍ أولاً يعرض لعلاج غير فعال' },
      { en: 'Correct — immediate removal prevents accidental use of expired medicines', ar: 'صحيح — إزالة فورية تمنع استخداماً عرضياً لأدوية منتهية الصلاحية' },
      { en: 'teaching stock on shelf invites mistaken administration later', ar: 'مخزون تعليمي على رف يدعو إعطاءً خاطئاً لاحقاً' },
      { en: 'returning expired stock to patients is unsafe practice', ar: 'إعادة مخزون منتهٍ لمرضى ممارسة غير آمنة أبداً' },
    ],
  },
  'q-L06-039-04': {
    vignette: { en: 'Patient stores insulin during a very hot summer week.', ar: 'مريض يخزن إنسولين خلال أسبوع صيف شديد الحرارة.' },
    optionRationales: [
      { en: 'freezing destroys insulin structure and its glucose-lowering effect', ar: 'تجميد يدمر بنية إنسولين وتأثيره خافض سكر دم' },
      { en: 'hot car heat rapidly degrades insulin potency badly', ar: 'حرارة سيارة ساخنة تفسد فعالية إنسولين بسرعة شديدة' },
      { en: 'Correct — cool but unfrozen storage preserves insulin effectiveness properly', ar: 'صحيح — تخزين بارد دون تجميد يحفظ فعالية إنسولين سليماً' },
      { en: 'sunlight exposure heats and degrades insulin over time', ar: 'تعرض شمس يسخن إنسولين ويفسده عبر مرور زمن' },
    ],
  },
  'q-L06-039-05': {
    vignette: { en: 'Injectable solution looks cloudy although expiry date is valid.', ar: 'محلول حقن يبدو عكراً رغم صلاحية تاريخ انتهاء سارية.' },
    optionRationales: [
      { en: 'valid expiry never overrides abnormal cloudy appearance warning', ar: 'صلاحية سارية لا تلغي تحذير مظهر عكر غير طبيعي' },
      { en: 'warming cannot reverse contamination or degradation causing cloudiness', ar: 'تدفئة لا تعكس تلوثاً أو تدهوراً مسبباً عكارة محلول' },
      { en: 'diluting spreads possible contamination through the whole dose', ar: 'تخفيف ينشر تلوثاً محتملاً عبر جرعة كاملة معطاة' },
      { en: 'Correct — changed appearance means discard and report, never inject', ar: 'صحيح — تغير مظهر يعني تخلصاً وإبلاغاً لا حقناً أبداً' },
    ],
  },
  'q-L06-039-06': {
    vignette: { en: 'Two look-alike drug names sit side by side on shelf.', ar: 'اسما دواء متشابهان يجلسان جنباً لجنب على رف تخزين.' },
    optionRationales: [
      { en: 'Correct — physical separation with shelf alerts prevents selection errors', ar: 'صحيح — فصل مادي مع تنبيهات رف يمنع أخطاء اختيار دواء' },
      { en: 'memo alone fades from memory during busy rounds', ar: 'مذكرة وحدها تبهت ذاكرة أثناء جولات مزدحمة جداً' },
      { en: 'verbal reminder misses new and agency staff entirely', ar: 'تذكير شفهي يفوت طاقماً جديداً ووكالة تماماً غالباً' },
      { en: 'storing together maximises look-alike selection error risk', ar: 'تخزين معاً يعظم خطر خطأ اختيار متشابه أسماء' },
    ],
  },
  'q-L06-039-07': {
    vignette: { en: 'Patient brings own medicines onto the ward at admission.', ar: 'مريض يحضر أدويته الخاصة للجناح عند دخوله المستشفى.' },
    optionRationales: [
      { en: 'unlocked locker risks theft, confusion and unsupervised taking', ar: 'خزانة غير مقفلة تعرض لسرقة وارتباك وأخذ دون إشراف' },
      { en: 'Correct — safe documented storage keeps medicines accessible and accounted', ar: 'صحيح — تخزين آمن موثق يبقي أدوية متاحة ومحسوبة بدقة' },
      { en: 'silent discarding destroys property and medication history information', ar: 'تخلص صامت يدمر ممتلكات ومعلومة تاريخ أدوية مهمة' },
      { en: 'giving unchecked own medicines risks wrong dose errors', ar: 'إعطاء أدوية خاصة دون فحص يعرض لأخطاء جرعة' },
    ],
  },
  'q-L06-039-08': {
    vignette: { en: 'Nurse audits where ward medicines are being stored today.', ar: 'ممرضة تدقق أماكن تخزين أدوية جناح اليوم بعناية.' },
    optionRationales: [
      { en: 'locked cupboard is appropriate secure medicine storage area', ar: 'خزانة مقفلة منطقة تخزين أدوية آمنة مناسبة تماماً' },
      { en: 'monitored fridge suits temperature-sensitive medicines storage needs well', ar: 'ثلاجة مراقبة تناسب أدوية حساسة حرارة تخزيناً جيداً' },
      { en: 'Correct — bathroom humidity and heat fluctuations degrade stored medicines', ar: 'صحيح — رطوبة حمام وتقلبات حرارته تفسد أدوية مخزنة هناك' },
      { en: 'cool dry store protects medicines from degradation factors', ar: 'مخزن بارد جاف يحمي أدوية من عوامل تدهور' },
    ],
  },
  'q-L06-039-09': {
    vignette: { en: 'Emergency trolley drugs are checked on a regular schedule.', ar: 'أدوية عربة طوارئ تفحص وفق جدول منتظم معتمد.' },
    optionRationales: [
      { en: 'accounting counts alone miss expiry and missing items', ar: 'عد محاسبة وحده يفوت انتهاء وبنوداً مفقودة مهمة' },
      { en: 'storage space is irrelevant to emergency trolley readiness', ar: 'مساحة تخزين لا علاقة لها جاهزية عربة طوارئ' },
      { en: 'unchecked trolleys fail exactly when seconds matter most', ar: 'عربات غير مفحوصة تفشل حين تهم ثوانٍ أكثر' },
      { en: 'Correct — expired or missing stock delays life-saving emergency treatment', ar: 'صحيح — مخزون منتهٍ أو مفقود يؤخر علاج طوارئ منقذاً' },
    ],
  },
  'q-L06-039-10': {
    vignette: { en: 'Patient keeps leftover antibiotics at home for future illness.', ar: 'مريض يحتفظ مضادات حيوية متبقية بالمنزل لمرض مستقبلي محتمل.' },
    optionRationales: [
      { en: 'Correct — pharmacy return prevents misuse and supports proper disposal', ar: 'صحيح — إعادة صيدلية تمنع إساءة وتدعم تخلصاً سليماً آمناً' },
      { en: 'self-treating recurrence risks wrong drug and resistance', ar: 'علاج ذاتي لتكرار يعرض لدواء خاطئ ومقاومة بكتيرية' },
      { en: 'sharing antibiotics endangers family with allergy and resistance', ar: 'مشاركة مضادات تعرض أسرة لحساسية ومقاومة خطيرة جداً' },
      { en: 'fridge storage does not make leftovers safe treatment', ar: 'تخزين ثلاجة لا يجعل متبقيات علاجاً آمناً أبداً' },
    ],
  },
  'q-L06-039-11': {
    vignette: { en: 'Fridge vial was left out on the counter overnight.', ar: 'قارورة ثلاجة تركت خارجاً على سطح طوال ليل كامل.' },
    optionRationales: [
      { en: 'using quickly ignores unknown temperature excursion damage risk', ar: 'استخدام سريع يتجاهل خطر ضرر انحراف حرارة مجهول' },
      { en: 'Correct — stability information decides discard after temperature exposure objectively', ar: 'صحيح — معلومة استقرار تقرر تخلصاً بعد تعرض حرارة موضوعياً' },
      { en: 're-refrigerating cannot reverse degradation already caused overnight', ar: 'إعادة تبريد لا تعكس تدهوراً حدث طوال ليل' },
      { en: 'larger dose cannot compensate for degraded medicine safely', ar: 'جرعة أكبر لا تعوض دواءً متدهوراً بأمان أبداً' },
    ],
  },
  'q-L06-039-12': {
    vignette: { en: 'Ward reviews protection against medicine theft and misuse risks.', ar: 'جناح يراجع حماية ضد سرقة أدوية وإساءة استخدامها.' },
    optionRationales: [
      { en: 'open shelves invite theft despite faster access claims', ar: 'رفوف مفتوحة تدعو سرقة رغم ادعاء وصول أسرع' },
      { en: 'shared keys destroy accountability for missing medicine stock', ar: 'مفاتيح مشتركة تدمر مساءلة عن مخزون دواء مفقود' },
      { en: 'Correct — locked storage, named holders, checks make access accountable', ar: 'صحيح — تخزين مقفل وحاملون مسمون وفحوص تجعل وصولاً مسؤولاً' },
      { en: 'bedside storage exposes medicines to visitors and patients', ar: 'تخزين سرير يعرض أدوية لزوار ومرضى آخرين خطيراً' },
    ],
  },
  // quiz-NV-L06-040 — Medication Administration Record and Handover — Practice Questions
  'q-L06-040-01': {
    vignette: { en: 'Nurse finishes giving a dose during a busy medicine round.', ar: 'ممرضة تنهي إعطاء جرعة أثناء جولة أدوية مزدحمة.' },
    optionRationales: [
      { en: 'Correct — concurrent recording prevents another nurse repeating the dose', ar: 'صحيح — تسجيل متزامن يمنع ممرضة أخرى تكرار جرعة معطاة' },
      { en: 'end-of-shift recording relies on fallible memory alone', ar: 'تسجيل نهاية وردية يعتمد ذاكرة قابلة خطأ وحدها' },
      { en: 'recording before round claims events not yet happened', ar: 'تسجيل قبل جولة يدعي أحداثاً لم تحدث بعد' },
      { en: 'next-day recording leaves a dangerous duplicate-dose window', ar: 'تسجيل يوم تالٍ يترك نافذة جرعة مكررة خطيرة' },
    ],
  },
  'q-L06-040-02': {
    vignette: { en: 'Nurse pre-signs doses to save time before the round.', ar: 'ممرضة توقع جرعات مسبقاً لتوفير وقت قبل جولة أدوية.' },
    optionRationales: [
      { en: 'pre-recording is never good practice, however busy ward', ar: 'تسجيل مسبق ليس ممارسة جيدة مهما ازدحم جناح' },
      { en: 'Correct — recording ungiven dose falsifies the medication record entirely', ar: 'صحيح — تسجيل جرعة غير معطاة يزور سجل أدوية تماماً' },
      { en: 'busyness never makes falsifying administration records acceptable practice', ar: 'انشغال لا يجعل تزوير سجلات إعطاء مقبولاً أبداً' },
      { en: 'audit requires truthful records, not pre-signed false entries', ar: 'تدقيق يتطلب سجلات صادقة لا قيوداً موقعة زوراً' },
    ],
  },
  'q-L06-040-03': {
    vignette: { en: 'Paper medication record contains a writing error needing correction.', ar: 'سجل أدوية ورقي يحوي خطأ كتابة يحتاج تصحيحاً رسمياً.' },
    optionRationales: [
      { en: 'correction fluid obliterates original and destroys audit trail', ar: 'سائل تصحيح يطمس أصلاً ويدمر أثر تدقيق كاملاً' },
      { en: 'overwriting makes original entry illegible and suspicious looking', ar: 'كتابة فوق تجعل قيداً أصلياً غير مقروء ومريباً' },
      { en: 'Correct — single line keeps original legible with initials date', ar: 'صحيح — خط واحد يبقي أصلاً مقروءاً مع أحرف وتاريخ' },
      { en: 'removing page destroys record integrity and legal evidence', ar: 'إزالة صفحة تدمر سلامة سجل ودليلاً قانونياً مهماً' },
    ],
  },
  'q-L06-040-04': {
    vignette: { en: 'Night nurse receives handover about medicines for her patients.', ar: 'ممرضة ليل تستلم تسليم أدوية لمرضاها من وردية سابقة.' },
    optionRationales: [
      { en: 'stable alone tells next nurse nothing actionable tonight', ar: 'مستقر وحده لا يخبر ممرضة تالية شيئاً قابل تنفيذ' },
      { en: 'visiting times do not guide medication tasks ahead', ar: 'أوقات زيارة لا توجه مهام أدوية قادمة أبداً' },
      { en: 'meal menu is irrelevant to medicines still due', ar: 'قائمة طعام لا علاقة لها أدوية ما تزال مستحقة' },
      { en: 'Correct — given, due, withheld, running, new cover whole plan', ar: 'صحيح — معطى ومستحق ومحجوب وجارٍ وجديد يغطي خطة كاملة' },
    ],
  },
  'q-L06-040-05': {
    vignette: { en: 'Dose was given an hour ago but never recorded.', ar: 'جرعة أعطيت قبل ساعة لكنها لم تسجل أبداً بالمخطط.' },
    optionRationales: [
      { en: 'Correct — actual time recorded now prevents too-soon duplicate dosing', ar: 'صحيح — وقت فعلي مسجل الآن يمنع جرعة مكررة مبكرة' },
      { en: 'scheduled time alone misrepresents when dose actually happened', ar: 'وقت مجدول وحده يشوه متى حدثت جرعة فعلاً' },
      { en: 'leaving unrecorded invites another nurse to repeat dose', ar: 'ترك دون تسجيل يدعو ممرضة أخرى تكرار جرعة' },
      { en: 'recording omitted falsifies a dose actually given already', ar: 'تسجيل محذوفة يزور جرعة أعطيت فعلاً من قبل' },
    ],
  },
  'q-L06-040-06': {
    vignette: { en: 'Same prescribed drug is out of stock every shift.', ar: 'دواء موصوف نفسه نفد مخزونه كل وردية متتالية بالمستشفى.' },
    optionRationales: [
      { en: 'quiet skipping harms patient and hides supply failure', ar: 'تخطي صامت يضر مريضاً ويخفي فشل إمداد متكرراً' },
      { en: 'Correct — escalating pattern forces system fix for supply failure', ar: 'صحيح — تصعيد نمط يجبر نظاماً إصلاح فشل إمداد متكرر' },
      { en: 'substituting another drug exceeds nursing authority and safety', ar: 'استبدال دواء آخر يتجاوز صلاحية تمريض وسلامته تماماً' },
      { en: 'halving dose improvises therapy without prescriber order given', ar: 'تنصيف جرعة يرتجل علاجاً دون أمر واصف معطى' },
    ],
  },
  'q-L06-040-07': {
    vignette: { en: 'Electronic medication entry contains an error needing correction today.', ar: 'قيد أدوية إلكتروني يحوي خطأ يحتاج تصحيحاً اليوم رسمياً.' },
    optionRationales: [
      { en: 'deleting entry hides what was first recorded originally', ar: 'حذف قيد يخفي ما سجل أولاً أصلاً بالمخطط' },
      { en: 'asking another person breaks personal accountability for correction', ar: 'طلب شخص آخر يكسر مساءلة شخصية عن تصحيح' },
      { en: 'Correct — addendum keeps original visible for complete audit trail', ar: 'صحيح — إضافة تبقي أصلاً ظاهراً لأثر تدقيق كامل واضح' },
      { en: 'leaving wrong entry misleads every clinician reading later', ar: 'ترك قيد خاطئ يضلل كل طبيب يقرأ لاحقاً' },
    ],
  },
  'q-L06-040-08': {
    vignette: { en: 'Handover includes a new infusion and high-alert medicine tonight.', ar: 'تسليم يشمل تسريباً جديداً ودواءً عالي تنبيه الليلة بالمستشفى.' },
    optionRationales: [
      { en: 'room number errors rarely cause immediate patient harm', ar: 'أخطاء رقم غرفة نادراً تسبب ضرر مريض فورياً' },
      { en: 'linen stock has no bearing on medication safety', ar: 'مخزون بياضات لا علاقة له سلامة أدوية أبداً' },
      { en: 'menu choice does not need safety read-back verification', ar: 'اختيار قائمة لا يحتاج تحقق قراءة سلامة راجعة' },
      { en: 'Correct — infusion rate and high-alert drug errors harm immediately', ar: 'صحيح — أخطاء معدل تسريب ودواء عالي تنبيه تضر فوراً' },
    ],
  },
  'q-L06-040-09': {
    vignette: { en: 'Patient refuses a prescribed dose during the medicine round.', ar: 'مريض يرفض جرعة موصوفة أثناء جولة أدوية بالجناح.' },
    optionRationales: [
      { en: 'Correct — refusal with reason lets prescriber review the plan', ar: 'صحيح — رفض مع سبب يتيح واصفاً مراجعة خطة علاج' },
      { en: 'recording nothing makes dose simply disappear from view', ar: 'تسجيل لا شيء يجعل جرعة تختفي من نظر' },
      { en: 'recording given dose falsifies refusal that actually happened', ar: 'تسجيل جرعة معطاة يزور رفضاً حدث فعلاً بالمريض' },
      { en: 'doubling later punishes refusal and risks overdose harm', ar: 'مضاعفة لاحقاً تعاقب رفضاً وتعرض لجرعة زائدة خطيرة' },
    ],
  },
  'q-L06-040-10': {
    vignette: { en: 'Colleague asks nurse to sign for dose they gave.', ar: 'زميلة تطلب ممرضة توقيع جرعة أعطتها هي بنفسها.' },
    optionRationales: [
      { en: 'signing to help breaks accountability for that administration', ar: 'توقيع مساعدة يكسر مساءلة عن ذلك إعطاء دوائي' },
      { en: 'Correct — only giver signs, preserving individual responsibility for administration', ar: 'صحيح — معطٍ فقط يوقع حافظاً مسؤولية فردية عن إعطاء' },
      { en: 'signing later still falsely claims witnessing the dose', ar: 'توقيع لاحقاً ما يزال يدعي زوراً شهادة جرعة' },
      { en: 'signing both compounds false accountability for two doses', ar: 'توقيع الاثنين يضاعف مساءلة زائفة لجرعتين معطاتين فعلاً' },
    ],
  },
  'q-L06-040-11': {
    vignette: { en: 'Ward wants safer medication practice across every shift change.', ar: 'جناح يريد ممارسة أدوية أكثر أماناً عبر كل تبديل وردية.' },
    optionRationales: [
      { en: 'memory-based handover drops details under pressure and fatigue', ar: 'تسليم ذاكرة يسقط تفاصيل تحت ضغط وإرهاق طاقم' },
      { en: 'end-of-shift recording invites omissions and duplicate doses', ar: 'تسجيل نهاية وردية يدعو إغفالات وجرعات مكررة خطيرة' },
      { en: 'Correct — concurrent recording plus structured read-back closes shift gaps', ar: 'صحيح — تسجيل متزامن مع قراءة منظمة يغلق فجوات ورديات' },
      { en: 'skipping review when busy removes the safety net', ar: 'تخطي مراجعة عند انشغال يزيل شبكة أمان كاملة' },
    ],
  },
  'q-L06-040-12': {
    vignette: { en: 'Patient vomits after every dose of one particular drug.', ar: 'مريض يتقيأ بعد كل جرعة دواء معين واحد متكرراً.' },
    optionRationales: [
      { en: 'recording and continuing ignores a clear repeated pattern', ar: 'تسجيل ومتابعة يتجاهل نمطاً متكرراً واضحاً لدى مريض' },
      { en: 'bigger dose worsens vomiting and toxicity risk further', ar: 'جرعة أكبر تفاقم قيئاً وخطر سمية أكثر بعد' },
      { en: 'stopping all drugs sacrifices unrelated needed therapies unnecessarily', ar: 'إيقاف كل أدوية يضحي علاجات لازمة غير مرتبطة' },
      { en: 'Correct — raising pattern prompts review of drug and timing', ar: 'صحيح — رفع نمط يدفع مراجعة دواء وتوقيت إعطائه سريرياً' },
    ],
  },
  // quiz-NV-L06-041 — Clinical Integration and Case Synthesis in Pharmacology and Medication Safety — Practice Questions
  'q-L06-041-01': {
    vignette: { en: 'Patient creatinine rises steadily during treatment on the ward.', ar: 'كرياتينين مريض يرتفع بثبات أثناء علاج بالجناح الطبي.' },
    optionRationales: [
      { en: 'tablet colour is unaffected by rising creatinine values', ar: 'لون قرص لا يتأثر قيم كرياتينين مرتفعة أبداً' },
      { en: 'Correct — renally cleared drugs accumulate, needing dose interval review', ar: 'صحيح — أدوية مصفاة كلوياً تتراكم محتاجة مراجعة جرعة وفاصل' },
      { en: 'visiting policy has no link to kidney function', ar: 'سياسة زيارة لا صلة لها وظيفة كلى مريض' },
      { en: 'meal times do not change with creatinine rise', ar: 'أوقات طعام لا تتغير مع ارتفاع كرياتينين دم' },
    ],
  },
  'q-L06-041-02': {
    vignette: { en: 'Patient on warfarin starts a new antibiotic for infection.', ar: 'مريض على وارفارين يبدأ مضاداً حيوياً جديداً لعدوى مشخصة.' },
    optionRationales: [
      { en: 'INR does not always fall with antibiotic therapy', ar: 'INR لا ينخفض دائماً مع علاج مضاد حيوي' },
      { en: 'assuming no effect misses a well-known interaction risk', ar: 'افتراض غياب تأثير يفوت خطر تفاعل معروفاً جيداً' },
      { en: 'Correct — reduced vitamin K or metabolism raises bleeding risk', ar: 'صحيح — انخفاض فيتامين K أو استقلاب يرفع خطر نزف' },
      { en: 'antibiotic never replaces anticoagulation for the original indication', ar: 'مضاد حيوي لا يستبدل مضاد تخثر لداعٍ أصلي' },
    ],
  },
  'q-L06-041-03': {
    vignette: { en: 'Busy round includes several medicines with different timing urgency.', ar: 'جولة مزدحمة تشمل أدوية عديدة بإلحاح توقيت مختلف تماماً.' },
    optionRationales: [
      { en: 'multivitamin timing rarely affects treatment outcome that day', ar: 'توقيت فيتامينات نادراً يؤثر نتيجة علاج ذلك يوم' },
      { en: 'calcium supplement can usually wait within round safely', ar: 'مكمل كالسيوم يستطيع انتظاراً ضمن جولة بأمان عادة' },
      { en: 'fish oil capsule is not time-critical therapy today', ar: 'كبسولة زيت سمك ليست علاجاً حرج توقيت اليوم' },
      { en: 'Correct — antibiotic window delay reduces effectiveness against active infection', ar: 'صحيح — تأخير نافذة مضاد حيوي يقلل فعالية ضد عدوى نشطة' },
    ],
  },
  'q-L06-041-04': {
    vignette: { en: 'Nurse returns after giving medicine to evaluate patient response.', ar: 'ممرضة تعود بعد إعطاء دواء لتقييم استجابة مريض للعلاج.' },
    optionRationales: [
      { en: 'Correct — intended and unintended effects both are clinical findings', ar: 'صحيح — تأثيرات مقصودة وغير مقصودة كلاهما نتائج سريرية مهمة' },
      { en: 'filling chart without evaluation makes administration mere task', ar: 'ملء مخطط دون تقييم يجعل إعطاءً مهمة مجردة' },
      { en: 'pharmacy satisfaction is not purpose of patient monitoring', ar: 'رضا صيدلية ليس غرض مراقبة مريض بعد دواء' },
      { en: 'monitoring complements handover, never replaces communicating findings', ar: 'مراقبة تكمل تسليماً لا تستبدل إبلاغ نتائج أبداً' },
    ],
  },
  'q-L06-041-05': {
    vignette: { en: 'Patient on furosemide has low potassium on blood results.', ar: 'مريض على فوروسيميد لديه بوتاسيوم منخفض بنتائج دم حديثة.' },
    optionRationales: [
      { en: 'ignoring low potassium risks arrhythmia, especially with digoxin', ar: 'تجاهل بوتاسيوم منخفض يعرض لاضطراب نظم خاصة ديجوكسين' },
      { en: 'Correct — reporting, replacement plan and rhythm watching protect patient', ar: 'صحيح — إبلاغ وخطة تعويض ومراقبة نظم تحمي مريضاً فعلاً' },
      { en: 'more diuretic drives potassium even lower, worsening risk', ar: 'مدر أكثر يخفض بوتاسيوم أكثر مفاقماً خطر اضطراب' },
      { en: 'fluid restriction does not correct potassium deficit itself', ar: 'تقييد سوائل لا يصحح عجز بوتاسيوم نفسه أبداً' },
    ],
  },
  'q-L06-041-06': {
    vignette: { en: 'Medicine round overruns and nurse cannot finish on time.', ar: 'جولة أدوية تتجاوز وقتها وممرضة لا تنهي بموعدها المحدد.' },
    optionRationales: [
      { en: 'rushing everything invites wrong patient and dose errors', ar: 'استعجال كل شيء يدعو أخطاء مريض وجرعة خطيرة' },
      { en: 'skipping while recording given falsifies medication record completely', ar: 'تخطي مع تسجيل معطى يزور سجل أدوية تماماً' },
      { en: 'Correct — escalation and handover ensure outstanding tasks complete safely', ar: 'صحيح — تصعيد وتسليم يضمنان إكمال مهام متبقية بأمان كامل' },
      { en: 'leaving silently abandons due medicines without any cover', ar: 'مغادرة صامتة تهجر أدوية مستحقة دون أي تغطية' },
    ],
  },
  'q-L06-041-07': {
    vignette: { en: 'Patient on metformin develops vomiting and clear dehydration signs.', ar: 'مريض على ميتفورمين يصاب قيئاً وعلامات جفاف واضحة سريرياً.' },
    optionRationales: [
      { en: 'next dose during dehydration raises lactic acidosis risk', ar: 'جرعة تالية أثناء جفاف ترفع خطر حماض لاكتيكي' },
      { en: 'double dose compounds acidosis risk in dehydrated patient', ar: 'جرعة مضاعفة تضاعف خطر حماض بمريض جاف تماماً' },
      { en: 'fluid alone ignores continuing metformin risk during illness', ar: 'سائل وحده يتجاهل خطر ميتفورمين مستمراً أثناء مرض' },
      { en: 'Correct — holding as instructed and reporting allows prescriber review', ar: 'صحيح — حجب كما وجه وإبلاغ يتيحان مراجعة واصف آمنة' },
    ],
  },
  'q-L06-041-08': {
    vignette: { en: 'Severe pain patient received analgesia thirty minutes ago now.', ar: 'مريض ألم شديد تلقى مسكناً قبل ثلاثين دقيقة الآن.' },
    optionRationales: [
      { en: 'Correct — pain score and sedation both need reassessment together', ar: 'صحيح — درجة ألم وتهدئة كلاهما يحتاج إعادة تقييم معاً' },
      { en: 'recording and moving on misses effect and oversedation', ar: 'تسجيل ومضي يفوت تأثيراً وفرط تهدئة خطيراً محتملاً' },
      { en: 'second dose immediately risks stacking before peak effect', ar: 'جرعة ثانية فوراً تعرض لتكديس قبل ذروة تأثير' },
      { en: 'ignoring score leaves uncontrolled pain unevaluated and untreated', ar: 'تجاهل درجة يترك ألماً غير مسيطر دون تقييم' },
    ],
  },
  'q-L06-041-09': {
    vignette: { en: 'Patient on beta blocker has observations taken this morning.', ar: 'مريض على حاصر بيتا تؤخذ ملاحظاته هذا الصباح بالجناح.' },
    optionRationales: [
      { en: 'pulse in seventies is comfortably within normal range', ar: 'نبض بالسبعينات ضمن نطاق طبيعي مريح تماماً للمريض' },
      { en: 'Correct — symptomatic bradycardia with dizziness suggests excessive beta blockade', ar: 'صحيح — بطء نبض عرضي مع دوار يشير حصر بيتا مفرطاً' },
      { en: 'normal blood pressure reading needs no escalation today', ar: 'قراءة ضغط طبيعية لا تحتاج تصعيداً اليوم أبداً' },
      { en: 'normal temperature is unrelated to beta blocker effect', ar: 'حرارة طبيعية لا علاقة لها تأثير حاصر بيتا' },
    ],
  },
  'q-L06-041-10': {
    vignette: { en: 'Digoxin patient develops nausea, visual disturbance and slow pulse.', ar: 'مريض ديجوكسين يصاب غثياناً واضطراب رؤية ونبضاً بطيئاً واضحاً.' },
    optionRationales: [
      { en: 'giving dose adds to classic digoxin toxicity picture', ar: 'إعطاء جرعة يضيف صورة سمية ديجوكسين كلاسيكية خطيرة' },
      { en: 'double dose could precipitate fatal arrhythmia in toxicity', ar: 'جرعة مضاعفة قد تعجل اضطراب نظم قاتلاً بسمية' },
      { en: 'Correct — holding, escalating, checking level and potassium protects patient', ar: 'صحيح — حجب وتصعيد وفحص مستوى وبوتاسيوم يحمي مريضاً فعلاً' },
      { en: 'ignoring toxicity signs risks life-threatening cardiac arrhythmia soon', ar: 'تجاهل علامات سمية يعرض لاضطراب قلب مهدد حياة' },
    ],
  },
  'q-L06-041-11': {
    vignette: { en: 'Older patient takes diuretic, ACE inhibitor and NSAID together.', ar: 'مريض مسن يأخذ مدراً ومثبط ACE ومضاد التهاب معاً.' },
    optionRationales: [
      { en: 'vitamin and probiotic combination carries minimal organ risk', ar: 'تركيبة فيتامين وبروبيوتيك تحمل خطر عضو ضئيلاً جداً' },
      { en: 'nasal spray and inhaler act locally, low risk', ar: 'رذاذ أنف وبخاخ يعملان محلياً بخطر منخفض نسبياً' },
      { en: 'laxative and softener do not threaten kidney perfusion', ar: 'ملين وملطف لا يهددان إرواء كلى مريض مسن' },
      { en: 'Correct — triple combination reduces renal perfusion, risking acute injury', ar: 'صحيح — تركيبة ثلاثية تخفض إرواء كلوياً معرضة لإصابة حادة' },
    ],
  },
  'q-L06-041-12': {
    vignette: { en: 'Student summarises integrated medication practice after a ward placement.', ar: 'طالب يلخص ممارسة أدوية متكاملة بعد تدريب جناح سريري.' },
    optionRationales: [
      { en: 'Correct — assess, give safely, monitor, act closes the loop', ar: 'صحيح — تقييم وإعطاء آمن ومراقبة وتصرف يغلق حلقة رعاية' },
      { en: 'giving regardless of findings ignores patient condition changes', ar: 'إعطاء بغض نظر نتائج يتجاهل تغيرات حالة مريض' },
      { en: 'following chart without question misses errors and deterioration', ar: 'اتباع مخطط دون سؤال يفوت أخطاء وتدهوراً سريرياً' },
      { en: 'documenting and moving on abandons evaluation of effect', ar: 'توثيق ومضي يهجر تقييم تأثير دواء معطى تماماً' },
    ],
  },
  // quiz-NV-L06-042 — Pharmacology Review, Exam Preparation and Safety Synthesis — Practice Questions
  'q-L06-042-01': {
    vignette: { en: 'Exam candidate meets an unfamiliar medication question scenario today.', ar: 'مرشح امتحان يواجه سيناريو سؤال أدوية غير مألوف اليوم.' },
    optionRationales: [
      { en: 'guessing from name ignores safety principle being tested', ar: 'تخمين من اسم يتجاهل مبدأ سلامة مختبراً بالسؤال' },
      { en: 'longest option length has no reliable exam validity', ar: 'طول خيار أطول بلا صلاحية امتحان موثوقة أبداً' },
      { en: 'Correct — safe practice principles answer unfamiliar scenarios across drugs', ar: 'صحيح — مبادئ ممارسة آمنة تجيب سيناريوهات غير مألوفة عبر أدوية' },
      { en: 'skipping forfeits marks a principle could have earned', ar: 'تخطي يهدر درجات مبدأ كان سيكسبها مرشح بسهولة' },
    ],
  },
  'q-L06-042-02': {
    vignette: { en: 'Exam stem wording changes which answer the examiner expects.', ar: 'صياغة سؤال امتحان تغير إجابة يتوقعها ممتحن من مرشح.' },
    optionRationales: [
      { en: 'sometimes is vague and rarely defines expected sequence', ar: 'أحياناً غامضة ونادراً تحدد تسلسلاً متوقعاً بالإجابة الصحيحة' },
      { en: 'usually describes frequency, not priority order of actions', ar: 'عادة تصف تكراراً لا ترتيب أولوية إجراءات مطلوبة' },
      { en: 'perhaps signals uncertainty rather than a defined sequence', ar: 'ربما تشير عدم يقين لا تسلسلاً محدداً للإجراءات' },
      { en: 'Correct — first defines sequence; priority and best differ again', ar: 'صحيح — أولاً يحدد تسلسلاً وأولوية وأفضل يختلفان مجدداً بالمعنى' },
    ],
  },
  'q-L06-042-03': {
    vignette: { en: 'Two exam answers both look correct to the candidate.', ar: 'إجابتا امتحان تبدوان صحيحتين معاً لمرشح أثناء حل أسئلة.' },
    optionRationales: [
      { en: 'Correct — harm prevention and assessment outrank speed or paperwork', ar: 'صحيح — منع ضرر وتقييم يتفوقان سرعة أو أوراقاً إدارية' },
      { en: 'saving time never outranks patient safety in examinations', ar: 'توفير وقت لا يتفوق سلامة مريض بامتحانات أبداً' },
      { en: 'avoiding prescriber delays needed review and escalation decisions', ar: 'تجنب واصف يؤخر مراجعة وتصعيداً لازمين لقرارات علاج' },
      { en: 'documenting first delays assessing or protecting the patient', ar: 'توثيق أولاً يؤخر تقييم مريض أو حمايته سريرياً' },
    ],
  },
  'q-L06-042-04': {
    vignette: { en: 'Calculated dose is ten times the expected range entirely.', ar: 'جرعة محسوبة عشرة أضعاف نطاق متوقع تماماً بالحساب اليدوي.' },
    optionRationales: [
      { en: 'tenfold discrepancy is never a reassuring correct answer', ar: 'تفاوت عشرة أضعاف ليس إجابة صحيحة مطمئنة أبداً' },
      { en: 'Correct — decimal placement error classically produces tenfold dose discrepancies', ar: 'صحيح — خطأ موضع عشري ينتج كلاسيكياً تفاوت جرعة عشرة أضعاف' },
      { en: 'larger dose need never explains exact tenfold jump', ar: 'حاجة جرعة أكبر لا تفسر قفزة عشرة أضعاف' },
      { en: 'unitless answer ignores units causing decimal calculation errors', ar: 'إجابة بلا وحدة تتجاهل وحدات مسببة أخطاء حساب عشرية' },
    ],
  },
  'q-L06-042-05': {
    vignette: { en: 'Infusion reaction starts while patient is receiving intravenous medicine.', ar: 'تفاعل تسريب يبدأ أثناء تلقي مريض دواءً وريدياً بالمستشفى.' },
    optionRationales: [
      { en: 'documenting first lets reaction-causing infusion keep running longer', ar: 'توثيق أولاً يترك تسريباً مسبب تفاعل جارياً أطول' },
      { en: 'calling family does not limit drug exposure immediately', ar: 'اتصال أسرة لا يحد تعرض دواء فوراً أبداً' },
      { en: 'Correct — stopping infusion limits exposure while ABC assessed next', ar: 'صحيح — إيقاف تسريب يحد تعرضاً أثناء تقييم ABC تالياً' },
      { en: 'increasing rate delivers more offending drug even faster', ar: 'زيادة معدل توصل دواءً مسيئاً أكثر بسرعة أكبر' },
    ],
  },
  'q-L06-042-06': {
    vignette: { en: 'Calculated infusion volume is clearly impossible for the patient.', ar: 'حجم تسريب محسوب مستحيل بوضوح لمريض أمام ممرضة مسؤولة.' },
    optionRationales: [
      { en: 'nearest volume still gives an unverified wrong amount', ar: 'أقرب حجم ما يزال يعطي كمية خاطئة غير موثقة' },
      { en: 'rounding up worsens an already impossible volume calculation', ar: 'تقريب لأعلى يفاقم حساب حجم مستحيل أصلاً تماماً' },
      { en: 'another drug substitution exceeds order and nursing authority', ar: 'استبدال دواء آخر يتجاوز أمراً وصلاحية تمريض معاً' },
      { en: 'Correct — stopping to clarify prevents error from incorrect volume', ar: 'صحيح — توقف لتوضيح يمنع خطأ من حجم غير صحيح' },
    ],
  },
  'q-L06-042-07': {
    vignette: { en: 'Long-term therapy patient asks which drug needs gradual withdrawal.', ar: 'مريض علاج طويل يسأل أي دواء يحتاج سحباً تدريجياً آمناً.' },
    optionRationales: [
      { en: 'Correct — steroid suppression of adrenal axis risks insufficiency abruptly', ar: 'صحيح — كبت ستيرويد محوراً كظرياً يعرض لقصور مفاجئ خطير' },
      { en: 'antacid as needed has no withdrawal syndrome risk', ar: 'مضاد حموضة عند حاجة بلا خطر متلازمة انسحاب' },
      { en: 'saline nasal spray can stop without systemic withdrawal', ar: 'رذاذ أنف ملحي يوقف دون انسحاب جهازي خطير' },
      { en: 'vitamin stopping does not cause adrenal insufficiency crisis', ar: 'إيقاف فيتامين لا يسبب أزمة قصور كظري أبداً' },
    ],
  },
  'q-L06-042-08': {
    vignette: { en: 'Opioid patient has dangerously slow, shallow breathing after dose.', ar: 'مريض أفيوني لديه تنفس بطيء سطحي خطير بعد جرعة.' },
    optionRationales: [
      { en: 'adrenaline treats anaphylaxis, not opioid receptor respiratory depression', ar: 'أدرينالين يعالج تأقاً لا تثبيط تنفس مستقبل أفيوني' },
      { en: 'Correct — naloxone reverses opioid effect; observe for recurrence afterwards', ar: 'صحيح — نالوكسون يعكس تأثير أفيوني وراقب تكراراً بعدها دائماً' },
      { en: 'glucagon addresses hypoglycaemia, not opioid breathing depression', ar: 'غلوكاغون يعالج نقص سكر لا تثبيط تنفس أفيوني' },
      { en: 'vitamin K reverses warfarin, not opioid respiratory effects', ar: 'فيتامين K يعكس وارفارين لا تأثيرات تنفس أفيونية' },
    ],
  },
  'q-L06-042-09': {
    vignette: { en: 'Patient with swallowing difficulty needs tablets reviewed before crushing.', ar: 'مريض صعوبة بلع يحتاج مراجعة أقراص قبل سحقها له.' },
    optionRationales: [
      { en: 'dispersible tablets are designed to dissolve before swallowing', ar: 'أقراص قابلة تشتت مصممة تذوب قبل بلع مريض' },
      { en: 'chewable tablets are intended to be chewed safely', ar: 'أقراص مضغ مقصودة تمضغ بأمان قبل بلعها عادة' },
      { en: 'Correct — crushing modified-release destroys matrix, releasing whole dose suddenly', ar: 'صحيح — سحق ممتد تحرر يدمر مصفوفة مطلقاً جرعة كاملة فجأة' },
      { en: 'effervescent tablets dissolve in water by design safely', ar: 'أقراص فوارة تذوب بماء بتصميمها بأمان تام عادة' },
    ],
  },
  'q-L06-042-10': {
    vignette: { en: 'Anaphylaxis develops during an intravenous infusion on the ward.', ar: 'تأق يتطور أثناء تسريب وريدي بجناح مستشفى مزدحم اليوم.' },
    optionRationales: [
      { en: 'oral antihistamine never replaces adrenaline for threatened airway', ar: 'مضاد هيستامين فموي لا يستبدل أدرينالين لمجرى مهدد' },
      { en: 'slowing infusion continues allergen exposure during anaphylaxis reaction', ar: 'إبطاء تسريب يواصل تعرض مسبب حساسية أثناء تأق' },
      { en: 'documenting first delays life-saving adrenaline and airway care', ar: 'توثيق أولاً يؤخر أدرينالين منقذاً ورعاية مجرى هواء' },
      { en: 'Correct — stop infusion, intramuscular adrenaline as prescribed, airway first', ar: 'صحيح — أوقف تسريباً وأدرينالين عضلياً كما وصف ومجرى أولاً' },
    ],
  },
  'q-L06-042-11': {
    vignette: { en: 'Warfarin patient has high INR and visible new bruising.', ar: 'مريض وارفارين لديه INR مرتفع وكدمات جديدة ظاهرة بجلده.' },
    optionRationales: [
      { en: 'Correct — holding, escalating, preparing reversal addresses bleeding risk promptly', ar: 'صحيح — حجب وتصعيد وتحضير عكس يعالج خطر نزف فوراً' },
      { en: 'next dose deepens anticoagulation despite bruising warning signs', ar: 'جرعة تالية تعمق مضاد تخثر رغم علامات كدمات' },
      { en: 'increasing dose maximises haemorrhage risk in this patient', ar: 'زيادة جرعة تعظم خطر نزف بهذا مريض خطيراً' },
      { en: 'ignoring high INR with bruising invites serious bleeding', ar: 'تجاهل INR مرتفع مع كدمات يدعو نزفاً خطيراً' },
    ],
  },
  'q-L06-042-12': {
    vignette: { en: 'Experienced nurse reflects on habits protecting patients over career.', ar: 'ممرضة خبيرة تتأمل عادات تحمي مرضى عبر مسيرة مهنية.' },
    optionRationales: [
      { en: 'memory fails on tired days despite long experience', ar: 'ذاكرة تفشل أيام إرهاق رغم خبرة طويلة متراكمة' },
      { en: 'Correct — consistent checks and honest reporting protect patients daily', ar: 'صحيح — فحوص ثابتة وإبلاغ صادق يحميان مرضى يومياً فعلاً' },
      { en: 'skipping checks when experienced breeds complacency and errors', ar: 'تخطي فحوص عند خبرة يولد رضاً ذاتياً وأخطاء' },
      { en: 'avoiding difficult cases limits learning without improving safety', ar: 'تجنب حالات صعبة يحد تعلماً دون تحسين سلامة' },
    ],
  },
};
