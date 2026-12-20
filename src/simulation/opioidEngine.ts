/**
 * NurseVerse V3 — Opioid overdose scenario engine (ninth playable
 * scenario, Phase 20).
 *
 * Deterministic, pure state machine in the same style as the
 * hypoglycaemia engine: same actions at the same simulation times
 * always produce the same vitals, feedback and score. Vitals are a
 * teaching model derived from elapsed time and action timestamps —
 * not a physiological prediction. Times are simulation-seconds; the
 * screen runs the clock at 10x real time and says so.
 *
 * No naloxone dose, route or repeat interval is modelled — ABCDE +
 * call for help, airway, ventilation with oxygen, naloxone per local
 * protocol titrated to adequate breathing, reassessment, escalation,
 * continued observation for recurrence, cause review/referral and
 * handover are the lesson. Study simulation, not a protocol.
 */
import type { Bilingual } from './scenario';
import type { OpioidActionId } from './opioidScenario';
import type { DecisionScore, Feedback, FeedbackKind } from './engine';

export type OpioidPhase = 'active' | 'stabilising' | 'ended';

export interface OpioidVitals {
  heartRate: number;
  respiratoryRate: number;
  systolicBp: number;
  diastolicBp: number;
  spo2: number;
  temperatureC: number;
  picture: Bilingual;
}

export interface OpioidState {
  phase: OpioidPhase;
  t: number;
  assessedAt: number | null;
  airwayAt: number | null;
  ventilatedAt: number | null;
  naloxoneAt: number | null;
  reassessedAt: number | null;
  reassessCount: number;
  escalatedAt: number | null;
  observedAt: number | null;
  causeAt: number | null;
  handoverAt: number | null;
  safetyIssues: number;
  sedativeAt: number | null;
  leftAloneAt: number | null;
  dischargeAt: number | null;
  stabilisingPhaseAt: number | null;
  endedAt: number | null;
  warnedAt5Min: boolean;
  warnedAt30Min: boolean;
  feedback: Feedback[];
}

/** 60 simulation-minutes, then debrief. */
export const OPIOID_MAX_SECONDS = 3600;
/** Teaching window: airway + ventilation + naloxone under way. */
export const OPIOID_RECOGNITION_WINDOW_SECONDS = 600;
/** Teaching window: reassessed + escalated + observation by here. */
export const OPIOID_PATHWAY_WINDOW_SECONDS = 1800;

export function createOpioidScenario(): OpioidState {
  return {
    phase: 'active',
    t: 0,
    assessedAt: null,
    airwayAt: null,
    ventilatedAt: null,
    naloxoneAt: null,
    reassessedAt: null,
    reassessCount: 0,
    escalatedAt: null,
    observedAt: null,
    causeAt: null,
    handoverAt: null,
    safetyIssues: 0,
    sedativeAt: null,
    leftAloneAt: null,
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
          en: 'Post-operative patient on opioid analgesia, drowsy and hard to rouse, breathing slowly and shallowly, pinpoint pupils — opioid toxicity until proven otherwise. Call for help, open the airway and ventilate; the clock is running.',
          ar: 'مريض بعد عملية على مسكن أفيوني، نعسان يصعب إيقاظه، يتنفس ببطء وسطحية وحدقاته دبوسية — سمية أفيون حتى يثبت العكس. اطلب المساعدة وافتح مجرى الهواء وهوِّ؛ الساعة تعمل.',
        },
      },
    ],
  };
}

function say(state: OpioidState, kind: FeedbackKind, en: string, ar: string): void {
  state.feedback = [...state.feedback, { t: state.t, kind, text: { en, ar } }];
}

const clone = (state: OpioidState): OpioidState => ({
  ...state,
  feedback: [...state.feedback],
});

const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

/**
 * Simulated vitals as a pure function of time + action timestamps.
 * Untreated opioid toxicity deteriorates (falling respiratory rate
 * and SpO2, deepening drowsiness); ventilation supports oxygenation
 * immediately and protocol naloxone restores respiratory drive,
 * steadier under continued observation. Unsafe traps worsen it.
 */
export function opioidVitals(state: OpioidState): OpioidVitals {
  const t = state.t;
  const supportAt =
    state.ventilatedAt !== null && state.naloxoneAt !== null
      ? Math.max(state.ventilatedAt, state.naloxoneAt)
      : (state.ventilatedAt ?? state.naloxoneAt);
  const deterioration = clamp01(Math.min(t, supportAt ?? t) / 1800);
  const recovery =
    supportAt !== null && state.dischargeAt === null
      ? clamp01((t - supportAt) / 600) *
        (state.ventilatedAt !== null && state.naloxoneAt !== null ? 1 : 0.6)
      : 0;
  const trapHarm =
    (state.sedativeAt !== null ? 0.35 : 0) +
    (state.leftAloneAt !== null ? 0.2 : 0) +
    (state.dischargeAt !== null ? 0.2 : 0);
  const net = Math.min(1, Math.max(0, deterioration + trapHarm - recovery * 0.9));

  const respiratoryRate = Math.max(2, Math.round(6 - 4 * net + 8 * recovery));
  const spo2 = Math.round(88 - 10 * net + 10 * recovery);
  const heartRate = Math.round(62 - 14 * net + 16 * recovery);
  const systolicBp = Math.round(104 - 16 * net + 14 * recovery);
  const diastolicBp = Math.max(40, systolicBp - 42);
  const temperatureC = Math.round((36.4 - 0.3 * net) * 10) / 10;

  const picture: Bilingual =
    net >= 0.55
      ? {
          en: 'Barely rousable, very slow shallow breathing, pinpoint pupils — airway and breathing at immediate risk (simulated)',
          ar: 'بالكاد يُوقظ، تنفس بطيء سطحي جداً، حدقات دبوسية — مجرى الهواء والتنفس في خطر فوري (محاكاة)',
        }
      : recovery >= 0.5
        ? {
            en: 'Breathing deeper and faster, rousing and answering — keep observing for recurrence (simulated)',
            ar: 'التنفس أعمق وأسرع، يستيقظ ويجيب — واصل المراقبة للتكرار (محاكاة)',
          }
        : {
            en: 'Drowsy, hard to rouse, slow shallow breathing, pinpoint pupils (simulated)',
            ar: 'نعسان يصعب إيقاظه، تنفس بطيء سطحي، حدقات دبوسية (محاكاة)',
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

/** Core pathway complete (assess + airway + ventilate + naloxone + reassess + observe). */
export function opioidCoreComplete(state: OpioidState): boolean {
  return (
    state.assessedAt !== null &&
    state.airwayAt !== null &&
    state.ventilatedAt !== null &&
    state.naloxoneAt !== null &&
    state.reassessedAt !== null &&
    state.observedAt !== null
  );
}

function maybeStabilise(state: OpioidState): void {
  if (state.phase === 'active' && state.dischargeAt === null && opioidCoreComplete(state)) {
    state.phase = 'stabilising';
    state.stabilisingPhaseAt = state.t;
    say(
      state,
      'good',
      'Core pathway complete — simulated breathing is recovering under observation. Finish cause review, referral and handover, then debrief.',
      'اكتمل المسار الأساسي — تنفس المحاكاة يتعافى تحت المراقبة. أكمل مراجعة السبب والإحالة والتسليم، ثم التقييم.',
    );
  }
}

export function applyOpioidAction(state: OpioidState, action: OpioidActionId): OpioidState {
  if (state.phase === 'ended') return state;
  const next = clone(state);
  switch (action) {
    case 'assessCallHelp': {
      if (next.assessedAt === null) {
        next.assessedAt = next.t;
        say(
          next,
          'good',
          'ABCDE done and help is coming. Airway and breathing are the priority — open the airway now.',
          'تم ABCDE والمساعدة قادمة. مجرى الهواء والتنفس الأولوية — افتح مجرى الهواء الآن.',
        );
      } else {
        say(
          next,
          'info',
          'Already assessed — keep the pathway moving: airway, ventilation, naloxone per protocol.',
          'قُيّم أصلاً — واصل المسار: مجرى الهواء، التهوية، النالوكسون حسب البروتوكول.',
        );
      }
      break;
    }
    case 'airwayPositionSuction': {
      if (next.airwayAt === null) {
        next.airwayAt = next.t;
        say(
          next,
          'good',
          'Airway opened and cleared. Now ventilate with bag-valve mask and oxygen — oxygenation cannot wait for naloxone.',
          'فُتح مجرى الهواء ونُظّف. الآن هوِّ بقناع وكيس وأكسجين — الأكسجة لا تنتظر النالوكسون.',
        );
      } else {
        say(
          next,
          'info',
          'Airway already managed — keep ventilating and reassessing.',
          'مجرى الهواء مُدار أصلاً — واصل التهوية وإعادة التقييم.',
        );
      }
      break;
    }
    case 'ventilateOxygen': {
      if (next.ventilatedAt === null) {
        next.ventilatedAt = next.t;
        say(
          next,
          next.airwayAt === null ? 'warn' : 'good',
          next.airwayAt === null
            ? 'Ventilating — but open/position the airway first so air actually moves.'
            : 'Ventilation with oxygen under way — simulated SpO2 is supported. Naloxone per protocol next, titrated to breathing.',
          next.airwayAt === null
            ? 'تهوية جارية — لكن افتح/ضع مجرى الهواء أولاً ليتحرك الهواء فعلاً.'
            : 'التهوية بالأكسجين جارية — تشبع المحاكاة مدعوم. النالوكسون حسب البروتوكول تالياً، معايراً للتنفس.',
        );
      } else {
        say(
          next,
          'info',
          'Already ventilating — reassess breathing and consciousness.',
          'التهوية جارية أصلاً — أعد تقييم التنفس والوعي.',
        );
      }
      break;
    }
    case 'naloxoneProtocol': {
      if (next.naloxoneAt === null) {
        next.naloxoneAt = next.t;
        say(
          next,
          next.ventilatedAt === null ? 'warn' : 'good',
          next.ventilatedAt === null
            ? 'Naloxone given per protocol — but ventilate too: it takes time to act and the brain needs oxygen now.'
            : 'Naloxone given per protocol, titrated to adequate breathing. Reassess — and plan observation, because it can wear off first.',
          next.ventilatedAt === null
            ? 'أُعطي النالوكسون حسب البروتوكول — لكن هوِّ أيضاً: يحتاج وقتاً للمفعول والدماغ يحتاج الأكسجين الآن.'
            : 'أُعطي النالوكسون حسب البروتوكول، معايراً لتنفس كافٍ. أعد التقييم — وخطط للمراقبة، لأنه قد يزول أولاً.',
        );
      } else {
        say(
          next,
          'info',
          'Repeat naloxone is a protocol/prescriber decision guided by reassessment — keep ventilating and observing.',
          'تكرار النالوكسون قرار بروتوكول/واصف توجهه إعادة التقييم — واصل التهوية والمراقبة.',
        );
      }
      break;
    }
    case 'reassessBreathing': {
      next.reassessCount += 1;
      if (next.reassessedAt === null) next.reassessedAt = next.t;
      say(
        next,
        next.naloxoneAt === null ? 'warn' : 'good',
        next.naloxoneAt === null
          ? 'Reassessed: still slow and shallow. Ventilation plus protocol naloxone are still needed.'
          : 'Reassessed: breathing and consciousness are the response measures. Escalate and observe for recurrence.',
        next.naloxoneAt === null
          ? 'أُعيد التقييم: ما زال بطيئاً وسطحياً. التهوية ونالوكسون البروتوكول ما زالا لازمين.'
          : 'أُعيد التقييم: التنفس والوعي مقياسا الاستجابة. صعّد وراقب للتكرار.',
      );
      break;
    }
    case 'escalate': {
      if (next.escalatedAt === null) {
        next.escalatedAt = next.t;
        say(
          next,
          'good',
          'Senior/prescriber aware via SBAR. Continue ventilation, reassessment and observation.',
          'الأقدم/الواصف على علم عبر SBAR. واصل التهوية وإعادة التقييم والمراقبة.',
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
    case 'observeMonitor': {
      if (next.observedAt === null) {
        next.observedAt = next.t;
        say(
          next,
          next.naloxoneAt === null ? 'warn' : 'good',
          next.naloxoneAt === null
            ? 'Observation started — but observation alone does not reverse toxicity: ventilate and give protocol naloxone.'
            : 'Continued observation and monitoring in place — this is what catches recurrence when naloxone wears off.',
          next.naloxoneAt === null
            ? 'بدأت المراقبة — لكن المراقبة وحدها لا تعاكس السمية: هوِّ وأعطِ نالوكسون البروتوكول.'
            : 'مراقبة ورصد مستمران — هذا ما يلتقط التكرار عند زوال النالوكسون.',
        );
      } else {
        say(
          next,
          'info',
          'Already observing — document the trend in breathing and consciousness.',
          'المراقبة جارية أصلاً — وثّق اتجاه التنفس والوعي.',
        );
      }
      break;
    }
    case 'causeReferral': {
      if (next.causeAt === null) {
        next.causeAt = next.t;
        say(
          next,
          'good',
          'Cause review started (dose, other sedatives, kidney function) with harm-reduction education and referral offered.',
          'بدأت مراجعة السبب (الجرعة والمهدئات الأخرى ووظائف الكلى) مع تعليم تقليل الضرر وعرض الإحالة.',
        );
      } else {
        say(
          next,
          'info',
          'Cause review already started — document what was found and offered.',
          'مراجعة السبب بدأت أصلاً — وثّق ما وُجد وعُرض.',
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
          'Structured handover given: findings, ventilation, naloxone response, observation plan.',
          'أُعطي تسليم منظم: النتائج والتهوية واستجابة النالوكسون وخطة المراقبة.',
        );
      } else {
        say(next, 'info', 'Handover already given.', 'أُعطي التسليم أصلاً.');
      }
      break;
    }
    case 'giveSedative': {
      if (next.sedativeAt === null) {
        next.safetyIssues += 1;
        next.sedativeAt = next.t;
      }
      say(
        next,
        'bad',
        'Unsafe: a sedative further depresses respiratory drive. Support breathing instead — airway, ventilation, protocol naloxone.',
        'غير آمن: المهدئ يثبط الدافع التنفسي أكثر. ادعم التنفس بدلاً من ذلك — مجرى الهواء والتهوية ونالوكسون البروتوكول.',
      );
      break;
    }
    case 'leaveToSleep': {
      if (next.leftAloneAt === null) {
        next.safetyIssues += 1;
        next.leftAloneAt = next.t;
      }
      say(
        next,
        'bad',
        'Unsafe: left alone, nobody notices if breathing stops. Stay, ventilate and observe.',
        'غير آمن: وحده، لا أحد يلاحظ إن توقف التنفس. ابقَ وهوِّ وراقب.',
      );
      break;
    }
    case 'dischargeImmediately': {
      if (next.dischargeAt === null) {
        next.safetyIssues += 1;
        next.dischargeAt = next.t;
      }
      say(
        next,
        'bad',
        'Unsafe: naloxone can wear off before the opioid, so breathing can slow again after discharge. Observe first.',
        'غير آمن: قد يزول النالوكسون قبل الأفيون، فيبطؤ التنفس مجدداً بعد الخروج. راقب أولاً.',
      );
      break;
    }
  }
  maybeStabilise(next);
  return next;
}

export function tickOpioid(state: OpioidState, deltaSeconds: number): OpioidState {
  if (state.phase === 'ended' || deltaSeconds <= 0) return state;
  const next = clone(state);
  next.t = Math.min(OPIOID_MAX_SECONDS, state.t + deltaSeconds);
  if (!next.warnedAt5Min && next.t >= 300 && next.ventilatedAt === null) {
    next.warnedAt5Min = true;
    say(
      next,
      'warn',
      'Five simulation-minutes without ventilation — simulated SpO2 is falling. Airway and bag-valve ventilation now.',
      'خمس دقائق محاكاة دون تهوية — تشبع المحاكاة ينخفض. مجرى الهواء وتهوية القناع والكيس الآن.',
    );
  }
  if (!next.warnedAt30Min && next.t >= 1800 && next.observedAt === null) {
    next.warnedAt30Min = true;
    say(
      next,
      'warn',
      'Thirty simulation-minutes: without continued observation, recurrence as naloxone wears off would be missed.',
      'ثلاثون دقيقة محاكاة: دون مراقبة مستمرة، سيُفوّت التكرار عند زوال النالوكسون.',
    );
  }
  if (next.t >= OPIOID_MAX_SECONDS) {
    next.phase = 'ended';
    next.endedAt = next.t;
    say(next, 'info', 'Scenario time complete — debrief.', 'اكتمل وقت السيناريو — التقييم.');
  }
  return next;
}

export function endOpioidScenario(state: OpioidState): OpioidState {
  if (state.phase === 'ended') return state;
  const next = clone(state);
  next.phase = 'ended';
  next.endedAt = next.t;
  return next;
}

export function nextOpioidPrompt(state: OpioidState): Bilingual {
  if (state.phase === 'ended')
    return { en: 'Scenario ended — review the debrief.', ar: 'انتهى السيناريو — راجع التقييم.' };
  if (state.assessedAt === null)
    return {
      en: 'Recognise and call for help: ABCDE, stay with the patient.',
      ar: 'تعرّف واطلب المساعدة: ABCDE وابقَ مع المريض.',
    };
  if (state.airwayAt === null)
    return {
      en: 'Open and position the airway; suction if needed. Nothing by mouth.',
      ar: 'افتح مجرى الهواء وضعه؛ واشفط عند الحاجة. لا شيء بالفم.',
    };
  if (state.ventilatedAt === null)
    return {
      en: 'Ventilate with bag-valve mask and oxygen — oxygenation first.',
      ar: 'هوِّ بقناع وكيس وأكسجين — الأكسجة أولاً.',
    };
  if (state.naloxoneAt === null)
    return {
      en: 'Naloxone per local protocol, titrated to adequate breathing.',
      ar: 'نالوكسون حسب البروتوكول المحلي، معايراً لتنفس كافٍ.',
    };
  if (state.reassessedAt === null)
    return {
      en: 'Reassess breathing, SpO2 and consciousness — is it working?',
      ar: 'أعد تقييم التنفس والتشبع والوعي — هل يعمل؟',
    };
  if (state.escalatedAt === null)
    return {
      en: 'Escalate with SBAR: findings, ventilation, naloxone response.',
      ar: 'صعّد بـSBAR: النتائج والتهوية واستجابة النالوكسون.',
    };
  if (state.observedAt === null)
    return {
      en: 'Start continued observation — naloxone can wear off first.',
      ar: 'ابدأ المراقبة المستمرة — قد يزول النالوكسون أولاً.',
    };
  if (state.causeAt === null)
    return {
      en: 'Cause review, harm-reduction education and treatment referral.',
      ar: 'مراجعة السبب وتعليم تقليل الضرر وإحالة للعلاج.',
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

export interface OpioidScoreReport {
  total: number;
  maxTotal: number;
  decisions: DecisionScore[];
  outcome: 'opioid-stabilising' | 'opioid-not-stabilised';
}

export function scoreOpioidScenario(state: OpioidState): OpioidScoreReport {
  const decisions: DecisionScore[] = [
    {
      id: 'assess-call-help',
      label: { en: 'Recognise + ABCDE + call for help', ar: 'التعرف + ABCDE + طلب المساعدة' },
      points: timed(state.assessedAt, 120, OPIOID_RECOGNITION_WINDOW_SECONDS, 10),
      maxPoints: 10,
      detail: atText(state.assessedAt),
    },
    {
      id: 'airway',
      label: {
        en: 'Open/position airway, suction if needed',
        ar: 'فتح/وضع مجرى الهواء والشفط عند الحاجة',
      },
      points: timed(state.airwayAt, 180, OPIOID_RECOGNITION_WINDOW_SECONDS, 15),
      maxPoints: 15,
      detail: atText(state.airwayAt),
    },
    {
      id: 'ventilate',
      label: { en: 'Ventilate with bag-valve mask + oxygen', ar: 'التهوية بقناع وكيس + أكسجين' },
      points: timed(state.ventilatedAt, 300, OPIOID_RECOGNITION_WINDOW_SECONDS, 20),
      maxPoints: 20,
      detail: atText(state.ventilatedAt),
    },
    {
      id: 'naloxone',
      label: {
        en: 'Naloxone per protocol, titrated to breathing',
        ar: 'نالوكسون حسب البروتوكول معايراً للتنفس',
      },
      points: timed(
        state.naloxoneAt,
        OPIOID_RECOGNITION_WINDOW_SECONDS,
        OPIOID_PATHWAY_WINDOW_SECONDS,
        15,
      ),
      maxPoints: 15,
      detail: atText(state.naloxoneAt),
    },
    {
      id: 'reassess',
      label: {
        en: 'Reassess breathing, SpO2, consciousness',
        ar: 'إعادة تقييم التنفس والتشبع والوعي',
      },
      points: timed(state.reassessedAt, OPIOID_PATHWAY_WINDOW_SECONDS, 2700, 10),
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
      id: 'escalate',
      label: { en: 'SBAR escalation', ar: 'التصعيد بـSBAR' },
      points: timed(state.escalatedAt, OPIOID_PATHWAY_WINDOW_SECONDS, 2700, 5),
      maxPoints: 5,
      detail: atText(state.escalatedAt),
    },
    {
      id: 'observe',
      label: { en: 'Continued observation for recurrence', ar: 'المراقبة المستمرة للتكرار' },
      points: timed(state.observedAt, OPIOID_PATHWAY_WINDOW_SECONDS, 2700, 10),
      maxPoints: 10,
      detail: atText(state.observedAt),
    },
    {
      id: 'cause-referral',
      label: {
        en: 'Cause review + harm-reduction / referral',
        ar: 'مراجعة السبب + تقليل الضرر / الإحالة',
      },
      points: state.causeAt === null ? 0 : 5,
      maxPoints: 5,
      detail: atText(state.causeAt),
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
        en: 'Avoid unsafe actions (sedative / leave alone / immediate discharge)',
        ar: 'تجنب التصرفات غير الآمنة (مهدئ / ترك وحده / خروج فوري)',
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
    outcome: state.stabilisingPhaseAt !== null ? 'opioid-stabilising' : 'opioid-not-stabilised',
  };
}
