/**
 * NurseVerse V3 — honest informational content for the partner
 * programs (goals 9, 14, 11, 13). English first, Arabic underneath.
 *
 * This copy explains each program, who pays, and the licensed-partner
 * gate. It names no sponsor, employer, insurer or law firm, shows no
 * price or fee, and promises no job, immigration outcome, licence or
 * exam pass — because none of those exist or can be promised today.
 */
import type { PartnerProgramId } from './types';

export interface PartnerProgramInfo {
  id: PartnerProgramId;
  titleEn: string;
  titleAr: string;
  whatEn: string;
  whatAr: string;
  whoPaysEn: string;
  whoPaysAr: string;
  gateEn: string;
  gateAr: string;
}

export const PARTNER_PROGRAMS: PartnerProgramInfo[] = [
  {
    id: 'b2b-sponsorship',
    titleEn: 'Sponsorship (for companies)',
    titleAr: 'الرعاية (للشركات)',
    whatEn:
      'Companies that serve nurses — for example education, equipment or healthcare employers — may sponsor a lesson series, a university competition, the community or a continuing-education program. Every placement is labelled as sponsorship in plain language.',
    whatAr:
      'قد ترعى الشركات التي تخدم الممرضين — مثل شركات التعليم أو المعدات أو جهات التوظيف الصحية — سلسلة دروس أو مسابقة جامعات أو المجتمع أو برنامج تعليم مستمر. ويُوسم كل موضع رعاية بلغة واضحة.',
    whoPaysEn:
      'The sponsor pays NurseVerse. Learners pay nothing for sponsored content, and a sponsor never controls clinical content, questions, grades or certificates.',
    whoPaysAr:
      'الراعي يدفع لـ NurseVerse. والمتعلمون لا يدفعون شيئاً مقابل المحتوى المرعي، والراعي لا يتحكم أبداً في المحتوى السريري أو الأسئلة أو الدرجات أو الشهادات.',
    gateEn:
      'No sponsor is shown until a real sponsor agreement exists and the placement is disclosed. There are no sponsors today, so nothing sponsored is displayed.',
    gateAr:
      'لا يظهر أي راعٍ حتى يوجد اتفاق رعاية حقيقي ويُفصح عن الموضع. ولا يوجد رعاة اليوم، لذا لا يُعرض أي محتوى مرعي.',
  },
  {
    id: 'jobs-board',
    titleEn: 'International jobs board',
    titleAr: 'لوحة الوظائف الدولية',
    whatEn:
      'When it opens, this board will list real nursing vacancies from licensed recruitment partners and employers, with the licence, language and setting requirements stated plainly for each role.',
    whatAr:
      'عندما تفتح، ستعرض هذه اللوحة وظائف تمريض حقيقية من شركاء توظيف مرخصين وجهات توظيف، مع ذكر متطلبات الترخيص واللغة ومكان العمل بوضوح لكل وظيفة.',
    whoPaysEn:
      'The employer or licensed recruiter pays. The nurse never pays a recruitment fee — in Ontario, charging foreign workers recruitment fees is prohibited by law (Employment Protection for Foreign Nationals Act), and NurseVerse applies the same rule everywhere.',
    whoPaysAr:
      'جهة التوظيف أو شركة التوظيف المرخصة هي التي تدفع. والممرض لا يدفع أبداً رسوم توظيف — ففي أونتاريو يحظر القانون فرض رسوم توظيف على العمال الأجانب، وتطبق NurseVerse نفس القاعدة في كل مكان.',
    gateEn:
      'No job is listed until a licensed partner in the destination jurisdiction is verified. A listing is information, not a promise: NurseVerse cannot guarantee a job, a visa, a licence or an exam result.',
    gateAr:
      'لا تُعرض أي وظيفة حتى يُتحقق من شريك مرخص في بلد الوجهة. والإعلان معلومة لا وعد: لا تستطيع NurseVerse ضمان وظيفة أو تأشيرة أو ترخيص أو نتيجة امتحان.',
  },
  {
    id: 'insurance-legal',
    titleEn: 'Professional insurance & legal support',
    titleAr: 'التأمين المهني والدعم القانوني',
    whatEn:
      'When it opens, this section will explain professional liability insurance and legal-support options offered by licensed insurers and law firms in the jurisdiction where you practise.',
    whatAr:
      'عندما يفتح، سيشرح هذا القسم خيارات تأمين المسؤولية المهنية والدعم القانوني التي تقدمها شركات تأمين ومكاتب محاماة مرخصة في البلد الذي تمارس فيه.',
    whoPaysEn:
      'Any premium is set by the licensed insurer and paid to them; NurseVerse does not sell insurance and does not give legal advice. If NurseVerse ever receives a referral commission from a partner, it will be disclosed here before you decide anything.',
    whoPaysAr:
      'أي قسط تأمين تحدده شركة التأمين المرخصة ويُدفع لها؛ وNurseVerse لا تبيع التأمين ولا تقدم استشارات قانونية. وإذا تلقت NurseVerse يوماً عمولة إحالة من شريك، فسيُفصح عنها هنا قبل أن تقرر أي شيء.',
    gateEn:
      'Nothing is offered until a licensed insurer or law firm is verified for your jurisdiction. There are no products, prices or partners to show today.',
    gateAr:
      'لا يُعرض شيء حتى يُتحقق من شركة تأمين أو مكتب محاماة مرخص لبلدك. ولا توجد منتجات أو أسعار أو شركاء لعرضهم اليوم.',
  },
  {
    id: 'live-workshops',
    titleEn: 'Live workshops & practical training',
    titleAr: 'ورش حية وتدريب عملي',
    whatEn:
      'When it opens, this section will list real live workshops and practical training run with verified hospitals and training partners — in person, live online, or hybrid — with the audience, place, date and instructor stated plainly for each session.',
    whatAr:
      'عندما يفتح، سيعرض هذا القسم ورشاً حية حقيقية وتدريباً عملياً مع مستشفيات وشركاء تدريب تم التحقق منهم — حضورياً أو مباشرة عبر الإنترنت أو مدمجاً — مع ذكر الجمهور والمكان والتاريخ والمدرب بوضوح لكل جلسة.',
    whoPaysEn:
      'Training commissioned by a hospital or employer is paid for by them. If a session ever carries a learner fee, the verified partner sets it and discloses it in full before registration opens; NurseVerse shows no price and takes no payment today. A workshop fee is never a recruitment fee in disguise.',
    whoPaysAr:
      'التدريب الذي تطلبه مستشفى أو جهة توظيف تدفع ثمنه هي. وإذا حملت جلسة يوماً رسماً على المتعلم، فالشريك المتحقق منه يحدده ويفصح عنه كاملاً قبل فتح التسجيل؛ وNurseVerse لا تعرض سعراً ولا تأخذ دفعاً اليوم. ورسم الورشة ليس أبداً رسم توظيف مقنّعاً.',
    gateEn:
      'No workshop is listed until the hospital or training partner, venue and instructor are verified and a real date exists. There are no workshops, dates, prices or partners to show today. Attendance is training, not a guarantee of competence, certification, a job or a licence, and CPD hours are claimed only when the accrediting body is named and verified.',
    gateAr:
      'لا تُعرض أي ورشة حتى يُتحقق من المستشفى أو شريك التدريب والمكان والمدرب ويوجد تاريخ حقيقي. ولا توجد ورش أو تواريخ أو أسعار أو شركاء لعرضهم اليوم. والحضور تدريب، لا ضمان كفاءة أو شهادة أو وظيفة أو ترخيص، وساعات التعليم المستمر لا تُدّعى إلا عندما تُسمى جهة الاعتماد ويُتحقق منها.',
  },
];

export const PARTNER_COMMON_RULES = {
  titleEn: 'Rules that never change',
  titleAr: 'قواعد لا تتغير أبداً',
  linesEn: [
    'Nurses never pay recruitment fees, in Ontario or anywhere else.',
    'No program here guarantees a job, immigration, a licence or an exam pass.',
    'Nothing is listed or sold until a licensed partner is verified for that program and jurisdiction.',
    'Sponsorship is always labelled, and sponsors never control clinical content.',
    'No workshop, date or price is shown until a verified hospital or training partner offers a real session.',
  ],
  linesAr: [
    'الممرضون لا يدفعون أبداً رسوم توظيف، في أونتاريو أو أي مكان آخر.',
    'لا يضمن أي برنامج هنا وظيفة أو هجرة أو ترخيصاً أو نجاحاً في امتحان.',
    'لا يُعرض أو يُباع شيء حتى يُتحقق من شريك مرخص لذلك البرنامج والبلد.',
    'الرعاية موسومة دائماً، والرعاة لا يتحكمون أبداً في المحتوى السريري.',
    'لا تُعرض ورشة أو تاريخ أو سعر حتى يقدم شريك مستشفى أو تدريب متحقق منه جلسة حقيقية.',
  ],
} as const;
