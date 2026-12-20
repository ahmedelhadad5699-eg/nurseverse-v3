/**
 * Phase 137 question depth, batch 137 — quiz-NV-L05-033 (Suctioning the Airway — Practice Questions), quiz-NV-L05-034 (Nasogastric Tube Care and Feeding — Practice Questions), quiz-NV-L05-035 (Chest Drain Care Basics — Practice Questions), quiz-NV-L05-036 (Tracheostomy Care Basics — Practice Questions), quiz-NV-L05-037 (Administering Enemas and Bowel Care — Practice Questions), quiz-NV-L05-038 (Stoma Care Basics — Practice Questions).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH137_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // quiz-NV-L05-033 — Suctioning the Airway — Practice Questions
  'q-L05-033-01': {
    vignette: { en: 'Patient gurgling secretions saturation falling despite coughing attempts repeatedly.', ar: 'مريض إفرازات غرغرة تشبع ينخفض رغم محاولات سعال متكررة بعنبر تنفسي منوم اليوم.' },
    optionRationales: [
      { en: 'clock time alone does not indicate airway suctioning need', ar: 'وقت ساعة وحده لا يشير حاجة شفط مجرى هواء مريض إفرازات' },
      { en: 'Correct — unable clear secretions, gurgling or falling saturation indicates suctioning', ar: 'صحيح — عجز تصفية إفرازات وغرغرة أو تشبع منخفض يشير شفط مجرى هواء' },
      { en: 'sleep alone may be normal rest without secretion retention', ar: 'نوم وحده قد يكون راحة طبيعية دون احتباس إفرازات مجرى هواء مريض' },
      { en: 'fixed interval suction traumatises airway without assessing indication', ar: 'شفط فاصل ثابت يؤذي مجرى هواء دون تقييم داع سريري حقيقي' },
    ],
  },
  'q-L05-033-02': {
    vignette: { en: 'Suction catheter inserted tracheostomy before applying suction pressure carefully.', ar: 'قسطرة شفط أدخلت فغر رغامي قبل تطبيق ضغط شفط بعناية شديدة اليوم.' },
    optionRationales: [
      { en: 'insertion suction injures mucosa and removes oxygen unnecessarily', ar: 'شفط إدخال يؤذي غشاء مخاطيا ويزيل أكسجين دون داع من مجرى هواء' },
      { en: 'both ways doubles mucosal trauma and hypoxia exposure time', ar: 'اتجاهان يضاعفان صدمة غشاء مخاطي ووقت تعرض نقص أكسجة مريض تنفسي' },
      { en: 'Correct — apply suction withdrawal only, brief pass, oxygenate around procedure', ar: 'صحيح — طبق شفط سحب فقط ومرور قصير وأكسج حول إجراء شفط مجرى هواء' },
      { en: 'before insertion suction does nothing inside airway secretions', ar: 'قبل إدخال شفط لا يفعل شيئا داخل إفرازات مجرى هواء مريض' },
    ],
  },
  'q-L05-033-03': {
    vignette: { en: 'Suction pass continues while saturation monitor begins falling steadily.', ar: 'مرور شفط يتابع بينما مراقب تشبع يبدأ انخفاضا ثابتا لدى مريض تنفسي منوم.' },
    optionRationales: [
      { en: 'minute-long pass causes hypoxia and arrhythmia risk greatly', ar: 'مرور دقيقة يسبب نقص أكسجة وخطر اضطراب نظم كبير لمريض شفط مجرى هواء' },
      { en: 'three minutes prolonged suction dangerously depletes oxygen reserve completely', ar: 'ثلاث دقائق شفط مطول يستنزف احتياطي أكسجين بخطر كامل على مريض تنفسي' },
      { en: 'until clear ignores saturation and heart rate deterioration', ar: 'حتى يصفو يتجاهل تدهور تشبع ومعدل قلب أثناء شفط مجرى هواء' },
      { en: 'Correct — brief seconds pass, recover and reoxygenate between attempts', ar: 'صحيح — مرور ثوان قصير وتعاف وأعد أكسجة بين محاولات شفط مجرى هواء مريض' },
    ],
  },
  'q-L05-033-04': {
    vignette: { en: 'Heart rate slows during deep airway suctioning pass unexpectedly today.', ar: 'معدل قلب يبطأ أثناء مرور شفط مجرى هواء عميق بشكل غير متوقع اليوم بعنبر.' },
    optionRationales: [
      { en: 'Correct — vagal stimulation slows heart causing bradycardia during suctioning', ar: 'صحيح — تحفيز مبهمي يبطئ قلبا مسببا بطء ضربات أثناء شفط مجرى هواء مريض' },
      { en: 'tachycardia opposite vagal effect, though hypoxia may cause', ar: 'تسارع قلب عكس أثر مبهمي وإن نقص أكسجة قد يسببه لاحقا' },
      { en: 'hypertension not characteristic vagal stimulation complication during suctioning', ar: 'ارتفاع ضغط ليس مضاعفة مميزة تحفيز مبهمي أثناء شفط مجرى هواء' },
      { en: 'hyperglycaemia unrelated vagal response to airway suction catheter', ar: 'ارتفاع سكر دم غير مرتبط استجابة مبهمية لقسطرة شفط مجرى هواء مريض' },
    ],
  },
  'q-L05-033-05': {
    vignette: { en: 'Saturation drops during suctioning tracheostomy patient this morning round.', ar: 'تشبع ينخفض أثناء شفط مريض فغر رغامي جولة صباحية بعنبر عناية تنفسية متخصصة اليوم.' },
    optionRationales: [
      { en: 'continuing finish quickly deepens hypoxia and arrhythmia risk', ar: 'متابعة إنهاء سريع تعمق نقص أكسجة وخطر اضطراب نظم قلب مريض تنفسي' },
      { en: 'Correct — stop, oxygenate and allow recovery before further pass', ar: 'صحيح — توقف وأكسج ودع تعافيا قبل أي مرور شفط إضافي لمجرى هواء' },
      { en: 'higher pressure worsens mucosal injury and oxygen removal', ar: 'ضغط أعلى يزيد إصابة غشاء مخاطي وإزالة أكسجين من مجرى هواء' },
      { en: 'deeper suction stimulates vagus and worsens desaturation further', ar: 'شفط أعمق يحفز مبهميا ويزيد انخفاض تشبع أكسجين مريض تنفسي أكثر خطورة' },
    ],
  },
  'q-L05-033-06': {
    vignette: { en: 'Hypoxic patient pre-oxygenated before planned airway suctioning procedure today.', ar: 'مريض ناقص أكسجة أكسج مسبقا قبل إجراء شفط مجرى هواء مخطط اليوم بالعنبر.' },
    optionRationales: [
      { en: 'speed is not purpose; oxygen reserve prevents desaturation', ar: 'سرعة ليست غرضا واحتياطي أكسجين يمنع انخفاض تشبع أثناء شفط مجرى هواء' },
      { en: 'cleaning catheter requires sterile fluid, not pre-oxygenation therapy', ar: 'تنظيف قسطرة يتطلب سائلا معقما لا علاج أكسجة مسبقة لمريض تنفسي منوم' },
      { en: 'Correct — suction removes oxygen; reserve limits saturation fall during pass', ar: 'صحيح — شفط يزيل أكسجين واحتياطي يحد انخفاض تشبع أثناء مرور قسطرة مجرى هواء' },
      { en: 'infection prevention needs sterile technique, not oxygen reserve', ar: 'منع عدوى يحتاج تقنية معقمة لا احتياطي أكسجين قبل شفط مجرى هواء' },
    ],
  },
  'q-L05-033-07': {
    vignette: { en: 'Thick secretions remain after three suction passes this shift.', ar: 'إفرازات سميكة تبقى بعد ثلاثة مرورات شفط هذه الوردية بعنبر تنفسي منوم مريض مزمن.' },
    optionRationales: [
      { en: 'continued suctioning traumatises airway and causes hypoxia repeatedly', ar: 'شفط متابع يؤذي مجرى هواء ويسبب نقص أكسجة مرارا لمريض إفرازات سميكة' },
      { en: 'higher pressure injures mucosa without loosening thick secretions', ar: 'ضغط أعلى يؤذي غشاء مخاطيا دون تليين إفرازات سميكة محتبسة بمجرى هواء' },
      { en: 'larger catheter increases trauma and oxygen removal during passes', ar: 'قسطرة أكبر تزيد صدمة وإزالة أكسجين أثناء مرورات شفط مجرى هواء مريض' },
      { en: 'Correct — stop, consider humidification, physiotherapy or escalation review instead', ar: 'صحيح — توقف وفكر ترطيبا وعلاجا طبيعيا أو تصعيد مراجعة بدل شفط متكرر مؤذ' },
    ],
  },
  'q-L05-033-08': {
    vignette: { en: 'Suction catheter rinsed between passes at bedside equipment trolley.', ar: 'قسطرة شفط شطفت بين مرورات بعربة معدات جانب سرير مريض تنفسي منوم اليوم.' },
    optionRationales: [
      { en: 'Correct — sterile water or saline rinse prevents introducing organisms', ar: 'صحيح — شطف ماء معقم أو محلول ملحي يمنع إدخال كائنات لمجرى هواء مريض' },
      { en: 'drinking jug organisms carried straight into patient airway', ar: 'كائنات إبريق شرب تحمل مباشرة لمجرى هواء مريض أثناء شفط إفرازاته' },
      { en: 'tap water contains organisms unsafe for airway catheter rinsing', ar: 'ماء صنبور يحتوي كائنات غير آمنة لشطف قسطرة مجرى هواء مريض تنفسي' },
      { en: 'unrinsed catheter blocks and carries secretions back airway', ar: 'قسطرة غير مشطوفة تنسد وتحمل إفرازات عودة لمجرى هواء مريض أثناء مرور' },
    ],
  },
  'q-L05-033-09': {
    vignette: { en: 'Nurse prepares gloves mask eye protection before airway suctioning.', ar: 'ممرضة تجهز قفازات قناع حماية عين قبل شفط مجرى هواء مريض إفرازات غزيرة اليوم.' },
    optionRationales: [
      { en: 'gloves only leave eyes and face splash exposed', ar: 'قفازات فقط تترك عينين ووجها معرضين تناثر إفرازات شفط مجرى هواء مريض' },
      { en: 'Correct — gloves, eye protection and mask guard splash droplet exposure', ar: 'صحيح — قفازات وحماية عين وقناع تحرس تعرض تناثر قطرات شفط مجرى هواء' },
      { en: 'gown only leaves hands eyes face unprotected suctioning', ar: 'عباءة فقط تترك يدين عينين وجها بلا حماية أثناء شفط إفرازات مريض' },
      { en: 'no protection risks infection from airway secretion splashes', ar: 'غياب حماية يخاطر بعدوى من تناثر إفرازات مجرى هواء مريض أثناء شفط' },
    ],
  },
  'q-L05-033-10': {
    vignette: { en: 'Head injury patient needs suctioning retained airway secretions urgently.', ar: 'مريض إصابة رأس يحتاج شفط إفرازات مجرى هواء محتبسة عاجلا بعناية عصبية مركزة اليوم.' },
    optionRationales: [
      { en: 'prolonged passes raise intracranial pressure and hypoxia risk', ar: 'مرورات مطولة ترفع ضغط داخل جمجمة وخطر نقص أكسجة دماغ مصاب' },
      { en: 'no pre-oxygenation worsens cerebral hypoxia during suctioning passes', ar: 'غياب أكسجة مسبقة يزيد نقص أكسجة دماغ أثناء مرورات شفط مجرى هواء' },
      { en: 'Correct — pre-oxygenate, shortest passes, monitor raised intracranial pressure signs', ar: 'صحيح — أكسج مسبقا وأقصر مرورات وراقب علامات ارتفاع ضغط داخل جمجمة مصابة' },
      { en: 'avoiding suction entirely leaves obstruction causing hypoxia hypercapnia', ar: 'تجنب شفط تماما يترك انسدادا مسببا نقص أكسجة وفرط كربون دماغ مصاب' },
    ],
  },
  'q-L05-033-11': {
    vignette: { en: 'Suctioning patient becomes bradycardic pale during airway pass today.', ar: 'مريض شفط يصبح بطيء قلب شاحبا أثناء مرور مجرى هواء اليوم بعنبر تنفسي.' },
    optionRationales: [
      { en: 'continuing reassess after prolongs vagal bradycardia hypoxia danger', ar: 'متابعة إعادة تقييم بعد تطيل خطر بطء مبهمي ونقص أكسجة مريض شفط' },
      { en: 'increasing suction intensifies vagal stimulation and mucosal trauma', ar: 'زيادة شفط تشدد تحفيزا مبهميا وصدمة غشاء مخاطي مجرى هواء مريض متدهور' },
      { en: 'atropine without order exceeds nursing prescription and delays stopping', ar: 'أتروبين دون أمر يتجاوز وصفة تمريض ويؤخر إيقاف شفط محفز مبهمي خطير' },
      { en: 'Correct — stop immediately, oxygenate, check rhythm and escalate help', ar: 'صحيح — توقف فورا وأكسج وافحص نظما وصعد مساعدة لفريق علاج مريض متدهور' },
    ],
  },
  'q-L05-033-12': {
    vignette: { en: 'Thick secretions frequent suctioning reviewed during respiratory care planning.', ar: 'إفرازات سميكة شفط متكرر روجعت أثناء تخطيط رعاية تنفسية لمريض فغر رغامي منوم طويلا.' },
    optionRationales: [
      { en: 'Correct — humidification, hydration, positioning and effective cough reduce need', ar: 'صحيح — ترطيب وسوائل ووضعية وسعال فعال تقلل حاجة شفط متكرر مجرى هواء مريض' },
      { en: 'scheduled suction traumatises airway regardless secretion clearance ability', ar: 'شفط مجدول يؤذي مجرى هواء بغض قدرة تصفية إفرازات مريض طبيعيا بسعاله' },
      { en: 'higher pressure injures mucosa and thickens retained secretions', ar: 'ضغط أعلى يؤذي غشاء مخاطيا ويسمك إفرازات محتبسة بمجرى هواء مريض تنفسي' },
      { en: 'frequent deep passes cause hypoxia trauma vagal responses', ar: 'مرورات عميقة متكررة تسبب نقص أكسجة وصدمة واستجابات مبهمية لمريض شفط مجرى هواء' },
    ],
  },
  // quiz-NV-L05-034 — Nasogastric Tube Care and Feeding — Practice Questions
  'q-L05-034-01': {
    vignette: { en: 'Nasogastric aspirate tested before feed starts on ward round.', ar: 'رشافة أنفية معدية اختبرت قبل بدء تغذية بجولة عنبر طبي صباحية لمرضى أنبوب تغذية.' },
    optionRationales: [
      { en: 'air auscultation unreliable and unsafe confirming gastric tube position', ar: 'تسمع هواء غير موثوق وغير آمن تأكيد موضع أنبوب معدة مريض تغذية' },
      { en: 'water bubbling can occur respiratory placement misleading dangerously', ar: 'فقاعات ماء قد تحدث موضع تنفسي مضللة بخطر على مريض أنبوب أنفي' },
      { en: 'Correct — aspirate acidity threshold or imaging reliably confirms gastric position', ar: 'صحيح — عتبة حموضة رشافة أو تصوير يؤكد بموثوقية موضع معدة أنبوب تغذية مريض' },
      { en: 'patient report cannot distinguish stomach from airway placement', ar: 'تقرير مريض لا يميز معدة من موضع مجرى هواء أنبوب أنفي خطير' },
    ],
  },
  'q-L05-034-02': {
    vignette: { en: 'Tube feed patient positioned upright before feed bag connected.', ar: 'مريض تغذية أنبوب وضع منتصبا قبل وصل كيس تغذية بخط أنبوب أنفي معدي.' },
    optionRationales: [
      { en: 'flat back increases aspiration risk during tube feeding', ar: 'ظهر مسطح يزيد خطر شفط أثناء تغذية أنبوب معدة مريض مستلق تماما' },
      { en: 'left side lying not recommended upright aspiration precaution', ar: 'استلقاء جانب أيسر ليس احتياط شفط منتصب موصى به لتغذية أنبوب مريض' },
      { en: 'head-down position promotes reflux and aspiration tube feed', ar: 'وضع رأس لأسفل يعزز ارتجاعا وشفط تغذية أنبوب معدة لمريض مستلق مقلوب' },
      { en: 'Correct — upright raised position during and after feed reduces aspiration', ar: 'صحيح — وضع مرتفع منتصب أثناء وبعد تغذية يقلل شفط محتويات معدة لرئة مريض' },
    ],
  },
  'q-L05-034-03': {
    vignette: { en: 'Several liquid medicines due through nasogastric tube this morning.', ar: 'أدوية سائلة عدة مستحقة عبر أنبوب أنفي معدي هذا الصباح لمريض تغذية أنبوبية منوم.' },
    optionRationales: [
      { en: 'Correct — flush between each medicine prevents interactions and tube blockage', ar: 'صحيح — اغسل بين كل دواء لمنع تفاعلات وانسداد أنبوب تغذية مريض أدوية سائلة' },
      { en: 'all together mixing risks incompatibility precipitation tube blockage', ar: 'خلط معا يخاطر بعدم توافق ترسب وانسداد أنبوب تغذية أدوية مريض منوم' },
      { en: 'feed mixing alters absorption and may block tube', ar: 'خلط تغذية يغير امتصاصا وقد يسد أنبوب معدة مريض أدوية سائلة متعددة' },
      { en: 'cola flush not recommended medicine administration tube care', ar: 'غسل كولا غير موصى به إعطاء دواء عناية أنبوب تغذية مريض منوم' },
    ],
  },
  'q-L05-034-04': {
    vignette: { en: 'Modified-release tablet prescribed patient with nasogastric feeding tube inserted.', ar: 'قرص معدل إطلاق موصوف مريض أنبوب تغذية أنفي معدي مدخل بعنبر طبي عام اليوم.' },
    optionRationales: [
      { en: 'small size alone does not make crushing safe', ar: 'حجم صغير وحده لا يجعل سحقا آمنا لقرص دواء مريض أنبوب تغذية' },
      { en: 'Correct — modified-release enteric-coated crushing changes absorption causing harm potentially', ar: 'صحيح — سحق معدل إطلاق مغلف معويا يغير امتصاصا مسببا ضررا محتملا لمريض أنبوب' },
      { en: 'effervescent tablets designed dissolve, pharmacy confirms tube suitability', ar: 'أقراص فوارة مصممة تذوب وصيدلية تؤكد ملاءمة أنبوب تغذية مريض منوم بعناية' },
      { en: 'chewable tablets intended chewing, still check tube administration', ar: 'أقراص مضغ مقصودة مضغا وما يزال افحص إعطاء أنبوب تغذية مريض' },
    ],
  },
  'q-L05-034-05': {
    vignette: { en: 'Tube feed patient coughs saturation falls during feed infusion.', ar: 'مريض تغذية أنبوب يسعل تشبع ينخفض أثناء تسريب تغذية بعنبر طبي منوم اليوم ظهرا.' },
    optionRationales: [
      { en: 'slowing feed continues aspiration if tube misplaced', ar: 'إبطاء تغذية يتابع شفطا إذا أنبوب موضوع خطأ بمجرى هواء مريض' },
      { en: 'faster finishing delivers more feed into airway potentially', ar: 'إنهاء أسرع يوصل تغذية أكثر لمجرى هواء محتملا بخطر شفط رئة مريض' },
      { en: 'Correct — stop feed, sit up, check position and escalate', ar: 'صحيح — أوقف تغذية وأجلس وافحص موضعا وصعد اشتباه شفط أنبوب تغذية مريض' },
      { en: 'lying flat worsens aspiration and respiratory distress severity', ar: 'استلقاء مسطح يزيد شفطا وشدة ضيق تنفس مريض تغذية أنبوب متدهور سريريا' },
    ],
  },
  'q-L05-034-06': {
    vignette: { en: 'Nasogastric tube will not flush before medicine administration round.', ar: 'أنبوب أنفي معدي لن يغسل قبل جولة إعطاء أدوية صباحية بعنبر طبي منوم اليوم.' },
    optionRationales: [
      { en: 'force large syringe risks tube rupture gastric injury', ar: 'قوة حقنة كبيرة تخاطر بتمزق أنبوب وإصابة معدة مريض تغذية أنبوبية مسدودة' },
      { en: 'wire improvisation perforates tube and injures gastrointestinal tract', ar: 'ارتجال سلك يثقب أنبوبا ويؤذي جهازا هضميا لمريض تغذية أنفية معدية مسدودة' },
      { en: 'cola improvised fluid not recommended unblocking feeding tube', ar: 'كولا سائل مرتجل غير موصى به فتح أنبوب تغذية مسدود مريض منوم' },
      { en: 'Correct — warm water push-pause small syringe, report persistent failure', ar: 'صحيح — ماء دافئ دفع توقف حقنة صغيرة وأبلغ فشلا مستمرا فتح أنبوب تغذية' },
    ],
  },
  'q-L05-034-07': {
    vignette: { en: 'Nostril skin red broken beneath nasogastric tube fixation tape.', ar: 'جلد منخر أحمر متكسر تحت شريط تثبيت أنبوب أنفي معدي مريض تغذية منوم طويلا.' },
    optionRationales: [
      { en: 'Correct — redness breakdown tape pressure needs skin protection repositioning', ar: 'صحيح — احمرار تكسر ضغط شريط يحتاج حماية جلد وإعادة وضع تثبيت أنبوب أنفي' },
      { en: 'visible tube expected external portion nasogastric feeding device', ar: 'أنبوب مرئي جزء خارجي متوقع جهاز تغذية أنفي معدي مريض منوم بعنبر' },
      { en: 'clean dry nostril healthy finding requiring routine observation', ar: 'منخر نظيف جاف نتيجة صحية تتطلب ملاحظة روتينية عناية أنبوب أنفي معدي' },
      { en: 'feeling tube awareness alone not skin injury sign', ar: 'شعور أنبوب وعي وحده ليس علامة إصابة جلد منخر مريض تغذية' },
    ],
  },
  'q-L05-034-08': {
    vignette: { en: 'External tube length charted each shift before feed administration.', ar: 'طول أنبوب خارجي سجل كل وردية قبل إعطاء تغذية مريض أنبوب أنفي معدي منوم.' },
    optionRationales: [
      { en: 'billing irrelevant detecting tube displacement before unsafe feeding', ar: 'فوترة غير مرتبطة كشف إزاحة أنبوب قبل تغذية غير آمنة لمريض منوم' },
      { en: 'Correct — length change indicates tube moved from confirmed position', ar: 'صحيح — تغير طول يشير أنبوب تحرك من موضع مؤكد معدة مريض تغذية أنبوبية' },
      { en: 'tube size printed device, length monitors displacement instead', ar: 'حجم أنبوب مطبوع جهاز وطول يراقب إزاحة بدلا من ذلك سريريا' },
      { en: 'length supports never replaces acidity or imaging confirmation', ar: 'طول يدعم لا يستبدل أبدا تأكيد حموضة أو تصوير موضع أنبوب معدة' },
    ],
  },
  'q-L05-034-09': {
    vignette: { en: 'Tube-fed patient diarrhoea reviewed medicines feed rate infection causes.', ar: 'مريض تغذية أنبوب إسهال روجعت أدوية معدل تغذية أسباب عدوى بعنبر طبي منوم اليوم.' },
    optionRationales: [
      { en: 'stopping all nutrition risks malnutrition without identifying cause', ar: 'إيقاف كل تغذية يخاطر بسوء تغذية دون تعرف سبب إسهال مريض أنبوب' },
      { en: 'faster rate worsens diarrhoea if rate is cause', ar: 'معدل أسرع يزيد إسهالا إذا معدل سبب أعراض جهاز هضمي مريض تغذية' },
      { en: 'Correct — assess rate, medicines and infection before changing feed', ar: 'صحيح — قيم معدل وأدوية وعدوى قبل تغيير تغذية مريض إسهال أنبوب معدة' },
      { en: 'antidiarrhoeal without order masks infection and risks ileus', ar: 'مضاد إسهال دون أمر يخفي عدوى ويخاطر بعلوص أمعاء مريض تغذية أنبوب' },
    ],
  },
  'q-L05-034-10': {
    vignette: { en: 'Abdomen distended silent residual rising tube-fed patient overnight.', ar: 'بطن منتفخ صامت متبق متزايد مريض تغذية أنبوب أثناء ليل عنبر جراحي منوم اليوم.' },
    optionRationales: [
      { en: 'faster feed worsens distension possible ileus obstruction danger', ar: 'تغذية أسرع تزيد انتفاخا وخطر علوص انسداد محتمل أمعاء مريض أنبوب معدة' },
      { en: 'laxative continuing feed unsafe silent distended abdomen assessment', ar: 'ملين متابعة تغذية غير آمن تقييم بطن منتفخ صامت مريض أنبوب معدة' },
      { en: 'air swallowing dismissal misses ileus obstruction warning signs', ar: 'رفض ابتلاع هواء يفوت علامات تحذير علوص انسداد أمعاء مريض تغذية أنبوب' },
      { en: 'Correct — stop feed escalate possible ileus or bowel obstruction', ar: 'صحيح — أوقف تغذية وصعد علوصا أو انسداد أمعاء محتملا لمريض بطن منتفخ صامت' },
    ],
  },
  'q-L05-034-11': {
    vignette: { en: 'Patient pulls nasogastric tube out before scheduled feed time.', ar: 'مريض يسحب أنبوبا أنفيا معديا خارجا قبل وقت تغذية مجدول بعنبر طبي منوم اليوم.' },
    optionRationales: [
      { en: 'Correct — hold feed, new tube and position confirmation ordered', ar: 'صحيح — أوقف تغذية وأنبوب جديد وتأكيد موضع مأمور قبل أي تغذية أنبوبية آمنة' },
      { en: 'oral feeding unsafe until swallowing assessed this patient', ar: 'تغذية فموية غير آمنة حتى يقيم بلع هذا مريض أنبوب تغذية مسحوب' },
      { en: 'reinsert feed immediately without confirmation risks lung feeding', ar: 'إعادة إدخال تغذية فورا دون تأكيد تخاطر بتغذية رئة مريض أنبوب أنفي' },
      { en: 'waiting day without plan risks malnutrition dehydration medicines missed', ar: 'انتظار يوم دون خطة يخاطر بسوء تغذية جفاف وأدوية فائتة مريض أنبوب' },
    ],
  },
  'q-L05-034-12': {
    vignette: { en: 'Aspiration prevention bundle reviewed tube-fed patient care plan daily.', ar: 'حزمة منع شفط روجعت خطة رعاية مريض تغذية أنبوب يوميا بعنبر طبي منوم طويل الأمد.' },
    optionRationales: [
      { en: 'overnight asleep feeding increases unnoticed aspiration risk greatly', ar: 'تغذية ليل نائم تزيد خطر شفط غير ملاحظ كثيرا لمريض أنبوب معدة' },
      { en: 'Correct — position checks, upright posture, controlled rate, flushes, stop signs', ar: 'صحيح — فحوص موضع ووضع منتصب ومعدل مضبوط وغسولات وإيقاف علامات شفط تغذية أنبوب' },
      { en: 'rapid bolus saving time increases reflux aspiration risk', ar: 'دفعة سريعة توفير وقت تزيد خطر ارتجاع شفط تغذية أنبوب معدة مريض' },
      { en: 'daily position check misses displacement between feed administrations', ar: 'فحص موضع يومي يفوت إزاحة بين إعطاءات تغذية أنبوب معدة مريض منوم' },
    ],
  },
  // quiz-NV-L05-035 — Chest Drain Care Basics — Practice Questions
  'q-L05-035-01': {
    vignette: { en: 'Chest drain unit lifted above chest during bed transfer.', ar: 'وحدة تصريف صدر رفعت فوق صدر أثناء نقل سرير مريض جراحة صدرية بعنبر عناية متخصصة.' },
    optionRationales: [
      { en: 'above chest siphons drainage back toward pleural space', ar: 'فوق صدر يسحب تصريفا عودة نحو مساحة جنبية رئة مريض مصرف صدر' },
      { en: 'bed beside patient risks tipping backflow tubing kinking', ar: 'سرير بجوار مريض يخاطر بانقلاب ارتجاع انثناء أنبوب تصريف صدر مريض جراحة' },
      { en: 'flat floor unit tips spills seal compromised drainage', ar: 'وحدة أرضية مسطحة تنقلب تسكب ختما يضعف تصريف صدر مريض مصرف جنبي' },
      { en: 'Correct — upright below chest prevents fluid returning pleural space', ar: 'صحيح — منتصبة أسفل صدر تمنع سائل عودة مساحة جنبية رئة مريض مصرف صدر' },
    ],
  },
  'q-L05-035-02': {
    vignette: { en: 'Chest drain clamped routinely before patient walks corridor today.', ar: 'مصرف صدر أغلق روتينيا قبل مشي مريض ممرا اليوم بعنبر جراحة صدرية منوم للتعافي.' },
    optionRationales: [
      { en: 'Correct — clamping traps pleural air causing tension pneumothorax danger', ar: 'صحيح — إغلاق يحبس هواء جنبيا مسببا خطر استرواح صدر توتري مهدد حياة مريض مصرف' },
      { en: 'infection not immediate clamping complication trapping air pressure', ar: 'عدوى ليست مضاعفة إغلاق فورية حبس ضغط هواء مساحة جنبية مريض' },
      { en: 'blocked catheter possible but tension pneumothorax life-threatening consequence', ar: 'قسطرة مسدودة محتملة لكن استرواح صدر توتري عاقبة مهددة حياة مريض مصرف صدر' },
      { en: 'hypoglycaemia unrelated clamping chest drain air trapping mechanism', ar: 'نقص سكر دم غير مرتبط آلية حبس هواء إغلاق مصرف صدر مريض' },
    ],
  },
  'q-L05-035-03': {
    vignette: { en: 'Water seal swinging stops chest drain observation round morning.', ar: 'تأرجح ختم ماء يتوقف جولة ملاحظة مصرف صدر صباحية بعنبر جراحة صدرية منوم مريض تعاف.' },
    optionRationales: [
      { en: 'absent swing may blockage, not proof working well', ar: 'غياب تأرجح قد انسداد ليس إثبات عمل جيد مصرف صدر مريض جنبي' },
      { en: 'Correct — blocked kinked tube or lung re-expanded causes lost swing', ar: 'صحيح — أنبوب مسدود منثن أو رئة أعيد توسعها يسبب فقد تأرجح ختم ماء' },
      { en: 'improvement only assumption misses blocked drain deterioration risk', ar: 'افتراض تحسن فقط يفوت خطر تدهور مصرف مسدود صدر مريض جراحة جنبية' },
      { en: 'unit too low does not abolish respiratory swinging', ar: 'وحدة منخفضة جدا لا تلغي تأرجحا تنفسيا ختم ماء مصرف صدر مريض' },
    ],
  },
  'q-L05-035-04': {
    vignette: { en: 'Continuous bubbling water seal chamber chest drain system observed.', ar: 'فقاعات مستمرة حجرة ختم ماء نظام مصرف صدر لوحظت بعنبر جراحة صدرية أثناء ملاحظة صباحية.' },
    optionRationales: [
      { en: 'persistent bubbling abnormal air leak, not normal function', ar: 'فقاعات مستمرة تسرب هواء غير طبيعي ليست وظيفة طبيعية مصرف صدر مريض' },
      { en: 'empty chamber would lose seal, bubbling indicates leak', ar: 'حجرة فارغة تفقد ختما وفقاعات تشير تسرب هواء نظام مصرف صدر جنبي' },
      { en: 'Correct — continuous bubbling suggests air leak requiring report assessment', ar: 'صحيح — فقاعات مستمرة توحي بتسرب هواء يتطلب إبلاغ تقييم نظام مصرف صدر' },
      { en: 'suction excess alone dismissal misses system lung leak', ar: 'رفض شفط زائد وحده يفوت تسرب نظام رئة مصرف صدر مريض جراحي' },
    ],
  },
  'q-L05-035-05': {
    vignette: { en: 'Drain tubing disconnects unit beside chest surgery patient bed.', ar: 'أنبوب تصريف ينفصل وحدة بجوار سرير مريض جراحة صدر بعنبر عناية متخصصة منوم للتعافي.' },
    optionRationales: [
      { en: 'immediate clamping traps air risking tension pneumothorax formation', ar: 'إغلاق فوري يحبس هواء مخاطرا بتشكل استرواح صدر توتري مهدد حياة مريض' },
      { en: 'gauze covering waiting leaves system open air leak', ar: 'تغطية شاش انتظار تترك نظاما مفتوح تسرب هواء مصرف صدر مريض جراحي' },
      { en: 'raising unit above chest causes backflow pleural contamination', ar: 'رفع وحدة فوق صدر يسبب ارتجاعا تلوث جنبي رئة مريض مصرف صدر' },
      { en: 'Correct — keep tube open, reattach promptly and call help', ar: 'صحيح — أبق أنبوبا مفتوحا وأعد وصلا بسرعة واطلب مساعدة فريق مصرف صدر' },
    ],
  },
  'q-L05-035-06': {
    vignette: { en: 'Fresh blood rapidly fills chest drain chamber one hour.', ar: 'دم حديث يملأ بسرعة حجرة مصرف صدر ساعة واحدة بعد جراحة صدرية مريض منوم عناية.' },
    optionRationales: [
      { en: 'Correct — rapid fresh blood escalate immediately possible surgical bleeding', ar: 'صحيح — دم حديث سريع صعد فورا نزيف جراحي محتمل مصرف صدر مريض متدهور' },
      { en: 'recording continuing delays haemorrhage recognition and resuscitation review', ar: 'تسجيل متابعة يؤخر تعرف نزيف ومراجعة إنعاش مريض مصرف صدر دموي سريع' },
      { en: 'clamping drain hides blood loss traps pleural blood', ar: 'إغلاق مصرف يخفي فقد دم ويحبس دما جنبيا حول رئة مريض نازف' },
      { en: 'milking tubing does not treat bleeding source urgently', ar: 'حلب أنبوب لا يعالج مصدر نزيف عاجلا مصرف صدر مريض جراحة صدرية نازف' },
    ],
  },
  'q-L05-035-07': {
    vignette: { en: 'Chest drain patient supported coughing pillow against incision site.', ar: 'مريض مصرف صدر سعال مدعوم وسادة ضد موضع شق جراحي بعنبر تعافي صدري منوم اليوم.' },
    optionRationales: [
      { en: 'drainage only understates lung re-expansion secretion clearance aims', ar: 'تصريف فقط يقلل أهداف إعادة توسع رئة تصفية إفرازات مريض مصرف صدر' },
      { en: 'Correct — deep breathing supported coughing re-expand lung clear secretions', ar: 'صحيح — تنفس عميق سعال مدعوم يعيد توسع رئة يصفي إفرازات مريض مصرف صدر' },
      { en: 'pain reduction not primary breathing coughing therapeutic purpose', ar: 'تقليل ألم ليس غرضا علاجيا أساسيا تنفس سعال مريض مصرف صدر جراحي' },
      { en: 'physiotherapy complemented, not replaced, nurse encouraged breathing exercises', ar: 'علاج طبيعي يكمل لا يستبدل تمارين تنفس مشجعة تمريض مريض مصرف صدر' },
    ],
  },
  'q-L05-035-08': {
    vignette: { en: 'Crackly surgical emphysema spreads around chest drain insertion site.', ar: 'انتفاخ جراحي فرقعي ينتشر حول موضع إدخال مصرف صدر مريض جراحة صدرية منوم بعنبر عناية.' },
    optionRationales: [
      { en: 'ignoring spreading emphysema misses air leak assessment need', ar: 'تجاهل انتفاخ منتشر يفوت حاجة تقييم تسرب هواء مصرف صدر مريض جراحي' },
      { en: 'massaging tissue spreads air worsens emphysema discomfort injury', ar: 'تدليك نسيج ينشر هواء يزيد انتفاخا انزعاج إصابة جلد مريض مصرف صدر' },
      { en: 'Correct — report surgical emphysema; air tracking tissue suggests leak', ar: 'صحيح — أبلغ انتفاخا جراحيا فهواء متتبع نسيجا يوحي بتسرب مصرف صدر مريض' },
      { en: 'tight covering without reporting hides spreading air leak', ar: 'تغطية ضيقة دون إبلاغ تخفي تسرب هواء منتشر نسيج مريض مصرف صدر' },
    ],
  },
  'q-L05-035-09': {
    vignette: { en: 'Chest drain patient walks corridor carrying drainage unit safely.', ar: 'مريض مصرف صدر يمشي ممرا حاملا وحدة تصريف بأمان بعنبر جراحة صدرية تعافي منوم اليوم.' },
    optionRationales: [
      { en: 'drip stand above chest causes backflow pleural space', ar: 'حامل تسريب فوق صدر يسبب ارتجاعا مساحة جنبية رئة مريض مصرف صدر متنقل' },
      { en: 'walking without unit disconnects drainage system air leak', ar: 'مشي دون وحدة يفصل نظام تصريف تسرب هواء مصرف صدر مريض جراحي' },
      { en: 'clamped tubing walking traps air tension pneumothorax risk', ar: 'أنبوب مغلق مشي يحبس هواء خطر استرواح صدر توتري مريض مصرف صدر' },
      { en: 'Correct — carry unit upright below chest level during mobilisation', ar: 'صحيح — احمل وحدة منتصبة أسفل مستوى صدر أثناء تحريك مريض مصرف صدر جراحي' },
    ],
  },
  'q-L05-035-10': {
    vignette: { en: 'Chest tube slips out patient chest during bed movement.', ar: 'أنبوب صدر ينزلق خارج صدر مريض أثناء حركة سرير بعنبر جراحة صدرية منوم للتعافي اليوم.' },
    optionRationales: [
      { en: 'Correct — cover site policy, call help, stay patient monitoring', ar: 'صحيح — غط موضعا سياسة واطلب مساعدة وابق مراقبة مريض أنبوب صدر خارج' },
      { en: 'pushing tube back introduces infection injures pleural tissue', ar: 'دفع أنبوب عودة يدخل عدوى يؤذي نسيجا جنبيا رئة مريض جراحة صدرية' },
      { en: 'clamping removed tube irrelevant site air entry danger', ar: 'إغلاق أنبوب مزال غير مرتبط خطر دخول هواء موضع صدر مريض مفتوح' },
      { en: 'open air site permits pneumothorax contamination respiratory deterioration', ar: 'موضع هواء مفتوح يسمح استرواح صدر تلوث تدهور تنفسي مريض مصرف صدر' },
    ],
  },
  'q-L05-035-11': {
    vignette: { en: 'Chest drain patient suddenly breathless saturation falling observation monitor.', ar: 'مريض مصرف صدر فجأة ضيق نفس تشبع منخفض مراقب ملاحظة بعنبر عناية صدرية متخصصة اليوم.' },
    optionRationales: [
      { en: 'increasing suction without assessment may worsen air leak', ar: 'زيادة شفط دون تقييم قد تزيد تسرب هواء مصرف صدر مريض متدهور تنفسيا' },
      { en: 'Correct — assess drain tubing escalate emergency sudden respiratory deterioration', ar: 'صحيح — قيم مصرفا أنبوبا وصعد طارئ تدهور تنفسي مفاجئ مريض مصرف صدر جراحي' },
      { en: 'clamping tube may precipitate tension pneumothorax breathless patient', ar: 'إغلاق أنبوب قد يثير استرواح صدر توتري مريض ضيق نفس مصرف صدر' },
      { en: ' sitting waiting delays blocked displaced drain recognition treatment', ar: 'جلوس انتظار يؤخر تعرف علاج مصرف مسدود مزاح مريض متدهور تنفسيا بسرعة خطيرة' },
    ],
  },
  'q-L05-035-12': {
    vignette: { en: 'Chest drain checks swinging bubbling volume character site observations.', ar: 'فحوص مصرف صدر تأرجح فقاعات حجم طبيعة موضع ملاحظات مريض جراحة صدرية منوم بعنبر عناية.' },
    optionRationales: [
      { en: 'daily volume only misses leak blockage bleeding changes', ar: 'حجم يومي فقط يفوت تغيرات تسرب انسداد نزيف مصرف صدر مريض جراحي' },
      { en: 'suction level only ignores patency leak drainage character', ar: 'مستوى شفط فقط يتجاهل سالكية تسرب طبيعة تصريف مصرف صدر مريض جنبي' },
      { en: 'Correct — swinging bubbling volume character site observations detect problems early', ar: 'صحيح — تأرجح فقاعات حجم طبيعة موضع ملاحظات تكشف مشاكل مصرف صدر مبكرا قبل تدهور' },
      { en: 'pain score only cannot assess drain patency leak', ar: 'درجة ألم فقط لا تقيم سالكية تسرب مصرف صدر مريض جراحة صدرية' },
    ],
  },
  // quiz-NV-L05-036 — Tracheostomy Care Basics — Practice Questions
  'q-L05-036-01': {
    vignette: { en: 'Tracheostomy bedside equipment checked start nursing shift safety round.', ar: 'معدات جانب سرير فغر رغامي فحصت بدء جولة سلامة وردية تمريض بعنبر عناية تنفسية متخصصة.' },
    optionRationales: [
      { en: 'Correct — suction oxygen spare tube one size smaller bedside', ar: 'صحيح — شفط أكسجين أنبوب احتياطي حجم أصغر واحد جانب سرير فغر رغامي مريض' },
      { en: 'commode bedpan do not treat tracheostomy airway emergency', ar: 'مرحاض متنقل مبولة لا يعالجان طارئ مجرى هواء فغر رغامي مريض منوم' },
      { en: 'nebuliser only cannot replace blocked displaced tracheostomy tube', ar: 'مرذذ فقط لا يستبدل أنبوب فغر رغامي مسدود مزاح مجرى هواء مريض' },
      { en: 'chest drain set irrelevant tracheostomy airway emergency equipment', ar: 'طقم مصرف صدر غير مرتبط معدات طارئ مجرى هواء فغر رغامي مريض' },
    ],
  },
  'q-L05-036-02': {
    vignette: { en: 'Tracheostomy ties checked skin neck tube security morning care.', ar: 'أربطة فغر رغامي فحصت جلد رقبة أمان أنبوب رعاية صباحية مريض عناية تنفسية منوم طويلا.' },
    optionRationales: [
      { en: 'maximum tightness damages skin vessels impairs venous drainage', ar: 'أقصى شد يتلف جلدا أوعية يضعف تصريفا وريديا رقبة مريض فغر رغامي' },
      { en: 'Correct — secure ties allow one finger underneath tube flange', ar: 'صحيح — أربطة آمنة تسمح إصبعا واحدا تحت شفة أنبوب فغر رغامي مريض منوم' },
      { en: 'loose ties risk accidental decannulation tube displacement emergency', ar: 'أربطة مرتخية تخاطر بخلع عرضي إزاحة أنبوب طارئ مجرى هواء فغر رغامي' },
      { en: 'weekly replacement ignores soiling skin damage tie security', ar: 'استبدال أسبوعي يتجاهل اتساخا تلف جلد أمان أربطة فغر رغامي مريض' },
    ],
  },
  'q-L05-036-03': {
    vignette: { en: 'Tracheostomy humidification prevents thick secretions blocking inner cannula tube.', ar: 'ترطيب فغر رغامي يمنع إفرازات سميكة تسد أنبوب قنية داخلية مريض عناية تنفسية منوم طويل الأمد.' },
    optionRationales: [
      { en: 'oxygen concentration device flow determines, humidification moistens gas', ar: 'تركيز أكسجين تدفق جهاز يحدد وترطيب يرطب غازا مستنشقا فغر رغامي مريض' },
      { en: 'infection only understates secretion thickening airway drying harm', ar: 'عدوى فقط يقلل ضرر تسميك إفرازات جفاف مجرى هواء فغر رغامي مريض' },
      { en: 'Correct — nose bypassed no longer warms moistens inspired air', ar: 'صحيح — أنف متجاوز لم يعد يدفئ يرطب هواء مستنشقا عبر فغر رغامي مريض' },
      { en: 'suction need reduced not entirely eliminated humidification therapy', ar: 'حاجة شفط تقل لا تلغى تماما علاج ترطيب فغر رغامي مريض إفرازات' },
    ],
  },
  'q-L05-036-04': {
    vignette: { en: 'Mouth suction catheter separated tracheostomy suction equipment bedside trolley.', ar: 'قسطرة شفط فم فصلت معدات شفط فغر رغامي عربة جانب سرير مريض عناية تنفسية منوم.' },
    optionRationales: [
      { en: 'same catheter carries oral organisms into tracheal airway', ar: 'نفس قسطرة تحمل كائنات فموية لمجرى هواء رغامي مريض فغر رغامي حساس' },
      { en: 'no catheter cannot clear oral secretions pooling mouth', ar: 'غياب قسطرة لا يصفي إفرازات فموية متجمعة فم مريض فغر رغامي ضعيف بلع' },
      { en: 'tracheal tip oral use contaminates airway suction equipment', ar: 'طرف رغامي استخدام فموي يلوث معدات شفط مجرى هواء فغر رغامي مريض' },
      { en: 'Correct — different mouth catheter prevents oral organisms entering tracheostomy', ar: 'صحيح — قسطرة فم مختلفة تمنع كائنات فموية دخول فغر رغامي مجرى هواء مريض' },
    ],
  },
  'q-L05-036-05': {
    vignette: { en: 'Tracheostomy patient distressed silent chest no air movement felt.', ar: 'مريض فغر رغامي مضطرب صدر صامت لا حركة هواء محسوسة بعنبر عناية تنفسية طارئة اليوم.' },
    optionRationales: [
      { en: 'Correct — remove inner cannula, suction, escalate airway emergency immediately', ar: 'صحيح — أزل قنية داخلية واشفط وصعد طارئ مجرى هواء فورا فريق عناية تنفسية' },
      { en: 'oxygen flow only cannot pass obstructed tracheostomy tube', ar: 'تدفق أكسجين فقط لا يمر أنبوب فغر رغامي مسدود مجرى هواء مريض مضطرب' },
      { en: 'nebuliser waiting delays relieving life-threatening tube obstruction', ar: 'مرذذ انتظار يؤخر تخفيف انسداد أنبوب مهدد حياة فغر رغامي مريض صامت صدر' },
      { en: 'tie changing does not clear inner cannula obstruction', ar: 'تغيير أربطة لا يصفي انسداد قنية داخلية فغر رغامي مريض مضطرب تنفسيا' },
    ],
  },
  'q-L05-036-06': {
    vignette: { en: 'Tracheostomy tube coughed out onto patient chest bedding suddenly.', ar: 'أنبوب فغر رغامي سعل خارجا على صدر مريض فراش فجأة بعنبر عناية تنفسية منوم اليوم.' },
    optionRationales: [
      { en: 'waiting doctor risks stoma closing airway loss deterioration', ar: 'انتظار طبيب يخاطر بإغلاق فوهة فقد مجرى هواء تدهور مريض فغر رغامي' },
      { en: 'Correct — insert spare tube immediately call help assess breathing', ar: 'صحيح — أدخل أنبوبا احتياطيا فورا واطلب مساعدة قيم تنفس مريض فغر رغامي مخلوع' },
      { en: 'covering stoma observing obstructs emergency airway replacement access', ar: 'تغطية فوهة ملاحظة تعيق وصول استبدال مجرى هواء طارئ فغر رغامي مريض' },
      { en: 'mask oxygen only ignores open stoma tube replacement', ar: 'أكسجين قناع فقط يتجاهل فوهة مفتوحة استبدال أنبوب فغر رغامي مريض مخلوع' },
    ],
  },
  'q-L05-036-07': {
    vignette: { en: 'Tracheostomy patient frustrated unable speak during nursing care procedures.', ar: 'مريض فغر رغامي محبط عاجز كلام أثناء إجراءات رعاية تمريض بعنبر عناية تنفسية منوم طويلا.' },
    optionRationales: [
      { en: 'family-only speaking excludes patient decisions understanding care procedures', ar: 'كلام أسرة فقط يستبعد قرارات فهم مريض إجراءات رعاية فغر رغامي يومية' },
      { en: 'waiting writing without providing aids abandons communication need', ar: 'انتظار كتابة دون توفير وسائل يتخلى حاجة تواصل مريض فغر رغامي محبط' },
      { en: 'Correct — pen paper letter board explain before care procedures', ar: 'صحيح — قلم ورق لوحة حروف اشرح قبل إجراءات رعاية فغر رغامي مريض عاجز كلام' },
      { en: 'removing speaking valve worsens communication without clinical indication', ar: 'إزالة صمام كلام تزيد تواصلا سوءا دون داع سريري فغر رغامي مريض مستقر' },
    ],
  },
  'q-L05-036-08': {
    vignette: { en: 'New tracheostomy patient thirsty asks water bedside jug today.', ar: 'مريض فغر رغامي جديد عطشان يطلب ماء إبريق جانب سرير اليوم بعنبر عناية تنفسية منوم.' },
    optionRationales: [
      { en: 'small sips before swallow assessment risk aspiration pneumonia', ar: 'رشفات صغيرة قبل تقييم بلع تخاطر بشفط التهاب رئة مريض فغر رغامي جديد' },
      { en: 'thickened fluid still requires swallow assessment safety decision', ar: 'سائل سميك ما يزال يتطلب تقييم بلع قرار سلامة فغر رغامي جديد' },
      { en: 'ice chips melt aspirated similarly unassessed swallow patient', ar: 'رقائق ثلج تذوب تشفط مماثلا مريض بلع غير مقيم فغر رغامي جديد' },
      { en: 'Correct — explain swallow assessment first offer mouth care relief', ar: 'صحيح — اشرح تقييم بلع أولا واعرض عناية فم تخفيف عطش مريض فغر رغامي' },
    ],
  },
  'q-L05-036-09': {
    vignette: { en: 'Blocked tracheostomy signs reviewed bedside emergency algorithm poster ward.', ar: 'علامات فغر رغامي مسدود روجعت ملصق خوارزمية طارئ جانب سرير عنبر عناية تنفسية متخصصة اليوم.' },
    optionRationales: [
      { en: 'Correct — no air movement distress falling saturation indicates obstruction', ar: 'صحيح — غياب حركة هواء ضيق تشبع منخفض يشير انسداد أنبوب فغر رغامي مريض' },
      { en: 'cough after suction expected secretion clearance response sign', ar: 'سعال بعد شفط علامة استجابة تصفية إفرازات متوقعة فغر رغامي مريض مستقر' },
      { en: 'clean stoma skin does not assess tube patency', ar: 'جلد فوهة نظيف لا يقيم سالكية أنبوب فغر رغامي مجرى هواء مريض' },
      { en: 'speaking valve presence does not exclude tube blockage', ar: 'وجود صمام كلام لا يستبعد انسداد أنبوب فغر رغامي مريض مضطرب تنفسيا' },
    ],
  },
  'q-L05-036-10': {
    vignette: { en: 'Blocked tracheostomy suction fails patient deteriorating saturation falling rapidly.', ar: 'فغر رغامي مسدود شفط يفشل مريض متدهور تشبع ينخفض بسرعة بعنبر عناية تنفسية طارئة اليوم.' },
    optionRationales: [
      { en: 'repeated suctioning delays definitive airway obstruction relief measures', ar: 'شفط متكرر يؤخر إجراءات تخفيف انسداد مجرى هواء نهائية فغر رغامي متدهور' },
      { en: 'Correct — deflate cuff, remove tube if blocked, support airway', ar: 'صحيح — فرغ كفة وأزل أنبوبا إذا مسدود وادعم مجرى هواء مساعدة قادمة' },
      { en: 'higher suction pressure traumatises airway without clearing obstruction', ar: 'ضغط شفط أعلى يؤذي مجرى هواء دون تصفية انسداد فغر رغامي مريض متدهور' },
      { en: 'sedative depresses respiration masks hypoxia agitation cause dangerously', ar: 'مهدئ يثبط تنفسا يخفي نقص أكسجة سبب هياج بخطر فغر رغامي مسدود' },
    ],
  },
  'q-L05-036-11': {
    vignette: { en: 'Agitated tracheostomy patient pulls tube ties during night shift.', ar: 'مريض فغر رغامي هائج يشد أنبوبا أربطة أثناء وردية ليل عنبر عناية تنفسية منوم اليوم.' },
    optionRationales: [
      { en: 'hand restraint increases panic tube displacement injury risk', ar: 'تقييد يد يزيد ذعرا إزاحة أنبوب خطر إصابة فغر رغامي مريض هائج' },
      { en: 'sedation masks hypoxia blocked tube causing agitation behaviour', ar: 'تهدئة تخفي نقص أكسجة أنبوب مسدود مسبب سلوك هياج فغر رغامي مريض' },
      { en: 'Correct — assess hypoxia pain secretions cause, communication reassurance support', ar: 'صحيح — قيم نقص أكسجة ألما إفرازات سببا وتواصل طمأنينة دعم فغر رغامي هائج' },
      { en: 'loosening ties risks accidental decannulation airway emergency event', ar: 'إرخاء أربطة يخاطر بخلع عرضي حدث طارئ مجرى هواء فغر رغامي مريض هائج' },
    ],
  },
  'q-L05-036-12': {
    vignette: { en: 'Tracheostomy emergency trolley checked trained staff bedside equipment daily.', ar: 'عربة طارئ فغر رغامي فحصت طاقم مدرب معدات جانب سرير يوميا عنبر عناية تنفسية متخصصة.' },
    optionRationales: [
      { en: 'suction only cannot replace tube ventilate obstructed airway', ar: 'شفط فقط لا يستبدل أنبوبا يهوي مجرى هواء مسدود فغر رغامي مريض' },
      { en: 'bell note cannot open obstructed tracheostomy airway emergency', ar: 'جرس ملاحظة لا يفتح طارئ مجرى هواء فغر رغامي مسدود مريض متدهور' },
      { en: 'store-room spare tube too far stoma closing emergency', ar: 'أنبوب احتياطي مخزن بعيد جدا طارئ إغلاق فوهة فغر رغامي مريض مخلوع' },
      { en: 'Correct — bedside suction oxygen spare tubes bag-valve trained staff', ar: 'صحيح — شفط جانب سرير أكسجين أنابيب احتياطية قناع صمام طاقم مدرب طارئ فغر رغامي' },
    ],
  },
  // quiz-NV-L05-037 — Administering Enemas and Bowel Care — Practice Questions
  'q-L05-037-01': {
    vignette: { en: 'Constipation routine care reviewed before considering enema prescription today.', ar: 'رعاية إمساك روتينية روجعت قبل فكر وصفة حقنة شرجية اليوم بعنبر طبي مريض منوم مسن.' },
    optionRationales: [
      { en: 'routine constipation oral laxatives fluids fibre mobilisation first', ar: 'إمساك روتيني ملينات فموية سوائل ألياف تحريك أولا قبل حقنة شرجية غازية' },
      { en: 'Correct — faecal impaction bowel preparation specific enema indications prescribed', ar: 'صحيح — انحشار برازي تحضير أمعاء دواع حقنة شرجية محددة موصوفة مريض محتاج إجراء' },
      { en: 'every opioid patient needs preventive regimen, not automatic enema', ar: 'كل مريض أفيوني يحتاج نظاما وقائيا لا حقنة شرجية تلقائية لكل حالة' },
      { en: 'daily enema management invasive unnecessary routine bowel care', ar: 'إدارة حقنة يومية غازية غير لازمة رعاية أمعاء روتينية مريض إمساك مزمن' },
    ],
  },
  'q-L05-037-02': {
    vignette: { en: 'Patient positioned left lateral knees drawn enema administration privacy.', ar: 'مريض وضع جانبي أيسر ركب مثنية إعطاء حقنة شرجية خصوصية غرفة علاج عنبر طبي منوم.' },
    optionRationales: [
      { en: 'flat back does not follow descending colon course', ar: 'ظهر مسطح لا يتبع مسار قولون نازل حقنة شرجية مريض مستلق تماما' },
      { en: 'right lateral opposes descending sigmoid colon anatomical route', ar: 'جانبي أيمن يعارض طريق قولون نازل سيني تشريحي حقنة شرجية مريض منوم' },
      { en: 'Correct — left lateral knees drawn follows descending colon course', ar: 'صحيح — جانبي أيسر ركب مثنية يتبع مسار قولون نازل حقنة شرجية مريض مريح' },
      { en: 'standing position unsafe retention dignity fall risk enema', ar: 'وضع وقوف غير آمن احتباس كرامة خطر سقوط حقنة شرجية مريض مسن' },
    ],
  },
  'q-L05-037-03': {
    vignette: { en: 'Enema tip resistance felt during gentle rectal insertion procedure.', ar: 'طرف حقنة مقاومة محسوسة أثناء إدخال مستقيمي لطيف إجراء عنبر طبي مريض إمساك منوم اليوم.' },
    optionRationales: [
      { en: 'pushing harder risks rectal trauma perforation severe injury', ar: 'دفع أقوى يخاطر بصدمة مستقيم ثقب إصابة شديدة مريض حقنة شرجية مقاومة' },
      { en: 'larger tip worsens obstruction trauma rectal wall injury', ar: 'طرف أكبر يزيد انسدادا صدمة إصابة جدار مستقيم مريض حقنة شرجية صعبة' },
      { en: 'forceful reinsertion repeats trauma after resistance warning sign', ar: 'إعادة إدخال قوية تكرر صدمة بعد علامة تحذير مقاومة مستقيم مريض حقنة' },
      { en: 'Correct — stop reassess rather than force enema tip insertion', ar: 'صحيح — توقف أعد تقييم بدل إجبار إدخال طرف حقنة شرجية مستقيم مقاوم مؤلم' },
    ],
  },
  'q-L05-037-04': {
    vignette: { en: 'Bleeding severe pain after enema reported nurse in charge.', ar: 'نزيف ألم شديد بعد حقنة شرجية أبلغ ممرضة مسؤولة عنبر طبي مريض منوم مسن اليوم.' },
    optionRationales: [
      { en: 'Correct — bleeding severe pain suggest rectal injury needing escalation', ar: 'صحيح — نزيف ألم شديد يوحيان بإصابة مستقيم تحتاج تصعيدا طبيا عاجلا مريض حقنة' },
      { en: 'formed result expected successful enema bowel evacuation outcome', ar: 'نتيجة متماسكة متوقعة نجاح حقنة شرجية إفراغ أمعاء مريض إمساك منوم' },
      { en: 'mild settling cramping common enema response observation routine', ar: 'تقلص خفيف مستقر استجابة حقنة شرجية شائعة ملاحظة روتينية مريض إمساك منوم' },
      { en: 'toilet need expected enema evacuation urge response normal', ar: 'حاجة مرحاض متوقعة إلحاح إفراغ حقنة شرجية استجابة طبيعية مريض إمساك منوم' },
    ],
  },
  'q-L05-037-05': {
    vignette: { en: 'No bowel action five days hard mass examination findings.', ar: 'لا حركة أمعاء خمسة أيام كتلة صلبة نتائج فحص مريض عنبر طبي منوم مسن اليوم.' },
    optionRationales: [
      { en: 'daily routine enema without order assessment inappropriate impaction', ar: 'حقنة روتينية يومية دون أمر تقييم غير مناسبة انحشار برازي مريض إمساك' },
      { en: 'Correct — check order prepare prescribed enema faecal impaction treatment', ar: 'صحيح — افحص أمرا وجهز حقنة موصوفة علاج انحشار برازي مريض إمساك شديد منوم' },
      { en: 'antidiarrhoeal worsens impaction constipation abdominal distension pain', ar: 'مضاد إسهال يزيد انحشارا إمساكا انتفاخ بطن ألم مريض كتلة برازية صلبة' },
      { en: 'fluid restriction hardens stool worsens faecal impaction severity', ar: 'تقييد سوائل يصلب برازا يزيد شدة انحشار برازي مريض إمساك خمسة أيام' },
    ],
  },
  'q-L05-037-06': {
    vignette: { en: 'Recent bowel anastomosis patient enema requested constipation discomfort today.', ar: 'مريض مفاغرة أمعاء حديثة حقنة مطلوبة انزعاج إمساك اليوم بعنبر جراحة عامة منوم بعد عملية.' },
    optionRationales: [
      { en: 'constipation alone may indicate enema after assessment checks', ar: 'إمساك وحده قد يشير حقنة بعد فحوص تقييم موانع مريض منوم طبي' },
      { en: 'scan waiting alone not enema contraindication requiring review', ar: 'انتظار مسح وحده ليس مانع حقنة يتطلب مراجعة طبية خاصة مريض إمساك' },
      { en: 'Correct — recent anastomosis pressure disruption risk needs medical review', ar: 'صحيح — خطر اضطراب ضغط مفاغرة حديثة يحتاج مراجعة طبية قبل أي حقنة شرجية' },
      { en: 'healed scar does not endanger bowel anastomosis integrity', ar: 'ندبة ملتئمة لا تعرض سلامة مفاغرة أمعاء خطر حقنة شرجية مريض جراحي' },
    ],
  },
  'q-L05-037-07': {
    vignette: { en: 'Enema solution warmed comfortably checked before rectal administration procedure.', ar: 'محلول حقنة دفئ براحة فحص قبل إجراء إعطاء مستقيمي مريض إمساك عنبر طبي منوم اليوم.' },
    optionRationales: [
      { en: 'flow speed not main warming comfort retention purpose', ar: 'سرعة تدفق ليست غرض تدفئة راحة احتباس أساسي حقنة شرجية مريض إمساك' },
      { en: 'volume unchanged warming solution temperature preparation step safely', ar: 'حجم لا يتغير تدفئة محلول خطوة تحضير حرارة بأمان حقنة شرجية مريض' },
      { en: 'infection prevention technique equipment, not solution warmth itself', ar: 'منع عدوى تقنية معدات لا دفء محلول نفسه حقنة شرجية مريض إمساك منوم' },
      { en: 'Correct — cold solution causes cramping discomfort poor fluid retention', ar: 'صحيح — محلول بارد يسبب تقلصا انزعاجا احتباس سائل ضعيف حقنة شرجية مريض إمساك' },
    ],
  },
  'q-L05-037-08': {
    vignette: { en: 'Severe pain during enema administration patient grips bed rail.', ar: 'ألم شديد أثناء إعطاء حقنة شرجية مريض يمسك حاجز سرير عنبر جراحي منوم اليوم ظهرا.' },
    optionRationales: [
      { en: 'Correct — stop procedure assess abdomen escalate possible perforation vagal', ar: 'صحيح — أوقف إجراء قيم بطنا صعد ثقبا محتملا استجابة مبهمية مريض حقنة ألم شديد' },
      { en: 'continuing slowly may worsen rectal injury perforation pain', ar: 'متابعة ببطء قد تزيد إصابة مستقيم ثقب ألم مريض حقنة شرجية شديد' },
      { en: 'raising container increases pressure worsening pain injury cause', ar: 'رفع وعاء يزيد ضغطا يزيد سبب ألم إصابة مستقيم مريض حقنة شرجية' },
      { en: 'holding on dismissal ignores severe pain warning sign', ar: 'تماسك رفض يتجاهل علامة تحذير ألم شديد حقنة شرجية مريض محتاج تقييم' },
    ],
  },
  'q-L05-037-09': {
    vignette: { en: 'Enema result charted amount consistency colour blood patient response.', ar: 'نتيجة حقنة سجلت كمية قوام لون دم استجابة مريض عنبر طبي منوم إمساك شديد اليوم صباحا.' },
    optionRationales: [
      { en: 'given only omits result guiding next bowel care', ar: 'أعطيت فقط تحذف نتيجة توجه رعاية أمعاء تالية مريض حقنة شرجية إمساك' },
      { en: 'Correct — record amount consistency colour blood response clinical information', ar: 'صحيح — سجل كمية قوام لون دم استجابة معلومات سريرية نتيجة حقنة شرجية مريض' },
      { en: 'time only cannot show evacuation blood mucus absence', ar: 'وقت فقط لا يظهر إفراغا دم مخاط غياب نتيجة حقنة شرجية مريض' },
      { en: 'normal result still baseline bowel function documentation record', ar: 'نتيجة طبيعية ما تزال سجل توثيق وظيفة أمعاء أساسي مريض حقنة شرجية' },
    ],
  },
  'q-L05-037-10': {
    vignette: { en: 'Enema patient pale sweaty bradycardic during rectal fluid administration.', ar: 'مريض حقنة شاحب متعرق بطيء قلب أثناء إعطاء سائل مستقيمي عنبر طبي منوم مسن اليوم.' },
    optionRationales: [
      { en: 'continuing finish prolongs vagal bradycardia hypotension collapse risk', ar: 'متابعة إنهاء تطيل بطء مبهمي انخفاض ضغط خطر انهيار مريض حقنة شرجية' },
      { en: ' sitting up worsens cerebral hypoperfusion vagal faint response', ar: 'جلوس منتصب يزيد نقص تروية دماغ استجابة إغماء مبهمي مريض حقنة شرجية متدهور' },
      { en: 'Correct — stop lay flat observations escalate vagal response management', ar: 'صحيح — توقف استلق مسطحا ملاحظات صعد إدارة استجابة مبهمية مريض حقنة شرجية شاحب' },
      { en: 'increasing flow intensifies rectal stimulation vagal bradycardia danger', ar: 'زيادة تدفق تشدد تحفيز مستقيم خطر بطء مبهمي مريض حقنة شرجية متدهور سريريا' },
    ],
  },
  'q-L05-037-11': {
    vignette: { en: 'Long-term opioid constipation repeated enemas poor oral regimen response.', ar: 'إمساك أفيوني طويل حقن متكررة استجابة نظام فموي ضعيفة مريض ألم مزمن عنبر طبي منوم.' },
    optionRationales: [
      { en: 'single impaction episode enema specific indicated treatment option', ar: 'نوبة انحشار واحدة حقنة خيار علاج محدد مبرر مريض إمساك شديد منوم' },
      { en: 'bowel surgery preparation enema prescribed purpose specific indication', ar: 'تحضير جراحة أمعاء حقنة غرض موصوف داع محدد مريض قبل عملية جراحية' },
      { en: 'medicine enema prescribed local treatment purpose specific indication', ar: 'حقنة دواء موصوفة علاج موضعي غرض داع محدد مريض حالة أمعاء خاصة' },
      { en: 'Correct — opioid constipation needs preventive bowel regimen review specialist', ar: 'صحيح — إمساك أفيوني يحتاج مراجعة نظام أمعاء وقائي أخصائي بدل حقن متكررة غازية' },
    ],
  },
  'q-L05-037-12': {
    vignette: { en: 'Enema safety checks contraindications gentle insertion controlled flow documentation.', ar: 'فحوص سلامة حقنة موانع إدخال لطيف تدفق مضبوط توثيق مريض عنبر طبي منوم إمساك شديد.' },
    optionRationales: [
      { en: 'Correct — contraindication checks gentle controlled observation documentation protect patient', ar: 'صحيح — فحوص موانع لطف ضبط ملاحظة توثيق تحمي مريض حقنة شرجية إمساك منوم' },
      { en: 'fast flow finishing increases cramping trauma perforation risk', ar: 'تدفق سريع إنهاء يزيد تقلصا صدمة خطر ثقب مستقيم مريض حقنة شرجية' },
      { en: 'large volume better result assumption risks distension injury', ar: 'افتراض حجم كبير نتيجة أفضل يخاطر بانتفاخ إصابة أمعاء مريض حقنة شرجية' },
      { en: 'privacy essential dignity relaxation successful enema administration procedure', ar: 'خصوصية أساسية كرامة استرخاء نجاح إجراء إعطاء حقنة شرجية مريض إمساك منوم' },
    ],
  },
  // quiz-NV-L05-038 — Stoma Care Basics — Practice Questions
  'q-L05-038-01': {
    vignette: { en: 'Healthy stoma pink red moist slightly protruding pouch change.', ar: 'فغرة صحية وردية حمراء رطبة بارزة قليلا تغيير كيس مريض جراحة أمعاء منوم بعنبر تعافي.' },
    optionRationales: [
      { en: 'pale flat stoma may indicate poor blood supply', ar: 'فغرة شاحبة مسطحة قد تشير تروية دم ضعيفة نسيج أمعاء مريض جراحي' },
      { en: 'dark dry stoma suggests ischaemia compromised circulation urgent', ar: 'فغرة داكنة جافة توحي بنقص تروية دورة مضطربة عاجلة مريض جراحة أمعاء' },
      { en: 'Correct — pink red moist protruding shows good stoma perfusion', ar: 'صحيح — وردي أحمر رطب بارز يظهر تروية فغرة جيدة نسيج أمعاء مريض جراحي متعاف' },
      { en: 'black hard stoma necrotic ischaemia emergency surgical review', ar: 'فغرة سوداء صلبة نخر نقص تروية طارئ مراجعة جراحية مريض أمعاء منوم' },
    ],
  },
  'q-L05-038-02': {
    vignette: { en: 'Stoma turns dark black overnight pouch change nursing observation.', ar: 'فغرة تتحول داكنة سوداء ليلا تغيير كيس ملاحظة تمريض عنبر جراحة أمعاء منوم مريض تعافي.' },
    optionRationales: [
      { en: 'new pouch only ignores ischaemic stoma circulation emergency', ar: 'كيس جديد فقط يتجاهل طارئ دورة فغرة نقص تروية نسيج أمعاء مريض' },
      { en: 'more cleaning cannot restore compromised stoma blood supply', ar: 'تنظيف أكثر لا يستعيد تروية دم فغرة مضطربة نسيج أمعاء مريض جراحي متدهور' },
      { en: 'no action risks necrosis perforation sepsis stoma ischaemia', ar: 'غياب إجراء يخاطر بنخر ثقب إنتان نقص تروية فغرة أمعاء مريض جراحي' },
      { en: 'Correct — urgent review impaired stoma circulation possible ischaemia necrosis', ar: 'صحيح — مراجعة عاجلة دورة فغرة مضطربة نقص تروية نخر محتمل نسيج أمعاء مريض' },
    ],
  },
  'q-L05-038-03': {
    vignette: { en: 'Pouch template measured stoma size swelling settling after surgery.', ar: 'قالب كيس قيس حجم فغرة تورم يستقر بعد جراحة أمعاء مريض منوم عنبر تعافي جراحي.' },
    optionRationales: [
      { en: 'Correct — opening slightly larger stoma protects skin effluent exposure', ar: 'صحيح — فتحة أكبر قليلا فغرة تحمي جلدا تعرض إفراز أمعاء مريض كيس فغرة' },
      { en: 'much larger opening exposes peristomal skin effluent damage', ar: 'فتحة أكبر كثيرا تعرض جلد حول فغرة تلف إفراز أمعاء مريض كيس' },
      { en: 'smaller opening constricts stoma injures mucosal tissue bleeding', ar: 'فتحة أصغر تضغط فغرة تؤذي نسيجا مخاطيا نزيف مريض كيس أمعاء جراحي' },
      { en: 'square shape poor seal corners leak effluent skin', ar: 'شكل مربع ختم ضعيف زوايا تسرب إفراز جلد حول فغرة مريض كيس' },
    ],
  },
  'q-L05-038-04': {
    vignette: { en: 'Peristomal skin cleaned warm water soft cloth pouch change.', ar: 'جلد حول فغرة نظف ماء دافئ قماش ناعم تغيير كيس مريض جراحة أمعاء منوم عنبر تعافي.' },
    optionRationales: [
      { en: 'alcohol dries damages peristomal skin barrier adhesive seal', ar: 'كحول يجفف يتلف حاجز جلد حول فغرة ختم لاصق كيس مريض أمعاء' },
      { en: 'Correct — warm water soft cloth gentle peristomal skin cleansing', ar: 'صحيح — ماء دافئ قماش ناعم تنظيف لطيف جلد حول فغرة مريض كيس أمعاء جراحي' },
      { en: 'strong soap strips skin barrier irritates peristomal area', ar: 'صابون قوي يجرد حاجز جلد يهيج منطقة حول فغرة مريض كيس أمعاء' },
      { en: 'daily antiseptic damages skin barrier adhesive pouch seal', ar: 'مطهر يومي يتلف حاجز جلد ختم لاصق كيس فغرة مريض أمعاء منوم' },
    ],
  },
  'q-L05-038-05': {
    vignette: { en: 'Ileostomy output very high hydration assessment fluid chart review.', ar: 'نتاج فغر لفائفي عال جدا تقييم ترطيب مراجعة مخطط سوائل مريض جراحة أمعاء منوم عنبر تعافي.' },
    optionRationales: [
      { en: 'fluid restriction worsens dehydration electrolyte loss high output', ar: 'تقييد سوائل يزيد جفافا فقد إلكتروليت نتاج عال فغر لفائفي مريض جراحي' },
      { en: 'laxative increases ileostomy output dehydration electrolyte danger further', ar: 'ملين يزيد نتاج فغر لفائفي جفافا خطر إلكتروليت أكثر مريض جراحة أمعاء' },
      { en: 'Correct — assess hydration encourage appropriate fluids escalate specialist advice', ar: 'صحيح — قيم ترطيبا شجع سوائل مناسبة صعد نصيحة أخصائي فغر لفائفي نتاج عال' },
      { en: 'ignoring high output risks acute kidney injury dehydration', ar: 'تجاهل نتاج عال يخاطر بإصابة كلى حادة جفاف مريض فغر لفائفي منوم' },
    ],
  },
  'q-L05-038-06': {
    vignette: { en: 'Stoma pouch leaks repeatedly hours peristomal skin sore red.', ar: 'كيس فغرة يسرب مرارا ساعات جلد حول فغرة مؤلم أحمر مريض جراحة أمعاء منوم عنبر تعافي.' },
    optionRationales: [
      { en: 'extra tape masks poor fit effluent skin damage', ar: 'شريط إضافي يخفي ملاءمة ضعيفة تلف جلد إفراز فغرة مريض كيس أمعاء' },
      { en: 'frequent changes only treat symptom not template fit', ar: 'تغييرات متكررة فقط تعالج عرضا لا ملاءمة قالب كيس فغرة مريض أمعاء' },
      { en: 'ignoring leakage damages peristomal skin causes pain infection', ar: 'تجاهل تسرب يتلف جلد حول فغرة يسبب ألما عدوى مريض كيس أمعاء' },
      { en: 'Correct — check fit template size involve stoma nurse specialist', ar: 'صحيح — افحص ملاءمة حجم قالب أشرك ممرضة فغرة أخصائية كيس مريض أمعاء متسرب' },
    ],
  },
  'q-L05-038-07': {
    vignette: { en: 'Pouch flange removed adhesive remover gentle peel skin support.', ar: 'شفة كيس أزيلت مزيل لاصق تقشير لطيف دعم جلد مريض فغرة أمعاء منوم عنبر جراحة تعافي.' },
    optionRationales: [
      { en: 'Correct — adhesive remover gentle peel protects peristomal skin barrier', ar: 'صحيح — مزيل لاصق تقشير لطيف يحمي حاجز جلد حول فغرة مريض كيس أمعاء' },
      { en: 'quick pulling strips skin causes adhesive trauma pain', ar: 'سحب سريع يجرد جلدا يسبب صدمة لاصق ألم حول فغرة مريض كيس' },
      { en: 'alcohol loosening damages skin barrier dries peristomal area', ar: 'تخفيف كحول يتلف حاجز جلد يجفف منطقة حول فغرة مريض كيس أمعاء' },
      { en: 'cutting pouch risks stoma skin injury scissors accident', ar: 'قطع كيس يخاطر بإصابة فغرة جلد حادث مقص مريض أمعاء منوم جراحي' },
    ],
  },
  'q-L05-038-08': {
    vignette: { en: 'New stoma no output cramping distended abdomen overnight observations.', ar: 'فغرة جديدة لا نتاج تقلص بطن منتفخ ملاحظات ليلية مريض جراحة أمعاء منوم عنبر تعافي جراحي.' },
    optionRationales: [
      { en: 'laxative worsens obstruction distension vomiting perforation risk potentially', ar: 'ملين يزيد انسدادا انتفاخا قيئا خطر ثقب محتملا مريض فغرة أمعاء جديدة' },
      { en: 'Correct — escalate possible bowel obstruction absent stoma output signs', ar: 'صحيح — صعد انسداد أمعاء محتملا علامات غياب نتاج فغرة بطن منتفخ متقلص مريض' },
      { en: 'massaging stoma injures tissue delays obstruction assessment treatment', ar: 'تدليك فغرة يؤذي نسيجا يؤخر تقييم علاج انسداد أمعاء مريض جراحي جديد' },
      { en: 'waiting day risks obstruction progression ischaemia perforation sepsis', ar: 'انتظار يوم يخاطر بتقدم انسداد نقص تروية ثقب إنتان مريض فغرة جديدة' },
    ],
  },
  'q-L05-038-09': {
    vignette: { en: 'Foods introduced one time stoma patient diet diary learning.', ar: 'أطعمة أدخلت مرة واحدة مريض فغرة مذكرة غذاء تعلم تحمل أمعاء بعد جراحة منوم عنبر تعافي.' },
    optionRationales: [
      { en: 'cost reduction irrelevant learning individual food tolerance patterns', ar: 'تقليل تكلفة غير مرتبط تعلم أنماط تحمل غذاء فردي مريض فغرة أمعاء' },
      { en: 'slowing recovery not purpose single food introduction trial', ar: 'إبطاء تعاف ليس غرض تجربة إدخال غذاء واحد مريض فغرة أمعاء جراحي' },
      { en: 'Correct — single foods teach which items cause stoma problems', ar: 'صحيح — أطعمة مفردة تعلم أي عناصر تسبب مشاكل فغرة أمعاء مريض بعد جراحة' },
      { en: 'diet matters output blockage gas odour stoma function', ar: 'غذاء يهم نتاجا انسدادا غازا رائحة وظيفة فغرة أمعاء مريض جراحي متعاف' },
    ],
  },
  'q-L05-038-10': {
    vignette: { en: 'Anticoagulant stoma patient fresh blood pouch amount assessed observations.', ar: 'مريض فغرة مضاد تخثر دم حديث كيس كمية قيمت ملاحظات عنبر جراحة أمعاء منوم تعافي اليوم.' },
    optionRationales: [
      { en: 'stopping anticoagulant without order risks thrombosis prescriber decision', ar: 'إيقاف مضاد تخثر دون أمر يخاطر بتجلط قرار واصف مريض فغرة نازف' },
      { en: 'ignoring fresh blood misses significant anticoagulant bleeding source', ar: 'تجاهل دم حديث يفوت مصدر نزيف مضاد تخثر مهم فغرة مريض جراحي' },
      { en: 'pressure stoma injures mucosa may worsen bleeding tissue', ar: 'ضغط فغرة يؤذي غشاء مخاطيا قد يزيد نزيف نسيج أمعاء مريض مضاد تخثر' },
      { en: 'Correct — assess amount observations escalate more than slight bleeding', ar: 'صحيح — قيم كمية ملاحظات صعد نزيفا أكثر من خفيف فغرة مضاد تخثر مريض' },
    ],
  },
  'q-L05-038-11': {
    vignette: { en: 'New stoma discharge teaching pouch change contact route priority.', ar: 'تعليم خروج فغرة جديدة تغيير كيس طريق اتصال أولوية مريض جراحة أمعاء منوم عنبر تعافي منزلي.' },
    optionRationales: [
      { en: 'Correct — independent pouch change contact knowledge prevents home crisis', ar: 'صحيح — تغيير كيس مستقل معرفة اتصال يمنع أزمة منزلية مريض فغرة أمعاء جديد' },
      { en: 'pouch supply only without skills leaves patient helpless', ar: 'إمداد أكياس فقط دون مهارات يترك مريضا عاجزا إدارة فغرة أمعاء منزليا' },
      { en: 'diet sheet alone cannot manage leaking pouch emergency', ar: 'ورقة غذاء وحدها لا تدير طارئ كيس فغرة أمعاء متسرب منزليا مريض جديد' },
      { en: 'distant follow-up alone misses early stoma complication support', ar: 'متابعة بعيدة وحدها تفوت دعم مضاعفة فغرة مبكرة مريض أمعاء جديد منزليا' },
    ],
  },
  'q-L05-038-12': {
    vignette: { en: 'Itchy red rash satellite spots skin folds around stoma.', ar: 'طفح أحمر حاك بقع تابعة ثنيات جلد حول فغرة مريض كيس أمعاء منوم عنبر جراحة تعافي.' },
    optionRationales: [
      { en: 'pink moist stoma healthy perfusion appearance pouch change', ar: 'فغرة وردية رطبة مظهر تروية صحية تغيير كيس مريض أمعاء جراحي متعاف' },
      { en: 'Correct — itchy red satellite rash folds suggests fungal candida infection', ar: 'صحيح — طفح أحمر حاك تابع ثنيات يوحي بعدوى فطرية مبيضات حول فغرة مريض' },
      { en: 'healed scar no itchy satellite fold rash signs', ar: 'ندبة ملتئمة لا علامات طفح حاك تابع ثنيات حول فغرة مريض كيس' },
      { en: 'mild dryness alone lacks satellite lesions fungal pattern', ar: 'جفاف خفيف وحده يفتقد آفات تابعة نمط فطري حول فغرة مريض أمعاء' },
    ],
  },
};
