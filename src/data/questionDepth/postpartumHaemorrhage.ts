/**
 * Phase 23 question depth — quiz-NV-L10-022 (Postpartum Haemorrhage).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts belong to the local protocol and the prescriber. Draft study
 * material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const POSTPARTUM_HAEMORRHAGE_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  'q-L10-022-01': {
    vignette: { en: 'Minutes after a vaginal birth, bleeding is heavy and the uterus feels soft and boggy under the nurse hand.', ar: 'بعد دقائق من ولادة مهبلية، النزيف غزير والرحم يبدو ليناً إسفنجياً تحت يد الممرضة.' },
    optionRationales: [
      { en: 'Retained placenta or tissue is an important cause, but it is less common than failure of the uterus to contract.', ar: 'مشيمة أو نسيج محتبس سبب مهم، لكنه أقل شيوعاً من فشل الرحم في الانقباض.' },
      { en: 'Genital tract tears cause bleeding with a firm uterus; they are not the commonest cause overall.', ar: 'تمزقات القناة التناسلية تسبب نزيفاً مع رحم صلب؛ ليست السبب الأشيع عموماً.' },
      { en: 'Correct — uterine atony, failure of the myometrium to contract and compress its own vessels, is the commonest cause of postpartum haemorrhage.', ar: 'صحيح — ونى الرحم، فشل عضلة الرحم في الانقباض وضغط أوعيتها، هو السبب الأشيع لنزيف ما بعد الولادة.' },
      { en: 'Coagulopathy matters and can worsen any bleeding, but clotting failure alone is a rarer primary cause.', ar: 'اعتلال التجلط يهم وقد يفاقم أي نزيف، لكن فشل التجلط وحده سبب أولي أندر.' },
    ],
  },
  'q-L10-022-02': {
    vignette: { en: 'The team weighs blood-soaked pads and drapes to decide whether measured loss crosses the haemorrhage threshold.', ar: 'يزن الفريق فوطاً وأغطية مشبعة بالدم ليقرر ما إذا تجاوز الفقد المقاس عتبة النزيف.' },
    optionRationales: [
      { en: 'This amount is within ordinary loss after vaginal birth and does not by itself define haemorrhage.', ar: 'هذا المقدار ضمن فقد عادي بعد ولادة مهبلية ولا يعرّف نزيفاً وحده.' },
      { en: 'This is a catastrophic volume far beyond the definition threshold; haemorrhage is declared long before such loss.', ar: 'هذا حجم كارثي بعيد فوق عتبة التعريف؛ يُعلن النزيف قبل فقد كهذا بكثير.' },
      { en: 'This small amount is normal lochia-scale loss, not haemorrhage by any definition.', ar: 'هذا المقدار الصغير فقد بحجم هلابة طبيعية، لا نزيف بأي تعريف.' },
      { en: 'Correct — after vaginal birth, blood loss at or above this threshold defines postpartum haemorrhage and triggers the emergency response.', ar: 'صحيح — بعد ولادة مهبلية، فقد دم عند هذه العتبة أو فوقها يعرّف نزيف ما بعد الولادة ويطلق استجابة الطوارئ.' },
    ],
  },
  'q-L10-022-03': {
    vignette: { en: 'During a drill the team recites the four Ts to structure the search for why a mother is bleeding.', ar: 'أثناء تدريب يردد الفريق الأربعة T لهيكلة البحث عن سبب نزيف أم.' },
    optionRationales: [
      { en: 'Correct — Tone is one of the four Ts: Tone, Trauma, Tissue and Thrombin, with poor tone the commonest.', ar: 'صحيح — التوتر واحد من الأربعة T: التوتر والصدمة والنسيج والثرومبين، وضعف التوتر الأشيع.' },
      { en: 'Temperature is an observation, not one of the four cause categories for postpartum bleeding.', ar: 'الحرارة ملاحظة، لا واحدة من فئات أسباب نزيف ما بعد الولادة الأربع.' },
      { en: 'Time matters for escalation and tranexamic acid timing, but it is not one of the four Ts.', ar: 'الوقت يهم للتصعيد وتوقيت حمض الترانيكساميك، لكنه ليس واحداً من الأربعة T.' },
      { en: 'Tests guide management, yet the four Ts name causes, and Test is not among them.', ar: 'الفحوص توجه الإدارة، لكن الأربعة T تسمي أسباباً، والفحص ليس بينها.' },
    ],
  },
  'q-L10-022-04': {
    vignette: { en: 'The uterus is soft, bleeding is brisk, and the nurse acts with her hands while uterotonics are prepared.', ar: 'الرحم لين والنزيف سريع، وتتصرف الممرضة بيديها بينما تُحضر مقويات الرحم.' },
    optionRationales: [
      { en: 'Oral fluids cannot contract the uterus or replace lost blood in acute haemorrhage, and delay hands-on action.', ar: 'سوائل فموية لا تستطيع قبض الرحم أو تعويض دم مفقود في نزيف حاد، وتؤخر إجراء يدوياً.' },
      { en: 'Correct — fundal massage is the first mechanical action: it stimulates myometrial contraction and expels clots that prevent contraction.', ar: 'صحيح — تدليك قاع الرحم أول إجراء ميكانيكي: يحفز انقباض عضلة الرحم ويطرد جلطات تمنع الانقباض.' },
      { en: 'Emptying the bladder helps the uterus contract, but catheterising alone without massage leaves atony untreated.', ar: 'إفراغ المثانة يساعد الرحم على الانقباض، لكن قسطرة وحدها بلا تدليك تترك الونى بلا علاج.' },
      { en: 'Weighing the baby is routine newborn care and has no effect on maternal bleeding.', ar: 'وزن الطفل رعاية مولود روتينية ولا أثر له على نزيف الأم.' },
    ],
  },
  'q-L10-022-05': {
    vignette: { en: 'The prescriber asks for a uterotonic from the emergency trolley while massage continues.', ar: 'يطلب الواصف مقوي رحم من عربة الطوارئ بينما يستمر التدليك.' },
    optionRationales: [
      { en: 'Paracetamol treats pain and fever; it does not contract the uterus.', ar: 'الباراسيتامول يعالج ألماً وحمى؛ لا يقبض الرحم.' },
      { en: 'Amoxicillin is an antibiotic for infection; it has no uterotonic action.', ar: 'الأموكسيسيلين مضاد حيوي لعدوى؛ لا فعل مقوي رحم له.' },
      { en: 'Correct — carboprost is a prostaglandin uterotonic that contracts the myometrium when first-line agents are not enough, within its contraindications.', ar: 'صحيح — الكاربوبروست مقوي رحم بروستاغلانديني يقبض عضلة الرحم عندما لا تكفي أدوية الخط الأول، ضمن موانعه.' },
      { en: 'Insulin lowers blood glucose; it plays no part in stopping postpartum bleeding.', ar: 'الإنسولين يخفض جلوكوز الدم؛ لا دور له في إيقاف نزيف ما بعد الولادة.' },
    ],
  },
  'q-L10-022-06': {
    vignette: { en: 'Within the first hours of bleeding, the team adds tranexamic acid to uterotonics and resuscitation.', ar: 'خلال الساعات الأولى من النزيف، يضيف الفريق حمض الترانيكساميك لمقويات الرحم والإنعاش.' },
    optionRationales: [
      { en: 'It is not a blood-pressure drug; pressure is supported by stopping bleeding and replacing volume.', ar: 'ليس دواء ضغط دم؛ يُدعم الضغط بإيقاف النزيف وتعويض الحجم.' },
      { en: 'It has no antimicrobial action and does not prevent infection.', ar: 'لا فعل مضاد ميكروبات له ولا يمنع عدوى.' },
      { en: 'Anaemia is treated by iron or transfusion decisions; this drug does not raise haemoglobin.', ar: 'فقر الدم يعالج بحديد أو قرارات نقل؛ هذا الدواء لا يرفع الهيموغلوبين.' },
      { en: 'Correct — tranexamic acid inhibits fibrinolysis, stabilising clot and reducing bleeding, with greatest benefit when given early.', ar: 'صحيح — حمض الترانيكساميك يثبط انحلال الفيبرين مثبتاً الجلطة ومقللاً النزيف، بأعظم فائدة عند إعطائه مبكراً.' },
    ],
  },
  'q-L10-022-07': {
    vignette: { en: 'On repeat palpation the fundus is higher than before and soft, while visible loss seems deceptively small.', ar: 'عند جس متكرر قاع الرحم أعلى من قبل ولين، بينما الفقد الظاهر يبدو صغيراً بشكل خادع.' },
    optionRationales: [
      { en: 'Correct — a rising boggy fundus means blood is pooling inside the uterus, concealed bleeding that displaces the fundus upward.', ar: 'صحيح — قاع صاعد إسفنجي يعني دماً يتجمع داخل الرحم، نزيفاً مخفياً يزيح القاع لأعلى.' },
      { en: 'Normal involution makes the fundus descend and stay firm, the opposite of this finding.', ar: 'الانكماش الطبيعي يجعل القاع ينزل ويبقى صلباً، عكس هذه النتيجة.' },
      { en: 'Infection causes tenderness and fever over days, not an acutely rising boggy fundus.', ar: 'العدوى تسبب إيلاماً وحمى عبر أيام، لا قاعاً صاعداً إسفنجياً حاداً.' },
      { en: 'A full bladder can displace the uterus, but boggy rising fundus with bleeding must be treated as concealed haemorrhage first.', ar: 'مثانة ممتلئة قد تزيح الرحم، لكن قاعاً صاعداً إسفنجياً مع نزيف يجب علاجه كنزيف مخفي أولاً.' },
    ],
  },
  'q-L10-022-08': {
    vignette: { en: 'A mother who has bled becomes restless, pale and thirsty, and her pulse is climbing.', ar: 'أم نزفت تصبح قلقة شاحبة عطشى، ونبضها يصعد.' },
    optionRationales: [
      { en: 'Warm dry skin fits a well-perfused patient, not developing hypovolaemic shock.', ar: 'جلد دافئ جاف يناسب مريضة جيدة التروية، لا صدمة نقص حجم نامية.' },
      { en: 'Correct — tachycardia with restlessness is early compensation for blood loss; blood pressure falls late, especially in young mothers.', ar: 'صحيح — سرعة قلب مع قلق تعويض مبكر لفقد دم؛ ضغط الدم يهبط متأخراً، خاصة في أمهات شابات.' },
      { en: 'Bradycardia is not the shock response here; the heart speeds up to maintain output as volume falls.', ar: 'بطء القلب ليس استجابة الصدمة هنا؛ القلب يسرع للحفاظ على الناتج مع هبوط الحجم.' },
      { en: 'Hypertension points away from haemorrhagic shock, where pressure is maintained then drops.', ar: 'ارتفاع الضغط يشير بعيداً عن صدمة نزفية، حيث يُحافظ على الضغط ثم يهبط.' },
    ],
  },
  'q-L10-022-09': {
    vignette: { en: 'The uterus will not stay contracted, and a palpable bladder is found above the pubic bone.', ar: 'الرحم لن يبقى منقبضاً، وتوجد مثانة محسوسة فوق عظم العانة.' },
    optionRationales: [
      { en: 'Pain relief is humane but not the mechanical reason emptying the bladder helps atony.', ar: 'تخفيف الألم إنساني لكنه ليس السبب الميكانيكي لمساعدة إفراغ المثانة الونى.' },
      { en: 'Catheterisation can introduce infection rather than prevent it; that is not why the bladder is emptied.', ar: 'القسطرة قد تدخل عدوى بدل منعها؛ ليس هذا سبب إفراغ المثانة.' },
      { en: 'Correct — a distended bladder displaces the uterus and physically prevents effective myometrial contraction, worsening atony.', ar: 'صحيح — مثانة منتفخة تزيح الرحم وتمنع فيزيائياً انقباض عضلة رحم فعالاً، مفاقمة الونى.' },
      { en: 'Milk production is hormonal and unrelated to bladder emptying in haemorrhage.', ar: 'إنتاج الحليب هرموني وغير مرتبط بإفراغ مثانة في نزيف.' },
    ],
  },
  'q-L10-022-10': {
    vignette: { en: 'Half an hour after birth bleeding is heavy, the mother is hypotensive, and the emergency bell is pressed.', ar: 'بعد نصف ساعة من الولادة النزيف غزير والأم هابطة الضغط، ويُضغط جرس الطوارئ.' },
    optionRationales: [
      { en: 'Oral iron treats chronic anaemia over weeks; it does nothing in haemorrhagic shock now.', ar: 'حديد فموي يعالج فقر دم مزمناً عبر أسابيع؛ لا يفعل شيئاً في صدمة نزفية الآن.' },
      { en: 'Observation alone while hypotensive and bleeding allows shock to deepen; this needs active resuscitation.', ar: 'ملاحظة وحدها أثناء هبوط ضغط ونزيف تسمح للصدمة بالتعمق؛ هذا يحتاج إنعاشاً نشطاً.' },
      { en: 'Weighing her delays resuscitation and gives no information that changes emergency action.', ar: 'وزنها يؤخر الإنعاش ولا يعطي معلومة تغير إجراء الطوارئ.' },
      { en: 'Correct — heavy bleeding with hypotension is haemorrhagic shock: resuscitate, massage the uterus, give uterotonics and escalate for senior and transfusion support.', ar: 'صحيح — نزيف غزير مع هبوط ضغط صدمة نزفية: أنعش ودلك الرحم وأعط مقويات رحم وصعّد لدعم أقدم ونقل دم.' },
    ],
  },
  'q-L10-022-11': {
    vignette: { en: 'Despite massage and uterotonics, bleeding continues and the theatre team is alerted.', ar: 'رغم التدليك ومقويات الرحم، يستمر النزيف ويُنبه فريق العمليات.' },
    optionRationales: [
      { en: 'Correct — when drugs fail, mechanical control follows: balloon tamponade, surgical compression or vessel control, and hysterectomy only as a last resort.', ar: 'صحيح — عندما تفشل الأدوية، يتبع تحكم ميكانيكي: سدادة بالونية أو ضغط جراحي أو تحكم أوعية، واستئصال رحم كملاذ أخير فقط.' },
      { en: 'More oral fluids cannot stop uterine bleeding or replace blood in ongoing haemorrhage.', ar: 'سوائل فموية أكثر لا تستطيع إيقاف نزيف رحمي أو تعويض دم في نزيف مستمر.' },
      { en: 'Discharge during uncontrolled bleeding would be life-threatening and indefensible.', ar: 'خروج أثناء نزيف غير متحكم فيه مهدد للحياة ولا يمكن الدفاع عنه.' },
      { en: 'Observation only watches shock progress; failed uterotonics demand escalation to mechanical control.', ar: 'ملاحظة فقط تراقب تقدم الصدمة؛ مقويات رحم فاشلة تطالب بتصعيد لتحكم ميكانيكي.' },
    ],
  },
  'q-L10-022-12': {
    vignette: { en: 'Days later a mother who haemorrhaged replays the emergency and asks what actually happened to her.', ar: 'بعد أيام أم نزفت تعيد الطوارئ في ذهنها وتسأل ما حدث لها فعلاً.' },
    optionRationales: [
      { en: 'Avoiding discussion leaves frightening gaps that she fills with worst-case imaginings.', ar: 'تجنب النقاش يترك فجوات مخيفة تملؤها بأسوأ التخيلات.' },
      { en: 'Correct — explaining events honestly and offering debriefing supports psychological safety and helps her process a traumatic birth.', ar: 'صحيح — شرح الأحداث بصدق وعرض جلسة تفريغ يدعم السلامة النفسية ويساعدها على معالجة ولادة صادمة.' },
      { en: 'Dismissing fear invalidates her experience and damages trust in future care.', ar: 'تجاهل الخوف يبطل تجربتها ويدمر ثقة في رعاية مستقبلية.' },
      { en: 'Rushed discharge removes support exactly when questions and distress surface.', ar: 'خروج متعجل يزيل الدعم بالضبط عندما تظهر أسئلة وضيق.' },
    ],
  },
};
