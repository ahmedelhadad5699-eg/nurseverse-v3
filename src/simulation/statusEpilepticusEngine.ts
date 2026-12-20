/**
 * NurseVerse V3 — Status epilepticus scenario engine (eleventh
 * playable scenario, Phase 24).
 *
 * Deterministic, pure state machine in the same style as the
 * upper-GI-bleed engine: same actions at the same simulation
 * times always produce the same vitals, feedback and score.
 * Vitals are a teaching model derived from elapsed time and
 * action timestamps — not a physiological prediction. Times are
 * simulation-seconds from seizure onset; the screen runs the
 * clock at 10x real time and says so.
 *
 * No drug name, dose, route or repeat interval is modelled —
 * protect and time, airway care with oxygen to the prescribed
 * target, glucose check, IV access, early SBAR escalation,
 * prescribed emergency anti-seizure medicine exactly as
 * prescribed, reassessment, recovery position with post-ictal
 * monitoring, cause review and handover are the lesson. The
 * five-minute point is taught only as the definition of status
 * epilepticus. Study simulation, not a protocol.
 */
import type { Bilingual } from './scenario';
import type { StatusEpilepticusActionId } from './statusEpilepticusScenario';
import type { DecisionScore, Feedback, FeedbackKind } from './engine';

export type StatusEpilepticusPhase = 'active' | 'stabilising' | 'ended';

export interface StatusEpilepticusVitals {
  heartRate: number;
  respiratoryRate: number;
  systolicBp: number;
  diastolicBp: number;
  spo2: number;
  temperatureC: number;
  convulsing: boolean;
  picture: Bilingual;
}

export interface StatusEpilepticusState {
  phase: StatusEpilepticusPhase;
  t: number;
  protectedAt: number | null;
  airwayAt: number | null;
  glucoseAt: number | null;
  accessAt: number | null;
  escalatedAt: number | null;
  firstLineAt: number | null;
  reassessedAt: number | null;
  reassessCount: number;
  recoveryAt: number | null;
  causeReviewAt: number | null;
  handoverAt: number | null;
  safetyIssues: number;
  objectInMouthAt: number | null;
  restrainedAt: number | null;
  oralIntakeAt: number | null;
  stabilisingPhaseAt: number | null;
  endedAt: number | null;
  warnedAt5Min: boolean;
  warnedAt15Min: boolean;
  feedback: Feedback[];
}

/** 30 simulation-minutes, then debrief. */
export const STATUS_EPILEPTICUS_MAX_SECONDS = 1800;
/** Teaching window: protect, airway, glucose, escalation under way. */
export const STATUS_EPILEPTICUS_RECOGNITION_WINDOW_SECONDS = 300;
/** Teaching window: prescribed medicine given and reassessed by here. */
export const STATUS_EPILEPTICUS_PATHWAY_WINDOW_SECONDS = 900;

export function createStatusEpilepticusScenario(): StatusEpilepticusState {
  return {
    phase: 'active',
    t: 0,
    protectedAt: null,
    airwayAt: null,
    glucoseAt: null,
    accessAt: null,
    escalatedAt: null,
    firstLineAt: null,
    reassessedAt: null,
    reassessCount: 0,
    recoveryAt: null,
    causeReviewAt: null,
    handoverAt: null,
    safetyIssues: 0,
    objectInMouthAt: null,
    restrainedAt: null,
    oralIntakeAt: null,
    stabilisingPhaseAt: null,
    endedAt: null,
    warnedAt5Min: false,
    warnedAt15Min: false,
    feedback: [
      {
        t: 0,
        kind: 'info',
        text: {
          en: 'Generalised tonic-clonic seizure starting now — unresponsive, limbs jerking, breathing noisy. Protect from injury, cushion the head, time it and call for help; the clock is the seizure duration.',
          ar: 'نوبة توترية رمعية عامة تبدأ الآن — غير مستجيب، والأطراف تنتفض، والتنفس صاخب. احمِه من الإصابة، ضع وسادة تحت الرأس، سجّل الوقت واطلب المساعدة؛ الساعة هي مدة النوبة.',
        },
      },
    ],
  };
}

function say(state: StatusEpilepticusState, kind: FeedbackKind, en: string, ar: string): void {
  state.feedback = [...state.feedback, { t: state.t, kind, text: { en, ar } }];
}

const clone = (state: StatusEpilepticusState): StatusEpilepticusState => ({
  ...state,
  feedback: [...state.feedback],
});

const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

/**
 * Simulated vitals as a pure function of time + action timestamps.
 * Untreated convulsions deteriorate (rising pulse and pressure,
 * falling SpO2); the prescribed emergency medicine eases the
 * simulated convulsions over the following minutes, steadier with
 * airway care. Unsafe traps worsen the picture.
 */
export function statusEpilepticusVitals(state: StatusEpilepticusState): StatusEpilepticusVitals {
  const t = state.t;
  const deterioration = clamp01(Math.min(t, state.firstLineAt ?? t) / 900);
  const recovery =
    state.firstLineAt !== null
      ? clamp01((t - state.firstLineAt) / 300) * (state.airwayAt !== null ? 1 : 0.6)
      : 0;
  const trapHarm =
    (state.objectInMouthAt !== null ? 0.25 : 0) +
    (state.restrainedAt !== null ? 0.2 : 0) +
    (state.oralIntakeAt !== null ? 0.3 : 0);
  const net = Math.min(1, Math.max(0, deterioration + trapHarm - recovery * 0.9));
  const convulsing = recovery < 0.5;

  const heartRate = Math.round(118 + 28 * net - 26 * recovery);
  const systolicBp = Math.round(142 + 24 * net - 18 * recovery);
  const diastolicBp = Math.max(48, systolicBp - 52);
  const respiratoryRate = Math.round(24 + 8 * net - 7 * recovery);
  const spo2 = Math.round(93 - 8 * net + 5 * recovery + (state.airwayAt !== null ? 2 : 0));
  const temperatureC = Math.round((36.8 + 0.6 * net) * 10) / 10;

  const picture: Bilingual = !convulsing
    ? {
        en: 'Convulsions stopped in the simulation — drowsy and post-ictal, breathing settling. Recovery position, airway watch and neuro monitoring (simulated)',
        ar: 'توقفت التشنجات في المحاكاة — خامل وفي مرحلة ما بعد النوبة، والتنفس يهدأ. وضعية الإفاقة ومراقبة مجرى الهواء والأعصاب (محاكاة)',
      }
    : net >= 0.55
      ? {
          en: 'Prolonged convulsions, unresponsive, noisy breathing and falling SpO₂ — status epilepticus harming the brain minute by minute (simulated)',
          ar: 'تشنجات مطوّلة، غير مستجيب، تنفس صاخب وتشبع أكسجين ينخفض — حالة صرعية مستمرة تؤذي الدماغ دقيقة بدقيقة (محاكاة)',
        }
      : {
          en: 'Generalised tonic-clonic convulsions, unresponsive, limbs jerking, breathing noisy (simulated)',
          ar: 'تشنجات توترية رمعية عامة، غير مستجيب، والأطراف تنتفض، والتنفس صاخب (محاكاة)',
        };

  return {
    heartRate,
    respiratoryRate,
    systolicBp,
    diastolicBp,
    spo2: Math.min(100, spo2),
    temperatureC,
    convulsing,
    picture,
  };
}

/** Core pathway complete (protect + airway + glucose + escalate + prescribed medicine + reassess). */
export function statusEpilepticusCoreComplete(state: StatusEpilepticusState): boolean {
  return (
    state.protectedAt !== null &&
    state.airwayAt !== null &&
    state.glucoseAt !== null &&
    state.escalatedAt !== null &&
    state.firstLineAt !== null &&
    state.reassessedAt !== null
  );
}

function maybeStabilise(state: StatusEpilepticusState): void {
  if (state.phase === 'active' && statusEpilepticusCoreComplete(state)) {
    state.phase = 'stabilising';
    state.stabilisingPhaseAt = state.t;
    say(
      state,
      'good',
      'Core pathway complete — simulated convulsions are easing under monitoring. Finish recovery position, cause review and handover, then debrief.',
      'اكتمل المسار الأساسي — تشنجات المحاكاة تهدأ تحت المراقبة. أكمل وضعية الإفاقة ومراجعة السبب والتسليم، ثم التقييم.',
    );
  }
}

export function applyStatusEpilepticusAction(
  state: StatusEpilepticusState,
  action: StatusEpilepticusActionId,
): StatusEpilepticusState {
  if (state.phase === 'ended') return state;
  const next = clone(state);
  switch (action) {
    case 'protectTimeCallHelp': {
      if (next.protectedAt === null) {
        next.protectedAt = next.t;
        say(
          next,
          'good',
          'Protected, head cushioned, seizure timed and help coming. Guard the airway and check glucose.',
          'محمي، والرأس على وسادة، والنوبة مؤقّتة والمساعدة قادمة. احرس مجرى الهواء وافحص السكر.',
        );
      } else {
        say(
          next,
          'info',
          'Already protected and timed — keep the pathway moving: airway, glucose, escalation, prescribed medicine.',
          'محمي ومؤقّت أصلاً — واصل المسار: مجرى الهواء والسكر والتصعيد والدواء الموصوف.',
        );
      }
      break;
    }
    case 'airwayOxygen': {
      if (next.airwayAt === null) {
        next.airwayAt = next.t;
        say(
          next,
          'good',
          'Airway guarded, oxygen running to the prescribed target, suction ready and SpO₂ monitored — nothing forced into the mouth.',
          'مجرى الهواء محروس، والأكسجين يعمل للهدف الموصوف، والشفط جاهز وتشبع الأكسجين مراقب — لا شيء يُدخل بالقوة في الفم.',
        );
      } else {
        say(
          next,
          'info',
          'Airway care already under way — keep watching breathing, especially after the prescribed medicine.',
          'رعاية مجرى الهواء جارية أصلاً — واصل مراقبة التنفس، خاصة بعد الدواء الموصوف.',
        );
      }
      break;
    }
    case 'glucoseCheck': {
      if (next.glucoseAt === null) {
        next.glucoseAt = next.t;
        say(
          next,
          'good',
          'Capillary glucose checked and handed to the prescriber — a reversible cause is looked for, not assumed away.',
          'فُحص سكر الدم الشعيري وسُلّم للواصف — سبب قابل للعكس يُبحث عنه، لا يُفترض غيابه.',
        );
      } else {
        say(
          next,
          'info',
          'Glucose already checked — document the result and any repeat the prescriber directs.',
          'فُحص السكر أصلاً — وثّق النتيجة وأي إعادة يوجهها الواصف.',
        );
      }
      break;
    }
    case 'ivAccessBloods': {
      if (next.accessAt === null) {
        next.accessAt = next.t;
        say(
          next,
          'good',
          'IV access secured and bloods sent as directed — the prescribed emergency medicine has a route ready.',
          'المنفذ الوريدي مؤمّن والعينات أُرسلت كما هو موجه — لدواء الطوارئ الموصوف طريق جاهز.',
        );
      } else {
        say(
          next,
          'info',
          'Access already secured — check patency.',
          'المنفذ مؤمّن أصلاً — تحقق من السلك.',
        );
      }
      break;
    }
    case 'escalate': {
      if (next.escalatedAt === null) {
        next.escalatedAt = next.t;
        say(
          next,
          'good',
          'Senior and critical-care pathway aware via SBAR, with seizure duration so far. Continue airway care and prepare the prescribed medicine.',
          'الأقدم ومسار العناية الحرجة على علم عبر SBAR، مع مدة النوبة حتى الآن. واصل رعاية مجرى الهواء وجهّز الدواء الموصوف.',
        );
      } else {
        say(
          next,
          'info',
          'Already escalated — update them with duration, glucose and response to treatment.',
          'صُعّد أصلاً — حدّثهم بالمدة والسكر والاستجابة للعلاج.',
        );
      }
      break;
    }
    case 'firstLinePrescribed': {
      if (next.firstLineAt === null) {
        next.firstLineAt = next.t;
        say(
          next,
          next.escalatedAt === null ? 'warn' : 'good',
          next.escalatedAt === null
            ? 'Prescribed emergency anti-seizure medicine given exactly as prescribed — but escalate to senior / critical care too; continuing convulsions need them.'
            : 'Prescribed emergency anti-seizure medicine given exactly as prescribed — simulated convulsions begin to ease. Watch breathing closely and reassess.',
          next.escalatedAt === null
            ? 'أُعطي دواء الطوارئ المضاد للنوبات الموصوف كما وُصف بالضبط — لكن صعّد للأقدم / العناية الحرجة أيضاً؛ فالتشنجات المستمرة تحتاجهما.'
            : 'أُعطي دواء الطوارئ المضاد للنوبات الموصوف كما وُصف بالضبط — تشنجات المحاكاة تبدأ بالهدوء. راقب التنفس عن قرب وأعد التقييم.',
        );
      } else {
        say(
          next,
          'info',
          'Further anti-seizure medicine is a prescriber / protocol decision guided by reassessment — report continuing convulsions at once.',
          'المزيد من أدوية مضادات النوبات قرار واصف / بروتوكول توجهه إعادة التقييم — أبلغ عن استمرار التشنجات فوراً.',
        );
      }
      break;
    }
    case 'reassessSeizure': {
      next.reassessCount += 1;
      if (next.reassessedAt === null) next.reassessedAt = next.t;
      say(
        next,
        next.firstLineAt === null ? 'warn' : 'good',
        next.firstLineAt === null
          ? 'Reassessed: still convulsing and no prescribed emergency medicine given yet — airway, escalation and treatment are still needed.'
          : 'Reassessed: convulsions, breathing, vitals and total duration are the response measures. If convulsions continue, escalate again immediately.',
        next.firstLineAt === null
          ? 'أُعيد التقييم: ما زال يتشنج ولم يُعطَ دواء الطوارئ الموصوف بعد — مجرى الهواء والتصعيد والعلاج ما زالت لازمة.'
          : 'أُعيد التقييم: التشنجات والتنفس والعلامات الحيوية والمدة الكلية مقاييس الاستجابة. إن استمرت التشنجات، صعّد مجدداً فوراً.',
      );
      break;
    }
    case 'recoveryPositionMonitor': {
      if (next.recoveryAt === null) {
        next.recoveryAt = next.t;
        say(
          next,
          next.firstLineAt === null ? 'warn' : 'good',
          next.firstLineAt === null
            ? 'Recovery position is for when convulsions stop — protect and treat the ongoing seizure first, and keep the airway guarded.'
            : 'Recovery position with airway watch and post-ictal / neuro monitoring — drowsy patients can obstruct or seize again.',
          next.firstLineAt === null
            ? 'وضعية الإفاقة لما بعد توقف التشنجات — احمِ وعالج النوبة الجارية أولاً، وأبقِ مجرى الهواء محروساً.'
            : 'وضعية الإفاقة مع مراقبة مجرى الهواء وما بعد النوبة والأعصاب — المرضى الخاملون قد ينسد مجرى هوائهم أو تتكرر النوبة.',
        );
      } else {
        say(
          next,
          'info',
          'Already in recovery position and monitored — document neuro observations and any further seizure.',
          'في وضعية الإفاقة ومراقب أصلاً — وثّق ملاحظات الأعصاب وأي نوبة أخرى.',
        );
      }
      break;
    }
    case 'causeReview': {
      if (next.causeReviewAt === null) {
        next.causeReviewAt = next.t;
        say(
          next,
          'good',
          'Possible causes flagged to the prescriber: missed anti-seizure medicines, illness, triggers and the witness account.',
          'نُبّه الواصف للأسباب المحتملة: أدوية مضادة للنوبات فائتة ومرض ومحفزات ووصف الشاهد.',
        );
      } else {
        say(
          next,
          'info',
          'Causes already flagged — document the prescriber plan.',
          'نُبّه للأسباب أصلاً — وثّق خطة الواصف.',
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
          'Structured handover given: seizure duration, glucose, medicine given, vitals trend, response and plan.',
          'أُعطي تسليم منظم: مدة النوبة والسكر والدواء المعطى واتجاه العلامات والاستجابة والخطة.',
        );
      } else {
        say(next, 'info', 'Handover already given.', 'أُعطي التسليم أصلاً.');
      }
      break;
    }
    case 'objectInMouth': {
      if (next.objectInMouthAt === null) {
        next.safetyIssues += 1;
        next.objectInMouthAt = next.t;
      }
      say(
        next,
        'bad',
        'Unsafe: nothing goes in the mouth during a seizure — forcing an object between clenched teeth breaks teeth and injures the airway. The tongue cannot be swallowed.',
        'غير آمن: لا شيء يدخل الفم أثناء النوبة — إدخال جسم بالقوة بين أسنان مطبقة يكسر الأسنان ويؤذي مجرى الهواء. اللسان لا يمكن ابتلاعه.',
      );
      break;
    }
    case 'restrainLimbs': {
      if (next.restrainedAt === null) {
        next.safetyIssues += 1;
        next.restrainedAt = next.t;
      }
      say(
        next,
        'bad',
        'Unsafe: restraint cannot stop a seizure and can fracture bones or injure joints and muscles. Protect from hazards instead and let it run its course while you treat.',
        'غير آمن: التقييد لا يوقف نوبة وقد يكسر عظاماً أو يؤذي مفاصل وعضلات. احمِه من المخاطر بدلاً من ذلك ودعها تأخذ مجراها أثناء العلاج.',
      );
      break;
    }
    case 'oralIntakeDuringSeizure': {
      if (next.oralIntakeAt === null) {
        next.safetyIssues += 1;
        next.oralIntakeAt = next.t;
      }
      say(
        next,
        'bad',
        'Unsafe: a convulsing patient cannot swallow or protect the airway — water and tablets go into the lungs. Nothing by mouth until fully recovered and assessed.',
        'غير آمن: مريض يتشنج لا يستطيع البلع أو حماية مجرى الهواء — الماء والأقراص تذهب إلى الرئتين. لا شيء بالفم حتى يتعافى تماماً ويُقيّم.',
      );
      break;
    }
  }
  maybeStabilise(next);
  return next;
}

export function tickStatusEpilepticus(
  state: StatusEpilepticusState,
  deltaSeconds: number,
): StatusEpilepticusState {
  if (state.phase === 'ended' || deltaSeconds <= 0) return state;
  const next = clone(state);
  next.t = Math.min(STATUS_EPILEPTICUS_MAX_SECONDS, state.t + deltaSeconds);
  if (!next.warnedAt5Min && next.t >= 300 && next.firstLineAt === null) {
    next.warnedAt5Min = true;
    say(
      next,
      'warn',
      'Five simulation-minutes of convulsions: this is status epilepticus. Airway, escalation and the prescribed emergency medicine now — every minute counts.',
      'خمس دقائق محاكاة من التشنجات: هذه حالة صرعية مستمرة. مجرى الهواء والتصعيد ودواء الطوارئ الموصوف الآن — كل دقيقة تهم.',
    );
  }
  if (!next.warnedAt15Min && next.t >= 900 && next.escalatedAt === null) {
    next.warnedAt15Min = true;
    say(
      next,
      'warn',
      'Fifteen simulation-minutes without escalation: a seizure that will not stop needs senior and critical-care help.',
      'خمس عشرة دقيقة محاكاة دون تصعيد: نوبة لا تتوقف تحتاج مساعدة الأقدم والعناية الحرجة.',
    );
  }
  if (next.t >= STATUS_EPILEPTICUS_MAX_SECONDS) {
    next.phase = 'ended';
    next.endedAt = next.t;
    say(next, 'info', 'Scenario time complete — debrief.', 'اكتمل وقت السيناريو — التقييم.');
  }
  return next;
}

export function endStatusEpilepticusScenario(
  state: StatusEpilepticusState,
): StatusEpilepticusState {
  if (state.phase === 'ended') return state;
  const next = clone(state);
  next.phase = 'ended';
  next.endedAt = next.t;
  return next;
}

export function nextStatusEpilepticusPrompt(state: StatusEpilepticusState): Bilingual {
  if (state.phase === 'ended')
    return { en: 'Scenario ended — review the debrief.', ar: 'انتهى السيناريو — راجع التقييم.' };
  if (state.protectedAt === null)
    return {
      en: 'Protect from injury, cushion the head, time the seizure, call for help.',
      ar: 'احمِه من الإصابة، ضع وسادة تحت الرأس، سجّل وقت النوبة واطلب المساعدة.',
    };
  if (state.airwayAt === null)
    return {
      en: 'Airway care and oxygen to the prescribed target; suction ready, monitor SpO₂.',
      ar: 'رعاية مجرى الهواء وأكسجين للهدف الموصوف؛ وشفط جاهز ومراقبة تشبع الأكسجين.',
    };
  if (state.glucoseAt === null)
    return {
      en: 'Capillary glucose check — look for a reversible cause.',
      ar: 'فحص سكر الدم الشعيري — ابحث عن سبب قابل للعكس.',
    };
  if (state.accessAt === null)
    return { en: 'IV access and bloods as directed.', ar: 'منفذ وريدي وعينات دم كما هو موجه.' };
  if (state.escalatedAt === null)
    return {
      en: 'Escalate early with SBAR to senior and the critical-care pathway.',
      ar: 'صعّد مبكراً بـSBAR للأقدم ومسار العناية الحرجة.',
    };
  if (state.firstLineAt === null)
    return {
      en: 'Prescribed emergency anti-seizure medicine exactly as prescribed; watch breathing after.',
      ar: 'دواء الطوارئ المضاد للنوبات الموصوف كما وُصف بالضبط؛ وراقب التنفس بعده.',
    };
  if (state.reassessedAt === null)
    return {
      en: 'Reassess: still convulsing? Breathing, vitals, duration — escalate again if it continues.',
      ar: 'أعد التقييم: ما زال يتشنج؟ التنفس والعلامات والمدة — صعّد مجدداً إن استمر.',
    };
  if (state.recoveryAt === null)
    return {
      en: 'When convulsions stop: recovery position, airway watch, post-ictal monitoring.',
      ar: 'عند توقف التشنجات: وضعية الإفاقة ومراقبة مجرى الهواء وما بعد النوبة.',
    };
  if (state.causeReviewAt === null)
    return {
      en: 'Flag possible causes for the prescriber: missed medicines, illness, triggers.',
      ar: 'نبّه الواصف للأسباب المحتملة: أدوية فائتة ومرض ومحفزات.',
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

export interface StatusEpilepticusScoreReport {
  total: number;
  maxTotal: number;
  decisions: DecisionScore[];
  outcome: 'status-epilepticus-stabilising' | 'status-epilepticus-not-stabilised';
}

export function scoreStatusEpilepticusScenario(
  state: StatusEpilepticusState,
): StatusEpilepticusScoreReport {
  const decisions: DecisionScore[] = [
    {
      id: 'protect-time-call-help',
      label: {
        en: 'Protect, cushion head, time seizure, call for help',
        ar: 'الحماية ووسادة الرأس وتسجيل وقت النوبة وطلب المساعدة',
      },
      points: timed(state.protectedAt, 60, STATUS_EPILEPTICUS_RECOGNITION_WINDOW_SECONDS, 10),
      maxPoints: 10,
      detail: atText(state.protectedAt),
    },
    {
      id: 'airway-oxygen',
      label: {
        en: 'Airway care + oxygen to prescribed target, suction ready',
        ar: 'رعاية مجرى الهواء + أكسجين للهدف الموصوف وشفط جاهز',
      },
      points: timed(state.airwayAt, 120, 600, 10),
      maxPoints: 10,
      detail: atText(state.airwayAt),
    },
    {
      id: 'glucose-check',
      label: {
        en: 'Capillary glucose check for a reversible cause',
        ar: 'فحص سكر الدم الشعيري لسبب قابل للعكس',
      },
      points: timed(
        state.glucoseAt,
        STATUS_EPILEPTICUS_RECOGNITION_WINDOW_SECONDS,
        STATUS_EPILEPTICUS_PATHWAY_WINDOW_SECONDS,
        10,
      ),
      maxPoints: 10,
      detail: atText(state.glucoseAt),
    },
    {
      id: 'iv-access',
      label: { en: 'IV access + bloods as directed', ar: 'منفذ وريدي + عينات دم كما هو موجه' },
      points: state.accessAt === null ? 0 : 5,
      maxPoints: 5,
      detail: atText(state.accessAt),
    },
    {
      id: 'escalate',
      label: {
        en: 'Early SBAR escalation to senior / critical care',
        ar: 'تصعيد SBAR مبكر للأقدم / العناية الحرجة',
      },
      points: timed(
        state.escalatedAt,
        STATUS_EPILEPTICUS_RECOGNITION_WINDOW_SECONDS,
        STATUS_EPILEPTICUS_PATHWAY_WINDOW_SECONDS,
        10,
      ),
      maxPoints: 10,
      detail: atText(state.escalatedAt),
    },
    {
      id: 'first-line-prescribed',
      label: {
        en: 'Prescribed emergency anti-seizure medicine exactly as prescribed, breathing watched',
        ar: 'دواء الطوارئ المضاد للنوبات الموصوف كما وُصف بالضبط مع مراقبة التنفس',
      },
      points: timed(
        state.firstLineAt,
        STATUS_EPILEPTICUS_RECOGNITION_WINDOW_SECONDS,
        STATUS_EPILEPTICUS_PATHWAY_WINDOW_SECONDS,
        20,
      ),
      maxPoints: 20,
      detail: atText(state.firstLineAt),
    },
    {
      id: 'reassess',
      label: {
        en: 'Reassess convulsions, breathing, vitals, duration',
        ar: 'إعادة تقييم التشنجات والتنفس والعلامات الحيوية والمدة',
      },
      points: timed(state.reassessedAt, 600, 1200, 10),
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
      id: 'recovery-position',
      label: {
        en: 'Recovery position + post-ictal / neuro monitoring',
        ar: 'وضعية الإفاقة + مراقبة ما بعد النوبة والأعصاب',
      },
      points: state.recoveryAt === null ? 0 : 10,
      maxPoints: 10,
      detail: atText(state.recoveryAt),
    },
    {
      id: 'cause-review',
      label: {
        en: 'Flag possible causes for the prescriber',
        ar: 'التنبيه للأسباب المحتملة للواصف',
      },
      points: state.causeReviewAt === null ? 0 : 5,
      maxPoints: 5,
      detail: atText(state.causeReviewAt),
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
        en: 'Avoid unsafe actions (object in mouth / restraint / oral intake)',
        ar: 'تجنب التصرفات غير الآمنة (جسم في الفم / تقييد / أكل وشرب)',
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
    outcome:
      state.stabilisingPhaseAt !== null
        ? 'status-epilepticus-stabilising'
        : 'status-epilepticus-not-stabilised',
  };
}
