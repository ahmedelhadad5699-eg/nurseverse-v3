/**
 * NurseVerse V3 — Upper GI bleed scenario engine (tenth playable
 * scenario, Phase 23).
 *
 * Deterministic, pure state machine in the same style as the opioid
 * engine: same actions at the same simulation times always produce
 * the same vitals, feedback and score. Vitals are a teaching model
 * derived from elapsed time and action timestamps — not a
 * physiological prediction. Times are simulation-seconds; the screen
 * runs the clock at 10x real time and says so.
 *
 * No drug, fluid or transfusion dose, volume, rate or threshold is
 * modelled — ABCDE + call for help, large-bore access and bloods,
 * early SBAR escalation to the endoscopy pathway, fluids/blood only
 * as prescribed with transfusion checks, nil by mouth with airway
 * watch, oxygen to the prescribed target with monitoring,
 * medicines review, reassessment, endoscopy preparation and
 * handover are the lesson. Study simulation, not a protocol.
 */
import type { Bilingual } from './scenario';
import type { GiBleedActionId } from './giBleedScenario';
import type { DecisionScore, Feedback, FeedbackKind } from './engine';

export type GiBleedPhase = 'active' | 'stabilising' | 'ended';

export interface GiBleedVitals {
  heartRate: number;
  respiratoryRate: number;
  systolicBp: number;
  diastolicBp: number;
  spo2: number;
  temperatureC: number;
  picture: Bilingual;
}

export interface GiBleedState {
  phase: GiBleedPhase;
  t: number;
  assessedAt: number | null;
  accessAt: number | null;
  escalatedAt: number | null;
  fluidsBloodAt: number | null;
  npoAt: number | null;
  monitoredAt: number | null;
  medsReviewAt: number | null;
  reassessedAt: number | null;
  reassessCount: number;
  preparedAt: number | null;
  handoverAt: number | null;
  safetyIssues: number;
  oralIntakeAt: number | null;
  nsaidAt: number | null;
  dischargeAt: number | null;
  stabilisingPhaseAt: number | null;
  endedAt: number | null;
  warnedAt5Min: boolean;
  warnedAt30Min: boolean;
  feedback: Feedback[];
}

/** 60 simulation-minutes, then debrief. */
export const GI_BLEED_MAX_SECONDS = 3600;
/** Teaching window: ABCDE + access + escalation under way. */
export const GI_BLEED_RECOGNITION_WINDOW_SECONDS = 600;
/** Teaching window: resuscitation + NPO + reassessment by here. */
export const GI_BLEED_PATHWAY_WINDOW_SECONDS = 1800;

export function createGiBleedScenario(): GiBleedState {
  return {
    phase: 'active',
    t: 0,
    assessedAt: null,
    accessAt: null,
    escalatedAt: null,
    fluidsBloodAt: null,
    npoAt: null,
    monitoredAt: null,
    medsReviewAt: null,
    reassessedAt: null,
    reassessCount: 0,
    preparedAt: null,
    handoverAt: null,
    safetyIssues: 0,
    oralIntakeAt: null,
    nsaidAt: null,
    dischargeAt: null,
    stabilisingPhaseAt: null,
    endedAt: null,
    warnedAt5Min: false,
    warnedAt30Min: false,
    feedback: [
      {
        t: 0,
        kind: 'info',
        text: {
          en: 'Vomiting blood with black tarry stool, dizzy, pale and clammy, pulse fast and pressure falling — upper GI bleed with shock until proven otherwise. ABCDE, call for help and get large-bore access; the clock is running.',
          ar: 'قيء دم مع براز أسود قطراني، دوخة، شحوب ورطوبة، نبض سريع وضغط ينخفض — نزيف جهاز هضمي علوي مع صدمة حتى يثبت العكس. ABCDE واطلب المساعدة واحصل على منفذ واسع؛ الساعة تعمل.',
        },
      },
    ],
  };
}

function say(state: GiBleedState, kind: FeedbackKind, en: string, ar: string): void {
  state.feedback = [...state.feedback, { t: state.t, kind, text: { en, ar } }];
}

const clone = (state: GiBleedState): GiBleedState => ({
  ...state,
  feedback: [...state.feedback],
});

const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

/**
 * Simulated vitals as a pure function of time + action timestamps.
 * Untreated bleeding deteriorates (rising pulse and respiratory
 * rate, falling BP, deepening dizziness); prescribed fluids/blood
 * through working access restores circulation in the model, steadier
 * once escalated and kept nil by mouth. Unsafe traps worsen it.
 */
export function giBleedVitals(state: GiBleedState): GiBleedVitals {
  const t = state.t;
  const supportAt =
    state.accessAt !== null && state.fluidsBloodAt !== null
      ? Math.max(state.accessAt, state.fluidsBloodAt)
      : (state.fluidsBloodAt ?? state.accessAt);
  const deterioration = clamp01(Math.min(t, supportAt ?? t) / 1800);
  const recovery =
    supportAt !== null && state.dischargeAt === null
      ? clamp01((t - supportAt) / 600) *
        (state.accessAt !== null && state.fluidsBloodAt !== null ? 1 : 0.6)
      : 0;
  const trapHarm =
    (state.nsaidAt !== null ? 0.35 : 0) +
    (state.oralIntakeAt !== null ? 0.2 : 0) +
    (state.dischargeAt !== null ? 0.2 : 0);
  const net = Math.min(1, Math.max(0, deterioration + trapHarm - recovery * 0.9));

  const heartRate = Math.round(112 + 34 * net - 24 * recovery);
  const systolicBp = Math.round(98 - 30 * net + 22 * recovery);
  const diastolicBp = Math.max(36, systolicBp - 38);
  const respiratoryRate = Math.round(22 + 8 * net - 5 * recovery);
  const spo2 = Math.round(96 - 5 * net + 3 * recovery);
  const temperatureC = Math.round((36.5 - 0.4 * net) * 10) / 10;

  const picture: Bilingual =
    net >= 0.55
      ? {
          en: 'Pale, clammy and faint, ongoing haematemesis, pulse racing and pressure falling — shock deepening (simulated)',
          ar: 'شاحب ورطب ويكاد يغمى عليه، قيء دم مستمر، نبض متسارع وضغط ينخفض — الصدمة تتعمق (محاكاة)',
        }
      : recovery >= 0.5
        ? {
            en: 'Colour returning, pulse settling and pressure rising, no fresh haematemesis — keep monitoring for rebleeding (simulated)',
            ar: 'اللون يعود، النبض يهدأ والضغط يرتفع، لا قيء دم جديد — واصل مراقبة عودة النزيف (محاكاة)',
          }
        : {
            en: 'Pale and clammy, dizzy, haematemesis and melaena, fast pulse (simulated)',
            ar: 'شاحب ورطب، دوخة، قيء دم وميلينا، نبض سريع (محاكاة)',
          };

  return {
    heartRate,
    respiratoryRate,
    systolicBp,
    diastolicBp,
    spo2: Math.min(100, spo2),
    temperatureC,
    picture,
  };
}

/** Core pathway complete (assess + access + escalate + fluids/blood + NPO + reassess). */
export function giBleedCoreComplete(state: GiBleedState): boolean {
  return (
    state.assessedAt !== null &&
    state.accessAt !== null &&
    state.escalatedAt !== null &&
    state.fluidsBloodAt !== null &&
    state.npoAt !== null &&
    state.reassessedAt !== null
  );
}

function maybeStabilise(state: GiBleedState): void {
  if (state.phase === 'active' && state.dischargeAt === null && giBleedCoreComplete(state)) {
    state.phase = 'stabilising';
    state.stabilisingPhaseAt = state.t;
    say(
      state,
      'good',
      'Core pathway complete — simulated circulation is recovering under monitoring. Finish medicines review, endoscopy preparation and handover, then debrief.',
      'اكتمل المسار الأساسي — دورة المحاكاة الدموية تتعافى تحت المراقبة. أكمل مراجعة الأدوية وتجهيز المنظار والتسليم، ثم التقييم.',
    );
  }
}

export function applyGiBleedAction(state: GiBleedState, action: GiBleedActionId): GiBleedState {
  if (state.phase === 'ended') return state;
  const next = clone(state);
  switch (action) {
    case 'assessCallHelp': {
      if (next.assessedAt === null) {
        next.assessedAt = next.t;
        say(
          next,
          'good',
          'ABCDE done and help is coming. Circulation is the priority — large-bore access and bloods now.',
          'تم ABCDE والمساعدة قادمة. الدورة الدموية الأولوية — منفذ واسع وعينات دم الآن.',
        );
      } else {
        say(
          next,
          'info',
          'Already assessed — keep the pathway moving: access, escalation, prescribed fluids/blood.',
          'قُيّم أصلاً — واصل المسار: المنفذ والتصعيد والسوائل/الدم الموصوف.',
        );
      }
      break;
    }
    case 'largeBoreAccessBloods': {
      if (next.accessAt === null) {
        next.accessAt = next.t;
        say(
          next,
          'good',
          'Two large-bore cannulae in and bloods sent including group-and-crossmatch. Escalate early — resuscitation buys time, the endoscopy pathway treats the source.',
          'كانيولتان واسعتان وعينات أُرسلت تشمل الفصيلة والتوافق. صعّد مبكراً — الإنعاش يكسب وقتاً ومسار المنظار يعالج المصدر.',
        );
      } else {
        say(
          next,
          'info',
          'Access already secured — check patency and keep bloods/results moving.',
          'المنفذ مؤمّن أصلاً — تحقق من السلك وواصل متابعة العينات والنتائج.',
        );
      }
      break;
    }
    case 'escalate': {
      if (next.escalatedAt === null) {
        next.escalatedAt = next.t;
        say(
          next,
          next.accessAt === null ? 'warn' : 'good',
          next.accessAt === null
            ? 'Escalated — but secure large-bore access and bloods too, so resuscitation can actually run.'
            : 'Senior and endoscopy pathway aware via SBAR. Continue prescribed resuscitation, NPO and reassessment.',
          next.accessAt === null
            ? 'صُعّد — لكن أمّن منفذاً واسعاً وعينات أيضاً، ليجري الإنعاش فعلاً.'
            : 'الأقدم ومسار المنظار على علم عبر SBAR. واصل الإنعاش الموصوف والصيام وإعادة التقييم.',
        );
      } else {
        say(
          next,
          'info',
          'Already escalated — keep them updated with reassessment findings.',
          'صُعّد أصلاً — واصل إطلاعهم على نتائج إعادة التقييم.',
        );
      }
      break;
    }
    case 'fluidsBloodPrescribed': {
      if (next.fluidsBloodAt === null) {
        next.fluidsBloodAt = next.t;
        say(
          next,
          next.accessAt === null ? 'warn' : 'good',
          next.accessAt === null
            ? 'Prescribed fluids/blood prepared — but they need working large-bore access first.'
            : 'Prescribed fluids/blood running with transfusion checks done — simulated circulation is supported. Keep nil by mouth and reassess.',
          next.accessAt === null
            ? 'السوائل/الدم الموصوف جاهز — لكنه يحتاج منفذاً واسعاً يعمل أولاً.'
            : 'السوائل/الدم الموصوف يعمل مع فحوصات نقل الدم — دورة المحاكاة مدعومة. أبقِه صائماً وأعد التقييم.',
        );
      } else {
        say(
          next,
          'info',
          'Further fluids/blood are prescriber decisions guided by reassessment — keep monitoring and charting.',
          'المزيد من السوائل/الدم قرارات واصف توجهها إعادة التقييم — واصل المراقبة والتسجيل.',
        );
      }
      break;
    }
    case 'npoAirwayWatch': {
      if (next.npoAt === null) {
        next.npoAt = next.t;
        say(
          next,
          'good',
          'Nil by mouth with airway watch and suction ready — airway protected and stomach kept clear for endoscopy.',
          'صيام تام مع مراقبة مجرى الهواء وشفط جاهز — مجرى الهواء محمي والمعدة خالية للمنظار.',
        );
      } else {
        say(
          next,
          'info',
          'Already nil by mouth — keep the airway watch going while vomiting risk remains.',
          'صائم أصلاً — واصل مراقبة مجرى الهواء ما دام خطر القيء قائماً.',
        );
      }
      break;
    }
    case 'oxygenMonitor': {
      if (next.monitoredAt === null) {
        next.monitoredAt = next.t;
        say(
          next,
          'good',
          'Oxygen to the prescribed target with monitoring and urine-output charting — trends now show whether perfusion recovers.',
          'أكسجين للهدف الموصوف مع مراقبة وتسجيل إخراج البول — الاتجاهات تظهر الآن ما إذا كان الإرواء يتعافى.',
        );
      } else {
        say(
          next,
          'info',
          'Already monitoring — document the trend, not just single values.',
          'المراقبة جارية أصلاً — وثّق الاتجاه، لا القيم المفردة فقط.',
        );
      }
      break;
    }
    case 'medsReviewPrescribed': {
      if (next.medsReviewAt === null) {
        next.medsReviewAt = next.t;
        say(
          next,
          'good',
          'NSAID / anticoagulant / antiplatelet use flagged to the prescriber; prescribed medicines given exactly as prescribed.',
          'نُبّه الواصف لاستخدام مضادات الالتهاب / مضادات التجلط / مضادات الصفائح؛ والأدوية الموصوفة أُعطيت كما وُصفت بالضبط.',
        );
      } else {
        say(
          next,
          'info',
          'Medicines already flagged — document the prescriber decision.',
          'الأدوية نُبّه لها أصلاً — وثّق قرار الواصف.',
        );
      }
      break;
    }
    case 'reassessBleeding': {
      next.reassessCount += 1;
      if (next.reassessedAt === null) next.reassessedAt = next.t;
      say(
        next,
        next.fluidsBloodAt === null ? 'warn' : 'good',
        next.fluidsBloodAt === null
          ? 'Reassessed: still shocked. Access, escalation and prescribed fluids/blood are still needed.'
          : 'Reassessed: pulse, pressure, urine output and any fresh haematemesis are the response measures. Prepare for endoscopy.',
        next.fluidsBloodAt === null
          ? 'أُعيد التقييم: ما زال في صدمة. المنفذ والتصعيد والسوائل/الدم الموصوف ما زالت لازمة.'
          : 'أُعيد التقييم: النبض والضغط وإخراج البول وأي قيء دم جديد مقاييس الاستجابة. جهّز للمنظار.',
      );
      break;
    }
    case 'prepareEndoscopy': {
      if (next.preparedAt === null) {
        next.preparedAt = next.t;
        say(
          next,
          next.npoAt === null ? 'warn' : 'good',
          next.npoAt === null
            ? 'Preparing for endoscopy — but confirm nil by mouth first, or the view and airway are at risk.'
            : 'Endoscopy preparation done: consent checked, NPO confirmed, access patent, monitored transfer ready.',
          next.npoAt === null
            ? 'التجهيز للمنظار جارٍ — لكن أكّد الصيام أولاً، وإلا فالرؤية ومجرى الهواء في خطر.'
            : 'اكتمل تجهيز المنظار: فُحصت الموافقة، وأُكّد الصيام، والمنفذ سالك، والنقل المراقب جاهز.',
        );
      } else {
        say(
          next,
          'info',
          'Already prepared — recheck access and monitoring before transfer.',
          'مجهّز أصلاً — أعد فحص المنفذ والمراقبة قبل النقل.',
        );
      }
      break;
    }
    case 'handover': {
      if (next.handoverAt === null) {
        next.handoverAt = next.t;
        say(
          next,
          'good',
          'Structured handover given: estimated loss, vitals trend, access, bloods, fluids/blood given, endoscopy plan.',
          'أُعطي تسليم منظم: الفقد التقديري واتجاه العلامات والمنفذ والعينات والسوائل/الدم المعطى وخطة المنظار.',
        );
      } else {
        say(next, 'info', 'Handover already given.', 'أُعطي التسليم أصلاً.');
      }
      break;
    }
    case 'giveOralIntake': {
      if (next.oralIntakeAt === null) {
        next.safetyIssues += 1;
        next.oralIntakeAt = next.t;
      }
      say(
        next,
        'bad',
        'Unsafe: food, drink and oral medicines raise aspiration risk and obscure the endoscopy view. Keep nil by mouth.',
        'غير آمن: الطعام والشراب والأدوية الفموية ترفع خطر الشفط وتحجب رؤية المنظار. أبقِه صائماً.',
      );
      break;
    }
    case 'giveNsaid': {
      if (next.nsaidAt === null) {
        next.safetyIssues += 1;
        next.nsaidAt = next.t;
      }
      say(
        next,
        'bad',
        'Unsafe: NSAIDs injure the stomach lining and impair platelets — they can worsen the bleed. Flag pain to the prescriber instead.',
        'غير آمن: مضادات الالتهاب تؤذي بطانة المعدة وتضعف الصفائح — قد تزيد النزيف سوءاً. نبّه الواصف للألم بدلاً من ذلك.',
      );
      break;
    }
    case 'dischargeHome': {
      if (next.dischargeAt === null) {
        next.safetyIssues += 1;
        next.dischargeAt = next.t;
      }
      say(
        next,
        'bad',
        'Unsafe: vomiting stopping does not mean bleeding stopped — rebleeding can be sudden. Monitor, resuscitate and follow the endoscopy pathway.',
        'غير آمن: توقف القيء لا يعني توقف النزيف — عودة النزيف قد تكون مفاجئة. راقب وأنعش واتبع مسار المنظار.',
      );
      break;
    }
  }
  maybeStabilise(next);
  return next;
}

export function tickGiBleed(state: GiBleedState, deltaSeconds: number): GiBleedState {
  if (state.phase === 'ended' || deltaSeconds <= 0) return state;
  const next = clone(state);
  next.t = Math.min(GI_BLEED_MAX_SECONDS, state.t + deltaSeconds);
  if (!next.warnedAt5Min && next.t >= 300 && next.accessAt === null) {
    next.warnedAt5Min = true;
    say(
      next,
      'warn',
      'Five simulation-minutes without large-bore access — simulated pressure is falling. Access and bloods now.',
      'خمس دقائق محاكاة دون منفذ واسع — ضغط المحاكاة ينخفض. المنفذ والعينات الآن.',
    );
  }
  if (!next.warnedAt30Min && next.t >= 1800 && next.escalatedAt === null) {
    next.warnedAt30Min = true;
    say(
      next,
      'warn',
      'Thirty simulation-minutes: without escalation to the endoscopy pathway, the bleeding source stays untreated.',
      'ثلاثون دقيقة محاكاة: دون تصعيد لمسار المنظار، يبقى مصدر النزيف دون علاج.',
    );
  }
  if (next.t >= GI_BLEED_MAX_SECONDS) {
    next.phase = 'ended';
    next.endedAt = next.t;
    say(next, 'info', 'Scenario time complete — debrief.', 'اكتمل وقت السيناريو — التقييم.');
  }
  return next;
}

export function endGiBleedScenario(state: GiBleedState): GiBleedState {
  if (state.phase === 'ended') return state;
  const next = clone(state);
  next.phase = 'ended';
  next.endedAt = next.t;
  return next;
}

export function nextGiBleedPrompt(state: GiBleedState): Bilingual {
  if (state.phase === 'ended')
    return { en: 'Scenario ended — review the debrief.', ar: 'انتهى السيناريو — راجع التقييم.' };
  if (state.assessedAt === null)
    return {
      en: 'Recognise and call for help: ABCDE, stay with the patient.',
      ar: 'تعرّف واطلب المساعدة: ABCDE وابقَ مع المريض.',
    };
  if (state.accessAt === null)
    return {
      en: 'Two large-bore IV cannulae and bloods including group-and-crossmatch.',
      ar: 'كانيولتان وريديتان واسعتان وعينات دم تشمل الفصيلة والتوافق.',
    };
  if (state.escalatedAt === null)
    return {
      en: 'Escalate early with SBAR to senior and the endoscopy pathway.',
      ar: 'صعّد مبكراً بـSBAR للأقدم ومسار المنظار.',
    };
  if (state.fluidsBloodAt === null)
    return {
      en: 'IV fluids / blood products only as prescribed, with transfusion checks.',
      ar: 'سوائل وريدية / منتجات دم بوصفة فقط، مع فحوصات نقل الدم.',
    };
  if (state.npoAt === null)
    return {
      en: 'Nil by mouth with airway watch; suction ready if vomiting.',
      ar: 'صيام تام مع مراقبة مجرى الهواء؛ وشفط جاهز عند القيء.',
    };
  if (state.monitoredAt === null)
    return {
      en: 'Oxygen to the prescribed target, monitoring and urine-output chart.',
      ar: 'أكسجين للهدف الموصوف ومراقبة وجدول إخراج البول.',
    };
  if (state.medsReviewAt === null)
    return {
      en: 'Flag NSAID / anticoagulant / antiplatelet use to the prescriber.',
      ar: 'نبّه الواصف لاستخدام مضادات الالتهاب / مضادات التجلط / مضادات الصفائح.',
    };
  if (state.reassessedAt === null)
    return {
      en: 'Reassess vitals, ongoing bleeding and shock — is it working?',
      ar: 'أعد تقييم العلامات والنزيف المستمر والصدمة — هل يعمل؟',
    };
  if (state.preparedAt === null)
    return {
      en: 'Prepare for endoscopy: consent, NPO, patent access, monitored transfer.',
      ar: 'جهّز للمنظار: الموافقة والصيام ومنفذ سالك ونقل مراقب.',
    };
  if (state.handoverAt === null)
    return { en: 'Structured handover, then finish and debrief.', ar: 'تسليم منظم، ثم أنهِ وقيّم.' };
  return {
    en: 'Pathway complete — finish and see the debrief.',
    ar: 'اكتمل المسار — أنهِ وشاهد التقييم.',
  };
}

function timed(at: number | null, fullBy: number, zeroBy: number, max: number): number {
  if (at === null) return 0;
  if (at <= fullBy) return max;
  if (at >= zeroBy) return Math.round(max * 0.3);
  const frac = 1 - (at - fullBy) / (zeroBy - fullBy);
  return Math.round(max * (0.3 + 0.7 * frac));
}

function atText(at: number | null): Bilingual {
  if (at === null) return { en: 'not done', ar: 'لم يُفعل' };
  const mm = Math.floor(at / 60);
  const ss = Math.floor(at % 60);
  const clock = `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
  return { en: `at ${clock} simulation time`, ar: `عند ${clock} من وقت المحاكاة` };
}

export interface GiBleedScoreReport {
  total: number;
  maxTotal: number;
  decisions: DecisionScore[];
  outcome: 'gi-bleed-stabilising' | 'gi-bleed-not-stabilised';
}

export function scoreGiBleedScenario(state: GiBleedState): GiBleedScoreReport {
  const decisions: DecisionScore[] = [
    {
      id: 'assess-call-help',
      label: { en: 'Recognise + ABCDE + call for help', ar: 'التعرف + ABCDE + طلب المساعدة' },
      points: timed(state.assessedAt, 120, GI_BLEED_RECOGNITION_WINDOW_SECONDS, 10),
      maxPoints: 10,
      detail: atText(state.assessedAt),
    },
    {
      id: 'access-bloods',
      label: {
        en: 'Two large-bore cannulae + bloods incl. group-and-crossmatch',
        ar: 'كانيولتان واسعتان + عينات تشمل الفصيلة والتوافق',
      },
      points: timed(state.accessAt, 300, GI_BLEED_RECOGNITION_WINDOW_SECONDS, 15),
      maxPoints: 15,
      detail: atText(state.accessAt),
    },
    {
      id: 'escalate',
      label: {
        en: 'Early SBAR escalation to senior / endoscopy pathway',
        ar: 'تصعيد SBAR مبكر للأقدم / مسار المنظار',
      },
      points: timed(
        state.escalatedAt,
        GI_BLEED_RECOGNITION_WINDOW_SECONDS,
        GI_BLEED_PATHWAY_WINDOW_SECONDS,
        10,
      ),
      maxPoints: 10,
      detail: atText(state.escalatedAt),
    },
    {
      id: 'fluids-blood',
      label: {
        en: 'Fluids / blood only as prescribed, transfusion checks',
        ar: 'سوائل / دم بوصفة فقط مع فحوصات نقل الدم',
      },
      points: timed(
        state.fluidsBloodAt,
        GI_BLEED_RECOGNITION_WINDOW_SECONDS,
        GI_BLEED_PATHWAY_WINDOW_SECONDS,
        20,
      ),
      maxPoints: 20,
      detail: atText(state.fluidsBloodAt),
    },
    {
      id: 'npo-airway',
      label: { en: 'Nil by mouth + airway watch', ar: 'صيام تام + مراقبة مجرى الهواء' },
      points: timed(
        state.npoAt,
        GI_BLEED_RECOGNITION_WINDOW_SECONDS,
        GI_BLEED_PATHWAY_WINDOW_SECONDS,
        10,
      ),
      maxPoints: 10,
      detail: atText(state.npoAt),
    },
    {
      id: 'oxygen-monitor',
      label: {
        en: 'Oxygen to prescribed target + monitoring / urine chart',
        ar: 'أكسجين للهدف الموصوف + مراقبة / جدول بول',
      },
      points: timed(state.monitoredAt, GI_BLEED_PATHWAY_WINDOW_SECONDS, 2700, 5),
      maxPoints: 5,
      detail: atText(state.monitoredAt),
    },
    {
      id: 'meds-review',
      label: {
        en: 'Flag NSAID / anticoagulant / antiplatelet; prescribed medicines as prescribed',
        ar: 'التنبيه لمضادات الالتهاب / التجلط / الصفائح؛ والأدوية الموصوفة كما وُصفت',
      },
      points: state.medsReviewAt === null ? 0 : 5,
      maxPoints: 5,
      detail: atText(state.medsReviewAt),
    },
    {
      id: 'reassess',
      label: {
        en: 'Reassess vitals, ongoing bleeding, shock',
        ar: 'إعادة تقييم العلامات والنزيف المستمر والصدمة',
      },
      points: timed(state.reassessedAt, GI_BLEED_PATHWAY_WINDOW_SECONDS, 2700, 10),
      maxPoints: 10,
      detail: {
        en:
          state.reassessedAt === null
            ? 'not reassessed'
            : `${state.reassessCount} reassessment(s), first ${atText(state.reassessedAt).en}`,
        ar:
          state.reassessedAt === null
            ? 'لم تُعد إعادة التقييم'
            : `${state.reassessCount} إعادة تقييم`,
      },
    },
    {
      id: 'prepare-endoscopy',
      label: {
        en: 'Endoscopy preparation (consent, NPO, access, monitored transfer)',
        ar: 'تجهيز المنظار (الموافقة والصيام والمنفذ والنقل المراقب)',
      },
      points: state.preparedAt === null ? 0 : 5,
      maxPoints: 5,
      detail: atText(state.preparedAt),
    },
    {
      id: 'handover',
      label: { en: 'Structured handover', ar: 'تسليم منظم' },
      points: state.handoverAt === null ? 0 : 5,
      maxPoints: 5,
      detail: atText(state.handoverAt),
    },
    {
      id: 'safety',
      label: {
        en: 'Avoid unsafe actions (oral intake / NSAID / discharge home)',
        ar: 'تجنب التصرفات غير الآمنة (أكل وشرب / مضاد التهاب / خروج للبيت)',
      },
      points: Math.max(0, 5 - state.safetyIssues * 2),
      maxPoints: 5,
      detail: {
        en:
          state.safetyIssues === 0
            ? 'No unsafe action taken'
            : `${state.safetyIssues} unsafe action(s) taken`,
        ar:
          state.safetyIssues === 0
            ? 'لم يُتخذ أي تصرف غير آمن'
            : `اتُّخذ ${state.safetyIssues} تصرف غير آمن`,
      },
    },
  ];

  return {
    total: decisions.reduce((sum, d) => sum + d.points, 0),
    maxTotal: decisions.reduce((sum, d) => sum + d.maxPoints, 0),
    decisions,
    outcome: state.stabilisingPhaseAt !== null ? 'gi-bleed-stabilising' : 'gi-bleed-not-stabilised',
  };
}
