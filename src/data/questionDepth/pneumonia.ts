/**
 * Phase 24 question depth — quiz-NV-L08-016 (Pneumonia: Assessment, Treatment and Prevention).
 * Per-option rationales + a short fictional vignette for every question.
 * Additive overlay keyed by the existing question id: the question text,
 * options and correct answer are NOT changed here (owner rule: no Q/A
 * changes). English first, Arabic underneath. No drug doses are stated —
 * amounts belong to the local protocol and the prescriber. Draft study
 * material awaiting human clinical review.
 */
import type { QuestionDepth } from './types';

export const PNEUMONIA_QUESTION_DEPTH: Record<string, QuestionDepth> = {
  'q-L08-016-01': {
    vignette: {
      en: "A previously well adult arrives with fever, productive cough and focal crackles from community pneumonia.",
      ar: "بالغ كان سليماً يصل بحمى وسعال منتج وخراخر بؤرية من التهاب رئوي مجتمعي.",
    },
    optionRationales: [
      { en: "Correct — Streptococcus pneumoniae is the commonest cause of community-acquired pneumonia worldwide.", ar: "صحيح — المكورات الرئوية هي السبب الأكثر شيوعاً للالتهاب الرئوي المكتسب مجتمعياً عالمياً." },
      { en: "Candida rarely causes pneumonia, mainly in severely immunocompromised patients.", ar: "المبيضات نادراً تسبب التهاباً رئوياً أساساً في مرضى نقص مناعة شديد." },
      { en: "Pseudomonas is linked to hospital settings and structural lung disease, not the commonest cause.", ar: "الزائفة مرتبطة بأوضاع مستشفى ومرض رئة بنيوي لا السبب الأكثر شيوعاً." },
      { en: "Influenza can precede pneumonia but is not itself the commonest bacterial cause asked for.", ar: "الإنفلونزا قد تسبق الالتهاب الرئوي لكنها ليست نفسها السبب البكتيري الأكثر شيوعاً المطلوب." },
    ],
  },
  'q-L08-016-02': {
    vignette: {
      en: "A patient with pneumonia is assessed for the typical features of lung infection and inflammation.",
      ar: "مريض التهاب رئوي يقيم للسمات النموذجية لعدوى والتهاب الرئة.",
    },
    optionRationales: [
      { en: "Hearing loss is not a feature of pneumonia and suggests an unrelated problem.", ar: "فقدان السمع ليس سمة التهاب رئوي ويشير لمشكلة غير مرتبطة." },
      { en: "Correct — fever with productive cough reflects infection and inflammation of lung tissue.", ar: "صحيح — حمى مع سعال منتج تعكس عدوى والتهاب نسيج الرئة." },
      { en: "Rash alone does not describe pneumonia, whose signs are respiratory and systemic.", ar: "طفح وحده لا يصف التهاباً رئوياً علاماته تنفسية وعامة." },
      { en: "Jaundice points to liver or biliary disease, not typical pneumonia presentation.", ar: "اليرقان يشير لمرض كبد أو مرارة لا عرض التهاب رئوي نموذجي." },
    ],
  },
  'q-L08-016-03': {
    vignette: {
      en: "A breathless pneumonia patient is helped into a position that eases breathing while antibiotics work.",
      ar: "مريض التهاب رئوي ضيق النفس يساعد لوضع يخفف التنفس بينما المضادات تعمل.",
    },
    optionRationales: [
      { en: "Lying flat compresses the chest and commonly worsens breathlessness in pneumonia.", ar: "الاستلقاء مسطحاً يضغط الصدر ويسوء عادة ضيق النفس في الالتهاب الرئوي." },
      { en: "Head-down positioning impedes lung expansion and increases aspiration risk.", ar: "وضع الرأس لأسفل يعيق توسع الرئة ويزيد خطر الشفط." },
      { en: "Correct — sitting upright lets gravity improve lung expansion and eases breathing.", ar: "صحيح — الجلوس منتصباً يدع الجاذبية تحسن توسع الرئة ويخفف التنفس." },
      { en: "Prone positioning is a specialist ventilated-patient strategy, not the routine answer here.", ar: "الوضع المنبطح استراتيجية مختصة لمريض مهوى لا الإجابة الروتينية هنا." },
    ],
  },
  'q-L08-016-04': {
    vignette: {
      en: "An older patient recovering from pneumonia asks which vaccine reduces future pneumonia risk.",
      ar: "مريض أكبر يتعافى من التهاب رئوي يسأل أي لقاح يقلل خطر التهاب رئوي مستقبلي.",
    },
    optionRationales: [
      { en: "Rabies vaccine prevents rabies after animal exposure, not pneumonia.", ar: "لقاح داء الكلب يمنع داء الكلب بعد تعرض حيواني لا الالتهاب الرئوي." },
      { en: "Tetanus vaccine prevents tetanus from wounds and does not protect the lungs.", ar: "لقاح الكزاز يمنع الكزاز من جروح ولا يحمي الرئتين." },
      { en: "Yellow fever vaccine is for travel to endemic areas, unrelated to pneumonia prevention.", ar: "لقاح الحمى الصفراء لسفر لمناطق موبوءة غير مرتبط بوقاية الالتهاب الرئوي." },
      { en: "Correct — pneumococcal vaccine protects against Streptococcus pneumoniae, a leading pneumonia cause.", ar: "صحيح — لقاح المكورات الرئوية يحمي من المكورات الرئوية سبب رئيسي للالتهاب الرئوي." },
    ],
  },
  'q-L08-016-05': {
    vignette: {
      en: "The team scores pneumonia severity with CURB-65 to guide admission and treatment decisions.",
      ar: "الفريق يقيّم شدة الالتهاب الرئوي بـ CURB-65 لتوجيه قرارات دخول وعلاج.",
    },
    optionRationales: [
      { en: "Correct — age at or above this threshold is one of the five CURB-65 severity parameters.", ar: "صحيح — العمر عند أو فوق هذا الحد أحد معايير شدة CURB-65 الخمسة." },
      { en: "Gender is not scored in CURB-65, which uses confusion, urea, respiratory rate, blood pressure and age.", ar: "الجنس لا يقيّم في CURB-65 الذي يستخدم تشوشاً ويوريا ومعدل تنفس وضغط دم وعمراً." },
      { en: "Weight plays no part in the CURB-65 severity score for pneumonia.", ar: "الوزن لا دور له في درجة شدة CURB-65 للالتهاب الرئوي." },
      { en: "Height is not a CURB-65 parameter and does not predict pneumonia mortality here.", ar: "الطول ليس معيار CURB-65 ولا يتنبأ بوفيات الالتهاب الرئوي هنا." },
    ],
  },
  'q-L08-016-06': {
    vignette: {
      en: "An older adult is brought in newly confused and off food, with only a mild cough reported.",
      ar: "بالغ أكبر يُحضر متشوشاً حديثاً وعازفاً عن الطعام مع سعال خفيف فقط مبلغ عنه.",
    },
    optionRationales: [
      { en: "Hair loss is not how pneumonia presents in older adults and would mislead assessment.", ar: "تساقط الشعر ليس كيف يظهر الالتهاب الرئوي في كبار ويضلل التقييم." },
      { en: "Correct — new confusion is a common atypical presentation of pneumonia in older adults.", ar: "صحيح — تشوش جديد عرض غير نموذجي شائع للالتهاب الرئوي في كبار السن." },
      { en: "Constipation alone does not signal pneumonia, though illness and dehydration can cause it.", ar: "إمساك وحده لا يشير لالتهاب رئوي رغم أن مرضاً وجفافاً قد يسببانه." },
      { en: "Rash alone is not a recognised presentation of pneumonia in older adults.", ar: "طفح وحده ليس عرضاً معروفاً للالتهاب الرئوي في كبار السن." },
    ],
  },
  'q-L08-016-07': {
    vignette: {
      en: "A stroke patient with swallowing difficulty is protected from aspiration pneumonia at mealtimes.",
      ar: "مريض سكتة بصعوبة بلع يحمى من التهاب رئوي شفطي في أوقات الوجبات.",
    },
    optionRationales: [
      { en: "Lying flat to eat promotes aspiration of food and fluids into the airway.", ar: "الاستلقاء مسطحاً للأكل يعزز شفط طعام وسوائل لمجرى الهواء." },
      { en: "Thin fluids are hardest to control and unsafe for everyone with dysphagia.", ar: "السوائل الرقيقة الأصعب تحكماً وغير آمنة لكل من لديه عسر بلع." },
      { en: "Correct — head elevation with swallow assessment reduces aspiration into the lungs.", ar: "صحيح — رفع الرأس مع تقييم بلع يقلل الشفط للرئتين." },
      { en: "Bed rest alone does not protect the airway and adds deconditioning and clot risk.", ar: "راحة سرير وحدها لا تحمي مجرى الهواء وتضيف فقدان لياقة وخطر جلطة." },
    ],
  },
  'q-L08-016-08': {
    vignette: {
      en: "Blood and sputum cultures are planned for a patient about to start pneumonia antibiotics.",
      ar: "مزارع دم وبلغم تخطط لمريض على وشك بدء مضادات التهاب رئوي.",
    },
    optionRationales: [
      { en: "Cultures after antibiotics may be falsely negative because bacteria are already killed.", ar: "مزارع بعد المضادات قد تكون سلبية كاذبة لأن بكتيريا قتلت أصلاً." },
      { en: "Never taking cultures loses the chance to target therapy and detect resistance.", ar: "عدم أخذ مزارع أبداً يفوّت فرصة توجيه علاج وكشف مقاومة." },
      { en: "Discharge cultures are far too late to guide acute pneumonia treatment.", ar: "مزارع الخروج متأخرة جداً لتوجيه علاج التهاب رئوي حاد." },
      { en: "Correct — cultures before antibiotics where possible maximise organism identification without delaying treatment.", ar: "صحيح — مزارع قبل المضادات حيث ممكن تعظم تحديد الكائن دون تأخير علاج." },
    ],
  },
  'q-L08-016-09': {
    vignette: {
      en: "A pneumonia patient is reassessed overnight for signs the infection is getting worse.",
      ar: "مريض التهاب رئوي يعاد تقييمه ليلاً لعلامات أن العدوى تسوء.",
    },
    optionRationales: [
      { en: "Correct — rising respiratory rate with new confusion warns of sepsis or respiratory failure.", ar: "صحيح — معدل تنفس صاعد مع تشوش جديد يحذر من إنتان أو فشل تنفسي." },
      { en: "Improved appetite suggests recovery, not worsening pneumonia.", ar: "شهية متحسنة تشير لتعافٍ لا التهاب رئوي متفاقم." },
      { en: "A falling temperature usually reflects response to treatment, not deterioration.", ar: "حرارة هابطة تعكس عادة استجابة لعلاج لا تدهوراً." },
      { en: "Easier breathing shows improvement in lung infection, the opposite of worsening.", ar: "تنفس أسهل يظهر تحسناً في عدوى رئة عكس التفاقم." },
    ],
  },
  'q-L08-016-10': {
    vignette: {
      en: "A pneumonia patient is tachypnoeic, hypotensive and confused with a raised urea on bloods.",
      ar: "مريض التهاب رئوي سريع التنفس منخفض الضغط متشوش مع يوريا مرتفعة في الدم.",
    },
    optionRationales: [
      { en: "Discharge would abandon a patient showing severe pneumonia with sepsis physiology.", ar: "الخروج سيهجر مريضاً يظهر التهاباً رئوياً شديداً مع فيزيولوجيا إنتان." },
      { en: "Correct — these features mean severe pneumonia with sepsis needing urgent escalation and treatment.", ar: "صحيح — هذه السمات تعني التهاباً رئوياً شديداً مع إنتان يحتاج تصعيداً وعلاجاً عاجلين." },
      { en: "Oral antibiotics alone are inadequate for hypotensive, confused severe pneumonia.", ar: "مضادات فموية وحدها غير كافية لالتهاب رئوي شديد منخفض الضغط متشوش." },
      { en: "Passive observation delays sepsis treatment while organ perfusion deteriorates.", ar: "مراقبة سلبية تؤخر علاج الإنتان بينما تروية الأعضاء تتدهور." },
    ],
  },
  'q-L08-016-11': {
    vignette: {
      en: "In intensive care the team applies a bundle to prevent ventilator-associated pneumonia.",
      ar: "في العناية المركزة يطبق الفريق حزمة لمنع التهاب رئوي مرتبط بالمهواة.",
    },
    optionRationales: [
      { en: "Lying flat promotes aspiration of secretions around the tube into the lungs.", ar: "الاستلقاء مسطحاً يعزز شفط إفرازات حول الأنبوب للرئتين." },
      { en: "Rare suctioning lets secretions pool and colonise, raising pneumonia risk.", ar: "شفط نادر يدع إفرازات تتجمع وتستعمر فيرفع خطر الالتهاب الرئوي." },
      { en: "Correct — raising the head of the bed with regular oral care reduces aspiration of secretions.", ar: "صحيح — رفع رأس السرير مع عناية فم منتظمة يقلل شفط الإفرازات." },
      { en: "Skipping hand hygiene spreads organisms to the airway and increases infection risk.", ar: "تخطي نظافة اليدين ينشر كائنات لمجرى الهواء ويزيد خطر العدوى." },
    ],
  },
  'q-L08-016-12': {
    vignette: {
      en: "A recovering pneumonia patient says they will stop antibiotics once they feel better.",
      ar: "مريض التهاب رئوي متعافٍ يقول سيوقف المضادات عندما يشعر بتحسن.",
    },
    optionRationales: [
      { en: "Stopping early risks relapse and antimicrobial resistance despite feeling better.", ar: "إيقاف مبكر يهدد بانتكاس ومقاومة مضادات رغم شعور بتحسن." },
      { en: "Alternate-day dosing under-treats infection and encourages resistant organisms.", ar: "جرعات يوماً بعد يوم تعالج عدوى ناقصاً وتشجع كائنات مقاومة." },
      { en: "Sharing antibiotics is unsafe, wrongly dosed for others and delays their care.", ar: "مشاركة مضادات غير آمنة وجرعتها خاطئة لآخرين وتؤخر رعايتهم." },
      { en: "Correct — completing the full prescribed course clears infection and reduces relapse and resistance.", ar: "صحيح — إكمال الكورس الموصوف كاملاً يزيل عدوى ويقلل انتكاساً ومقاومة." },
    ],
  },
};
