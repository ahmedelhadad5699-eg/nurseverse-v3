/**
 * Phase 147 question depth, batch 147 — surg-quiz-01 (Perioperative Nursing Quiz).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts and targets belong to the prescriber and local protocol.
 * Draft study material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const BATCH147_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  // surg-quiz-01 — Perioperative Nursing Quiz
  'surg-q01': {
    vignette: { en: 'Pre-operative patient voices doubt despite consent signed yesterday evening.', ar: 'مريض قبل عملية يعبر شكاً رغم موافقة وقعت مساء أمس.' },
    optionRationales: [
      { en: 'reassurance proceeding ignores current unwillingness, violates informed consent', ar: 'طمأنة ومضي يتجاهلان عدم رغبة حالية وينتهكان موافقة مستنيرة' },
      { en: 'Correct — report doubt surgical team before theatre transfer happens', ar: 'صحيح — أبلغ شكاً فريق جراحة قبل نقل مسرح عمليات' },
      { en: 'family convincing patient overrides autonomous consent decision rights', ar: 'إقناع أسرة مريضاً يتجاوز حقوق قرار موافقة مستقلة' },
      { en: 'signed form alone does not settle present doubt', ar: 'نموذج موقع وحده لا يحسم شكاً حاضراً بالمريض' },
    ],
  },
  'surg-q02': {
    vignette: { en: 'Six hours abdominal surgery pressure falling, pulse rising steadily.', ar: 'ست ساعات جراحة بطن ضغط ينخفض ونبض يرتفع بثبات.' },
    optionRationales: [
      { en: 'anaesthesia effect recheck delay misses internal bleeding shock', ar: 'تأثير تخدير وإعادة فحص يؤخران صدمة نزف داخلي' },
      { en: 'analgesia waiting masks bleeding pattern pulse pressure divergence', ar: 'مسكن وانتظار يخفيان نمط نزف تباعد نبض ضغط' },
      { en: 'Correct — possible internal bleeding assess site drains abdomen escalate', ar: 'صحيح — نزف داخلي محتمل قيم موقعاً مصارف بطناً وصعد عاجلاً' },
      { en: 'clear fluids hunger explanation ignores classic bleeding physiology', ar: 'سوائل صافية تفسير جوع يتجاهل فيزيولوجيا نزف كلاسيكية' },
    ],
  },
  'surg-q03': {
    vignette: { en: 'Post-operative fever appears day six after abdominal surgery recovery.', ar: 'حمى بعد عملية تظهر يوم ستة تعافي جراحة بطن.' },
    optionRationales: [
      { en: 'atelectasis fever first two days, not day six', ar: 'حمى انخماص أول يومين لا يوم ستة عادة' },
      { en: 'Correct — wound infection DVT timing days five seven fits', ar: 'صحيح — عدوى جرح وخثار وريدي توقيت خمسة سبعة يناسب' },
      { en: 'anaesthetic reaction immediate perioperative, not six days later', ar: 'تفاعل تخدير فوري حول عملية لا ستة أيام' },
      { en: 'community pneumonia pre-existing would declare earlier postoperative course', ar: 'التهاب رئة مجتمع سابق يعلن أبكر مساراً بعد عملية' },
    ],
  },
  'surg-q04': {
    vignette: { en: 'Surgical wound inspected dressing change several days after operation.', ar: 'جرح جراحي يفحص تغيير ضماد أياماً عديدة بعد عملية.' },
    optionRationales: [
      { en: 'slight edge redness expected healing inflammatory response normally', ar: 'احمرار حافة خفيف استجابة التهاب شفاء متوقعة طبيعياً' },
      { en: 'minimal dry ooze dressing expected early wound healing', ar: 'نز جاف ضئيل ضماد شفاء جرح مبكر متوقع' },
      { en: 'Correct — spreading redness warmth increasing pain surgical infection warning', ar: 'صحيح — احمرار منتشر دفء ألم متزايد تحذير عدوى جراحية' },
      { en: 'small blood spot first dressing expected postoperative ooze', ar: 'بقعة دم صغيرة ضماد أول نز بعد عملية متوقع' },
    ],
  },
  'surg-q05': {
    vignette: { en: 'Adult fasting instructions explained before general anaesthesia tomorrow morning.', ar: 'تعليمات صيام بالغ تشرح قبل تخدير عام صباح غد.' },
    optionRationales: [
      { en: 'Correct — solids longer, clear fluids shorter protects aspiration dehydration', ar: 'صحيح — مواد صلبة أطول وسوائل صافية أقصر يحمي استنشاقاً جفافاً' },
      { en: 'full day fasting unnecessary dehydration harm without benefit', ar: 'صيام يوم كامل جفاف غير لازم ضرر دون فائدة' },
      { en: 'water only twelve hours exceeds clear fluid guidance', ar: 'ماء فقط اثنتا عشرة ساعة يتجاوز إرشاد سوائل صافية' },
      { en: 'morning surgery still needs fasting aspiration prevention rules', ar: 'جراحة صباح ما تزال تحتاج قواعد صيام منع استنشاق' },
    ],
  },
  'surg-q06': {
    vignette: { en: 'Two hours surgery pulse climbs, blood pressure drifts downward.', ar: 'ساعتا جراحة نبض يصعد وضغط دم ينجرف نزولاً تدريجياً.' },
    optionRationales: [
      { en: 'rising pulse falling pressure never normal recovery pattern', ar: 'نبض صاعد ضغط هابط ليس نمط تعافٍ طبيعياً' },
      { en: 'Correct — bleeding until proven otherwise escalate trend before crash', ar: 'صحيح — نزف حتى يثبت عكسه صعد اتجاهاً قبل انهيار' },
      { en: 'excess pain relief would slow, not raise pulse', ar: 'مسكن زائد يبطئ لا يرفع نبض مريض عادة' },
      { en: 'discharge anxiety does not explain pressure drifting downward', ar: 'قلق خروج لا يفسر ضغطاً ينجرف نزولاً بالمريض' },
    ],
  },
  'surg-q07': {
    vignette: { en: 'Wound review looks for surgical site infection signs together.', ar: 'مراجعة جرح تبحث علامات عدوى موقع جراحي معاً اليوم.' },
    optionRationales: [
      { en: 'dry sealed pale edge indicates healthy wound healing', ar: 'حافة جافة مغلقة شاحبة تشير شفاء جرح صحياً' },
      { en: 'Correct — redness warmth swelling pus fever indicate wound infection', ar: 'صحيح — احمرار دفء تورم قيح حمى تشير عدوى جرح' },
      { en: 'flat scar mild itching normal maturation healing phase', ar: 'ندبة مسطحة حكة خفيفة مرحلة نضج شفاء طبيعية' },
      { en: 'bruising dressing alone expected tissue trauma surgical handling', ar: 'كدمة ضماد وحدها رضح نسيج متوقع تعامل جراحي' },
    ],
  },
  'surg-q08': {
    vignette: { en: 'Patient mobilised early sitting chair walking ward after surgery.', ar: 'مريض يحرك مبكراً جلوس كرسي مشي جناح بعد جراحة.' },
    optionRationales: [
      { en: 'infection bleeding pain not trio mobilisation primarily prevents', ar: 'عدوى نزف ألم ليست ثلاثياً تحريك يمنعه أساساً' },
      { en: 'Correct — pneumonia thromboembolism ileus immobility complications mobilisation prevents effectively', ar: 'صحيح — التهاب رئة انصمام خثاري علوص مضاعفات عدم حركة يحرك يمنع' },
      { en: 'scars adhesions hernias not prevented simply early walking', ar: 'ندبات التصاقات فتوق لا تمنع مشياً مبكراً ببساطة' },
      { en: 'fever rash itching unrelated immobility complication trio prevention', ar: 'حمى طفح حكة لا علاقة لها ثلاثي عدم حركة' },
    ],
  },
  'surg-q09': {
    vignette: { en: 'Morning surgery patient withdraws consent, signed form on chart.', ar: 'مريض جراحة صباح يسحب موافقة ونموذج موقع بالمخطط الطبي.' },
    optionRationales: [
      { en: 'spoken withdrawal overrides earlier signature; consent continuing process', ar: 'سحب منطوق يتجاوز توقيعاً سابقاً وموافقة عملية مستمرة' },
      { en: 'Correct — withdraw anytime, team told before anything proceeds further', ar: 'صحيح — اسحب أي وقت وفريق يخبر قبل مضي أي شيء' },
      { en: 'family agreement cannot replace competent patient own consent', ar: 'اتفاق أسرة لا يستبدل موافقة مريض كفء نفسه' },
      { en: 'consent valid process; form evidence, withdrawal still effective', ar: 'موافقة عملية صالحة ونموذج دليل وسحب فعال رغمها' },
    ],
  },
  'surg-q10': {
    vignette: { en: 'Day surgery final check completed before theatre transfer list.', ar: 'فحص جراحة يوم نهائي يكمل قبل نقل قائمة مسرح.' },
    optionRationales: [
      { en: 'Correct — identity allergy fasting consent marking vitals final check', ar: 'صحيح — هوية حساسية صيام موافقة علامة علامات فحص نهائي' },
      { en: 'suture material surgeon choice, not nurse final check', ar: 'مادة خياطة اختيار جراح لا فحص ممرضة نهائي' },
      { en: 'surgeon parking irrelevant patient safety theatre checklist items', ar: 'ركن جراح لا علاقة له بنود سلامة مريض' },
      { en: 'discharge summary written after surgery, not final check', ar: 'ملخص خروج يكتب بعد جراحة لا فحصاً نهائياً' },
    ],
  },
};
