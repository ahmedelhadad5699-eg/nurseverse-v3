/**
 * Phase 145 question depth, batch 145 — comm-quiz-01 (Community Health Quiz), distinctive-presentations (Distinctive Presentations), dka-deep-dive (DKA Deep Dive), dka-distinctive-presentations (DKA & Distinctive Presentations), emerg-quiz-01 (Emergency Quiz), home-quiz-01 (Home Care Nursing Quiz).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH145_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // comm-quiz-01 — Community Health Quiz
  'comm-q01': {
    vignette: { en: 'Village vaccination coverage rises and measles outbreaks stop spreading.', ar: 'تغطية تطعيم قرية ترتفع وفاشيات حصبة تتوقف انتشاراً بين سكان.' },
    optionRationales: [
      { en: 'herd immunity describes people, not only animals at all', ar: 'مناعة قطيع تصف بشراً لا حيوانات فقط أبداً' },
      { en: 'Correct — enough immune people block spread, shielding unvaccinated vulnerable neighbours', ar: 'صحيح — منيعون كفاية يحجبون انتشاراً حامين جيراناً ضعفاء غير مطعمين' },
      { en: 'one vaccine lifelong describes individual immunity duration, not herd', ar: 'لقاح واحد مدى حياة يصف مناعة فردية لا قطيعاً' },
      { en: 'herd protection usually depends on vaccination or prior infection', ar: 'حماية قطيع تعتمد عادة تطعيماً أو عدوى سابقة' },
    ],
  },
  'comm-q02': {
    vignette: { en: 'Clinic nurse checks vaccine fridge thermometer before morning session.', ar: 'ممرضة عيادة تفحص ميزان ثلاجة لقاحات قبل جلسة صباحية.' },
    optionRationales: [
      { en: 'deep freezing destroys many routine vaccines stored that way', ar: 'تجميد عميق يدمر لقاحات روتينية كثيرة مخزنة هكذا' },
      { en: 'Correct — cold chain range keeps most vaccines potent and safe', ar: 'صحيح — نطاق سلسلة تبريد يبقي معظم لقاحات فعالة وآمنة' },
      { en: 'room temperature warmth inactivates vaccines over storage time', ar: 'دفء حرارة غرفة يعطل لقاحات عبر زمن تخزين' },
      { en: 'heat above range rapidly degrades vaccine potency badly', ar: 'حرارة فوق نطاق تفسد فعالية لقاح بسرعة شديدة' },
    ],
  },
  'comm-q03': {
    vignette: { en: 'Child receives vaccine and waits with parent in clinic.', ar: 'طفل يتلقى لقاحاً وينتظر مع والد بعيادة تطعيم محلية.' },
    optionRationales: [
      { en: 'no observation misses early allergic reaction signs entirely', ar: 'غياب ملاحظة يفوت علامات تفاعل تحسسي مبكرة تماماً' },
      { en: 'Correct — fifteen minutes observation catches breathing difficulty or swelling', ar: 'صحيح — ملاحظة خمس عشرة دقيقة تكشف صعوبة تنفس أو تورماً' },
      { en: 'two hours exceeds standard observation without added requirement', ar: 'ساعتان تتجاوزان ملاحظة معيارية دون متطلب إضافي مطلوب' },
      { en: 'until next day is impractical and not recommended', ar: 'حتى يوم تالٍ غير عملي وغير موصى به' },
    ],
  },
  'comm-q04': {
    vignette: { en: 'Home nurse teaches inhaler technique to an older patient.', ar: 'ممرضة منزل تعلم تقنية بخاخ لمريض مسن بمنزله اليوم.' },
    optionRationales: [
      { en: 'yes to understanding question often hides real confusion', ar: 'نعم لسؤال فهم تخفي ارتباكاً حقيقياً غالباً لدى مريض' },
      { en: 'Correct — teach-back in own words reveals actual understanding clearly', ar: 'صحيح — إعادة شرح بكلمات خاصة تكشف فهماً فعلياً بوضوح' },
      { en: 'louder repetition does not fix misunderstanding of technique', ar: 'تكرار أعلى صوتاً لا يصلح سوء فهم تقنية' },
      { en: 'nodding politely does not prove technique was understood', ar: 'إيماء مهذب لا يثبت فهم تقنية معلمة للمريض' },
    ],
  },
  'comm-q05': {
    vignette: { en: 'Vaccine delivery arrives and nurse logs fridge temperature twice daily.', ar: 'شحنة لقاح تصل وممرضة تسجل حرارة ثلاجة مرتين يومياً.' },
    optionRationales: [
      { en: 'sub-zero storage freezes and destroys many routine vaccines', ar: 'تخزين تحت صفر يجمد ويدمر لقاحات روتينية كثيرة' },
      { en: 'Correct — two to eight degrees is standard vaccine cold chain', ar: 'صحيح — درجتان لثمانٍ سلسلة تبريد لقاح معيارية معتمدة عالمياً' },
      { en: 'warmer range lets vaccines lose potency during storage', ar: 'نطاق أدفأ يفقد لقاحات فعاليتها أثناء تخزين طويل' },
      { en: 'any room temperature ignores heat sensitivity of vaccines', ar: 'أي حرارة غرفة تتجاهل حساسية لقاحات للحرارة تماماً' },
    ],
  },
  'comm-q06': {
    vignette: { en: 'Morning check finds vaccine fridge warm for unknown duration.', ar: 'فحص صباحي يجد ثلاجة لقاح دافئة لمدة مجهولة تماماً.' },
    optionRationales: [
      { en: 'using quickly risks giving inactivated, ineffective vaccine doses', ar: 'استخدام سريع يعرض لإعطاء جرعات معطلة غير فعالة' },
      { en: 'Correct — quarantine, label do not use, coordinator decides viability', ar: 'صحيح — حجر وملصق لا تستخدم ومنسق يقرر صلاحية لقاحات' },
      { en: 'refreezing compounds damage from the temperature excursion already', ar: 'إعادة تجميد تضاعف ضرر انحراف حرارة حدث أصلاً' },
      { en: 'adults deserve potent vaccine just as children do', ar: 'بالغون يستحقون لقاحاً فعالاً كأطفال تماماً دون تمييز' },
    ],
  },
  'comm-q07': {
    vignette: { en: 'Community nurse plans a day of solo home visits.', ar: 'ممرضة مجتمع تخطط يوم زيارات منزل منفردة بمنطقة نائية.' },
    optionRationales: [
      { en: 'Correct — shared itinerary and check-ins let base raise alarm', ar: 'صحيح — مسار مشترك وتسجيلات وصول تتيح قاعدة إطلاق إنذار' },
      { en: 'phone off removes the lifeline if trouble occurs', ar: 'هاتف مغلق يزيل خط نجاة عند حدوث مشكلة' },
      { en: 'parking far away does not protect lone worker', ar: 'ركن بعيداً لا يحمي عاملة منفردة أثناء زيارة' },
      { en: 'after-dark visiting increases risk without safety benefit', ar: 'زيارة بعد ظلام ترفع خطراً دون فائدة سلامة' },
    ],
  },
  'comm-q08': {
    vignette: { en: 'Team designs a new community health promotion programme locally.', ar: 'فريق يصمم برنامج تعزيز صحة مجتمع جديداً محلياً بالحي.' },
    optionRationales: [
      { en: 'leaflets before assessment may target wrong priorities entirely', ar: 'منشورات قبل تقييم قد تستهدف أولويات خاطئة تماماً' },
      { en: 'Correct — assessing community priorities first builds engagement and relevance', ar: 'صحيح — تقييم أولويات مجتمع أولاً يبني مشاركة وملاءمة حقيقية' },
      { en: 'booking hall precedes knowing what programme community needs', ar: 'حجز قاعة يسبق معرفة برنامج يحتاجه مجتمع فعلاً' },
      { en: 'funding application needs assessed need to justify itself', ar: 'طلب تمويل يحتاج حاجة مقيمة لتبرير نفسه مقنعاً' },
    ],
  },
  'comm-q09': {
    vignette: { en: 'Student classifies immunisation within levels of disease prevention.', ar: 'طالب يصنف تطعيماً ضمن مستويات وقاية أمراض معدية مختلفة.' },
    optionRationales: [
      { en: 'Correct — immunisation stops disease before it ever starts occurring', ar: 'صحيح — تطعيم يوقف مرضاً قبل بدء حدوثه أصلاً بالمجتمع' },
      { en: 'secondary prevention is early detection, like screening programmes', ar: 'وقاية ثانوية كشف مبكر كبرامج فحص دورية معروفة' },
      { en: 'tertiary prevention limits damage from established disease already', ar: 'وقاية ثالثية تحد ضرر مرض قائم أصلاً بالمريض' },
      { en: 'immunisation clearly prevents disease, so prevention definitely applies', ar: 'تطعيم يمنع مرضاً بوضوح فالوقاية تنطبق قطعاً هنا' },
    ],
  },
  'comm-q10': {
    vignette: { en: 'Home nurse notes loose rugs and dim hallway lighting.', ar: 'ممرضة منزل تلاحظ سجاداً سائباً وإضاءة ممر خافتة جداً.' },
    optionRationales: [
      { en: 'curtains themselves rarely drive falls or injury risk', ar: 'ستائر نفسها نادراً تقود سقوطاً أو خطر إصابة' },
      { en: 'Correct — loose rugs, poor light, stairs drive fall injuries', ar: 'صحيح — سجاد سائب وضوء ضعيف وسلالم تقود إصابات سقوط' },
      { en: 'tidy home proves nothing about medicine compliance alone', ar: 'منزل مرتب لا يثبت التزام أدوية وحده أبداً' },
      { en: 'visiting fee is unrelated to environmental hazard assessment', ar: 'رسوم زيارة لا علاقة لها تقييم مخاطر بيئية' },
    ],
  },
  // distinctive-presentations — Distinctive Presentations
  'dp-q01': {
    vignette: { en: 'Man clutches chest, sweating, pain radiating to jaw, ECG changes.', ar: 'رجل يمسك صدره متعرقاً ألماً مشعاً لفك وتغيرات تخطيط.' },
    optionRationales: [
      { en: 'stable angina eases with rest, without ST elevation', ar: 'ذبحة مستقرة تخف راحة دون ارتفاع ST بالتخطيط' },
      { en: 'Correct — crushing pain, sweating, nausea, ST elevation define STEMI', ar: 'صحيح — ألم ساحق وتعرق وغثيان وارتفاع ST يعرف STEMI' },
      { en: 'pericarditis pain is sharp, positional, with diffuse changes', ar: 'ألم التهاب تامور حاد وضعي بتغيرات منتشرة بالتخطيط' },
      { en: 'dissection pain tears through to back, pulse deficits', ar: 'ألم تسلخ يمزق لظهر مع عجز نبض طرفي' },
    ],
  },
  'dp-q02': {
    vignette: { en: 'Teen pain moves from umbilicus to right lower quadrant.', ar: 'مراهق ألمه ينتقل سرة لربع سفلي أيمن بطن.' },
    optionRationales: [
      { en: 'Correct — migrating pain, McBurney tenderness, Rovsing sign indicate appendicitis', ar: 'صحيح — ألم مهاجر وإيلام ماكبيرني وعلامة روفسينغ تشير التهاب زائدة' },
      { en: 'cholecystitis pain sits right upper quadrant after fatty meals', ar: 'ألم التهاب مرارة بربع علوي أيمن بعد وجبات دهنية' },
      { en: 'obstruction causes distension, vomiting, absolute constipation pattern instead', ar: 'انسداد يسبب انتفاخاً وقيئاً وإمساكاً مطلقاً بنمط مختلف' },
      { en: 'ectopic pregnancy needs amenorrhoea and pelvic pain history', ar: 'حمل خارج رحم يحتاج انقطاع طمث وألم حوض' },
    ],
  },
  'dp-q03': {
    vignette: { en: 'Woman has moon face, central obesity, wide purple striae.', ar: 'امرأة لديها وجه قمري وسمنة مركزية وخطوط بنفسجية واسعة.' },
    optionRationales: [
      { en: 'Addison gives pigmentation, hypotension, salt craving, opposite picture', ar: 'أديسون يعطي تصبغاً وانخفاض ضغط واشتهاء ملح صورة معاكسة' },
      { en: 'Correct — moon face, buffalo hump, purple striae define Cushing', ar: 'صحيح — وجه قمري وسنام جاموس وخطوط بنفسجية تعرف كوشينغ' },
      { en: 'hypothyroidism causes weight gain without purple striae pattern', ar: 'قصور درقية يسبب زيادة وزن دون نمط خطوط بنفسجية' },
      { en: 'type one diabetes presents thirst, polyuria, weight loss', ar: 'سكري نوع أول يظهر عطشاً وبوالاً وفقد وزن' },
    ],
  },
  'dp-q04': {
    vignette: { en: 'Child has severe oedema, frothy urine, heavy protein loss.', ar: 'طفل لديه وذمة شديدة وبول رغوي وفقد بروتين كبير.' },
    optionRationales: [
      { en: 'nephritic syndrome shows cola urine and hypertension instead', ar: 'متلازمة كلوية التهابية تظهر بول كولا وارتفاع ضغط بدلاً' },
      { en: 'Correct — heavy proteinuria, hypoalbuminaemia, hyperlipidaemia define nephrotic syndrome clearly', ar: 'صحيح — بيلة بروتين كبيرة ونقص ألبومين ودهون تعرف متلازمة كلوية' },
      { en: 'acute kidney injury centres rising creatinine, oliguria pattern', ar: 'إصابة كلى حادة تتمحور كرياتينين مرتفعاً ونمط قلة بول' },
      { en: 'urinary infection gives dysuria, frequency, fever, not oedema', ar: 'عدوى بولية تعطي عسراً وتكراراً وحمى لا وذمة' },
    ],
  },
  'dp-q05': {
    vignette: { en: 'Febrile patient has neck stiffness, confusion, non-blanching purpuric rash.', ar: 'مريض محموم لديه تيبس رقبة وتشوش وطفح فرفري لا يبيض.' },
    optionRationales: [
      { en: 'viral meningitis usually lacks purpuric rash and severity', ar: 'التهاب سحايا فيروسي يفتقد عادة طفحاً فرفرياً وشدة' },
      { en: 'Correct — fever, neck stiffness, altered consciousness, rash indicate bacterial meningitis', ar: 'صحيح — حمى وتيبس رقبة وتغير وعي وطفح تشير سحايا بكتيرية' },
      { en: 'encephalitis centres brain dysfunction, seizures, behaviour change predominantly', ar: 'التهاب دماغ يتمحور خلل دماغ ونوبات وتغير سلوك غالباً' },
      { en: 'subarachnoid haemorrhage starts thunderclap headache, vomiting, collapse', ar: 'نزف تحت عنكبوتية يبدأ صداع رعد وقيئاً وانهياراً' },
    ],
  },
  'dp-q06': {
    vignette: { en: 'Older man has pill-rolling tremor, rigidity, shuffling gait.', ar: 'رجل مسن لديه رعاش دحرجة حبوب وتيبس ومشية جر قدمين.' },
    optionRationales: [
      { en: 'Correct — resting tremor, bradykinesia, cogwheel rigidity define Parkinson disease', ar: 'صحيح — رعاش راحة وبطء حركة وتيبس عجلة يعرف باركنسون' },
      { en: 'Alzheimer centres progressive memory loss, not resting tremor', ar: 'ألزهايمر يتمحور فقد ذاكرة متقدماً لا رعاش راحة' },
      { en: 'multiple sclerosis relapses with optic neuritis, varied deficits', ar: 'تصلب متعدد ينتكس التهاب عصب بصري وعجوزات متنوعة' },
      { en: 'myasthenia weakness fatigues, improves rest, ptosis common', ar: 'ضعف وهن عضلي يتعب ويتحسن راحة وتدلي جفن شائع' },
    ],
  },
  'dp-q07': {
    vignette: { en: 'Wound patient develops lockjaw and painful arching spasms, conscious.', ar: 'مريض جرح يصاب كزاز فك وتشنجات تقوس مؤلمة واعياً.' },
    optionRationales: [
      { en: 'Correct — lockjaw, sardonic smile, opisthotonos after wound indicate tetanus', ar: 'صحيح — كزاز فك وابتسامة ساخرة وتقوس بعد جرح يشير تيتانوس' },
      { en: 'rabies causes hydrophobia, agitation after animal bite exposure', ar: 'سعار يسبب رهاب ماء وهياجاً بعد تعرض عضة حيوان' },
      { en: 'botulism causes flaccid descending paralysis, not painful spasms', ar: 'تسمم وشيقي يسبب شللاً رخواً نازلاً لا تشنجات مؤلمة' },
      { en: 'meningitis gives fever, neck stiffness, photophobia pattern instead', ar: 'التهاب سحايا يعطي حمى وتيبس رقبة ورهاب ضوء' },
    ],
  },
  'dp-q08': {
    vignette: { en: 'Child has cough, coryza, conjunctivitis, Koplik spots, spreading rash.', ar: 'طفل لديه سعال وزكام والتهاب ملتحمة وبقع كوبليك وطفح منتشر.' },
    optionRationales: [
      { en: 'rubella is milder, postauricular nodes, no Koplik spots', ar: 'حصبة ألمانية أخف وعقد خلف أذن دون كوبليك' },
      { en: 'Correct — three Cs, Koplik spots, downward rash define measles', ar: 'صحيح — ثلاثة أعراض وبقع كوبليك وطفح نازل تعرف حصبة' },
      { en: 'chickenpox vesicles appear crops, itchy, trunk first', ar: 'حويصلات جدري ماء تظهر دفعات حاكة جذعاً أولاً' },
      { en: 'scarlet fever gives sandpaper rash, strawberry tongue appearance', ar: 'حمى قرمزية تعطي طفح ورق صنفرة ولسان فراولة' },
    ],
  },
  'dp-q09': {
    vignette: { en: 'Woman with missed period collapses, shoulder pain, one-sided pelvic pain.', ar: 'امرأة فاتها طمث تنهار ألم كتف وألم حوض جانب واحد.' },
    optionRationales: [
      { en: 'Correct — amenorrhoea, unilateral pain, rupture collapse indicate ruptured ectopic', ar: 'صحيح — انقطاع طمث وألم جانب وانهيار تمزق يشير حملاً خارجياً ممزقاً' },
      { en: 'ovarian torsion causes sudden severe pain, vomiting, no bleeding', ar: 'التواء مبيض يسبب ألماً شديداً مفاجئاً وقيئاً دون نزف' },
      { en: 'appendicitis pain migrates right lower quadrant, fever develops', ar: 'ألم زائدة يهاجر ربعاً سفلياً أيمن وحمى تتطور' },
      { en: 'placenta praevia causes painless bleeding in later pregnancy', ar: 'مشيمة منزاحة تسبب نزفاً غير مؤلم بحمل متأخر' },
    ],
  },
  'dp-q10': {
    vignette: { en: 'Patient has dark crease pigmentation, hypotension, salt craving, electrolyte changes.', ar: 'مريض لديه تصبغ ثنيات داكن وانخفاض ضغط واشتهاء ملح وتغيرات شوارد.' },
    optionRationales: [
      { en: 'Cushing gives moon face, central obesity, purple striae', ar: 'كوشينغ يعطي وجهاً قمرياً وسمنة مركزية وخطوطاً بنفسجية' },
      { en: 'Correct — pigmentation, hypotension, salt craving, sodium potassium pattern Addison', ar: 'صحيح — تصبغ وانخفاض ضغط واشتهاء ملح ونمط صوديوم بوتاسيوم أديسون' },
      { en: 'hyperthyroidism causes tremor, heat intolerance, weight loss instead', ar: 'فرط درقية يسبب رعاشاً وعدم تحمل حرارة وفقد وزن' },
      { en: 'diabetes insipidus causes huge dilute urine, intense thirst', ar: 'سكري كاذب يسبب بولاً مخففاً ضخماً وعطشاً شديداً' },
    ],
  },
  // dka-deep-dive — DKA Deep Dive
  'dka-dd-01': {
    vignette: { en: 'Training case patient arrives dehydrated, acidotic, reduced consciousness level.', ar: 'مريض حالة تدريب يصل جافاً حماضياً منخفض مستوى وعي.' },
    optionRationales: [
      { en: 'sick day teaching waits until patient stabilised first', ar: 'تعليم يوم مرض ينتظر استقرار مريض أولاً بأمان' },
      { en: 'Correct — ABCDE, monitoring, large-bore cannula come before investigations complete', ar: 'صحيح — ABCDE ومراقبة وقنية واسعة قبل اكتمال تحقيقات مطلوبة' },
      { en: 'oral fluids and meal unsafe with reduced consciousness', ar: 'سوائل فموية ووجبة غير آمنة مع وعي منخفض' },
      { en: 'weighing and diet history delay life-saving monitoring steps', ar: 'وزن وتاريخ غذاء يؤخران خطوات مراقبة منقذة حياة' },
    ],
  },
  'dka-dd-02': {
    vignette: { en: 'DKA patient perfusion improves after several hours of fluids.', ar: 'إرواء مريض DKA يتحسن بعد ساعات سوائل وريدية معطاة.' },
    optionRationales: [
      { en: 'fast pulse, low pressure show continuing deficient volume', ar: 'نبض سريع وضغط منخفض يظهران نقص حجم مستمراً' },
      { en: 'Correct — pulse, pressure, urine output, moist membranes show recovery', ar: 'صحيح — نبض وضغط ونتاج بول وأغشية رطبة تظهر تعافياً' },
      { en: 'rapid deep breathing signals persisting acidosis, not recovery', ar: 'تنفس سريع عميق يشير حماضاً مستمراً لا تعافياً' },
      { en: 'low glucose is hypoglycaemia complication, not fluid goal', ar: 'سكر منخفض مضاعفة نقص سكر لا هدف سوائل' },
    ],
  },
  'dka-dd-03': {
    vignette: { en: 'DKA patient ECG is checked for potassium related changes.', ar: 'تخطيط قلب مريض DKA يفحص تغيرات مرتبطة بوتاسيوم دم.' },
    optionRationales: [
      { en: 'flattened T with U wave indicates low potassium', ar: 'T مسطحة مع موجة U تشير بوتاسيوماً منخفضاً' },
      { en: 'Correct — peaked T waves are classic high potassium ECG sign', ar: 'صحيح — موجات T مدببة علامة تخطيط بوتاسيوم مرتفع كلاسيكية' },
      { en: 'absent P wave is not the potassium hallmark', ar: 'غياب موجة P ليس علامة بوتاسيوم مميزة هنا' },
      { en: 'delta wave indicates Wolff-Parkinson-White, unrelated potassium change', ar: 'موجة دلتا تشير وولف باركنسون وايت لا بوتاسيوم' },
    ],
  },
  'dka-dd-04': {
    vignette: { en: 'Hourly glucose falls very rapidly during DKA insulin infusion.', ar: 'سكر ساعي ينخفض بسرعة كبيرة أثناء تسريب إنسولين DKA.' },
    optionRationales: [
      { en: 'waiting an hour risks severe hypoglycaemia developing unnoticed', ar: 'انتظار ساعة يعرض لنقص سكر شديد يتطور دون ملاحظة' },
      { en: 'stopping insulin permanently abandons ketone clearance treatment goal', ar: 'إيقاف إنسولين دائماً يهجر هدف تصفية كيتونات علاجياً' },
      { en: 'Correct — rapid fall reported at once, treated by protocol', ar: 'صحيح — انخفاض سريع يبلغ فوراً ويعالج وفق بروتوكول معتمد' },
      { en: 'large meal unsafe, slow, uncontrolled glucose correction method', ar: 'وجبة كبيرة غير آمنة بطيئة تصحيح سكر غير مضبوط' },
    ],
  },
  'dka-dd-05': {
    vignette: { en: 'Improving DKA patient develops severe headache, vomiting, slow pulse.', ar: 'مريض DKA متحسن يصاب صداعاً شديداً وقيئاً ونبضاً بطيئاً.' },
    optionRationales: [
      { en: 'oral fluids and delay miss cerebral oedema emergency', ar: 'سوائل فموية وتأخير يفوتان طارئ وذمة دماغية خطيرة' },
      { en: 'Correct — emergency report, head raised, intensive care transfer prepared', ar: 'صحيح — إبلاغ طارئ ورفع رأس وتحضير نقل عناية مركزة' },
      { en: 'stopping all fluids alone does not treat oedema', ar: 'إيقاف كل سوائل وحده لا يعالج وذمة دماغية' },
      { en: 'walking worsens raised intracranial pressure and collapse risk', ar: 'مشي يفاقم ضغط داخل جمجمة وخطر انهيار مريض' },
    ],
  },
  'dka-dd-06': {
    vignette: { en: 'Glucose normalises but ketones and acidosis remain clearly present.', ar: 'سكر يعود طبيعياً لكن كيتونات وحماضاً يبقيان حاضرين بوضوح.' },
    optionRationales: [
      { en: 'stopping insulin lets ketogenesis resume despite normal glucose', ar: 'إيقاف إنسولين يدع توليد كيتونات يستأنف رغم سكر طبيعي' },
      { en: 'Correct — continue insulin, physician informed, glucose may be added', ar: 'صحيح — متابعة إنسولين وإبلاغ طبيب وقد يضاف غلوكوز وريدياً' },
      { en: 'doubling rate risks hypoglycaemia and potassium crash suddenly', ar: 'مضاعفة معدل تعرض لنقص سكر وانهيار بوتاسيوم فجأة' },
      { en: 'oral tablets cannot clear ketones in acute DKA', ar: 'أقراص فموية لا تصفي كيتونات بDKA حاد أبداً' },
    ],
  },
  'dka-dd-07': {
    vignette: { en: 'Team targets potassium safely throughout DKA treatment and monitoring.', ar: 'فريق يستهدف بوتاسيوماً آمناً طوال علاج DKA ومراقبته.' },
    optionRationales: [
      { en: 'that low range risks arrhythmia, especially during insulin', ar: 'نطاق منخفض يعرض لاضطراب نظم خاصة أثناء إنسولين' },
      { en: 'Correct — mid normal range avoids high and low arrhythmia', ar: 'صحيح — نطاق طبيعي متوسط يتجنب اضطراب نظم مرتفعاً ومنخفضاً' },
      { en: 'that high range itself threatens fatal cardiac arrhythmia', ar: 'نطاق مرتفع نفسه يهدد اضطراب قلب قاتلاً خطيراً' },
      { en: 'very high range is emergency, never a target', ar: 'نطاق مرتفع جداً طارئ لا هدف علاجي أبداً' },
    ],
  },
  'dka-dd-08': {
    vignette: { en: 'Student recalls distinctive DKA presentation from diseases file notes.', ar: 'طالب يتذكر عرض DKA مميزاً من ملاحظات ملف أمراض.' },
    optionRationales: [
      { en: 'moon face and striae belong to Cushing syndrome', ar: 'وجه قمري وخطوط تخص متلازمة كوشينغ لا DKA' },
      { en: 'Correct — Kussmaul breathing, acetone breath are distinctive DKA signs', ar: 'صحيح — تنفس كوسماول ونفس أسيتون علامتا DKA مميزتان كلاسيكيتان' },
      { en: 'rice-water diarrhoea and tenting belong to cholera presentation', ar: 'إسهال ماء أرز وخيمة جلد يخصان عرض كوليرا' },
      { en: 'pulsatile mass, abrupt hypotension suggest ruptured aortic aneurysm', ar: 'كتلة نابضة وانخفاض مفاجئ يشيران أم دم أبهر ممزقة' },
    ],
  },
  // dka-distinctive-presentations — DKA & Distinctive Presentations
  'dka-q01': {
    vignette: { en: 'Young type one patient has acidosis values in moderate range.', ar: 'مريض نوع أول شاب لديه قيم حماض بنطاق متوسط.' },
    optionRationales: [
      { en: 'mild range has higher pH and bicarbonate values', ar: 'نطاق خفيف لديه pH وبيكربونات أعلى من هذا' },
      { en: 'Correct — pH and bicarbonate values fall in moderate band', ar: 'صحيح — قيم pH وبيكربونات تقع نطاقاً متوسطاً لDKA' },
      { en: 'severe range has much lower pH values recorded', ar: 'نطاق شديد لديه قيم pH أقل بكثير مسجلة' },
      { en: 'values given are enough to classify severity band', ar: 'قيم معطاة كافية تصنيف نطاق شدة حالة DKA' },
    ],
  },
  'dka-q02': {
    vignette: { en: 'DKA care plan priorities are ranked by life threat.', ar: 'أولويات خطة رعاية DKA مرتبة حسب تهديد حياة مريض.' },
    optionRationales: [
      { en: 'pain and nausea matter after circulation is stabilised', ar: 'ألم وغثيان يهمان بعد استقرار دورة دموية أولاً' },
      { en: 'Correct — deficient fluid volume threatens perfusion and life first', ar: 'صحيح — نقص حجم سوائل يهدد إرواءً وحياة أولاً مباشرة' },
      { en: 'knowledge teaching follows stabilisation, not acute priority ranking', ar: 'تعليم معرفة يلي استقراراً لا ترتيب أولوية حادة' },
      { en: 'breathing pattern compensates acidosis; fluids come first', ar: 'نمط تنفس يعوض حماضاً وسوائل تأتي أولاً علاجياً' },
    ],
  },
  'dka-q03': {
    vignette: { en: 'Nurse waits for potassium result before starting insulin infusion.', ar: 'ممرضة تنتظر نتيجة بوتاسيوم قبل بدء تسريب إنسولين وريدي.' },
    optionRationales: [
      { en: 'insulin lowers, not raises, serum potassium concentration quickly', ar: 'إنسولين يخفض لا يرفع تركيز بوتاسيوم مصل بسرعة' },
      { en: 'Correct — insulin drives potassium into cells, risking fatal arrhythmia', ar: 'صحيح — إنسولين يدفع بوتاسيوم داخل خلايا معرضاً لاضطراب قاتل' },
      { en: 'insulin works regardless; danger is potassium falling suddenly', ar: 'إنسولين يعمل بغض نظر وخطر انخفاض بوتاسيوم فجأة' },
      { en: 'measuring potassium never removes need for insulin therapy', ar: 'قياس بوتاسيوم لا يزيل حاجة علاج إنسولين أبداً' },
    ],
  },
  'dka-q04': {
    vignette: { en: 'DKA ECG shows flattened T waves and prominent U waves.', ar: 'تخطيط DKA يظهر موجات T مسطحة وموجات U بارزة.' },
    optionRationales: [
      { en: 'peaked T waves indicate high, not low, potassium', ar: 'موجات T مدببة تشير بوتاسيوماً مرتفعاً لا منخفضاً' },
      { en: 'Correct — flat T plus U wave is low potassium', ar: 'صحيح — T مسطحة مع موجة U بوتاسيوم منخفض كلاسيكياً' },
      { en: 'widened QRS alone suggests high potassium conduction slowing', ar: 'QRS واسع وحده يشير بطء توصيل بوتاسيوم مرتفع' },
      { en: 'absent P wave is not low potassium hallmark', ar: 'غياب موجة P ليس علامة بوتاسيوم منخفض مميزة' },
    ],
  },
  'dka-q05': {
    vignette: { en: 'Team judges whether DKA has truly resolved biochemically now.', ar: 'فريق يحكم هل زال DKA كيميائياً حيوياً حقاً الآن.' },
    optionRationales: [
      { en: 'glucose alone normalising does not prove acidosis resolved', ar: 'عودة سكر طبيعياً وحده لا تثبت زوال حماض' },
      { en: 'Correct — pH, bicarbonate, anion gap, ketones together show resolution', ar: 'صحيح — pH وبيكربونات وفجوة أنيون وكيتونات معاً تظهر زوالاً' },
      { en: 'vomiting stopping alone ignores persisting ketones and acidosis', ar: 'توقف قيء وحده يتجاهل كيتونات وحماضاً مستمرين بالمريض' },
      { en: 'appetite returning is subjective, not biochemical resolution criteria', ar: 'عودة شهية ذاتية لا معايير زوال كيميائية حيوية' },
    ],
  },
  'dka-q06': {
    vignette: { en: 'DKA patient deteriorates neurologically after initial improvement phase today.', ar: 'مريض DKA يتدهور عصبياً بعد مرحلة تحسن أولية اليوم.' },
    optionRationales: [
      { en: 'thirst and polyuria are presenting hyperglycaemia symptoms instead', ar: 'عطش وبوال أعراض فرط سكر ظاهرة بدلاً من ذلك' },
      { en: 'Correct — headache, vomiting, falling consciousness, slow pulse warn cerebral oedema', ar: 'صحيح — صداع وقيء ووعي هابط ونبض بطيء تحذر وذمة دماغية' },
      { en: 'improving abdominal pain follows acidosis improving, reassuring sign', ar: 'ألم بطن متحسن يتبع تحسن حماض علامة مطمئنة' },
      { en: 'sweating tremor low glucose indicate hypoglycaemia, different emergency', ar: 'تعرق ورعاش وسكر منخفض يشير نقص سكر طارئاً مختلفاً' },
    ],
  },
  'dka-q07': {
    vignette: { en: 'Discharge teaching covers sick day rules for diabetes patient.', ar: 'تعليم خروج يغطي قواعد يوم مرض لمريض سكري منزلياً.' },
    optionRationales: [
      { en: 'stopping basal insulin during illness precipitates DKA rapidly', ar: 'إيقاف إنسولين قاعدي أثناء مرض يعجل DKA بسرعة' },
      { en: 'Correct — never stop basal insulin; monitor glucose and ketones', ar: 'صحيح — لا توقف إنسوليناً قاعدياً أبداً وراقب سكراً وكيتونات' },
      { en: 'only sweetened fluids worsen hyperglycaemia during illness episodes', ar: 'سوائل محلاة فقط تفاقم فرط سكر أثناء نوبات مرض' },
      { en: 'waiting vomiting stops delays ketone detection dangerously long', ar: 'انتظار توقف قيء يؤخر كشف كيتونات خطيراً طويلاً' },
    ],
  },
  'dka-q08': {
    vignette: { en: 'Elderly type two patient severely dehydrated, confused, no ketones.', ar: 'مريض نوع ثانٍ مسن جاف بشدة مشوش دون كيتونات.' },
    optionRationales: [
      { en: 'DKA needs ketones and acidosis, absent in case', ar: 'DKA يحتاج كيتونات وحماضاً غائبين بهذه حالة سريرية' },
      { en: 'Correct — extreme glucose, dehydration, confusion without ketones define HHS', ar: 'صحيح — سكر شديد وجفاف وتشوش دون كيتونات يعرف HHS' },
      { en: 'hypoglycaemia is low glucose, opposite of this case', ar: 'نقص سكر سكر منخفض عكس هذه حالة تماماً' },
      { en: 'lactic acidosis alone lacks this hyperosmolar dehydration picture', ar: 'حماض لاكتيكي وحده يفتقد صورة جفاف فرط أسمولية' },
    ],
  },
  'dka-q09': {
    vignette: { en: 'Trauma patient has hypotension, distended neck veins, muffled heart sounds.', ar: 'مريض صدمة لديه انخفاض ضغط وأوردة رقبة منتفخة وأصوات قلب مكتومة.' },
    optionRationales: [
      { en: 'pericarditis gives sharp pain, friction rub, diffuse ECG', ar: 'التهاب تامور يعطي ألماً حاداً واحتكاكاً وتخطيطاً منتشراً' },
      { en: 'Correct — Beck triad is distinctive of cardiac tamponade physiology', ar: 'صحيح — ثالوث بيك مميز فيزيولوجيا اندحاس قلب ضاغط خطير' },
      { en: 'aortic stenosis murmur radiates neck, exertional syncope occurs', ar: 'نفخة تضيق أبهر تشع رقبة وإغماء جهد يحدث' },
      { en: 'STEMI shows crushing pain and ST elevation pattern', ar: 'STEMI يظهر ألماً ساحقاً ونمط ارتفاع ST' },
    ],
  },
  'dka-q10': {
    vignette: { en: 'Woman has right upper pain after fatty meal, Murphy positive.', ar: 'امرأة لديها ألم علوي أيمن بعد وجبة دهنية ومورفي إيجابية.' },
    optionRationales: [
      { en: 'cholangitis adds fever rigors jaundice, Charcot triad picture', ar: 'التهاب قنوات يضيف حمى رعشة يرقاناً صورة ثالوث شاركو' },
      { en: 'Correct — Murphy sign with fatty meal pain indicates cholecystitis', ar: 'صحيح — علامة مورفي مع ألم وجبة دهنية تشير التهاب مرارة' },
      { en: 'pancreatitis pain bores through to back, vomiting prominent', ar: 'ألم بنكرياس يخترق ظهراً وقيء بارز بالمريض عادة' },
      { en: 'duodenal ulcer pain is epigastric, hunger related pattern', ar: 'ألم قرحة اثني عشر شرسوفي مرتبط جوعاً بنمطه' },
    ],
  },
  'dka-q11': {
    vignette: { en: 'Patient has right upper pain, rigors, jaundice together today.', ar: 'مريض لديه ألم علوي أيمن ورعشات ويرقان معاً اليوم.' },
    optionRationales: [
      { en: 'cholecystitis lacks rigors jaundice triad of duct infection', ar: 'التهاب مرارة يفتقد ثالوث رعشة يرقان عدوى قناة' },
      { en: 'Correct — Charcot triad indicates acute ascending cholangitis needing urgency', ar: 'صحيح — ثالوث شاركو يشير التهاب قنوات صاعداً حاداً محتاج إلحاحاً' },
      { en: 'viral hepatitis jaundice lacks rigors and severe pain', ar: 'يرقان التهاب كبد فيروسي يفتقد رعشات وألماً شديداً' },
      { en: 'liver abscess fever pain, jaundice less defining triad', ar: 'خراج كبد حمى ألم ويرقان أقل تعريف ثالوثاً' },
    ],
  },
  'dka-q12': {
    vignette: { en: 'Patient passes profuse rice-water stool, rapidly dehydrating, no fever.', ar: 'مريض يمرر براز ماء أرز غزيراً جافاً بسرعة دون حمى.' },
    optionRationales: [
      { en: 'Correct — rice-water diarrhoea, rapid dehydration, painless define cholera presentation', ar: 'صحيح — إسهال ماء أرز وجفاف سريع غير مؤلم يعرف كوليرا' },
      { en: 'typhoid gives sustained fever, abdominal pain, slower course', ar: 'تيفوئيد يعطي حمى مستمرة وألم بطن ومساراً أبطأ' },
      { en: 'amoebic dysentery stool contains blood and mucus typically', ar: 'زحار أميبي برازه يحوي دماً ومخاطاً عادة سريرياً' },
      { en: 'salmonella food poisoning usually fever, cramps, shorter illness', ar: 'تسمم سالمونيلا عادة حمى وتشنجات ومرض أقصر مدة' },
    ],
  },
  // emerg-quiz-01 — Emergency Quiz
  'emerg-q01': {
    vignette: { en: 'Emergency waiting room fills; triage nurse scans every arrival.', ar: 'غرفة انتظار طوارئ تمتلئ وممرضة فرز تمسح كل واصل.' },
    optionRationales: [
      { en: 'arrival order ignores how sick each patient is', ar: 'ترتيب وصول يتجاهل مدى مرض كل مريض منتظر' },
      { en: 'Correct — most urgent need first, sickest may arrive last', ar: 'صحيح — حاجة ملحة أولاً وأشد مرضاً قد يصل أخيراً' },
      { en: 'long complaint list does not equal clinical urgency', ar: 'قائمة شكاوى طويلة لا تساوي إلحاحاً سريرياً فعلياً' },
      { en: 'loudest voice may belong to least sick patient', ar: 'صوت أعلى قد يخص مريضاً أقل مرضاً بالغرفة' },
    ],
  },
  'emerg-q02': {
    vignette: { en: 'Man arrives face droop, arm weakness, slurred speech minutes ago.', ar: 'رجل يصل تدلي وجه وضعف ذراع وكلام متلعثم منذ دقائق.' },
    optionRationales: [
      { en: 'non-urgent delay loses brain tissue every passing minute', ar: 'تأخير غير ملح يفقد نسيج دماغ كل دقيقة' },
      { en: 'less urgent category understates time-critical stroke signs present', ar: 'فئة أقل إلحاحاً تقلل علامات سكتة حرجة زمنياً' },
      { en: 'waiting hours misses thrombolysis and thrombectomy assessment windows', ar: 'انتظار ساعات يفوت نوافذ تقييم إذابة واستئصال خثرة' },
      { en: 'Correct — stroke signs emergent; minutes matter for brain salvage', ar: 'صحيح — علامات سكتة طارئة ودقائق تهم إنقاذ دماغ مريض' },
    ],
  },
  'emerg-q03': {
    vignette: { en: 'Trauma patient bleeds heavily and becomes pale, tachycardic, hypotensive.', ar: 'مريض صدمة ينزف بشدة ويشحب متسارع نبض منخفض ضغط.' },
    optionRationales: [
      { en: 'cardiogenic shock is pump failure, not blood loss', ar: 'صدمة قلبية فشل مضخة لا فقد دم خارجي' },
      { en: 'Correct — severe bleeding loses volume, causing hypovolaemic shock state', ar: 'صحيح — نزف شديد يفقد حجماً مسبباً حالة صدمة نقص حجم' },
      { en: 'obstructive shock blocks flow, tamponade or embolism examples', ar: 'صدمة انسدادية تحجب تدفقاً اندحاس أو انصمام أمثلة' },
      { en: 'neurogenic shock loses vascular tone after spinal injury', ar: 'صدمة عصبية تفقد توتر أوعية بعد إصابة حبل شوكي' },
    ],
  },
  'emerg-q04': {
    vignette: { en: 'Shocked patient tachycardic, cool clammy, blood pressure still normal.', ar: 'مريض مصدوم متسارع نبض بارد رطب وضغطه ما يزال طبيعياً.' },
    optionRationales: [
      { en: 'normal pressure never rules out early compensated shock', ar: 'ضغط طبيعي لا ينفي صدمة معوضة مبكرة أبداً' },
      { en: 'Correct — tachycardia vasoconstriction compensate; hypotension is late sign', ar: 'صحيح — تسارع نبض وتضيق أوعية يعوضان وانخفاض ضغط علامة متأخرة' },
      { en: 'cool clammy tachycardia is deterioration, not recovery pattern', ar: 'برودة رطوبة تسارع تدهور لا نمط تعافٍ مطمئن' },
      { en: 'dismissing reading ignores consistent clinical shock picture present', ar: 'رفض قراءة يتجاهل صورة صدمة سريرية متسقة حاضرة' },
    ],
  },
  'emerg-q05': {
    vignette: { en: 'Cardiac arrest patient arrives needing immediate resuscitation team response.', ar: 'مريض توقف قلب يصل محتاجاً استجابة فريق إنعاش فورية.' },
    optionRationales: [
      { en: 'Correct — level one resuscitation: life threat, immediate care needed', ar: 'صحيح — مستوى واحد إنعاش تهديد حياة ورعاية فورية لازمة' },
      { en: 'level two emergent still allows minutes, arrest cannot', ar: 'مستوى اثنان طارئ يسمح دقائق وتوقف لا يستطيع' },
      { en: 'level three urgent hours would be fatal delay', ar: 'مستوى ثلاثة ملح ساعات تأخير قاتل لمريض متوقف' },
      { en: 'non-urgent category absurd for patient without circulation present', ar: 'فئة غير ملحة عبثية لمريض دون دورة دموية' },
    ],
  },
  'emerg-q06': {
    vignette: { en: 'Crowded department triage nurse reorders queue by clinical need.', ar: 'ممرضة فرز قسم مزدحم تعيد ترتيب طابور حسب حاجة سريرية.' },
    optionRationales: [
      { en: 'arrival order leaves sickest last arrival waiting dangerously', ar: 'ترتيب وصول يترك أشد مرضاً واصلاً أخيراً منتظراً خطيراً' },
      { en: 'Correct — urgency of need finds sickest patient first always', ar: 'صحيح — إلحاح حاجة يجد أشد مريضاً مرضاً أولاً دائماً' },
      { en: 'oldest first ignores young patients with life threats', ar: 'أكبر سناً أولاً يتجاهل شباباً بتهديدات حياة خطيرة' },
      { en: 'ability pay never determines emergency triage priority ethically', ar: 'قدرة دفع لا تحدد أولوية فرز طوارئ أخلاقياً' },
    ],
  },
  'emerg-q07': {
    vignette: { en: 'Waiting patient suddenly becomes confused while awaiting assessment today.', ar: 'مريض منتظر يتشوش فجأة أثناء انتظار تقييم اليوم بقسم طوارئ.' },
    optionRationales: [
      { en: 'asking water is ordinary need, not deterioration sign', ar: 'طلب ماء حاجة عادية لا علامة تدهور سريري' },
      { en: 'Correct — new confusion red flag demands immediate re-triage escalation', ar: 'صحيح — تشوش جديد علامة حمراء يستدعي إعادة فرز وتصعيداً فورياً' },
      { en: 'sleeping in chair alone differs from new confusion', ar: 'نوم كرسي وحده يختلف تشوشاً جديداً لدى مريض' },
      { en: 'relative asking wait time is not clinical change', ar: 'قريب يسأل زمن انتظار ليس تغيراً سريرياً بالمريض' },
    ],
  },
  'emerg-q08': {
    vignette: { en: 'Chest pain patient waiting turns pale, sweaty and drowsy.', ar: 'مريض ألم صدر منتظر يشحب يتعرق وينعس فجأة بالغرفة.' },
    optionRationales: [
      { en: 'original category ignores clear deterioration since first triage', ar: 'فئة أصلية تتجاهل تدهوراً واضحاً منذ فرز أول' },
      { en: 'pallor sweating drowsiness chest pain mean immediate re-triage', ar: 'شحوب تعرق نعاس ألم صدر يعني إعادة فرز فورية' },
      { en: 'Correct — moving chair further delays observation and emergency response', ar: 'صحيح — نقل كرسي أبعد يؤخر ملاحظة واستجابة طوارئ لازمة' },
      { en: 'reception details do nothing for deteriorating chest pain', ar: 'تفاصيل استقبال لا تفعل شيئاً ألم صدر متدهور' },
    ],
  },
  'emerg-q09': {
    vignette: { en: 'Nurse calls help for suspected shock patient lying flat.', ar: 'ممرضة تنادي مساعدة لمريض صدمة مشتبه مستلقٍ مسطحاً بسرير.' },
    optionRationales: [
      { en: 'head-to-toe examination follows stabilising airway breathing circulation first', ar: 'فحص رأس قدم يلي تثبيت مجرى وتنفس ودورة أولاً' },
      { en: 'Correct — ABC, flat position, bleeding control precede detailed history', ar: 'صحيح — ABC ووضع مسطح وضبط نزف تسبق تاريخاً مفصلاً' },
      { en: 'detailed history delays treating life-threatening shock physiology present', ar: 'تاريخ مفصل يؤخر علاج فيزيولوجيا صدمة مهددة حياة' },
      { en: 'food fluids risk aspiration and delay resuscitation measures', ar: 'طعام سوائل يعرض لاستنشاق ويؤخر إجراءات إنعاش لازمة' },
    ],
  },
  'emerg-q10': {
    vignette: { en: 'Mother insists quiet listless child is not himself today.', ar: 'أم تصر طفلاً هادئاً خاملاً ليس نفسه اليوم أبداً.' },
    optionRationales: [
      { en: 'borderline numbers never override recognised parental concern red flag', ar: 'أرقام حدية لا تلغي قلق والدين علامة حمراء معروفة' },
      { en: 'Correct — parent knows baseline; concern triggers careful reassessment immediately', ar: 'صحيح — والد يعرف خط أساس وقلق يطلق إعادة تقييم فورية' },
      { en: 'waiting turn risks missing subtle serious illness signs', ar: 'انتظار دور يعرض لفقد علامات مرض خطير خفية' },
      { en: 'next week clinic far too late for listlessness', ar: 'عيادة أسبوع تالٍ متأخرة جداً لخمول طفل' },
    ],
  },
  // home-quiz-01 — Home Care Nursing Quiz
  'home-q01': {
    vignette: { en: 'First home visit reveals trip hazards throughout older patient house.', ar: 'زيارة منزل أولى تكشف مخاطر تعثر بمنزل مريض مسن كاملاً.' },
    optionRationales: [
      { en: 'photos and bright kitchen are not fall hazards', ar: 'صور ومطبخ مضيء ليست مخاطر سقوط بالمنزل أبداً' },
      { en: 'Correct — loose rugs, trailing wires, poor lighting cause falls', ar: 'صحيح — سجاد سائب وأسلاك ممتدة وإضاءة ضعيفة تسبب سقوطاً' },
      { en: 'garden and cat alone are not urgent hazards', ar: 'حديقة وقطة وحدهما ليستا مخاطر ملحة بالمنزل' },
      { en: 'bedroom television does not drive fall injury risk', ar: 'تلفاز غرفة نوم لا يقود خطر إصابة سقوط' },
    ],
  },
  'home-q02': {
    vignette: { en: 'Nurse asks patient bring every medicine to kitchen table.', ar: 'ممرضة تطلب مريضاً إحضار كل دواء لطاولة مطبخ منزله.' },
    optionRationales: [
      { en: 'Correct — everything actually taken reveals duplicates interactions stopped medicines', ar: 'صحيح — كل ما يؤخذ فعلاً يكشف تكرارات وتفاعلات وأدوية موقوفة' },
      { en: 'prescribed only misses over-counter and herbal product risks', ar: 'موصوف فقط يفوت مخاطر دون وصفة ومنتجات عشبية' },
      { en: 'allergy list alone does not review actual medicines', ar: 'قائمة حساسية وحدها لا تراجع أدوية فعلية مأخوذة' },
      { en: 'discharge letter may not match medicines actually taken', ar: 'خطاب خروج قد لا يطابق أدوية تؤخذ فعلاً' },
    ],
  },
  'home-q03': {
    vignette: { en: 'Daughter carer exhausted, sleepless weeks, constant back pain daily.', ar: 'ابنة مقدمة رعاية منهكة أرق أسابيع وألم ظهر مستمر يومياً.' },
    optionRationales: [
      { en: 'carer breakdown creates second patient; nurse must act', ar: 'انهيار مقدم رعاية يخلق مريضاً ثانياً وممرضة تتصرف' },
      { en: 'Correct — exhaustion pain warn breakdown; support respite options needed', ar: 'صحيح — إنهاك ألم يحذران انهياراً ودعم وخيارات راحة لازمة' },
      { en: 'hospital move immediate ignores support that could sustain', ar: 'نقل مستشفى فوري يتجاهل دعماً قد يستدام بالمنزل' },
      { en: 'calling normal leaves carer and father both unsafe', ar: 'اعتباره طبيعياً يترك مقدمة وأباً غير آمنين معاً' },
    ],
  },
  'home-q04': {
    vignette: { en: 'Family reports older father newly confused since yesterday morning.', ar: 'أسرة تبلغ أباً مسناً مشوشاً جديداً منذ صباح أمس.' },
    optionRationales: [
      { en: 'new confusion is delirium until proven otherwise, assess', ar: 'تشوش جديد هذيان حتى يثبت عكسه فقيم فوراً' },
      { en: 'old age never explains acute confusion onset safely', ar: 'شيخوخة لا تفسر بدء تشوش حاد بأمان أبداً' },
      { en: 'Correct — infection hypoxia sugar dehydration medicines cause acute delirium', ar: 'صحيح — عدوى نقص أكسجين سكر جفاف أدوية تسبب هذياناً حاداً' },
      { en: 'psychiatry next month misses medical urgency of delirium', ar: 'طب نفسي شهراً تالياً يفوت إلحاح هذيان طبي' },
    ],
  },
  'home-q05': {
    vignette: { en: 'Lone community nurse shares itinerary before rural home visits.', ar: 'ممرضة مجتمع منفردة تشارك مساراً قبل زيارات منزل ريفية.' },
    optionRationales: [
      { en: 'private schedule means nobody knows where nurse is', ar: 'جدول خاص يعني لا أحد يعرف مكان ممرضة' },
      { en: 'Correct — shared itinerary check-ins charged phone keep nurse safe', ar: 'صحيح — مسار مشترك وتسجيلات وهاتف مشحون يبقي ممرضة آمنة' },
      { en: 'unannounced random visits increase risk and patient distress', ar: 'زيارات عشوائية دون إعلان ترفع خطراً وضيق مريض' },
      { en: 'official-looking uniform does not replace lone-working system', ar: 'زي رسمي مظهر لا يستبدل نظام عمل منفرد' },
    ],
  },
  'home-q06': {
    vignette: { en: 'Wife carer exhausted, sleepless, during home nursing visit today.', ar: 'زوجة مقدمة رعاية منهكة أرقة أثناء زيارة تمريض منزل اليوم.' },
    optionRationales: [
      { en: 'carer exhaustion predicts care breakdown harming both people', ar: 'إنهاك مقدم رعاية يتنبأ انهيار رعاية يضر الشخصين' },
      { en: 'Correct — assess strain, respite services review protect both people', ar: 'صحيح — تقييم إجهاد وخدمات راحة ومراجعة تحمي الشخصين معاً' },
      { en: 'more coffee trivialises serious carer strain warning signs', ar: 'قهوة أكثر تستخف علامات إجهاد مقدم رعاية خطيرة' },
      { en: 'six-month diary delays support carer needs now', ar: 'يومية ستة أشهر تؤخر دعماً تحتاجه مقدمة الآن' },
    ],
  },
  'home-q07': {
    vignette: { en: 'Older person at home changes noticeably over recent days.', ar: 'شخص مسن بالمنزل يتغير ملحوظاً عبر أيام أخيرة متتالية.' },
    optionRationales: [
      { en: 'new hobby signals engagement, not deterioration needing escalation', ar: 'هواية جديدة تشير مشاركة لا تدهوراً محتاج تصعيداً' },
      { en: 'Correct — confusion falls reduced intake signal infection dehydration stroke', ar: 'صحيح — تشوش سقوط تناول منخفض يشير عدوى جفاف سكتة' },
      { en: 'new television has no clinical deterioration significance whatsoever', ar: 'تلفاز جديد بلا أهمية تدهور سريرية إطلاقاً للمريض المسن' },
      { en: 'earlier meals preference is harmless routine change only', ar: 'تفضيل وجبات أبكر تغير روتين غير ضار فقط' },
    ],
  },
  'home-q08': {
    vignette: { en: 'Nurse reviews medicines stored in patient kitchen cupboard today.', ar: 'ممرضة تراجع أدوية مخزنة خزانة مطبخ مريض اليوم بالمنزل.' },
    optionRationales: [
      { en: 'tablet count alone misses storage expiry understanding misuse', ar: 'عد أقراص وحده يفوت تخزيناً وانتهاءً وفهماً وإساءة' },
      { en: 'Correct — storage expiry understanding actual taking reveal real risks', ar: 'صحيح — تخزين انتهاء فهم أخذ فعلي تكشف مخاطر حقيقية' },
      { en: 'pill box brand tells nothing about safe use', ar: 'علامة علبة حبوب لا تخبر استخداماً آمناً أبداً' },
      { en: 'chemist proximity does not ensure medicines taken correctly', ar: 'قرب صيدلية لا يضمن أدوية تؤخذ صحيحاً يومياً' },
    ],
  },
  'home-q09': {
    vignette: { en: 'Family makes simple changes preventing older person falls home.', ar: 'أسرة تجري تغييرات بسيطة تمنع سقوط شخص مسن بالمنزل.' },
    optionRationales: [
      { en: 'leaving hazards unchanged keeps fracture risk exactly same', ar: 'ترك مخاطر دون تغيير يبقي خطر كسر نفسه تماماً' },
      { en: 'Correct — secured rugs lighting clear walkways handrails prevent fractures', ar: 'صحيح — سجاد مثبت وإضاءة وممرات خالية ودرابزين تمنع كسوراً' },
      { en: 'locked bathroom door delays help after a fall', ar: 'باب حمام مقفل يؤخر مساعدة بعد سقوط مريض' },
      { en: 'highest bed increases fall height and injury severity', ar: 'سرير أعلى يرفع ارتفاع سقوط وشدة إصابة مسن' },
    ],
  },
  'home-q10': {
    vignette: { en: 'Nurse arrives home finding aggression and intoxication present there.', ar: 'ممرضة تصل منزلاً تجد عدوانية وسكراً حاضرين هناك بوضوح.' },
    optionRationales: [
      { en: 'finishing quickly still exposes nurse to serious danger', ar: 'إنهاء سريع ما يزال يعرض ممرضة لخطر خطير' },
      { en: 'Correct — leave and report; visit replanned with support later', ar: 'صحيح — غادر وأبلغ وزيارة يعاد تخطيطها بدعم لاحقاً بأمان' },
      { en: 'family calming attempt delays leaving unsafe situation promptly', ar: 'محاولة تهدئة أسرة تؤخر مغادرة وضع غير آمن' },
      { en: 'waiting car keeps nurse near danger without plan', ar: 'انتظار سيارة يبقي ممرضة قرب خطر دون خطة' },
    ],
  },
};
