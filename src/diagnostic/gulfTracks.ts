/**
 * NurseVerse V3 — Gulf exam tracks (goal 7, phase 4).
 *
 * Honest, informational-only orientation for the three Gulf nursing
 * licensure exams learners ask about most: SCFHS (Saudi Arabia), DHA
 * (Dubai) and DOH (Abu Dhabi). English first, Arabic underneath.
 *
 * Hard honesty rules for this file:
 * - Information only. Nothing here promises a job, a visa, a licence
 *   or an exam pass, and NurseVerse is not affiliated with any of
 *   these regulators.
 * - No invented fees, dates, pass marks, pass rates or processing
 *   times. Anything that can change is written as "check the official
 *   regulator" instead of a number.
 * - The NurseVerse mapping is general core-nursing preparation mapped
 *   onto the diagnostic categories and real lessons. It is not an
 *   official exam blueprint from any regulator.
 */

import { DIAGNOSTIC_CATEGORIES } from './questions';
import type { DiagnosticCategoryId } from './questions';

export interface GulfTrackStep {
  title: string;
  titleAr: string;
  detail: string;
  detailAr: string;
}

export interface GulfExamTrack {
  id: 'scfhs' | 'dha' | 'doh';
  /** Short label, e.g. "SCFHS — Saudi Arabia". */
  name: string;
  nameAr: string;
  regulator: string;
  regulatorAr: string;
  /** Official application system the regulator directs applicants to. */
  officialSystem: string;
  whatItIs: string;
  whatItIsAr: string;
  whoRequiresIt: string;
  whoRequiresItAr: string;
  steps: GulfTrackStep[];
  /** Diagnostic categories whose core lessons map to general preparation. */
  focusCategories: DiagnosticCategoryId[];
  mappingNote: string;
  mappingNoteAr: string;
  /** Real NurseVerse lesson ids (first core lesson of each focus category). */
  lessonIds: string[];
}

export const GULF_TRACKS_DISCLAIMER = {
  title: 'Gulf exam tracks — information only',
  titleAr: 'مسارات امتحانات الخليج — معلومات فقط',
  body:
    'Information only: these tracks explain, in general terms, what each licensure ' +
    'exam is and the ' +
    'typical steps around it. They are not job offers, immigration advice or ' +
    'licensing advice, and NurseVerse does not guarantee any exam, licensing, ' +
    'immigration or employment outcome. Requirements, fees and dates change — ' +
    'always check the official regulator before you apply or pay anything.',
  bodyAr:
    'تشرح هذه المسارات بشكل عام ما هو كل امتحان ترخيص والخطوات المعتادة حوله. ' +
    'ليست عروض عمل ولا نصيحة هجرة أو ترخيص، وNurseVerse لا تضمن أي نتيجة في ' +
    'الامتحان أو الترخيص أو الهجرة أو التوظيف. المتطلبات والرسوم والمواعيد تتغير — ' +
    'تحقق دائماً من الجهة المنظِّمة الرسمية قبل التقديم أو دفع أي مبلغ.',
};

const MAPPING_NOTE =
  'How NurseVerse maps to preparation: these exams test core nursing competence, ' +
  'so the diagnostic categories and lessons below are general preparation for that ' +
  'core — safe care, pharmacology, recognising deterioration and the rest. This ' +
  'mapping is NurseVerse\u2019s own study guidance, not an official exam blueprint, ' +
  'and studying it does not guarantee passing any exam.';
const MAPPING_NOTE_AR =
  'كيف ترتبط NurseVerse بالتحضير: هذه الامتحانات تختبر كفاءة التمريض الأساسية، ' +
  'لذلك فئات الاختبار التشخيصي والدروس أدناه تحضير عام لتلك الأساسيات — الرعاية ' +
  'الآمنة والأدوية والتعرّف على التدهور وغيرها. هذا الربط إرشاد دراسي من ' +
  'NurseVerse وليس مخططاً رسمياً للامتحان، ودراسته لا تضمن اجتياز أي امتحان.';

function lessonsFor(categories: DiagnosticCategoryId[]): string[] {
  return categories.flatMap((id) => {
    const category = DIAGNOSTIC_CATEGORIES.find((c) => c.id === id);
    return category && category.lessonIds.length > 0 ? [category.lessonIds[0]] : [];
  });
}

const CORE_FOCUS: DiagnosticCategoryId[] = [
  'safe-effective-care',
  'pharmacology',
  'physiological-adaptation',
  'reduction-of-risk',
];

export const GULF_EXAM_TRACKS: GulfExamTrack[] = [
  {
    id: 'scfhs',
    name: 'SCFHS — Saudi Arabia',
    nameAr: 'الهيئة السعودية للتخصصات الصحية — السعودية',
    regulator: 'Saudi Commission for Health Specialties (SCFHS)',
    regulatorAr: 'الهيئة السعودية للتخصصات الصحية',
    officialSystem: 'Mumaris Plus',
    whatItIs:
      'The Saudi Nursing Licensure Examination (SNLE) is the licensure exam for ' +
      'nurses who want to practise in Saudi Arabia. It is a computer-based exam ' +
      'on core nursing knowledge and clinical judgment, run under the Saudi ' +
      'Commission for Health Specialties. Registration and professional ' +
      'classification are handled through the Mumaris Plus system.',
    whatItIsAr:
      'امتحان الترخيص السعودي للتمريض (SNLE) هو امتحان الترخيص للممرضين الراغبين ' +
      'في العمل في السعودية. وهو امتحان إلكتروني في معرفة التمريض الأساسية والحكم ' +
      'السريري، تحت إشراف الهيئة السعودية للتخصصات الصحية. ويتم التسجيل والتصنيف ' +
      'المهني عبر نظام ممارس بلس.',
    whoRequiresIt:
      'Nurses who want to work in Saudi healthcare facilities generally need SCFHS ' +
      'registration and classification, which for most applicants includes passing ' +
      'this exam. The exact title you can apply for depends on your qualification ' +
      'and experience — check the official regulator for your case.',
    whoRequiresItAr:
      'الممرضون الراغبون في العمل في المنشآت الصحية السعودية يحتاجون عادةً إلى ' +
      'التسجيل والتصنيف لدى الهيئة، ويشمل ذلك لمعظم المتقدمين اجتياز هذا الامتحان. ' +
      'المسمى الذي يمكنك التقديم عليه يعتمد على مؤهلك وخبرتك — تحقق من الجهة ' +
      'المنظِّمة الرسمية لحالتك.',
    steps: [
      {
        title: 'Check your eligibility and title',
        titleAr: 'تحقق من أهليتك ومسماك المهني',
        detail:
          'Confirm which professional title your nursing qualification and experience ' +
          'match, and what documents are required. Requirements change — check the ' +
          'official regulator (SCFHS) for the current rules.',
        detailAr:
          'تأكد من المسمى المهني الذي يناسب مؤهلك وخبرتك في التمريض، والمستندات ' +
          'المطلوبة. المتطلبات تتغير — تحقق من الجهة المنظِّمة الرسمية (الهيئة ' +
          'السعودية للتخصصات الصحية) للقواعد الحالية.',
      },
      {
        title: 'Apply through Mumaris Plus',
        titleAr: 'قدّم عبر ممارس بلس',
        detail:
          'Create your account in Mumaris Plus, the official SCFHS system, and submit ' +
          'your qualification and experience documents there.',
        detailAr:
          'أنشئ حسابك في ممارس بلس، النظام الرسمي للهيئة، وقدّم مستندات مؤهلك ' +
          'وخبرتك من خلاله.',
      },
      {
        title: 'Credential verification',
        titleAr: 'التحقق من المؤهلات',
        detail:
          'Your credentials typically go through primary source verification (commonly ' +
          'via DataFlow) so the regulator can confirm them with the issuing bodies.',
        detailAr:
          'تمر مؤهلاتك عادةً بالتحقق من المصدر الأساسي (غالباً عبر DataFlow) حتى ' +
          'تؤكدها الجهة المنظِّمة من الجهات المُصدِرة.',
      },
      {
        title: 'Book and sit the exam',
        titleAr: 'احجز الامتحان واجلس له',
        detail:
          'Once eligible, book the computer-based exam through the channel the ' +
          'regulator directs you to, and prepare core nursing: safe care, ' +
          'pharmacology, assessment and recognising deterioration.',
        detailAr:
          'عند قبول أهليتك، احجز الامتحان الإلكتروني عبر القناة التي توجهك إليها ' +
          'الجهة المنظِّمة، وحضّر أساسيات التمريض: الرعاية الآمنة والأدوية والتقييم ' +
          'والتعرّف على التدهور.',
      },
      {
        title: 'Complete registration after passing',
        titleAr: 'أكمل التسجيل بعد الاجتياز',
        detail:
          'Passing the exam is one step: you still complete SCFHS registration and ' +
          'classification, and any employer and visa process is separate. Passing ' +
          'does not by itself give you a licence, a job or a visa.',
        detailAr:
          'اجتياز الامتحان خطوة واحدة: ما زال عليك إكمال التسجيل والتصنيف لدى ' +
          'الهيئة، وإجراءات جهة العمل والتأشيرة منفصلة. الاجتياز وحده لا يمنحك ' +
          'ترخيصاً أو وظيفة أو تأشيرة.',
      },
    ],
    focusCategories: CORE_FOCUS,
    mappingNote: MAPPING_NOTE,
    mappingNoteAr: MAPPING_NOTE_AR,
    lessonIds: lessonsFor(CORE_FOCUS),
  },
  {
    id: 'dha',
    name: 'DHA — Dubai',
    nameAr: 'هيئة الصحة بدبي — دبي',
    regulator: 'Dubai Health Authority (DHA)',
    regulatorAr: 'هيئة الصحة بدبي',
    officialSystem: 'Sheryan',
    whatItIs:
      'The DHA licensure exam is the computer-based exam nurses sit as part of ' +
      'getting licensed by the Dubai Health Authority to practise in Dubai. ' +
      'Applications are handled through the Sheryan system. Note that Dubai ' +
      'Healthcare City has its own separate regulator, so check which authority ' +
      'covers the facility you are aiming at.',
    whatItIsAr:
      'امتحان ترخيص هيئة الصحة بدبي هو الامتحان الإلكتروني الذي يجلس له الممرضون ' +
      'كجزء من الحصول على ترخيص الهيئة لمزاولة المهنة في دبي. وتُدار الطلبات عبر ' +
      'نظام شريان. لاحظ أن مدينة دبي الطبية لها جهة منظِّمة منفصلة، فتحقق من ' +
      'الجهة التي تغطي المنشأة التي تستهدفها.',
    whoRequiresIt:
      'Nurses who want to work in DHA-regulated healthcare facilities in Dubai ' +
      'generally need a DHA licence, which for most applicants includes passing ' +
      'this exam. Eligibility depends on your qualification, experience and home-' +
      'country licence — check the official regulator for your case.',
    whoRequiresItAr:
      'الممرضون الراغبون في العمل في منشآت صحية بدبي خاضعة لهيئة الصحة بدبي ' +
      'يحتاجون عادةً إلى ترخيص الهيئة، ويشمل ذلك لمعظم المتقدمين اجتياز هذا ' +
      'الامتحان. الأهلية تعتمد على مؤهلك وخبرتك وترخيص بلدك — تحقق من الجهة ' +
      'المنظِّمة الرسمية لحالتك.',
    steps: [
      {
        title: 'Check your eligibility and title',
        titleAr: 'تحقق من أهليتك ومسماك المهني',
        detail:
          'Confirm the nursing title you qualify for and the documents required. ' +
          'Requirements change — check the official regulator (DHA) for the current rules.',
        detailAr:
          'تأكد من مسمى التمريض الذي تؤهلك له شهادتك والمستندات المطلوبة. ' +
          'المتطلبات تتغير — تحقق من الجهة المنظِّمة الرسمية (هيئة الصحة بدبي) ' +
          'للقواعد الحالية.',
      },
      {
        title: 'Apply through Sheryan',
        titleAr: 'قدّم عبر شريان',
        detail:
          'Create your account in Sheryan, the official DHA licensing system, and ' +
          'submit your qualification, experience and licence documents there.',
        detailAr:
          'أنشئ حسابك في شريان، نظام الترخيص الرسمي لهيئة الصحة بدبي، وقدّم ' +
          'مستندات مؤهلك وخبرتك وترخيصك من خلاله.',
      },
      {
        title: 'Credential verification',
        titleAr: 'التحقق من المؤهلات',
        detail:
          'Your credentials typically go through primary source verification (commonly ' +
          'via DataFlow) so the regulator can confirm them with the issuing bodies.',
        detailAr:
          'تمر مؤهلاتك عادةً بالتحقق من المصدر الأساسي (غالباً عبر DataFlow) حتى ' +
          'تؤكدها الجهة المنظِّمة من الجهات المُصدِرة.',
      },
      {
        title: 'Book and sit the exam',
        titleAr: 'احجز الامتحان واجلس له',
        detail:
          'Once eligible, book the computer-based exam through the channel the ' +
          'regulator directs you to, and prepare core nursing: safe care, ' +
          'pharmacology, assessment and recognising deterioration.',
        detailAr:
          'عند قبول أهليتك، احجز الامتحان الإلكتروني عبر القناة التي توجهك إليها ' +
          'الجهة المنظِّمة، وحضّر أساسيات التمريض: الرعاية الآمنة والأدوية والتقييم ' +
          'والتعرّف على التدهور.',
      },
      {
        title: 'Complete licensing after passing',
        titleAr: 'أكمل الترخيص بعد الاجتياز',
        detail:
          'Passing the exam is one step: DHA licensing is completed with an employing ' +
          'facility, and any visa process is separate. Passing does not by itself ' +
          'give you a licence, a job or a visa.',
        detailAr:
          'اجتياز الامتحان خطوة واحدة: يُستكمل ترخيص هيئة الصحة بدبي مع منشأة ' +
          'موظِّفة، وإجراءات التأشيرة منفصلة. الاجتياز وحده لا يمنحك ترخيصاً أو ' +
          'وظيفة أو تأشيرة.',
      },
    ],
    focusCategories: CORE_FOCUS,
    mappingNote: MAPPING_NOTE,
    mappingNoteAr: MAPPING_NOTE_AR,
    lessonIds: lessonsFor(CORE_FOCUS),
  },
  {
    id: 'doh',
    name: 'DOH — Abu Dhabi',
    nameAr: 'دائرة الصحة — أبوظبي',
    regulator: 'Department of Health – Abu Dhabi (DOH)',
    regulatorAr: 'دائرة الصحة – أبوظبي',
    officialSystem: 'DOH licensing services (via TAMM)',
    whatItIs:
      'The DOH licensure exam is the computer-based exam nurses sit as part of ' +
      'getting licensed by the Department of Health – Abu Dhabi to practise in ' +
      'the emirate of Abu Dhabi. Licensing services are reached through the ' +
      'official DOH channels, including the TAMM government services platform.',
    whatItIsAr:
      'امتحان ترخيص دائرة الصحة – أبوظبي هو الامتحان الإلكتروني الذي يجلس له ' +
      'الممرضون كجزء من الحصول على ترخيص الدائرة لمزاولة المهنة في إمارة أبوظبي. ' +
      'ويتم الوصول إلى خدمات الترخيص عبر قنوات الدائرة الرسمية، ومنها منصة تم ' +
      'للخدمات الحكومية.',
    whoRequiresIt:
      'Nurses who want to work in healthcare facilities in the emirate of Abu Dhabi ' +
      'generally need a DOH licence, which for most applicants includes passing ' +
      'this exam. Eligibility depends on your qualification, experience and home-' +
      'country licence — check the official regulator for your case.',
    whoRequiresItAr:
      'الممرضون الراغبون في العمل في منشآت صحية بإمارة أبوظبي يحتاجون عادةً إلى ' +
      'ترخيص دائرة الصحة، ويشمل ذلك لمعظم المتقدمين اجتياز هذا الامتحان. الأهلية ' +
      'تعتمد على مؤهلك وخبرتك وترخيص بلدك — تحقق من الجهة المنظِّمة الرسمية لحالتك.',
    steps: [
      {
        title: 'Check your eligibility and title',
        titleAr: 'تحقق من أهليتك ومسماك المهني',
        detail:
          'Confirm the nursing title you qualify for and the documents required. ' +
          'Requirements change — check the official regulator (DOH Abu Dhabi) for ' +
          'the current rules.',
        detailAr:
          'تأكد من مسمى التمريض الذي تؤهلك له شهادتك والمستندات المطلوبة. ' +
          'المتطلبات تتغير — تحقق من الجهة المنظِّمة الرسمية (دائرة الصحة – ' +
          'أبوظبي) للقواعد الحالية.',
      },
      {
        title: 'Apply through the official DOH channel',
        titleAr: 'قدّم عبر قناة دائرة الصحة الرسمية',
        detail:
          'Start your licensing application through the official DOH licensing ' +
          'services (reached via TAMM) and submit your qualification, experience ' +
          'and licence documents there.',
        detailAr:
          'ابدأ طلب الترخيص عبر خدمات ترخيص دائرة الصحة الرسمية (من خلال منصة ' +
          'تم) وقدّم مستندات مؤهلك وخبرتك وترخيصك من خلالها.',
      },
      {
        title: 'Credential verification',
        titleAr: 'التحقق من المؤهلات',
        detail:
          'Your credentials typically go through primary source verification (commonly ' +
          'via DataFlow) so the regulator can confirm them with the issuing bodies.',
        detailAr:
          'تمر مؤهلاتك عادةً بالتحقق من المصدر الأساسي (غالباً عبر DataFlow) حتى ' +
          'تؤكدها الجهة المنظِّمة من الجهات المُصدِرة.',
      },
      {
        title: 'Book and sit the exam',
        titleAr: 'احجز الامتحان واجلس له',
        detail:
          'Once eligible, book the computer-based exam through the channel the ' +
          'regulator directs you to, and prepare core nursing: safe care, ' +
          'pharmacology, assessment and recognising deterioration.',
        detailAr:
          'عند قبول أهليتك، احجز الامتحان الإلكتروني عبر القناة التي توجهك إليها ' +
          'الجهة المنظِّمة، وحضّر أساسيات التمريض: الرعاية الآمنة والأدوية والتقييم ' +
          'والتعرّف على التدهور.',
      },
      {
        title: 'Complete licensing after passing',
        titleAr: 'أكمل الترخيص بعد الاجتياز',
        detail:
          'Passing the exam is one step: DOH licensing is completed with an employing ' +
          'facility, and any visa process is separate. Passing does not by itself ' +
          'give you a licence, a job or a visa.',
        detailAr:
          'اجتياز الامتحان خطوة واحدة: يُستكمل ترخيص دائرة الصحة مع منشأة ' +
          'موظِّفة، وإجراءات التأشيرة منفصلة. الاجتياز وحده لا يمنحك ترخيصاً أو ' +
          'وظيفة أو تأشيرة.',
      },
    ],
    focusCategories: CORE_FOCUS,
    mappingNote: MAPPING_NOTE,
    mappingNoteAr: MAPPING_NOTE_AR,
    lessonIds: lessonsFor(CORE_FOCUS),
  },
];
