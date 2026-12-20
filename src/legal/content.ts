/**
 * NurseVerse V3 — privacy, terms and data-deletion text (Phase 8).
 *
 * English first, Arabic underneath, matching the app's bilingual
 * rule. This text describes what the software actually does today:
 * offline-first local data, optional server account sync, no
 * payments, no ads, no sale of personal data. It is product copy,
 * not a claim of legal review; Ahmed should have it reviewed before
 * commerce or accredited programs launch.
 */

export type LegalDocId = 'privacy' | 'terms' | 'data-deletion';

export interface LegalSection {
  titleEn: string;
  titleAr: string;
  bodyEn: string;
  bodyAr: string;
}

export interface LegalDoc {
  id: LegalDocId;
  titleEn: string;
  titleAr: string;
  updatedISO: string;
  sections: LegalSection[];
}

export const LEGAL_DOCS: Record<LegalDocId, LegalDoc> = {
  privacy: {
    id: 'privacy',
    titleEn: 'Privacy Policy',
    titleAr: 'سياسة الخصوصية',
    updatedISO: '2026-12-06',
    sections: [
      {
        titleEn: 'What stays on your device',
        titleAr: 'ما يبقى على جهازك',
        bodyEn:
          'Your local profile details, settings, store cart/library/wishlist and order draft, personal notes, challenge completions, CPD self-tracking log, diagnostic result and study plan, partner interest markers and authoring drafts are stored on this device only. They are not sent anywhere unless a section below says so.',
        bodyAr:
          'بيانات ملفك المحلي وإعداداتك وسلة ومكتبة ومسودة طلب المتجر وملاحظاتك وإنجازات التحديات وسجل ساعات التطوير ونتيجة التشخيص وخطة المذاكرة محفوظة على هذا الجهاز فقط.',
      },
      {
        titleEn: 'Crash (error) log',
        titleAr: 'سجل الأعطال',
        bodyEn:
          'When the app crashes, a short record (time, app build, error type, and a message/stack with emails, tokens and link queries removed) is kept in a capped log on this device only. It contains no name, email, account or device identifier, and nothing is sent anywhere by default. In Settings → Error log you can export or clear it, and only if you switch it on there and supply your own HTTPS endpoint will future scrubbed records be sent to that endpoint.',
        bodyAr:
          'عند حدوث عطل يُحفظ سجل قصير (الوقت ونوع الخطأ ورسالة بعد حذف الإيميلات والرموز) على هذا الجهاز فقط، بلا اسم أو بريد أو معرّف حساب أو جهاز، ولا يُرسَل شيء افتراضياً. من الإعدادات ← سجل الأعطال يمكنك تصديره أو مسحه، ولن تُرسَل السجلات إلا إذا فعّلت ذلك بنفسك وأدخلت نقطة HTTPS خاصة بك.',
      },
      {
        titleEn: 'What syncs with an account',
        titleAr: 'ما تتم مزامنته مع الحساب',
        bodyEn:
          'When you create and sign in to a server account, your email, display name, learning progress, competency/evidence records and certificates sync to the server under row-level security, so only your account can read or write your rows. Community posts and competition results sync the same way once their backend tables are switched on; until then they stay on this device and the app says so.',
        bodyAr:
          'عند إنشاء حساب وتسجيل الدخول، تتم مزامنة بريدك واسمك وتقدمك وسجلات كفاءتك وشهاداتك إلى الخادم بحماية على مستوى الصفوف، فلا يقرأ بياناتك إلا حسابك.',
      },
      {
        titleEn: 'Passwords and sessions',
        titleAr: 'كلمات المرور والجلسات',
        bodyEn:
          'Your password is never stored by the app; the device keeps only a salted hash to unlock the local profile. Session tokens are stored in app storage, which is not encrypted on this platform today. Signing out revokes the server session on this device. There is no two-factor authentication yet.',
        bodyAr:
          'لا يحفظ التطبيق كلمة مرورك؛ يحتفظ الجهاز ببصمة مشفرة فقط لفتح الملف المحلي. رموز الجلسة محفوظة في تخزين التطبيق غير المشفر حالياً، ولا توجد مصادقة ثنائية بعد.',
      },
      {
        titleEn: 'No ads, no payments, no data sale',
        titleAr: 'لا إعلانات ولا دفع ولا بيع للبيانات',
        bodyEn:
          'NurseVerse takes no payments in the app today, shows no advertising, and does not sell personal data. Reference prices in the store catalog are planning examples, not offers for sale.',
        bodyAr:
          'لا يتلقى التطبيق أي دفع حالياً ولا يعرض إعلانات ولا يبيع البيانات الشخصية. أسعار المتجر أمثلة مرجعية وليست عروض بيع.',
      },
      {
        titleEn: 'Your controls',
        titleAr: 'أدوات التحكم الخاصة بك',
        bodyEn:
          'In Settings you can export your on-device data as a JSON file (tokens and password/PIN hashes are redacted), erase all local data, sign out everywhere on this device, and request deletion of your server account. See the Data Deletion page for exactly what each action removes.',
        bodyAr:
          'من الإعدادات يمكنك تصدير بيانات جهازك كملف JSON، ومسح كل البيانات المحلية، وتسجيل الخروج، وطلب حذف حساب الخادم.',
      },
      {
        titleEn: 'Educational content',
        titleAr: 'المحتوى التعليمي',
        bodyEn:
          'Lessons, quizzes and simulations are educational. They are not clinical guidance for a real patient, not a certification, and not yet reviewed or approved by a human clinical reviewer; the app labels them that way.',
        bodyAr:
          'الدروس والاختبارات والمحاكاة تعليمية فقط، وليست إرشاداً سريرياً لمريض حقيقي ولا شهادة معتمدة، ولم تُراجع سريرياً من إنسان بعد.',
      },
    ],
  },
  terms: {
    id: 'terms',
    titleEn: 'Terms of Use',
    titleAr: 'شروط الاستخدام',
    updatedISO: '2026-12-06',
    sections: [
      {
        titleEn: 'Educational use',
        titleAr: 'الاستخدام التعليمي',
        bodyEn:
          'NurseVerse V3 is a nursing education platform. Content, diagnostics, simulations and readiness scores are study aids. They do not replace your institution, employer protocols, licensed clinical judgment, or official exam bodies, and they never guarantee a job, immigration outcome, licence, certification or exam pass.',
        bodyAr:
          'المنصة تعليمية للتمريض. المحتوى والتشخيص والمحاكاة وسائل مذاكرة، ولا تضمن وظيفة أو هجرة أو ترخيصاً أو نجاحاً في امتحان.',
      },
      {
        titleEn: 'Your account',
        titleAr: 'حسابك',
        bodyEn:
          'Keep your password private and your email accurate. You are responsible for activity under your account. Do not create accounts for other people or share credentials. The owner may suspend accounts that abuse community, competition or authoring features.',
        bodyAr:
          'حافظ على سرية كلمة مرورك ودقة بريدك. أنت مسؤول عن نشاط حسابك، ولا تنشئ حسابات للآخرين أو تشارك بيانات الدخول.',
      },
      {
        titleEn: 'Community and competitions',
        titleAr: 'المجتمع والمسابقات',
        bodyEn:
          'Post respectfully and never share patient-identifiable information. Competition results must be your own work. Content that is abusive, unsafe, or impersonates another person may be removed.',
        bodyAr:
          'انشر باحترام ولا تشارك أبداً معلومات تعرّف بمريض. نتائج المسابقات يجب أن تكون عملك أنت.',
      },
      {
        titleEn: 'Commerce is not live',
        titleAr: 'التجارة غير مفعلة',
        bodyEn:
          'Nothing in the app can be bought today: no supplies, courses or premium subscription, and no payment is taken. Catalog prices are references, order drafts are local records of intent, and premium interest markers start no subscription. Selling begins only with real inventory, fulfilment, payment and updated terms.',
        bodyAr:
          'لا يمكن شراء أي شيء في التطبيق حالياً ولا يتم أي دفع. الأسعار مرجعية ومسودات الطلبات محلية فقط.',
      },
      {
        titleEn: 'Partner programs',
        titleAr: 'برامج الشركاء',
        bodyEn:
          'Jobs, insurance, accredited hours, workshops and sponsorships appear only when a licensed or verified partner exists for your jurisdiction. NurseVerse never charges nurses recruitment fees and never promises employment, immigration, licensure or exam outcomes.',
        bodyAr:
          'الوظائف والتأمين والساعات المعتمدة والورش تظهر فقط مع شريك مرخص أو موثّق. لا تُفرض رسوم توظيف على الممرضين أبداً.',
      },
      {
        titleEn: 'Availability and changes',
        titleAr: 'التوفر والتغييرات',
        bodyEn:
          'The platform is evolving. Features may change, and offline content may update when you reconnect. Material changes to these terms will be shown in the app with a new date.',
        bodyAr:
          'المنصة تتطور وقد تتغير الميزات. التغييرات الجوهرية في هذه الشروط ستظهر داخل التطبيق بتاريخ جديد.',
      },
    ],
  },
  'data-deletion': {
    id: 'data-deletion',
    titleEn: 'Data Deletion',
    titleAr: 'حذف البيانات',
    updatedISO: '2026-12-06',
    sections: [
      {
        titleEn: 'Erase this device',
        titleAr: 'مسح هذا الجهاز',
        bodyEn:
          'Settings → Reset all local data erases everything the app stores on this device: profile, progress, evidence, settings, store data and order draft, community activity, competitions, challenges, CPD log, notes, diagnostic and pathway data, partner interest, authoring drafts, owner protection, the on-device error log and its reporting opt-in, and stored sessions. It also revokes server sessions on this device. It does not delete your server account or synced records, and it cannot be undone.',
        bodyAr:
          'إعدادات ← مسح كل البيانات المحلية يمسح كل ما يحفظه التطبيق على هذا الجهاز ويلغي جلسات الخادم عليه، لكنه لا يحذف حساب الخادم أو البيانات المزامنة، ولا يمكن التراجع عنه.',
      },
      {
        titleEn: 'Delete your server account',
        titleAr: 'حذف حساب الخادم',
        bodyEn:
          'Settings → Delete account asks the server to delete your account. Your synced profile, progress, competency records, certificates, community and competition rows are deleted with it. If the account holds reviewer or instructor audit records, deletion is blocked and the app says so; the owner must handle those records first. If server deletion is not switched on yet, the app says that plainly and does not claim success.',
        bodyAr:
          'إعدادات ← حذف الحساب يطلب من الخادم حذف حسابك وبياناتك المزامنة معه. إذا كان الحساب يحمل سجلات مراجعة أو تدريس، يُحظر الحذف ويوضح التطبيق ذلك.',
      },
      {
        titleEn: 'Export before you delete',
        titleAr: 'صدّر بياناتك قبل الحذف',
        bodyEn:
          'Settings → Export my data downloads a JSON file of your on-device data first. Session tokens and password/PIN hashes are redacted from the export for your safety.',
        bodyAr:
          'إعدادات ← تصدير بياناتي ينزّل ملف JSON ببيانات جهازك أولاً، مع حذف رموز الجلسة وبصمات كلمات المرور منه.',
      },
      {
        titleEn: 'What may remain',
        titleAr: 'ما قد يتبقى',
        bodyEn:
          'Content you published for others (for example a public certificate link) stops working when its record is deleted. Backups and server logs outside the app database are controlled by the hosting provider and expire on their own schedule; the app cannot erase those instantly and does not claim to.',
        bodyAr:
          'المحتوى المنشور للآخرين يتوقف عند حذف سجله. النسخ الاحتياطية وسجلات الخادم خارج قاعدة بيانات التطبيق تنتهي وفق جدول مزود الاستضافة.',
      },
    ],
  },
};

export function legalDoc(id: LegalDocId): LegalDoc {
  return LEGAL_DOCS[id];
}
