/**
 * Phase 24 question depth — quiz-NV-L08-015 (COPD Exacerbation and Long-Term Oxygen Therapy).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts belong to the local protocol and the prescriber. Draft study
 * material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const COPD_EXACERBATION_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  'q-L08-015-01': {
    vignette: {
      en: "A patient with COPD reports several days of worsening breathlessness beyond their usual day-to-day variation.",
      ar: "مريض انسداد رئوي مزمن يبلغ عن أيام عدة من ضيق نفس متفاقم فوق تغيره اليومي المعتاد.",
    },
    optionRationales: [
      { en: "Less cough suggests improvement, not the worsening that defines an exacerbation.", ar: "سعال أقل يشير لتحسن لا التفاقم الذي يعرف النوبة." },
      { en: "Normal activity tolerance shows stability, the opposite of an acute exacerbation.", ar: "تحمل نشاط طبيعي يظهر استقراراً عكس نوبة حادة." },
      { en: "Clear sputum at baseline volume does not signal the infective worsening of an exacerbation.", ar: "بلغم صافٍ بحجم أساسي لا يشير للتفاقم المعدي في نوبة." },
      { en: "Correct — increased sputum with worsening breathlessness beyond usual variation defines a COPD exacerbation.", ar: "صحيح — بلغم متزايد مع ضيق نفس متفاقم فوق التغير المعتاد يعرف نوبة انسداد رئوي مزمن." },
    ],
  },
  'q-L08-015-02': {
    vignette: {
      en: "A home oxygen assessment checks the patient house for hazards before equipment is installed.",
      ar: "تقييم أكسجين منزلي يفحص منزل المريض بحثاً عن مخاطر قبل تركيب المعدات.",
    },
    optionRationales: [
      { en: "Correct — oxygen strongly supports combustion, so fire near flames or smoking is the main home hazard.", ar: "صحيح — الأكسجين يدعم الاحتراق بقوة فالنار قرب لهب أو تدخين هي الخطر المنزلي الرئيسي." },
      { en: "Cold is not a recognised danger of home oxygen therapy in the household setting.", ar: "البرد ليس خطراً معروفاً لعلاج الأكسجين المنزلي في بيئة المنزل." },
      { en: "Concentrator noise may annoy but is not the danger that safety assessment targets.", ar: "ضجيج المركز قد يزعج لكنه ليس الخطر الذي يستهدفه تقييم الأمان." },
      { en: "Weight loss relates to COPD itself, not to a hazard created by home oxygen.", ar: "فقدان الوزن يتعلق بالانسداد الرئوي نفسه لا بخطر يخلقه الأكسجين المنزلي." },
    ],
  },
  'q-L08-015-03': {
    vignette: {
      en: "A patient starting long-term oxygen asks how many hours a day it must be worn to help survival.",
      ar: "مريض يبدأ أكسجيناً طويل الأمد يسأل كم ساعة يومياً يجب لبسه لمساعدة البقاء.",
    },
    optionRationales: [
      { en: "This short use is far below the duration shown to improve survival in chronic hypoxaemia.", ar: "هذا الاستخدام القصير أقل بكثير من المدة المظهرة لتحسين البقاء في نقص أكسجة مزمن." },
      { en: "Correct — survival benefit needs prolonged daily use, at least this many hours including overnight.", ar: "صحيح — فائدة البقاء تحتاج استخداماً يومياً مطولاً على الأقل هذا العدد من الساعات شاملاً الليل." },
      { en: "This duration is insufficient; benefit rises with longer daily oxygen use.", ar: "هذه المدة غير كافية؛ الفائدة ترتفع مع استخدام أكسجين يومي أطول." },
      { en: "Night-only use misses daytime hypoxaemia and falls short of the proven daily duration.", ar: "استخدام الليل فقط يفوّت نقص أكسجة النهار ويقل عن المدة اليومية المثبتة." },
    ],
  },
  'q-L08-015-04': {
    vignette: {
      en: "During a COPD exacerbation the team adds a steroid course alongside bronchodilators and controlled oxygen.",
      ar: "أثناء نوبة انسداد رئوي يضيف الفريق كورس ستيرويد بجانب موسعات الشعب والأكسجين المتحكم فيه.",
    },
    optionRationales: [
      { en: "Months of steroid cause serious harm; exacerbation treatment is a short course only.", ar: "أشهر من الستيرويد تسبب ضرراً خطيراً؛ علاج النوبة كورس قصير فقط." },
      { en: "Insulin controls glucose and has no anti-inflammatory role in a COPD exacerbation.", ar: "الإنسولين يتحكم في السكر ولا دور مضاد التهاب له في نوبة انسداد رئوي." },
      { en: "Correct — a short oral prednisolone course speeds recovery and reduces relapse in an exacerbation.", ar: "صحيح — كورس بريدنيزولون فموي قصير يسرع التعافي ويقلل الانتكاس في نوبة." },
      { en: "Eye drops deliver negligible systemic steroid and cannot treat airway inflammation.", ar: "قطرات العين توصل ستيرويداً عاماً ضئيلاً ولا تستطيع علاج التهاب مجرى الهواء." },
    ],
  },
  'q-L08-015-05': {
    vignette: {
      en: "A COPD patient who retains carbon dioxide needs a nebulised bronchodilator on the ward.",
      ar: "مريض انسداد رئوي يحتفظ بثاني أكسيد الكربون يحتاج موسع شعب بالرذاذ في الجناح.",
    },
    optionRationales: [
      { en: "High-flow oxygen driving the nebuliser can worsen carbon dioxide retention in this patient.", ar: "أكسجين عالي التدفق يدفع الرذاذ قد يسوء احتباس ثاني أكسيد الكربون في هذا المريض." },
      { en: "Helium is not the standard driving gas for routine ward nebulisers in COPD.", ar: "الهيليوم ليس غاز الدفع القياسي لرذاذات الجناح الروتينية في الانسداد الرئوي." },
      { en: "Water cannot drive a nebuliser to deliver the bronchodilator dose effectively.", ar: "الماء لا يستطيع دفع رذاذ لتوصيل جرعة موسع الشعب بفعالية." },
      { en: "Correct — compressed air drives the nebuliser without excess oxygen that worsens hypercapnia.", ar: "صحيح — الهواء المضغوط يدفع الرذاذ دون أكسجين زائد يسوء فرط ثاني أكسيد الكربون." },
    ],
  },
  'q-L08-015-06': {
    vignette: {
      en: "After controlled oxygen and bronchodilators, a COPD patient remains acidotic on repeat blood gas.",
      ar: "بعد أكسجين متحكم فيه وموسعات شعب يبقى مريض انسداد رئوي حمضياً في غازات دم معادة.",
    },
    optionRationales: [
      { en: "Correct — persistent respiratory acidosis despite treatment is the indication for non-invasive ventilation.", ar: "صحيح — حماض تنفسي مستمر رغم العلاج هو استطباب التهوية غير الغازية." },
      { en: "A well patient needs no ventilatory support; NIV is for respiratory failure with acidosis.", ar: "مريض بخير لا يحتاج دعم تهوية؛ التهوية غير الغازية لفشل تنفسي مع حماض." },
      { en: "A high saturation alone, especially from excess oxygen, is not an indication for NIV.", ar: "تشبع عالٍ وحده خاصة من أكسجين زائد ليس استطباباً للتهوية غير الغازية." },
      { en: "A normal-to-alkaline pH shows no respiratory acidosis for NIV to correct.", ar: "درجة حموضة طبيعية لقلوية تظهر لا حماض تنفسي لتصححه التهوية غير الغازية." },
    ],
  },
  'q-L08-015-07': {
    vignette: {
      en: "A stable COPD patient is assessed for long-term oxygen after recovering from an exacerbation.",
      ar: "مريض انسداد رئوي مستقر يقيم لأكسجين طويل الأمد بعد تعافيه من نوبة.",
    },
    optionRationales: [
      { en: "One reading during an attack reflects acute illness and would over-prescribe oxygen.", ar: "قراءة واحدة أثناء نوبة تعكس مرضاً حاداً وستفرط في وصف الأكسجين." },
      { en: "Correct — two stable blood gas measurements weeks apart confirm chronic hypoxaemia before prescribing.", ar: "صحيح — قياسا غازات دم مستقرين بفارق أسابيع يؤكدان نقص أكسجة مزمناً قبل الوصف." },
      { en: "Symptoms alone cannot confirm the chronic hypoxaemia that long-term oxygen treats.", ar: "الأعراض وحدها لا تستطيع تأكيد نقص الأكسجة المزمن الذي يعالجه الأكسجين طويل الأمد." },
      { en: "Weight says nothing about arterial oxygen levels or eligibility for therapy.", ar: "الوزن لا يقول شيئاً عن مستويات أكسجين الشريان أو أهلية العلاج." },
    ],
  },
  'q-L08-015-08': {
    vignette: {
      en: "The nurse teaches a patient and family how to live safely with home oxygen equipment.",
      ar: "تعلم الممرضة مريضاً وعائلته كيف يعيشون بأمان مع معدات أكسجين منزلي.",
    },
    optionRationales: [
      { en: "Petroleum jelly is flammable and must never be used on lips or nostrils with oxygen.", ar: "الفازلين قابل للاشتعال ويجب ألا يستخدم أبداً على شفاه أو منخرين مع الأكسجين." },
      { en: "Cooking near oxygen brings open flame to an oxygen-enriched area, a fire risk.", ar: "الطبخ قرب الأكسجين يجلب لهباً مفتوحاً لمنطقة غنية بالأكسجين خطر نار." },
      { en: "Correct — keeping smoking and flames well away from oxygen is core home safety teaching.", ar: "صحيح — إبعاد التدخين واللهب جيداً عن الأكسجين تعليم أمان منزلي أساسي." },
      { en: "Removing guards exposes tubing and equipment to damage and trip hazards.", ar: "إزالة الحواجز تعرض الأنابيب والمعدات لضرر ومخاطر تعثر." },
    ],
  },
  'q-L08-015-09': {
    vignette: {
      en: "In an exacerbation the sputum has turned green and purulent with increased volume and breathlessness.",
      ar: "في نوبة أصبح البلغم أخضر وصديدياً مع حجم وضيق نفس متزايدين.",
    },
    optionRationales: [
      { en: "Opioids sedate and depress breathing without treating the bacterial cause here.", ar: "الأفيونات تخدر وتثبط التنفس دون علاج السبب البكتيري هنا." },
      { en: "Diuretics remove fluid in heart failure; they do not treat purulent sputum infection.", ar: "المدرات تزيل سوائل في فشل القلب؛ لا تعالج عدوى بلغم صديدي." },
      { en: "Antihistamines dry secretions and do not treat bacterial exacerbation infection.", ar: "مضادات الهيستامين تجفف الإفرازات ولا تعالج عدوى نوبة بكتيرية." },
      { en: "Correct — purulent sputum in an exacerbation suggests bacterial infection, so an antibiotic is indicated.", ar: "صحيح — بلغم صديدي في نوبة يشير لعدوى بكتيرية فالمضاد الحيوي مستطب." },
    ],
  },
  'q-L08-015-10': {
    vignette: {
      en: "On a home visit the nurse finds a patient smoking beside running oxygen and refusing to stop.",
      ar: "في زيارة منزلية تجد الممرضة مريضاً يدخن بجانب أكسجين يعمل ويرفض التوقف.",
    },
    optionRationales: [
      { en: "Correct — explain the fire risk, offer cessation support and report the concern through the team.", ar: "صحيح — اشرح خطر النار واعرض دعم الإقلاع وأبلغ القلق عبر الفريق." },
      { en: "Ignoring smoking beside oxygen leaves a serious fire and burn risk unaddressed.", ar: "تجاهل التدخين بجانب الأكسجين يترك خطر نار وحرق خطيراً بلا معالجة." },
      { en: "Increasing oxygen enriches the area further and raises the combustion danger.", ar: "زيادة الأكسجين تغني المنطقة أكثر وترفع خطر الاحتراق." },
      { en: "Providing a lighter directly enables the dangerous behaviour beside oxygen.", ar: "توفير ولاعة يمكّن مباشرة السلوك الخطير بجانب الأكسجين." },
    ],
  },
  'q-L08-015-11': {
    vignette: {
      en: "One hour into exacerbation treatment the blood gas still shows acidosis with raised carbon dioxide.",
      ar: "بعد ساعة من علاج النوبة ما زالت غازات الدم تظهر حماضاً مع ثاني أكسيد مرتفع.",
    },
    optionRationales: [
      { en: "Waiting a day with persistent acidosis risks respiratory arrest without ventilatory support.", ar: "انتظار يوم مع حماض مستمر يهدد بتوقف تنفس دون دعم تهوية." },
      { en: "Correct — persistent acidosis after initial treatment needs escalation for non-invasive ventilation.", ar: "صحيح — حماض مستمر بعد علاج أولي يحتاج تصعيداً لتهوية غير غازية." },
      { en: "More oxygen can worsen carbon dioxide retention and deepen the acidosis.", ar: "أكسجين أكثر قد يسوء احتباس ثاني أكسيد الكربون ويعمق الحماض." },
      { en: "Discharge during acidotic respiratory failure would be unsafe and life-threatening.", ar: "خروج أثناء فشل تنفسي حمضي سيكون غير آمن ومهدداً للحياة." },
    ],
  },
  'q-L08-015-12': {
    vignette: {
      en: "The respiratory clinic reviews referrals to decide who needs long-term oxygen assessment.",
      ar: "عيادة الجهاز التنفسي تراجع إحالات لتقرر من يحتاج تقييم أكسجين طويل الأمد.",
    },
    optionRationales: [
      { en: "Mild asthma does not cause the chronic hypoxaemia that long-term oxygen treats.", ar: "ربو خفيف لا يسبب نقص الأكسجة المزمن الذي يعالجه الأكسجين طويل الأمد." },
      { en: "Acute pneumonia hypoxaemia is treated short term, not assessed for long-term oxygen now.", ar: "نقص أكسجة التهاب رئوي حاد يعالج قصير الأمد لا يقيم لأكسجين طويل الأمد الآن." },
      { en: "Correct — stable COPD with severe chronic hypoxaemia and oedema is exactly who needs assessment.", ar: "صحيح — انسداد رئوي مستقر مع نقص أكسجة مزمن شديد ووذمة هو بالضبط من يحتاج تقييماً." },
      { en: "A healthy smoker has no demonstrated chronic hypoxaemia to justify assessment.", ar: "مدخن سليم ليس لديه نقص أكسجة مزمن مثبت يبرر التقييم." },
    ],
  },
};
