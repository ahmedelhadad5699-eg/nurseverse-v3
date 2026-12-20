/**
 * Phase 136 question depth, batch 136 — quiz-NV-L05-027 (Venous Blood Sampling Basics — Practice Questions), quiz-NV-L05-028 (Urinary Catheterisation Care — Practice Questions), quiz-NV-L05-029 (Bladder Scanning and Intermittent Catheterisation — Practice Questions), quiz-NV-L05-030 (IV Cannula Care and Site Assessment — Practice Questions), quiz-NV-L05-031 (IV Fluids Basics and Infusion Monitoring — Practice Questions), quiz-NV-L05-032 (Oxygen Therapy Basics — Practice Questions).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH136_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L05-027 — Venous Blood Sampling Basics — Practice Questions
  'q-L05-027-01': {
    vignette: { en: 'Two patients similar names wait for morning blood sampling round.', ar: 'مريضان اسمان متشابهان ينتظران جولة أخذ عينات دم صباحية بالعنبر.' },
    optionRationales: [
      { en: 'bed number changes when patients move between ward beds', ar: 'رقم سرير يتغير عندما ينتقل مرضى بين أسرة عنبر مختلفة' },
      { en: 'diagnosis shared by many patients cannot identify individual safely', ar: 'تشخيص مشترك مرضى كثيرين لا يعرف فردا بأمان قبل عينة' },
      { en: 'request form alone may belong to wrong patient entirely', ar: 'نموذج طلب وحده قد يخص مريضا خاطئا تماما بجانب سرير' },
      { en: 'Correct — two identifiers checked against wristband and request form', ar: 'صحيح — معرفان يفحصان مقابل سوار معصم ونموذج طلب عينة دم مريض' },
    ],
  },
  'q-L05-027-02': {
    vignette: { en: 'Tourniquet remains tight while nurse searches for suitable vein.', ar: 'عاصبة تبقى مشدودة بينما تبحث ممرضة عن وريد مناسب للوخز.' },
    optionRationales: [
      { en: 'Correct — about a minute maximum avoids haemoconcentration falsely altering results', ar: 'صحيح — حوالي دقيقة كحد أقصى تتجنب تركيز دم يغير نتائج كاذبا' },
      { en: 'five minutes prolonged stasis concentrates cells and proteins falsely', ar: 'خمس دقائق ركود مطول يركز خلايا وبروتينات بشكل كاذب بالعينة' },
      { en: 'as long as needed ignores laboratory distortion from stasis', ar: 'طالما لزم يتجاهل تشويه مخبري من ركود وريدي مطول بالذراع' },
      { en: 'until tubes full may far exceed safe tourniquet time', ar: 'حتى تمتلئ أنابيب قد يتجاوز كثيرا وقت عاصبة آمن موصى' },
    ],
  },
  'q-L05-027-03': {
    vignette: { en: 'Alcohol cleaned venepuncture site still glistens wet before needle insertion.', ar: 'موضع وخز وريدي منظف كحول ما يزال يلمع مبللا قبل إدخال إبرة.' },
    optionRationales: [
      { en: 'wet alcohol stings patient and haemolyses blood sample cells', ar: 'كحول مبلل يلسع مريضا ويحلل خلايا عينة دم مأخوذة منه' },
      { en: 'Correct — allow alcohol dry fully before puncturing cleaned skin site', ar: 'صحيح — دع كحولا يجف تماما قبل وخز موضع جلد منظف معقم' },
      { en: 'dry swab wiping removes antiseptic and may recontaminate site', ar: 'مسح جاف يزيل مطهرا وقد يعيد تلوث موضع وخز وريد مريض' },
      { en: 'iodine substitution not needed when alcohol drying suffices', ar: 'استبدال يود غير لازم عندما يكفي جفاف كحول لتعقيم موضع' },
    ],
  },
  'q-L05-027-04': {
    vignette: { en: 'Blood cultures and several additive tubes requested same draw.', ar: 'مزارع دم وأنابيب إضافات عدة مطلوبة نفس سحب عينات دم مريض.' },
    optionRationales: [
      { en: 'EDTA first risks additive carryover contaminating culture bottles', ar: 'إيدتا أولا يخاطر بحمل إضافة يلوث قارورات مزرعة دم لاحقة' },
      { en: 'fluoride tube first risks additive contamination of cultures', ar: 'أنبوب فلورايد أولا يخاطر بتلوث إضافة لمزارع دم حساسة جدا' },
      { en: 'Correct — blood culture tubes first avoid contamination from other tubes', ar: 'صحيح — أنابيب مزرعة دم أولا تتجنب تلوثا من أنابيب إضافات أخرى' },
      { en: 'serum tubes before cultures risk contaminating sterile culture sample', ar: 'أنابيب مصل قبل مزارع تخاطر بتلوث عينة مزرعة معقمة حساسة' },
    ],
  },
  'q-L05-027-05': {
    vignette: { en: 'Warfarin patient venepuncture site oozes after needle withdrawal today.', ar: 'موضع وخز مريض وارفارين ينز بعد سحب إبرة اليوم بالعيادة.' },
    optionRationales: [
      { en: 'smaller needle alone does not prevent haematoma after withdrawal', ar: 'إبرة أصغر وحدها لا تمنع ورما دمويا بعد سحبها من وريد' },
      { en: 'sharp arm bending hides site and may increase bleeding', ar: 'ثني ذراع حاد يخفي موضعا وقد يزيد نزيف وخز وريد مريض' },
      { en: 'avoiding pressure to test clotting invites haematoma formation', ar: 'تجنب ضغط لاختبار تجلط يدعو تشكل ورم دموي بموضع وخز' },
      { en: 'Correct — firm pressure longer after removal controls anticoagulant oozing', ar: 'صحيح — ضغط ثابت أطول بعد إزالة يضبط نز مضاد تخثر موضع وخز' },
    ],
  },
  'q-L05-027-06': {
    vignette: { en: 'Dialysis patient arm has palpable arteriovenous fistula thrill present.', ar: 'ذراع مريض غسيل كلى لديها اهتزاز ناسور شرياني وريدي محسوس بالفحص.' },
    optionRationales: [
      { en: 'Correct — fistula arm must be avoided; dialysis access never needled casually', ar: 'صحيح — ذراع ناسور يجب تجنبها ومنفذ غسيل لا يوخز أبدا عابرا' },
      { en: 'antecubital fossa is usual venepuncture site when veins suitable', ar: 'حفرة مرفق موضع وخز معتاد عندما أوردة مناسبة وسليمة تماما' },
      { en: 'back hand veins acceptable alternative for blood sampling', ar: 'أوردة ظهر يد بديل مقبول لأخذ عينة دم مريض مناسب' },
      { en: 'forearm veins often suitable and preserve elbow veins later', ar: 'أوردة ساعد مناسبة غالبا وتحفظ أوردة مرفق لاستخدام لاحق محتمل' },
    ],
  },
  'q-L05-027-07': {
    vignette: { en: 'Patient bends elbow sharply holding cotton after blood draw.', ar: 'مريض يثني مرفقا بشدة ممسكا قطنا بعد سحب عينة دم منه.' },
    optionRationales: [
      { en: 'elbow discomfort minor beside bleeding and haematoma risk', ar: 'انزعاج مرفق ثانوي بجانب خطر نزيف وورم دموي موضع وخز' },
      { en: 'Correct — bending increases bleeding, haematoma and hides puncture site', ar: 'صحيح — ثني يزيد نزيفا وورما دمويا ويخفي موضع وخز وريد عن فحص' },
      { en: 'sample already collected cannot change by arm position', ar: 'عينة جمعت فعلا لا تتغير بوضع ذراع مريض بعد سحب' },
      { en: 'preference understates mechanical reason for straight firm pressure', ar: 'تفضيل يقلل سببا ميكانيكيا لضغط ثابت وذراع مستقيمة بعد وخز' },
    ],
  },
  'q-L05-027-08': {
    vignette: { en: 'Fasting patient pale sweaty and nauseated during blood draw.', ar: 'مريض صائم شاحب متعرق وغثيان أثناء سحب عينة دم صباحية منه.' },
    optionRationales: [
      { en: 'finishing quickly risks collapse and needle injury during faint', ar: 'إنهاء سريع يخاطر بانهيار وإصابة إبرة أثناء إغماء مريض صائم' },
      { en: 'sitting up worsens cerebral hypoperfusion during vasovagal faint episode', ar: 'جلوس منتصب يزيد نقص تروية دماغ أثناء نوبة إغماء وعائي مبهمي' },
      { en: 'Correct — stop draw, lay flat and manage as faint safely', ar: 'صحيح — أوقف سحبا واستلق مسطحا وعامل كإغماء بأمان مع مراقبة مجرى هواء' },
      { en: 'immediate water risks aspiration before alert safe swallowing returns', ar: 'ماء فوري يخاطر بشفط قبل عودة يقظة وبلع آمن لمريض مغشى' },
    ],
  },
  'q-L05-027-09': {
    vignette: { en: 'Student shakes filled blood tube vigorously to mix additive.', ar: 'طالب يهز أنبوب دم ممتلئا بقوة لخلط إضافة مخبرية داخله.' },
    optionRationales: [
      { en: 'shaking is not faster safe mixing for blood cells', ar: 'هز ليس خلطا آمنا أسرع لخلايا دم عينة مخبرية حساسة' },
      { en: 'label mixing nonsense; additive mixing is actual purpose', ar: 'خلط ملصق عبث وخلط إضافة غرض فعلي لقلب أنبوب بلطف' },
      { en: 'warming blood is not purpose and may damage sample', ar: 'تدفئة دم ليست غرضا وقد تتلف عينة مخبرية مأخوذة من مريض' },
      { en: 'Correct — shaking haemolyses red cells and makes results inaccurate', ar: 'صحيح — هز يحلل خلايا حمراء ويجعل نتائج مخبرية غير دقيقة لعينة دم' },
    ],
  },
  'q-L05-027-10': {
    vignette: { en: 'Used needle drops onto clinic floor beside patient chair.', ar: 'إبرة مستعملة تسقط على أرضية عيادة بجوار كرسي مريض جالس للفحص.' },
    optionRationales: [
      { en: 'Correct — retrieve safely with forceps, dispose sharps container immediately afterwards', ar: 'صحيح — استرجع بأمان بملقط وتخلص حاوية أدوات حادة فورا بعدها مباشرة' },
      { en: 'hand pickup risks needlestick from unseen needle tip orientation', ar: 'التقاط يد يخاطر بوخز إبرة من اتجاه طرف غير مرئي بأرضية' },
      { en: 'leaving housekeeping transfers hidden sharps injury risk to cleaners', ar: 'ترك عمال نظافة ينقل خطر إصابة حادة مخفية لمنظفين غير منتبهين' },
      { en: 'kicking aside hides needle and endangers feet and cleaners', ar: 'ركل جانبا يخفي إبرة ويعرض أقداما ومنظفين لخطر وخز حاد' },
    ],
  },
  'q-L05-027-11': {
    vignette: { en: 'Infusion running left arm and blood tests requested now.', ar: 'تسريب جار ذراع يسار وفحوص دم مطلوبة الآن لمريض عنبر طبي.' },
    optionRationales: [
      { en: 'drawing below line silently risks diluted inaccurate sample results', ar: 'سحب أسفل خط صامتا يخاطر بنتائج عينة مخففة غير دقيقة مخبريا' },
      { en: 'Correct — use other arm, or specific policy for line sample', ar: 'صحيح — استخدم ذراعا أخرى أو سياسة محددة لعينة خط وريدي مطلوبة' },
      { en: 'above line drawing draws infusate diluting blood sample', ar: 'سحب فوق خط يسحب سائل تسريب يخفف عينة دم مريض مخبريا' },
      { en: 'permanent infusion stopping harms treatment without clinical order given', ar: 'إيقاف تسريب دائم يضر علاجا دون أمر سريري معطى من فريق' },
    ],
  },
  'q-L05-027-12': {
    vignette: { en: 'Nurse finishes venepuncture holding used needle near sharps container.', ar: 'ممرضة تنهي وخزا ممسكة إبرة مستعملة قرب حاوية أدوات حادة بالعربة.' },
    optionRationales: [
      { en: 'one-handed recapping still risks needlestick during cap alignment', ar: 'إعادة غطاء يد واحدة ما تزال تخاطر بوخز أثناء محاذاة غطاء' },
      { en: 'trolley placement leaves exposed needle for next person', ar: 'وضع عربة يترك إبرة مكشوفة لشخص تال يلامس سطح عمل' },
      { en: 'Correct — immediate sharps disposal without recapping prevents needlestick injury', ar: 'صحيح — تخلص حاد فوري دون إعادة غطاء يمنع إصابة وخز إبرة طاقم' },
      { en: 'bending needle creates sharps hazard and possible splash', ar: 'ثني إبرة يخلق خطرا حادا وتناثر دم محتمل على طاقم' },
    ],
  },
  // quiz-NV-L05-028 — Urinary Catheterisation Care — Practice Questions
  'q-L05-028-01': {
    vignette: { en: 'Catheterised patient mobilising and drinking well after surgery recovery.', ar: 'مريض مقسطر يتحرك ويشرب جيدا بعد تعافي جراحة حديثة بالعنبر.' },
    optionRationales: [
      { en: 'Correct — daily review gets catheter out early once indication ends', ar: 'صحيح — مراجعة يومية تخرج قسطرة مبكرا فور انتهاء داع بقائها بالمثانة' },
      { en: 'weekly review adds avoidable infection-risk catheter days unnecessarily', ar: 'مراجعة أسبوعية تضيف أيام قسطرة خطر عدوى يمكن تجنبها دون داع' },
      { en: 'discharge review leaves catheter throughout admission without reassessment', ar: 'مراجعة خروج تترك قسطرة طوال إقامة دون إعادة تقييم حاجة فعلية' },
      { en: 'complaint-only review misses silent infection risk accumulation daily', ar: 'مراجعة شكوى فقط تفوت تراكم خطر عدوى صامت يوميا بقسطرة باقية' },
    ],
  },
  'q-L05-028-02': {
    vignette: { en: 'Catheter bag hanging above bladder during patient transfer between beds.', ar: 'كيس قسطرة معلق فوق مثانة أثناء نقل مريض بين أسرة عنبر.' },
    optionRationales: [
      { en: 'above bladder drainage reverses, causing backflow toward bladder', ar: 'تصريف فوق مثانة يعكس اتجاهه مسببا ارتجاعا نحو مثانة مريض مقسطر' },
      { en: 'Correct — below bladder and off floor permits gravity drainage safely', ar: 'صحيح — أسفل مثانة وبعيد أرضية يسمح بتصريف جاذبية آمن لبول مثانة' },
      { en: 'bed placement risks backflow, kinking and patient lying tubing', ar: 'وضع سرير يخاطر بارتجاع وانثناء واستلقاء مريض على أنبوب تصريف' },
      { en: 'drip stand height may exceed bladder and reverse drainage', ar: 'ارتفاع حامل تسريب قد يتجاوز مثانة ويعكس تصريف بول كيس' },
    ],
  },
  'q-L05-028-03': {
    vignette: { en: 'Catheter bag nearly full and pulling on tubing overnight.', ar: 'كيس قسطرة ممتلئ تقريبا ويشد أنبوب تصريف أثناء ليل عنبر هادئ.' },
    optionRationales: [
      { en: 'completely full risks backflow, disconnection and tubing traction', ar: 'ممتلئ تماما يخاطر بارتجاع وانفصال وشد أنبوب قسطرة مثانة مريض' },
      { en: 'emptying empty bag wastes effort and breaks routine unnecessarily', ar: 'إفراغ كيس فارغ يهدر جهدا ويكسر روتينا دون حاجة سريرية حقيقية' },
      { en: 'Correct — empty about two-thirds full before weight causes problems', ar: 'صحيح — أفرغ حوالي ثلثي امتلاء قبل سبب وزن مشاكل تصريف وشد' },
      { en: 'weekly emptying allows overflow, backflow and infection risk', ar: 'إفراغ أسبوعي يسمح بفيض وارتجاع وخطر عدوى مسالك بولية خطيرة' },
    ],
  },
  'q-L05-028-04': {
    vignette: { en: 'Nurse performs daily meatal care for catheterised older patient.', ar: 'ممرضة تؤدي عناية صماخ يومية لمريض مسن مقسطر بعنبر طبي عام.' },
    optionRationales: [
      { en: 'strong antiseptic irritates mucosa and not routine meatal care', ar: 'مطهر قوي يهيج غشاء مخاطيا وليس عناية صماخ روتينية يومية للمريض' },
      { en: 'alcohol dries and stings delicate meatal tissue unnecessarily', ar: 'كحول يجفف ويلسع نسيج صماخ حساس دون داع سريري حقيقي' },
      { en: 'hydrogen peroxide damages mucosa and is not routine care', ar: 'بيروكسيد هيدروجين يتلف غشاء مخاطيا وليس عناية روتينية لصماخ قسطرة' },
      { en: 'Correct — soap and water routine washing protects without mucosal irritation', ar: 'صحيح — غسل روتيني صابون وماء يحمي دون تهيج غشاء مخاطي حساس للصماخ' },
    ],
  },
  'q-L05-028-05': {
    vignette: { en: 'Catheter patient febrile with suprapubic pain during evening observations.', ar: 'مريض قسطرة محموم ألم فوق عانة أثناء ملاحظات مسائية بعنبر طبي.' },
    optionRationales: [
      { en: 'Correct — assess, port specimen and escalate possible catheter-associated infection', ar: 'صحيح — قيم وعينة منفذ وصعد عدوى مرتبطة بقسطرة محتملة لفريق علاجي' },
      { en: 'bag change observation misses systemic infection needing escalation', ar: 'تغيير كيس وملاحظة يفوتان عدوى جهازية تحتاج تصعيدا طبيا عاجلا' },
      { en: 'antiseptic irrigation irritates bladder and delays infection assessment', ar: 'ري مطهر يهيج مثانة ويؤخر تقييم عدوى جهازية لدى مريض محموم' },
      { en: 'catheter removal without order may cause retention and trauma', ar: 'إزالة قسطرة دون أمر قد تسبب احتباسا وصدمة إحليل مريض مقسطر' },
    ],
  },
  'q-L05-028-06': {
    vignette: { en: 'Catheter not draining and bladder scan shows full bladder.', ar: 'قسطرة لا تصرف ومسح مثانة يظهر مثانة ممتلئة لدى مريض متألم.' },
    optionRationales: [
      { en: 'pressing bladder risks trauma and does not clear blockage', ar: 'ضغط مثانة يخاطر بصدمة ولا يزيل انسداد قسطرة تصريف بول' },
      { en: 'Correct — check kinks and dependent loops, escalate replacement or irrigation', ar: 'صحيح — افحص انثناءات وحلقات متدلية وصعد استبدالا أو ريا مأمورا طبيا' },
      { en: 'diuretic adds urine to obstructed full bladder worsening pain', ar: 'مدر بول يضيف بولا لمثانة ممتلئة مسدودة ويزيد ألم مريض احتباس' },
      { en: 'clamping tubing worsens retention and bladder overdistension injury', ar: 'إغلاق أنبوب يزيد احتباسا وإصابة فرط تمدد مثانة ممتلئة بالبول' },
    ],
  },
  'q-L05-028-07': {
    vignette: { en: 'Nurse empties catheter bag into patient-specific measuring jug carefully.', ar: 'ممرضة تفرغ كيس قسطرة بإبريق قياس خاص مريض بعناية شديدة اليوم.' },
    optionRationales: [
      { en: 'opening junction breaks closed system and introduces organisms', ar: 'فتح وصلة يكسر نظاما مغلقا ويدخل كائنات لقسطرة مثانة معقمة' },
      { en: 'spout touching jug contaminates outlet and drainage system', ar: 'فوهة تلامس إبريقا تلوث مخرجا ونظام تصريف قسطرة بول مريض' },
      { en: 'Correct — separate outlet emptied without spout touching anything else', ar: 'صحيح — مخرج منفصل يفرغ دون لمس فوهة أي شيء آخر حوله' },
      { en: 'bedpan emptying risks splash and cross-patient contamination routes', ar: 'إفراغ مبولة يخاطر بتناثر وطرق تلوث متقاطع بين مرضى عنبر' },
    ],
  },
  'q-L05-028-08': {
    vignette: { en: 'Catheter urine cloudy but patient afebrile and comfortable today.', ar: 'بول قسطرة عكر لكن مريض بلا حمى ومرتاح اليوم بالعنبر الطبي.' },
    optionRationales: [
      { en: 'cloudy urine can reflect colonisation, not always normal', ar: 'بول عكر قد يعكس استعمارا وليس طبيعيا دائما لدى مقسطر' },
      { en: 'antibiotics can act urine; issue is unnecessary treatment', ar: 'مضادات قد تعمل ببول والقضية علاج غير ضروري لاستعمار بلا أعراض' },
      { en: 'laboratory error does not explain cloudy catheter urine appearance', ar: 'خطأ مخبري لا يفسر مظهر بول قسطرة عكر لدى مريض مقسطر' },
      { en: 'Correct — asymptomatic colonisation common; antibiotics breed resistant organisms unnecessarily', ar: 'صحيح — استعمار بلا أعراض شائع ومضادات تربي كائنات مقاومة دون فائدة علاجية' },
    ],
  },
  'q-L05-028-09': {
    vignette: { en: 'Catheter removed morning and patient still not voided evening.', ar: 'قسطرة أزيلت صباحا ومريض لم يتبول بعد مساء بعنبر جراحي عام.' },
    optionRationales: [
      { en: 'Correct — assess retention, scan bladder and escalate ordered response', ar: 'صحيح — قيم احتباسا وامسح مثانة وصعد استجابة مأمورة من فريق علاجي' },
      { en: 'waiting next shift prolongs painful bladder overdistension risk', ar: 'انتظار وردية تالية يطيل خطر فرط تمدد مثانة مؤلم لمريض محتبس' },
      { en: 'immediate reinsertion without assessment adds trauma and infection', ar: 'إعادة إدخال فورية دون تقييم تضيف صدمة وعدوى إحليل مريض' },
      { en: 'fluid restriction worsens dehydration without relieving urinary retention', ar: 'تقييد سوائل يزيد جفافا دون تخفيف احتباس بول مثانة ممتلئة مؤلمة' },
    ],
  },
  'q-L05-028-10': {
    vignette: { en: 'Patient pulls catheter tubing and blood appears at meatus.', ar: 'مريض يشد أنبوب قسطرة ودم يظهر عند صماخ إحليل خارجي مؤلم.' },
    optionRationales: [
      { en: 'forceful irrigation worsens urethral trauma and bleeding injury', ar: 'ري قوي يزيد صدمة إحليل ونزيف إصابة قسطرة مشدودة بمثانة مريض' },
      { en: 'Correct — secure tubing, assess traction trauma and escalate clinical review', ar: 'صحيح — ثبت أنبوبا وقيم صدمة شد وصعد مراجعة سريرية لفريق علاجي' },
      { en: 'catheter removal may worsen traumatised urethra without specialist assessment', ar: 'إزالة قسطرة قد تزيد إحليلا مصدوما دون تقييم أخصائي مسالك بولية' },
      { en: 'blood at meatus is trauma sign, never expected ignoring', ar: 'دم صماخ علامة صدمة لا يتوقع تجاهلها أبدا برعاية قسطرة' },
    ],
  },
  'q-L05-028-11': {
    vignette: { en: 'Ward round identifies catheter no longer indicated for one patient.', ar: 'جولة عنبر تحدد قسطرة لم تعد مبررة لمريض واحد بين مرضى مقسطرين.' },
    optionRationales: [
      { en: 'urinary obstruction still needs catheter drainage until relieved', ar: 'انسداد بول ما يزال يحتاج تصريف قسطرة حتى يزال سببه الأساسي' },
      { en: 'hourly critical-care measurement still justifies catheter while required', ar: 'قياس عناية حرجة ساعي ما يزال يبرر قسطرة أثناء حاجته السريرية' },
      { en: 'Correct — mobilising, drinking, no retention means indication has ended', ar: 'صحيح — تحرك وشرب ولا احتباس يعني انتهاء داع بقاء قسطرة مثانة' },
      { en: 'urine-contaminated sacral wound may still need catheter diversion', ar: 'جرح عجزي ملوث بول قد يحتاج تحويل قسطرة لحماية التئامه مؤقتا' },
    ],
  },
  'q-L05-028-12': {
    vignette: { en: 'Infection prevention nurse audits catheter bundle compliance across ward.', ar: 'ممرضة مكافحة عدوى تدقق امتثال حزمة قسطرة عبر عنبر طبي كامل اليوم.' },
    optionRationales: [
      { en: 'weekly change breaks closed system and adds trauma risk', ar: 'تغيير أسبوعي يكسر نظاما مغلقا ويضيف خطر صدمة إحليل مريض' },
      { en: 'routine antiseptic irrigation irritates bladder, not preventive bundle', ar: 'ري مطهر روتيني يهيج مثانة وليس حزمة وقاية عدوى قسطرة معتمدة' },
      { en: 'prophylactic antibiotics select resistance without preventing colonisation reliably', ar: 'مضادات وقائية تنتقي مقاومة دون منع استعمار بموثوقية كافية لمرضى مقسطرين' },
      { en: 'Correct — daily review, closed system, dependent drainage, hygiene measures together', ar: 'صحيح — مراجعة يومية ونظام مغلق وتصريف متدل وإجراءات نظافة معا بانتظام' },
    ],
  },
  // quiz-NV-L05-029 — Bladder Scanning and Intermittent Catheterisation — Practice Questions
  'q-L05-029-01': {
    vignette: { en: 'Patient suprapubic discomfort and uncertain whether bladder is full.', ar: 'مريض انزعاج فوق عانة وغير مؤكد هل مثانته ممتلئة بالبول فعلا.' },
    optionRationales: [
      { en: 'scan cannot diagnose urinary infection organism or sensitivity', ar: 'مسح لا يشخص كائن عدوى بولية أو حساسيته لمضادات حيوية' },
      { en: 'Correct — scan estimates bladder volume without catheterising patient unnecessarily', ar: 'صحيح — مسح يقدر حجم مثانة دون قسطرة مريض دون داع سريري حقيقي' },
      { en: 'kidney function needs blood and urine laboratory tests', ar: 'وظيفة كلى تحتاج فحوص دم وبول مخبرية لا مسح مثانة' },
      { en: 'scan does not replace culture when infection suspected', ar: 'مسح لا يستبدل مزرعة عند اشتباه عدوى مسالك بولية لدى مريض' },
    ],
  },
  'q-L05-029-02': {
    vignette: { en: 'Neurogenic bladder patient chooses intermittent catheterisation programme at home.', ar: 'مريض مثانة عصبية يختار برنامج قسطرة متقطعة بمنزله بعد تدريب تمريضي متخصص.' },
    optionRationales: [
      { en: 'intermittent device not left in place lowers infection', ar: 'جهاز متقطع لا يترك بمكانه يخفض عدوى مقارنة قسطرة دائمة' },
      { en: 'hygiene still essential every intermittent catheterisation to prevent infection', ar: 'نظافة ما تزال أساسية كل قسطرة متقطعة لمنع عدوى مسالك بولية' },
      { en: 'Correct — no indwelling device means reduced infection route overall', ar: 'صحيح — غياب جهاز دائم يعني طريق عدوى أقل عموما لمثانة عصبية مدبرة' },
      { en: 'women also use intermittent catheterisation for neurogenic bladder', ar: 'نساء يستخدمن أيضا قسطرة متقطعة لمثانة عصبية عند حاجة سريرية مناسبة' },
    ],
  },
  'q-L05-029-03': {
    vignette: { en: 'Catheter meets resistance during insertion in older male patient.', ar: 'قسطرة تقابل مقاومة أثناء إدخال لدى مريض ذكر مسن بعنبر مسالك.' },
    optionRationales: [
      { en: 'pushing firmly causes urethral trauma and false passage', ar: 'دفع بقوة يسبب صدمة إحليل وممرا كاذبا بنسيج مجرى بول مريض' },
      { en: 'larger catheter worsens obstruction and urethral injury risk', ar: 'قسطرة أكبر تزيد انسدادا وخطر إصابة إحليل ضيق أو متضخم بروستاتا' },
      { en: 'forceful reinsertion repeats trauma after resistance already signalled danger', ar: 'إعادة إدخال قوية تكرر صدمة بعد إشارة مقاومة لخطر واضح' },
      { en: 'Correct — stop and reassess; never force catheter against resistance', ar: 'صحيح — توقف وأعد تقييم ولا تجبر قسطرة أبدا ضد مقاومة إحليل' },
    ],
  },
  'q-L05-029-04': {
    vignette: { en: 'Residual volume measured after voiding during bladder retraining programme.', ar: 'حجم متبق قيس بعد تبول أثناء برنامج إعادة تدريب مثانة مريض تأهيل.' },
    optionRationales: [
      { en: 'Correct — residual guides catheterisation frequency needed to empty bladder safely', ar: 'صحيح — متبق يوجه تكرار قسطرة لازم لتفريغ مثانة بأمان وانتظام يومي' },
      { en: 'kidney function not measured by bladder residual volume', ar: 'وظيفة كلى لا تقاس بحجم متبق مثانة بعد تبول مريض' },
      { en: 'infection prediction only ignores emptying schedule and pressure', ar: 'تنبؤ عدوى فقط يتجاهل جدول تفريغ وضغط مثانة ممتلئة مزمنا' },
      { en: 'fluid chart still records intake and output separately', ar: 'مخطط سوائل ما يزال يسجل مدخولا ونتاجا منفصلين لرعاية مريض يومية' },
    ],
  },
  'q-L05-029-05': {
    vignette: { en: 'Patient no void eight hours with lower abdominal discomfort.', ar: 'مريض لا تبول ثماني ساعات مع انزعاج بطن سفلي واضح ومؤلم تدريجيا.' },
    optionRationales: [
      { en: 'diuretic worsens full obstructed bladder pain and distension', ar: 'مدر بول يزيد ألم وانتفاخ مثانة ممتلئة مسدودة مخرج تبول مريض' },
      { en: 'Correct — scan bladder first and act according to measured result', ar: 'صحيح — امسح مثانة أولا وتصرف وفق نتيجة مقاسة لحجم بول محتبس' },
      { en: 'waiting longer risks overdistension injury and severe discomfort', ar: 'انتظار أطول يخاطر بإصابة فرط تمدد وانزعاج شديد لمريض محتبس بول' },
      { en: 'fluid restriction does not relieve retention already present', ar: 'تقييد سوائل لا يخفف احتباسا موجودا فعلا بمثانة ممتلئة مؤلمة للمريض' },
    ],
  },
  'q-L05-029-06': {
    vignette: { en: 'Spinal injury patient planned intermittent catheterisation before discharge home.', ar: 'مريض إصابة عمود فقري خطط قسطرة متقطعة قبل خروج لمنزل أسرته قريبا.' },
    optionRationales: [
      { en: 'hourly intensive measurement needs indwelling catheter, not intermittent', ar: 'قياس مكثف ساعي يحتاج قسطرة دائمة لا متقطعة بين قياسات دقيقة' },
      { en: 'urethral obstruction prevents safe intermittent catheter passage repeatedly', ar: 'انسداد إحليل يمنع مرور قسطرة متقطعة آمن مرارا لمثانة مريض محتبس' },
      { en: 'Correct — neurogenic spinal bladder suits planned intermittent emptying programme', ar: 'صحيح — مثانة عصبية عمود فقري تناسب برنامج تفريغ متقطع مخطط بانتظام يومي' },
      { en: 'unstable pelvic fracture risks urethral injury with catheterisation', ar: 'كسر حوض غير مستقر يخاطر بإصابة إحليل مع قسطرة بولية متكررة' },
    ],
  },
  'q-L05-029-07': {
    vignette: { en: 'Spinal cord injury patient severe headache hypertension during catheterisation.', ar: 'مريض إصابة حبل شوكي صداع شديد وارتفاع ضغط أثناء قسطرة بولية مخططة.' },
    optionRationales: [
      { en: 'continuing quickly prolongs autonomic dysreflexia trigger and danger', ar: 'متابعة سريعة تطيل محفز خلل انعكاس ذاتي وخطر ارتفاع ضغط شديد' },
      { en: 'antihypertensive continuing procedure misses emergency trigger removal priority', ar: 'خافض ضغط مع متابعة إجراء يفوت أولوية إزالة محفز طارئ خطير' },
      { en: 'documenting observing delays emergency treatment for autonomic dysreflexia', ar: 'توثيق وملاحظة يؤخران علاج طارئ لخلل انعكاس ذاتي مهدد للحياة' },
      { en: 'Correct — stop procedure and escalate immediately as autonomic dysreflexia', ar: 'صحيح — أوقف إجراء وصعد فورا كخلل انعكاس ذاتي طارئ يحتاج علاجا عاجلا' },
    ],
  },
  'q-L05-029-08': {
    vignette: { en: 'Patient learning self-catheterisation before discharge to home care setting.', ar: 'مريض يتعلم قسطرة ذاتية قبل خروج لرعاية منزلية مع أسرته الداعمة يوميا.' },
    optionRationales: [
      { en: 'Correct — hand hygiene, technique, anatomy and equipment storage teaching essential', ar: 'صحيح — نظافة يد وتقنية وتشريح وتخزين معدات تعليم أساسي لقسطرة ذاتية آمنة' },
      { en: 'frequency alone leaves unsafe technique and contamination risks', ar: 'تكرار وحده يترك تقنية غير آمنة ومخاطر تلوث عدوى مسالك بولية' },
      { en: 'catheter size alone cannot teach safe self-catheterisation practice', ar: 'حجم قسطرة وحده لا يعلم ممارسة قسطرة ذاتية آمنة لمريض منزلي' },
      { en: 'nurse-only approach fails discharge independence goal for patient', ar: 'نهج ممرضة فقط يفشل هدف استقلال خروج مريض لرعاية ذاتية منزلية' },
    ],
  },
  'q-L05-029-09': {
    vignette: { en: 'After catheterisation urine visibly bloody and patient reports pain.', ar: 'بعد قسطرة بول دموي واضح ومريض يبلغ ألما أثناء تبول لاحق بالعنبر.' },
    optionRationales: [
      { en: 'trace pink tip may be minor, monitor context', ar: 'أثر وردي طرف قد يكون بسيطا وراقب سياق حالة مريض سريريا' },
      { en: 'Correct — visible blood with pain suggests trauma or infection', ar: 'صحيح — دم واضح مع ألم يوحي بصدمة أو عدوى مسالك بولية تحتاج إبلاغا' },
      { en: 'clear yellow urine is expected reassuring catheterisation result', ar: 'بول أصفر صاف نتيجة قسطرة مطمئنة متوقعة بعد تفريغ مثانة ممتلئة' },
      { en: 'mild discomfort relief indicates successful bladder emptying achieved', ar: 'تخفيف انزعاج خفيف يشير لتفريغ مثانة ناجح حقق راحة مريض محتبس' },
    ],
  },
  'q-L05-029-10': {
    vignette: { en: 'Bladder scan large volume but patient feels no urge.', ar: 'مسح مثانة حجم كبير لكن مريض لا يشعر إلحاح تبول إطلاقا اليوم.' },
    optionRationales: [
      { en: 'absent sensation explains mismatch; scan should not dismissed', ar: 'غياب إحساس يفسر عدم تطابق ولا ينبغي رفض مسح مثانة كبير' },
      { en: 'waiting symptoms risks overdistension where sensation is absent', ar: 'انتظار أعراض يخاطر بفرط تمدد حيث إحساس مثانة غائب تماما لدى مريض' },
      { en: 'Correct — report retention; absent sensation masks full bladder danger', ar: 'صحيح — أبلغ احتباسا فغياب إحساس يخفي خطر مثانة ممتلئة غير محسوسة للمريض' },
      { en: 'fluid restriction does not empty already retained bladder', ar: 'تقييد سوائل لا يفرغ مثانة محتبسة فعلا بحجم كبير خطير على جدارها' },
    ],
  },
  'q-L05-029-11': {
    vignette: { en: 'Long-term intermittent catheterisation patient reviews infection prevention plan annually.', ar: 'مريض قسطرة متقطعة طويلة يراجع خطة منع عدوى سنويا بعيادة مسالك بولية.' },
    optionRationales: [
      { en: 'prophylactic antibiotics breed resistance without addressing technique causes', ar: 'مضادات وقائية تربي مقاومة دون معالجة أسباب تقنية قسطرة متكررة ملوثة' },
      { en: 'daily catheter changes misunderstanding; intermittent catheters are single-use', ar: 'تغيير قسطرة يومي سوء فهم وقسطرات متقطعة أحادية استخدام عادة بالممارسة' },
      { en: 'fluid restriction concentrates urine and may worsen infection', ar: 'تقييد سوائل يركز بولا وقد يزيد عدوى مسالك بولية لدى مريض' },
      { en: 'Correct — clean technique, full emptying, fluids and residual-based schedule', ar: 'صحيح — تقنية نظيفة وتفريغ كامل وسوائل وجدول مبني متبق مثانة مقاس' },
    ],
  },
  'q-L05-029-12': {
    vignette: { en: 'Two catheterisation attempts fail in patient with retention discomfort.', ar: 'محاولتا قسطرة تفشلان لدى مريض انزعاج احتباس بول مثانة ممتلئة مؤلمة.' },
    optionRationales: [
      { en: 'Correct — stop attempts and escalate more experienced clinician help', ar: 'صحيح — أوقف محاولات وصعد مساعدة طبيب أكثر خبرة بقسطرة صعبة إحليل' },
      { en: 'third forceful attempt increases urethral trauma and bleeding', ar: 'محاولة ثالثة قوية تزيد صدمة إحليل ونزيف مجرى بول مريض محتبس' },
      { en: 'larger size worsens narrow or obstructed urethral passage', ar: 'حجم أكبر يزيد ضيق أو انسداد مرور إحليل قسطرة بولية صعبة' },
      { en: 'leaving without plan abandons painful urinary retention untreated', ar: 'ترك دون خطة يتخلى عن احتباس بول مؤلم غير معالج لمريض محتاج' },
    ],
  },
  // quiz-NV-L05-030 — IV Cannula Care and Site Assessment — Practice Questions
  'q-L05-030-01': {
    vignette: { en: 'Cannula site checked before antibiotic infusion starts this morning.', ar: 'موضع قنية فحص قبل بدء تسريب مضاد حيوي هذا الصباح بعنبر طبي.' },
    optionRationales: [
      { en: 'once daily misses phlebitis developing between infusion administrations', ar: 'مرة يوميا تفوت التهاب وريد يتطور بين إعطاءات تسريب متكررة للمريض' },
      { en: 'pain-only checking misses silent infiltration in sedated patients', ar: 'فحص ألم فقط يفوت تسربا صامتا لدى مرضى مهدئين لا يبلغون' },
      { en: 'Correct — every shift and before each infusion catches problems early', ar: 'صحيح — كل وردية وقبل كل تسريب يلتقط مشاكل موضع قنية مبكرا قبل ضرر' },
      { en: 'insertion-only check ignores later phlebitis, infiltration and leakage', ar: 'فحص إدخال فقط يتجاهل التهاب وريد وتسربا لاحقين بموضع قنية وريدية' },
    ],
  },
  'q-L05-030-02': {
    vignette: { en: 'Cannula vein red warm with palpable cord along arm.', ar: 'وريد قنية أحمر دافئ مع حبل محسوس على طول ذراع مريض مؤلمة.' },
    optionRationales: [
      { en: 'cool pale swelling suggests infiltration, not vein inflammation', ar: 'تورم بارد شاحب يوحي بتسرب لا التهاب وريد قنية مؤلم محمر' },
      { en: 'clear leaking fluid indicates infiltration or disconnection problem', ar: 'سائل صاف متسرب يشير لتسرب نسيج أو مشكلة انفصال خط وريدي' },
      { en: 'blocked catheter alone does not define phlebitis inflammatory signs', ar: 'قسطرة مسدودة وحدها لا تعرف علامات التهاب وريد التهابية محمرة دافئة' },
      { en: 'Correct — redness, warmth and cord along vein characterise phlebitis', ar: 'صحيح — احمرار ودفء وحبل على طول وريد يميز التهاب وريد قنية' },
    ],
  },
  'q-L05-030-03': {
    vignette: { en: 'Infusion fluid swelling cool skin around cannula insertion site.', ar: 'سائل تسريب تورم جلد بارد حول موضع إدخال قنية وريدية بذراع مريض.' },
    optionRationales: [
      { en: 'Correct — infiltration is fluid leaking into surrounding tissue outside vein', ar: 'صحيح — تسرب سائل يتسرب لنسيج محيط خارج وريد قنية إدخال طرفية' },
      { en: 'blood infection is systemic complication, not local infiltration definition', ar: 'عدوى دم مضاعفة جهازية ليست تعريف تسرب موضعي حول قنية وريدية' },
      { en: 'blocked cannula prevents flow rather than leaking tissue', ar: 'قنية مسدودة تمنع تدفقا بدل تسرب سائل لنسيج محيط بموضع إدخال' },
      { en: 'allergic reaction causes systemic signs, not cool local swelling', ar: 'تفاعل تحسسي يسبب علامات جهازية لا تورما موضعيا باردا حول قنية' },
    ],
  },
  'q-L05-030-04': {
    vignette: { en: 'Vesicant infusion site swelling suspected extravasation during chemotherapy administration.', ar: 'موضع تسريب مهيج نسيج تورم اشتباه تسرب خارج وريد أثناء إعطاء علاج كيميائي.' },
    optionRationales: [
      { en: 'flushing pushes more vesicant into tissue worsening necrosis', ar: 'غسل يدفع مهيجا أكثر لنسيج ويزيد نخر جلد حول قنية وريدية' },
      { en: 'Correct — stop infusion immediately and do not flush line', ar: 'صحيح — أوقف تسريبا فورا ولا تغسل خطا وريديا متسربا لنسيج محيط مؤلم' },
      { en: 'faster rate delivers more tissue-damaging drug outside vein', ar: 'معدل أسرع يوصل دواء مدمر نسيج أكثر خارج وريد مريض مصاب' },
      { en: 'immediate heat may worsen some extravasations; protocol first', ar: 'حرارة فورية قد تزيد بعض تسربات وبروتوكول دواء أولا قبل أي كمادة' },
    ],
  },
  'q-L05-030-05': {
    vignette: { en: 'Cannula site painful swollen while infusion still flowing apparently.', ar: 'موضع قنية مؤلم متورم بينما تسريب ما يزال يتدفق ظاهريا بذراع مريض.' },
    optionRationales: [
      { en: 'slowing rate continues infiltrating fluid into surrounding tissue', ar: 'إبطاء معدل يتابع تسرب سائل لنسيج محيط بموضع قنية وريدية مؤلمة' },
      { en: 'warm compress continuing infusion masks infiltration and worsens swelling', ar: 'كمادة دافئة مع متابعة تسريب تخفي تسربا وتزيد تورم نسيج محيط' },
      { en: 'Correct — stop infusion, assess site, remove cannula if infiltrated', ar: 'صحيح — أوقف تسريبا وقيم موضعا وأزل قنية إذا تسرب سائل لنسيج' },
      { en: 'flowing line can still infiltrate tissue around vein', ar: 'خط متدفق قد يتسرب رغم ذلك لنسيج حول وريد قنية طرفية' },
    ],
  },
  'q-L05-030-06': {
    vignette: { en: 'Sedated patient receiving vesicant drug through peripheral cannula line.', ar: 'مريض مهدأ يتلقى دواء مهيج نسيج عبر خط قنية طرفية بعنبر عناية.' },
    optionRationales: [
      { en: 'saline lock no pain needs routine, not extra, checks', ar: 'قفل ملحي بلا ألم يحتاج فحوصا روتينية لا إضافية مكثفة لموضع قنية' },
      { en: 'discharge-ready patient usually no vesicant infusion risk present', ar: 'مريض جاهز خروج عادة لا خطر تسريب مهيج نسيج حاضر لديه حاليا' },
      { en: 'healed site no longer carries active extravasation risk', ar: 'موضع ملتئم لم يعد يحمل خطر تسرب نشط خارج وريد مريض' },
      { en: 'Correct — sedation hides pain and vesicant rapidly causes necrosis', ar: 'صحيح — تهدئة تخفي ألما ومهيج نسيج يسبب نخرا بسرعة عند تسربه خارج وريد' },
    ],
  },
  'q-L05-030-07': {
    vignette: { en: 'Cannula no longer needed after oral medicines restarted successfully.', ar: 'قنية لم تعد لازمة بعد إعادة أدوية فموية بنجاح لمريض متعاف بالعنبر.' },
    optionRationales: [
      { en: 'Correct — remove unnecessary cannula and document site condition afterwards', ar: 'صحيح — أزل قنية غير لازمة ووثق حالة موضع بعد إزالتها من وريد مريض' },
      { en: 'keeping just in case adds bloodstream infection risk', ar: 'حفظ احتياطا يضيف خطر عدوى مجرى دم دون فائدة علاجية حالية' },
      { en: 'week-long capped cannula invites phlebitis and infection complications', ar: 'قنية مغطاة أسبوعا تدعو التهاب وريد ومضاعفات عدوى مجرى دم خطيرة' },
      { en: 'daily flushing leaving cannula maintains unnecessary foreign body risk', ar: 'غسل يومي وترك قنية يحافظ خطر جسم غريب غير لازم بوريد مريض' },
    ],
  },
  'q-L05-030-08': {
    vignette: { en: 'Transparent dressing allows cannula site inspection without removal disturbance.', ar: 'ضمادة شفافة تسمح فحص موضع قنية دون إزعاج إزالة متكررة لضمادة معقمة.' },
    optionRationales: [
      { en: 'thick gauze hides redness, swelling and leakage from view', ar: 'شاش سميك يخفي احمرارا وتورما وتسربا عن رؤية فحص موضع قنية' },
      { en: 'Correct — transparent sterile dated dressing permits inspection and monitoring safely', ar: 'صحيح — ضمادة شفافة معقمة مؤرخة تسمح فحصا ومراقبة بأمان لموضع قنية وريدية' },
      { en: 'cotton wool pad obscures site and sheds fibres', ar: 'وسادة قطن تحجب موضعا وتسقط أليافا قرب إدخال قنية وريدية طرفية' },
      { en: 'no dressing exposes insertion site to contamination and movement', ar: 'غياب ضمادة يعرض موضع إدخال لتلوث وحركة قنية داخل وريد مريض' },
    ],
  },
  'q-L05-030-09': {
    vignette: { en: 'Redness tracks up forearm away from cannula puncture point.', ar: 'احمرار يمتد ساعدا بعيدا عن نقطة وخز قنية وريدية بذراع مريض مؤلمة.' },
    optionRationales: [
      { en: 'bruising only check misses tracking phlebitis along vein', ar: 'فحص كدمات فقط يفوت التهاب وريد ممتدا على طول وريد ذراع' },
      { en: 'other arm comparison useful but not main reason', ar: 'مقارنة ذراع أخرى مفيدة لكنها ليست سببا رئيسيا لفحص طرف كامل' },
      { en: 'Correct — phlebitis redness tracks along vein away from puncture', ar: 'صحيح — احمرار التهاب وريد يمتد على طول وريد بعيدا عن وخز قنية' },
      { en: 'policy skin check generic; vein tracking is clinical reason', ar: 'فحص جلد سياسة عام وامتداد وريد سبب سريري لفحص طرف كامل' },
    ],
  },
  'q-L05-030-10': {
    vignette: { en: 'Extravasation protocol directs aspiration before cannula removal step today.', ar: 'بروتوكول تسرب خارج وريد يوجه شفطا قبل خطوة إزالة قنية اليوم بعيادة علاج.' },
    optionRationales: [
      { en: 'immediate removal ignoring protocol loses aspiration opportunity limiting injury', ar: 'إزالة فورية تجاهل بروتوكول تفقد فرصة شفط تحد إصابة نسيج مهيج' },
      { en: 'flushing first pushes vesicant further into surrounding tissue', ar: 'غسل أولا يدفع مهيج نسيج أبعد لنسيج محيط بموضع قنية متسربة' },
      { en: 'ice regardless drug may worsen extravasation needing warmth', ar: 'ثلج بغض نظر دواء قد يزيد تسربا يحتاج دفئا وفق بروتوكول خاص' },
      { en: 'Correct — follow drug protocol, aspirate directed, remove and escalate', ar: 'صحيح — اتبع بروتوكول دواء واشفط كما يوجه وأزل وصعد حالة تسرب' },
    ],
  },
  'q-L05-030-11': {
    vignette: { en: 'Foot cannula in patient with poor peripheral circulation disease.', ar: 'قنية قدم لدى مريض مرض دورة طرفية ضعيفة وساق باردة شاحبة مؤلمة.' },
    optionRationales: [
      { en: 'Correct — question foot site; distal poor perfusion risks serious injury', ar: 'صحيح — تساءل موضع قدم فتروية طرفية ضعيفة تخاطر بإصابة خطيرة لنسيج قدم' },
      { en: 'convenience does not justify distal site in poor circulation', ar: 'راحة لا تبرر موضعا طرفيا بدورة دموية ضعيفة لقدم مريض معرض نسيج' },
      { en: 'faster infusion increases extravasation tissue injury risk greatly', ar: 'تسريب أسرع يزيد خطر إصابة نسيج تسرب خارج وريد قدم ضعيفة تروية' },
      { en: 'tight bandage further impairs already poor foot perfusion', ar: 'ضمادة ضيقة تضعف أكثر تروية قدم ضعيفة فعلا لدى مريض دورة طرفية' },
    ],
  },
  'q-L05-030-12': {
    vignette: { en: 'Ward audits cannula harm prevention bundle during safety rounds.', ar: 'عنبر يدقق حزمة منع ضرر قنية أثناء جولات سلامة أسبوعية للمرضى المنومين.' },
    optionRationales: [
      { en: 'daily changing regardless adds insertion trauma and infection opportunities', ar: 'تغيير يومي بغض نظر يضيف صدمة إدخال وفرص عدوى مجرى دم' },
      { en: 'Correct — shift checks, transparent dated dressing, prompt removal, protocol response', ar: 'صحيح — فحوص وردية وضمادة شفافة مؤرخة وإزالة سريعة واستجابة بروتوكول لمشاكل موضع' },
      { en: 'routine antibiotics select resistance and do not prevent phlebitis', ar: 'مضادات روتينية تنتقي مقاومة ولا تمنع التهاب وريد قنية طرفية مؤلمة' },
      { en: 'large syringe flushing only ignores inspection and removal', ar: 'غسل حقنة كبيرة فقط يتجاهل فحصا وإزالة قنية غير لازمة بوريد' },
    ],
  },
  // quiz-NV-L05-031 — IV Fluids Basics and Infusion Monitoring — Practice Questions
  'q-L05-031-01': {
    vignette: { en: 'Potassium infusion prescribed slowly with cardiac monitoring on ward.', ar: 'تسريب بوتاسيوم موصوف ببطء مع مراقبة قلب بعنبر طبي عام للمرضى المنومين.' },
    optionRationales: [
      { en: 'sodium chloride crystalloid may be bolused when prescribed appropriately', ar: 'كلوريد صوديوم بلوري قد يعطى دفعة عند وصفه مناسبا لحالة مريض' },
      { en: 'balanced crystalloid may be bolused for volume resuscitation indications', ar: 'بلوري متوازن قد يعطى دفعة لدواع إنعاش حجم دم مريض ناقص' },
      { en: 'dextrose fluid is not potassium bolus danger described', ar: 'سائل دكستروز ليس خطر دفعة بوتاسيوم موصوف بمعدل سريع قلبي خطير' },
      { en: 'Correct — potassium-containing fluid never bolused; rapid potassium causes fatal arrhythmia', ar: 'صحيح — سائل محتوي بوتاسيوم لا يعطى دفعة أبدا وبوتاسيوم سريع يسبب اضطراب نظم قاتل' },
    ],
  },
  'q-L05-031-02': {
    vignette: { en: 'Patient breathless crackles raised neck veins after intravenous fluids.', ar: 'مريض ضيق نفس خراخر أوردة رقبة مرتفعة بعد سوائل وريدية كثيرة بالعنبر.' },
    optionRationales: [
      { en: 'Correct — breathlessness, crackles and raised jugular pressure indicate fluid overload', ar: 'صحيح — ضيق نفس وخراخر وضغط وداجي مرتفع تشير لحمل سوائل زائد بالجسم' },
      { en: 'dry mucosa weight loss point toward fluid deficit instead', ar: 'جفاف أغشية وفقد وزن يشيران لنقص سوائل بدل حمل زائد بالجسم' },
      { en: 'low pressure tachycardia suggest hypovolaemia, not volume excess', ar: 'ضغط منخفض وتسارع قلب يوحيان بنقص حجم لا زيادة سوائل جسم' },
      { en: 'oliguria thirst suggest deficit or poor perfusion state', ar: 'قلة بول وعطش يوحيان بنقص أو حالة تروية ضعيفة لأعضاء جسم' },
    ],
  },
  'q-L05-031-03': {
    vignette: { en: 'Potassium infusion and cardiac patient fluids require precise rate control.', ar: 'تسريب بوتاسيوم وسوائل مريض قلب تتطلب ضبط معدل دقيق بمضخة تسريب معايرة.' },
    optionRationales: [
      { en: 'all fluids pump claim overstates; precision need varies', ar: 'ادعاء مضخة كل سوائل مبالغ وحاجة دقة تتفاوت حسب دواء ومريض' },
      { en: 'Correct — pump essential potassium infusions and cardiac renal disease patients', ar: 'صحيح — مضخة أساسية تسريبات بوتاسيوم ومرضى قلب وكلى حساسين لخطأ معدل صغير' },
      { en: 'saline only misses potassium precision danger requiring pump', ar: 'ملحي فقط يفوت خطر دقة بوتاسيوم يتطلب مضخة تسريب مضبوطة معدل' },
      { en: 'oral fluids never use intravenous infusion pump device', ar: 'سوائل فموية لا تستخدم أبدا جهاز مضخة تسريب وريدي لضبط معدلها' },
    ],
  },
  'q-L05-031-04': {
    vignette: { en: 'Dextrose infusion bag checked before administration to fasting patient.', ar: 'كيس تسريب دكستروز فحص قبل إعطائه لمريض صائم بعنبر جراحي عام اليوم.' },
    optionRationales: [
      { en: 'dextrose fluid provides no meaningful sodium potassium electrolytes', ar: 'سائل دكستروز لا يوفر إلكتروليتات صوديوم بوتاسيوم ذات معنى علاجي للمريض' },
      { en: 'colloid expansion requires large molecules staying intravascular space', ar: 'توسيع غروي يتطلب جزيئات كبيرة تبقى مساحة داخل أوعية دموية للمريض' },
      { en: 'Correct — dextrose mainly water and little glucose distributing widely', ar: 'صحيح — دكستروز أساسا ماء وقليل جلوكوز يتوزع واسعا بأنسجة جسم مريض صائم' },
      { en: 'clotting factors come blood products, not dextrose solution', ar: 'عوامل تجلط تأتي منتجات دم لا محلول دكستروز وريدي شفاف بسيط' },
    ],
  },
  'q-L05-031-05': {
    vignette: { en: 'Fast saline infusion patient becomes breathless sitting in bed.', ar: 'مريض تسريب ملحي سريع يصبح ضيق نفس جالسا بسرير عنبر طبي مزدحم.' },
    optionRationales: [
      { en: 'faster finishing worsens overload causing breathlessness and crackles', ar: 'إنهاء أسرع يزيد حملا زائدا مسببا ضيق نفس وخراخر رئة مريض' },
      { en: 'lying flat worsens pulmonary congestion and breathlessness severity', ar: 'استلقاء مسطح يزيد احتقان رئة وشدة ضيق نفس مريض محمل سوائل' },
      { en: 'recording continuing delays overload treatment and escalation review', ar: 'تسجيل ومتابعة يؤخران علاج حمل زائد وتصعيد مراجعة طبية عاجلة للمريض' },
      { en: 'Correct — slow or stop ordered, sit up, saturation, escalate', ar: 'صحيح — أبطئ أو أوقف كما أمر وأجلس وافحص تشبعا وصعد حالة مريض' },
    ],
  },
  'q-L05-031-06': {
    vignette: { en: 'Pump infused volume disagrees substantially with fluid chart record.', ar: 'حجم مضخة مسرب يختلف كثيرا عن سجل مخطط سوائل مريض عنبر طبي.' },
    optionRationales: [
      { en: 'Correct — check site, bag and settings; correct and report discrepancy', ar: 'صحيح — افحص موضعا وكيسا وإعدادات وصحح وأبلغ اختلاف حجم تسريب مسجل' },
      { en: 'changing chart matching hides infiltration or setting error', ar: 'تغيير مخطط لمطابقة يخفي تسرب نسيج أو خطأ إعداد مضخة تسريب' },
      { en: 'large discrepancy is not rounding; resolve cause promptly', ar: 'اختلاف كبير ليس تقريبا وحل سببه بسرعة قبل متابعة تسريب سوائل' },
      { en: 'stopping all fluids without assessment may harm patient', ar: 'إيقاف كل سوائل دون تقييم قد يضر مريضا يحتاج علاجا وريديا مستمرا' },
    ],
  },
  'q-L05-031-07': {
    vignette: { en: 'Potassium infusion running and nurse reviews observation priorities carefully.', ar: 'تسريب بوتاسيوم جار وممرضة تراجع أولويات ملاحظة بعناية أثناء جولة عنبر ليلية.' },
    optionRationales: [
      { en: 'urine colour does not monitor potassium cardiac conduction effects', ar: 'لون بول لا يراقب آثار بوتاسيوم على توصيل قلب مريض مسرب' },
      { en: 'Correct — cardiac rhythm monitoring detects potassium conduction disturbance early', ar: 'صحيح — مراقبة نظم قلب تكشف اضطراب توصيل بوتاسيوم مبكرا قبل اضطراب خطير' },
      { en: 'skin temperature nonspecific for potassium infusion cardiac safety', ar: 'حرارة جلد غير نوعية لسلامة قلب تسريب بوتاسيوم وريدي بطيء مضبوط' },
      { en: 'pupil size unrelated potassium cardiac conduction monitoring priority', ar: 'حجم حدقة غير مرتبط أولوية مراقبة توصيل قلب بوتاسيوم مسرب وريديا' },
    ],
  },
  'q-L05-031-08': {
    vignette: { en: 'Hypotensive patient remains unwell after prescribed fluid bolus completed.', ar: 'مريض منخفض ضغط يبقى متوعكا بعد إكمال دفعة سوائل موصوفة بعنبر طوارئ مزدحم.' },
    optionRationales: [
      { en: 'another bolus without order may overload or miss cause', ar: 'دفعة أخرى دون أمر قد تحمل زائدا أو تفوت سبب صدمة حقيقي' },
      { en: 'increasing rate repeats failed strategy without reassessing cause', ar: 'زيادة معدل تكرر استراتيجية فاشلة دون إعادة تقييم سبب عدم استجابة مريض' },
      { en: 'Correct — reassess and escalate rather than repeat or speed infusion', ar: 'صحيح — أعد تقييم وصعد بدل تكرار أو تسريع تسريب سوائل وريدية لمريض' },
      { en: 'stopping monitoring abandons deteriorating patient needing urgent review', ar: 'إيقاف مراقبة يتخلى عن مريض متدهور يحتاج مراجعة عاجلة من فريق' },
    ],
  },
  'q-L05-031-09': {
    vignette: { en: 'Additive fluid bag label checked at administration point bedside.', ar: 'ملصق كيس سائل إضافي فحص عند نقطة إعطاء بجانب سرير مريض عنبر.' },
    optionRationales: [
      { en: 'cost recording does not prevent wrong drug administration', ar: 'تسجيل تكلفة لا يمنع إعطاء دواء خاطئ لمريض عبر تسريب وريدي' },
      { en: 'ward identification does not show additive drug contents', ar: 'تعريف عنبر لا يظهر محتويات دواء مضاف لكيس سائل وريدي معلق' },
      { en: 'patient weight label does not identify bag additive', ar: 'ملصق وزن مريض لا يعرف إضافة كيس سائل وريدي مسرب له' },
      { en: 'Correct — label drug, amount prescribed and time prevents wrong administration', ar: 'صحيح — ملصق دواء وكمية موصوفة ووقت يمنع إعطاء خاطئا لسائل مضاف وريديا' },
    ],
  },
  'q-L05-031-10': {
    vignette: { en: 'Older heart failure patient dehydrated but easily fluid overloaded.', ar: 'مريض فشل قلب مسن جاف لكنه سهل حمل سوائل زائد بسرعة كبيرة خطيرة.' },
    optionRationales: [
      { en: 'Correct — slower prescribed rate, monitor saturation, jugular pressure, urine', ar: 'صحيح — معدل موصوف أبطأ وراقب تشبعا وضغطا وداجيا وبولا بعناية متكررة' },
      { en: 'rapid bolus may precipitate pulmonary oedema heart failure', ar: 'دفعة سريعة قد تثير وذمة رئة بفشل قلب مسن حساس لسوائل' },
      { en: 'oral only without review may under-treat significant dehydration', ar: 'فموي فقط دون مراجعة قد يعالج جفافا مهما بأقل من لازم' },
      { en: 'potassium bolus dangerous arrhythmia and not dehydration treatment', ar: 'دفعة بوتاسيوم اضطراب نظم خطير وليست علاج جفاف مريض فشل قلب' },
    ],
  },
  'q-L05-031-11': {
    vignette: { en: 'Infusion ahead schedule and new lung crackles heard today.', ar: 'تسريب متقدم جدول وخراخر رئة جديدة سمعت اليوم بفحص مريض عنبر طبي.' },
    optionRationales: [
      { en: 'morning reassessment delays overload treatment while crackles progress', ar: 'إعادة تقييم صباح تؤخر علاج حمل زائد بينما خراخر تتقدم برئة مريض' },
      { en: 'Correct — stop or slow ordered, escalate and document over-infusion event', ar: 'صحيح — أوقف أو أبطئ كما أمر وصعد ووثق حدث فرط تسريب سوائل وريدية' },
      { en: 'faster finishing adds volume to already overloaded lungs', ar: 'إنهاء أسرع يضيف حجما لرئتين محملتين سوائل فعلا بخراخر جديدة مسموعة' },
      { en: 'smoker crackles new with over-infusion still indicate overload', ar: 'خراخر مدخن جديدة مع فرط تسريب ما تزال تشير لحمل سوائل زائد' },
    ],
  },
  'q-L05-031-12': {
    vignette: { en: 'Nurse checks intravenous fluid before connecting bag to patient.', ar: 'ممرضة تفحص سائلا وريديا قبل وصل كيس بمريض عنبر طبي منوم اليوم.' },
    optionRationales: [
      { en: 'bag-only check misses order, rate, route and identity', ar: 'فحص كيس فقط يفوت أمرا ومعدلا وطريقا وهوية مريض متلقي سائل' },
      { en: 'pump settings reliance misses wrong fluid or patient', ar: 'اعتماد إعدادات مضخة يفوت سائلا خاطئا أو مريضا خاطئا متصلا بالخط' },
      { en: 'Correct — order, fluid, concentration, rate, route and identity checked administration', ar: 'صحيح — أمر وسائل وتركيز ومعدل وطريق وهوية تفحص عند إعطاء سائل وريدي' },
      { en: 'shift-start check misses later bag and prescription changes', ar: 'فحص بدء وردية يفوت تغييرات كيس ووصفة لاحقة أثناء تسريب سوائل مستمر' },
    ],
  },
  // quiz-NV-L05-032 — Oxygen Therapy Basics — Practice Questions
  'q-L05-032-01': {
    vignette: { en: 'Most ward patients oxygen prescribed with standard saturation target range.', ar: 'معظم مرضى عنبر أكسجين موصوف بنطاق تشبع مستهدف قياسي لمراقبة تنفس آمنة يومية.' },
    optionRationales: [
      { en: 'Correct — standard target avoids hypoxia without unnecessary hyperoxia exposure harm', ar: 'صحيح — هدف قياسي يتجنب نقص أكسجة دون تعرض فرط أكسجة غير لازم ضار' },
      { en: 'very low range leaves most patients hypoxic unnecessarily', ar: 'نطاق منخفض جدا يترك معظم مرضى ناقصي أكسجة دون داع سريري حقيقي' },
      { en: 'always maximum saturation causes hyperoxia and masks deterioration', ar: 'تشبع أقصى دائما يسبب فرط أكسجة ويخفي تدهور تنفس مريض متقدم تدريجيا' },
      { en: 'lower range reserved hypercapnia-risk patients, not everyone routinely', ar: 'نطاق أخفض محفوظ مرضى خطر فرط كربون لا كل شخص روتينيا بعنبر' },
    ],
  },
  'q-L05-032-02': {
    vignette: { en: 'COPD patient at risk carbon dioxide retention prescribed oxygen.', ar: 'مريض انسداد رئوي مزمن خطر احتباس ثاني أكسيد كربون وصف أكسجين علاجي مراقب.' },
    optionRationales: [
      { en: 'fractured wrist patient uses standard saturation target range', ar: 'مريض كسر رسغ يستخدم نطاق تشبع مستهدف قياسي لمعظم مرضى عنبر' },
      { en: 'Correct — hypercapnic respiratory failure risk needs lower prescribed target', ar: 'صحيح — خطر فشل تنفسي فرط كربون يحتاج هدفا موصوفا أخفض لتشبع أكسجين دم' },
      { en: 'healthy adult needs no oxygen target prescription routinely', ar: 'بالغ صحي لا يحتاج وصفة هدف أكسجين روتينيا دون مرض تنفسي' },
      { en: 'blood test patient standard target if oxygen required', ar: 'مريض فحص دم هدف قياسي إذا احتاج أكسجين علاجي لسبب تنفسي آخر' },
    ],
  },
  'q-L05-032-03': {
    vignette: { en: 'Venturi mask selected where precise oxygen concentration clinically important.', ar: 'قناع فنتوري اختير حيث تركيز أكسجين دقيق مهم سريريا لمريض احتباس كربون محتمل.' },
    optionRationales: [
      { en: 'nasal cannula concentration varies breathing pattern and flow', ar: 'تركيز قنية أنف يتفاوت نمط تنفس وتدفق أكسجين مريض مستنشق هواء غرفة' },
      { en: 'non-rebreathe gives high variable concentration, not precise setting', ar: 'عدم إعادة تنفس يعطي تركيزا عاليا متغيرا لا إعدادا دقيقا مضبوطا' },
      { en: 'Correct — venturi valve entrains air setting fixed oxygen concentration', ar: 'صحيح — صمام فنتوري يسحب هواء ضابطا تركيز أكسجين ثابتا لمريض محتاج دقة' },
      { en: 'simple mask concentration varies flow and breathing pattern', ar: 'تركيز قناع بسيط يتفاوت تدفقا ونمط تنفس مريض مستنشق هواء محيط مخلوط' },
    ],
  },
  'q-L05-032-04': {
    vignette: { en: 'Oxygen cylinder beside bed and visitor reaches petroleum jelly.', ar: 'أسطوانة أكسجين بجوار سرير وزائر يمد يده لفازلين نفطي لشفتي مريض جافتين.' },
    optionRationales: [
      { en: 'lying cylinders roll and valves risk damage injury', ar: 'أسطوانات مستلقية تتدحرج وصمامات تخاطر بتلف وإصابة طاقم أو مريض قريب' },
      { en: 'petroleum jelly oil-based increases combustion risk near oxygen', ar: 'فازلين نفطي زيتي يزيد خطر احتراق قرب أكسجين علاجي مركز متدفق' },
      { en: 'unsecured cylinders fall, damage valves and injure people', ar: 'أسطوانات غير مؤمنة تسقط وتتلف صمامات وتؤذي أشخاصا حول سرير مريض' },
      { en: 'Correct — keep oxygen away flames, avoid oil-based products nearby', ar: 'صحيح — أبعد أكسجين عن لهب وتجنب منتجات زيتية قربه أثناء علاج تنفسي' },
    ],
  },
  'q-L05-032-05': {
    vignette: { en: 'Oxygen requirement rises hourly to maintain same saturation reading.', ar: 'احتياج أكسجين يرتفع ساعيا لحفاظ قراءة تشبع نفسها لدى مريض تنفسي متدهور تدريجيا.' },
    optionRationales: [
      { en: 'Correct — rising oxygen requirement signals deterioration needing urgent escalation review', ar: 'صحيح — احتياج أكسجين متزايد يشير لتدهور يحتاج تصعيد مراجعة عاجلة لفريق علاجي' },
      { en: 'increasing flow silently hides worsening disease trend from team', ar: 'زيادة تدفق صامتا تخفي اتجاه مرض متدهور عن فريق علاج مريض تنفسي' },
      { en: 'removing oxygen test risks severe hypoxia deteriorating patient', ar: 'إزالة أكسجين اختبار تخاطر بنقص أكسجة شديد لمريض متدهور تنفسيا بسرعة' },
      { en: 'next round waiting delays recognition respiratory deterioration progression', ar: 'انتظار جولة تالية يؤخر تعرف تقدم تدهور تنفسي لدى مريض محتاج أكسجين' },
    ],
  },
  'q-L05-032-06': {
    vignette: { en: 'High-flow oxygen patient nose dry and bleeding at prongs.', ar: 'مريض أكسجين عالي تدفق أنفه جاف ونازف عند شوكتي قنية أنفية مستخدمة علاجيا.' },
    optionRationales: [
      { en: 'stopping oxygen risks hypoxia while nose problem untreated', ar: 'إيقاف أكسجين يخاطر بنقص أكسجة بينما مشكلة أنف غير معالجة أصلا' },
      { en: 'Correct — humidification, prong check and escalate review address cause', ar: 'صحيح — ترطيب وفحص شوكات وتصعيد مراجعة يعالجان سبب جفاف ونزيف أنف مريض' },
      { en: 'higher flow worsens mucosal drying and nasal bleeding', ar: 'تدفق أعلى يزيد جفاف غشاء مخاطي ونزيف أنف مريض أكسجين عالي' },
      { en: 'oil lubricant near oxygen creates combustion safety hazard', ar: 'مزلق زيتي قرب أكسجين يخلق خطر سلامة احتراق حول وجه مريض' },
    ],
  },
  'q-L05-032-07': {
    vignette: { en: 'Mask oxygen patient panics feeling claustrophobic and pulls straps.', ar: 'مريض أكسجين قناع يذعر شاعرا رهاب احتجاز ويشد أربطة قناع وجهه بقوة متكررة.' },
    optionRationales: [
      { en: 'removing mask risks hypoxia without addressing panic cause', ar: 'إزالة قناع تخاطر بنقص أكسجة دون معالجة سبب ذعر مريض تنفسي' },
      { en: 'telling tolerate dismisses distress and may increase panic', ar: 'قول تحمل يتجاهل ضيقا وقد يزيد ذعر مريض قناع أكسجين وجهي' },
      { en: 'Correct — explain need, adjust fit, stay, escalate continuing distress', ar: 'صحيح — اشرح حاجة واضبط ملاءمة وابق وصعد ضيقا مستمرا لدى مريض قناع' },
      { en: 'higher flow does not treat claustrophobia or fit', ar: 'تدفق أعلى لا يعالج رهاب احتجاز أو ملاءمة قناع وجه مريض' },
    ],
  },
  'q-L05-032-08': {
    vignette: { en: 'Nurse documents oxygen therapy during hourly respiratory observation round.', ar: 'ممرضة توثق علاج أكسجين أثناء جولة ملاحظة تنفسية ساعية لمرضى عنبر طبي عام.' },
    optionRationales: [
      { en: 'cylinder colour alone cannot guide continuing oxygen prescription', ar: 'لون أسطوانة وحده لا يوجه وصفة أكسجين مستمرة لمريض تنفسي منوم بالعنبر' },
      { en: 'preference important but device and target ensure continuity', ar: 'تفضيل مهم لكن جهازا وهدفا يضمنان استمرارية علاج أكسجين آمن لمريض' },
      { en: 'mask count stock information, not therapy dose documentation', ar: 'عدد أقنعة معلومات مخزون لا توثيق جرعة علاج أكسجين مريض تنفسي' },
      { en: 'Correct — document device, flow or concentration and target range', ar: 'صحيح — وثق جهازا وتدفقا أو تركيزا ونطاق هدف تشبع أكسجين موصوف لمريض' },
    ],
  },
  'q-L05-032-09': {
    vignette: { en: 'High-flow oxygen humidifier bottle checked during respiratory therapy round.', ar: 'قارورة مرطب أكسجين عالي تدفق فحصت أثناء جولة علاج تنفسي بعنبر طبي عام.' },
    optionRationales: [
      { en: 'Correct — humidification prevents mucosal drying and thick retained secretions', ar: 'صحيح — ترطيب يمنع جفاف غشاء مخاطي وإفرازات سميكة محتبسة بمجرى هواء مريض' },
      { en: 'concentration set device flow, not humidifier water bottle', ar: 'تركيز يضبطه تدفق جهاز لا قارورة ماء مرطب أكسجين عالي تدفق' },
      { en: 'room warming irrelevant airway humidification therapeutic purpose entirely', ar: 'تدفئة غرفة غير مرتبطة غرض ترطيب مجرى هواء علاجي إطلاقا لمريض أكسجين' },
      { en: 'flow reduction not humidification function in oxygen delivery', ar: 'تقليل تدفق ليس وظيفة ترطيب بتوصيل أكسجين عالي تدفق لمريض تنفسي محتاج' },
    ],
  },
  'q-L05-032-10': {
    vignette: { en: 'COPD patient drowsy saturation above prescribed lower target range.', ar: 'مريض انسداد رئوي نعسان تشبع فوق نطاق هدف أخفض موصوف له علاجيا بالعنبر.' },
    optionRationales: [
      { en: 'more oxygen worsens carbon dioxide retention and drowsiness', ar: 'أكسجين أكثر يزيد احتباس ثاني أكسيد كربون ونعاس مريض انسداد رئوي مزمن' },
      { en: 'Correct — reduce oxygen toward ordered target and escalate assessment', ar: 'صحيح — قلل أكسجين نحو هدف مأمور وصعد تقييم حالة مريض نعسان تنفسيا' },
      { en: 'leaving reassess later risks hypercapnic coma progression unnoticed', ar: 'ترك إعادة تقييم لاحقا يخاطر بتقدم غيبوبة فرط كربون دون ملاحظة طاقم' },
      { en: 'abrupt all oxygen removal risks rebound severe hypoxia', ar: 'إزالة كل أكسجين فجأة تخاطر بنقص أكسجة شديد ارتدادي لمريض تنفسي مزمن' },
    ],
  },
  'q-L05-032-11': {
    vignette: { en: 'Deteriorating patient repeatedly pulls oxygen mask off face distressed.', ar: 'مريض متدهور يسحب قناع أكسجين عن وجهه مرارا مضطربا وضيق نفس شديد واضح.' },
    optionRationales: [
      { en: 'restraint increases panic, oxygen consumption and injury risk', ar: 'تقييد يزيد ذعرا واستهلاك أكسجين وخطر إصابة مريض متدهور تنفسيا مضطربا بشدة' },
      { en: 'accepting removal leaves hypoxia untreated in deteriorating patient', ar: 'قبول إزالة يترك نقص أكسجة غير معالج لدى مريض متدهور تنفسيا بسرعة' },
      { en: 'Correct — find distress cause, better-tolerated device and escalate urgently', ar: 'صحيح — جد سبب ضيق وجهازا أفضل تحملا وصعد عاجلا لفريق علاج تنفسي' },
      { en: 'sedation depresses respiration and masks deterioration cause dangerously', ar: 'تهدئة تثبط تنفسا وتخفي سبب تدهور بشكل خطير لمريض ناقص أكسجة' },
    ],
  },
  'q-L05-032-12': {
    vignette: { en: 'Oxygen therapy monitored with saturation and breathing work observations.', ar: 'علاج أكسجين يراقب بتشبع وملاحظات جهد تنفس مريض عنبر طبي منوم ليلا ونهارا.' },
    optionRationales: [
      { en: 'shift-only saturation misses rapid respiratory deterioration between checks', ar: 'تشبع وردية فقط يفوت تدهورا تنفسيا سريعا بين فحوص مريض أكسجين علاجي' },
      { en: 'cylinder level equipment supply, not patient oxygenation status', ar: 'مستوى أسطوانة إمداد معدات لا حالة أكسجة مريض يتلقى علاج أكسجين' },
      { en: 'patient report alone unreliable drowsy or confused patients', ar: 'تقرير مريض وحده غير موثوق مرضى نعسانين أو مشوشين ناقصي أكسجة دم' },
      { en: 'Correct —  saturation, respiratory rate, breathing work and device checks intervals', ar: 'صحيح — تشبع ومعدل تنفس وجهد تنفس وفحوص جهاز بفواصل محددة منتظمة لمراقبة أكسجين' },
    ],
  },
};
