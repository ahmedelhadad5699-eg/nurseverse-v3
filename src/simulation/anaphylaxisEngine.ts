/**
 * NurseVerse V3 — Anaphylaxis scenario engine (goal 10 foundation,
 * third playable scenario).
 *
 * Deterministic, pure state machine in the same style as the Code
 * Blue and Sepsis engines: same actions at the same simulation
 * times always produce the same vitals, feedback and score, so the
 * debrief is explainable. Vitals are a teaching model derived from
 * elapsed time and treatment timestamps — not a physiological
 * prediction for any real patient. Times are simulation-seconds;
 * the screen runs the clock at 6× real time and says so, because
 * the teaching window is the first minutes.
 *
 * Teaching model: IM adrenaline given early (≤5 simulation-minutes)
 * plus trigger stopped plus help called stabilises the simulated
 * patient after a response interval. A late first dose only
 * partially helps — a repeat dose after about 5 minutes is then
 * needed. Adjuncts before adrenaline are a sequence error: they
 * never replace first-line adrenaline.
 */
import type { Bilingual } from './scenario';
import { TRIGGER_OPTIONS, type AnaphylaxisActionId } from './anaphylaxisScenario';
import type { DecisionScore, Feedback, FeedbackKind } from './engine';

export type AnaphylaxisPhase = 'active' | 'stabilising' | 'ended';

export interface AnaphylaxisVitals {
  heartRate: number;
  respiratoryRate: number;
  systolicBp: number;
  diastolicBp: number;
  spo2: number;
  /** Qualitative airway/breathing state for the monitor. */
  airway: 'swelling-and-wheeze' | 'improving' | 'settling';
}

export interface AnaphylaxisState {
  phase: AnaphylaxisPhase;
  /** Elapsed simulation-seconds. */
  t: number;
  // Checklist timestamps (simulation-seconds), null = not done.
  assessedAt: number | null;
  triggerStoppedAt: number | null;
  helpCalledAt: number | null;
  adrenalineAt: number | null;
  positionedAt: number | null;
  oxygenAt: number | null;
  ivFluidsAt: number | null;
  repeatAdrenalineAt: number | null;
  adjunctsAt: number | null;
  /** Order recorded at action time (timestamps alone cannot show it). */
  adjunctsBeforeAdrenaline: boolean;
  firstReassessAt: number | null;
  reassessCount: number;
  /** Adjuncts before adrenaline, repeat too early, wrong trigger. */
  sequenceIssues: number;
  stabilisingAt: number | null;
  endedAt: number | null;
  warnedAt3Min: boolean;
  warnedAt5Min: boolean;
  feedback: Feedback[];
}

/** 30 simulation-minutes, then debrief. */
export const ANAPHYLAXIS_MAX_SECONDS = 1800;
/** First dose inside this window counts as early in the model. */
export const ANAPHYLAXIS_EARLY_ADRENALINE_SECONDS = 300;
/** Minimum interval before a repeat dose counts (~5 minutes). */
export const ANAPHYLAXIS_REPEAT_INTERVAL_SECONDS = 240;

export function createAnaphylaxisScenario(): AnaphylaxisState {
  return {
    phase: 'active',
    t: 0,
    assessedAt: null,
    triggerStoppedAt: null,
    helpCalledAt: null,
    adrenalineAt: null,
    positionedAt: null,
    oxygenAt: null,
    ivFluidsAt: null,
    repeatAdrenalineAt: null,
    adjunctsAt: null,
    adjunctsBeforeAdrenaline: false,
    firstReassessAt: null,
    reassessCount: 0,
    sequenceIssues: 0,
    stabilisingAt: null,
    endedAt: null,
    warnedAt3Min: false,
    warnedAt5Min: false,
    feedback: [
      {
        t: 0,
        kind: 'info',
        text: {
          en: 'The call bell rings minutes into a new IV antibiotic infusion: swollen lips and tongue, wheeze, itchy red rash, feeling faint. Act — the clock is running.',
          ar: 'يرن جرس الاستدعاء بعد دقائق من بدء تسريب مضاد حيوي وريدي جديد: تورم الشفتين واللسان، صفير، طفح أحمر حاك، شعور بالإغماء. تصرّف — الساعة تعمل.',
        },
      },
    ],
  };
}

function say(state: AnaphylaxisState, kind: FeedbackKind, en: string, ar: string): void {
  state.feedback = [...state.feedback, { t: state.t, kind, text: { en, ar } }];
}

const clone = (state: AnaphylaxisState): AnaphylaxisState => ({
  ...state,
  feedback: [...state.feedback],
});

const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

/** 0 at `at`, ramping to 1 over `rampSeconds` after it. */
function ramp(t: number, at: number | null, rampSeconds: number): number {
  if (at === null) return 0;
  return clamp01((t - at) / rampSeconds);
}

/**
 * Simulated vitals as a pure function of time + treatment
 * timestamps. Untreated, airway swelling, wheeze and hypotension
 * worsen over the first minutes; IM adrenaline (and a repeat dose
 * when the first was late), oxygen and fluids pull the numbers
 * back. Deterministic — no randomness anywhere.
 */
export function anaphylaxisVitals(state: AnaphylaxisState): AnaphylaxisVitals {
  const t = state.t;
  // Deterioration accrues until adrenaline is given, then freezes.
  const deterioration = clamp01(Math.min(t, state.adrenalineAt ?? t) / 600);
  const adrenalineEffect = ramp(t, state.adrenalineAt, 180);
  const repeatEffect = ramp(t, state.repeatAdrenalineAt, 180);
  const oxygenEffect = ramp(t, state.oxygenAt, 180);
  const fluidsEffect = ramp(t, state.ivFluidsAt, 600);
  // A late first dose only partially reverses the reaction in this
  // model; the repeat dose completes the reversal.
  const lateFirstDose =
    state.adrenalineAt !== null && state.adrenalineAt > ANAPHYLAXIS_EARLY_ADRENALINE_SECONDS;
  const reversal = lateFirstDose ? 0.5 * adrenalineEffect + 0.5 * repeatEffect : adrenalineEffect;

  const heartRate = Math.round(122 + 16 * deterioration - 18 * reversal);
  const respiratoryRate = Math.round(28 + 6 * deterioration - 8 * reversal - 2 * oxygenEffect);
  const systolicBp = Math.round(88 - 20 * deterioration + 22 * reversal + 6 * fluidsEffect);
  const diastolicBp = Math.max(30, systolicBp - 34);
  const spo2 = Math.round(91 - 7 * deterioration + 5 * reversal + 3 * oxygenEffect);

  return {
    heartRate,
    respiratoryRate,
    systolicBp,
    diastolicBp,
    spo2: Math.min(100, spo2),
    airway: reversal >= 0.9 ? 'settling' : reversal > 0.2 ? 'improving' : 'swelling-and-wheeze',
  };
}

/** Core actions complete (trigger stopped + help + adrenaline). */
export function anaphylaxisCoreComplete(state: AnaphylaxisState): boolean {
  return (
    state.triggerStoppedAt !== null && state.helpCalledAt !== null && state.adrenalineAt !== null
  );
}

/** True when the model needs a repeat dose (late first dose). */
export function repeatAdrenalineIndicated(state: AnaphylaxisState): boolean {
  return (
    state.adrenalineAt !== null &&
    state.adrenalineAt > ANAPHYLAXIS_EARLY_ADRENALINE_SECONDS &&
    state.repeatAdrenalineAt === null &&
    state.phase !== 'stabilising'
  );
}

function stabilisingDueAt(state: AnaphylaxisState): number | null {
  if (!anaphylaxisCoreComplete(state)) return null;
  const coreAt = Math.max(
    state.triggerStoppedAt as number,
    state.helpCalledAt as number,
    state.adrenalineAt as number,
  );
  const adrenalineAt = state.adrenalineAt as number;
  if (adrenalineAt <= ANAPHYLAXIS_EARLY_ADRENALINE_SECONDS) {
    return Math.max(coreAt, adrenalineAt + 300);
  }
  if (state.repeatAdrenalineAt === null) return null;
  return Math.max(coreAt, state.repeatAdrenalineAt + 300);
}

/**
 * Apply a learner action. `triggerId` is required for
 * 'stopTrigger' (the screen opens the trigger choices first).
 * Returns a new state; the input state is not mutated.
 */
export function applyAnaphylaxisAction(
  input: AnaphylaxisState,
  action: AnaphylaxisActionId,
  triggerId?: string,
): AnaphylaxisState {
  const state = clone(input);
  if (state.phase === 'ended') return state;
  const t = state.t;

  switch (action) {
    case 'assess': {
      if (state.assessedAt !== null) {
        say(
          state,
          'info',
          'Already assessed — use Reassess to record a fresh set of vitals.',
          'تم التقييم بالفعل — استخدم إعادة التقييم لتسجيل علامات جديدة.',
        );
      } else {
        state.assessedAt = t;
        say(
          state,
          'good',
          'ABCDE + vitals: swollen lips/tongue, wheeze, RR 28, SpO₂ 91% on air, HR 122, BP 88/54, itchy red rash, feeling faint. Airway + breathing + circulation involvement minutes after a new infusion — this is anaphylaxis until proven otherwise.',
          'ABCDE + العلامات: تورم الشفتين/اللسان، صفير، تنفس 28، تشبع 91٪ على الهواء، نبض 122، ضغط 88/54، طفح أحمر حاك، شعور بالإغماء. تأثر مجرى الهواء + التنفس + الدورة الدموية بعد دقائق من تسريب جديد — هذا تأق حتى يثبت العكس.',
        );
      }
      break;
    }
    case 'stopTrigger': {
      const option = TRIGGER_OPTIONS.find((o) => o.id === triggerId);
      if (!option) {
        say(
          state,
          'info',
          'Think trigger: what was started minutes before the symptoms?',
          'فكّر في المسبب: ما الذي بدأ قبل دقائق من الأعراض؟',
        );
        break;
      }
      if (!option.correct) state.sequenceIssues += 1;
      say(state, option.correct ? 'good' : 'warn', option.feedback.en, option.feedback.ar);
      if (option.correct && state.triggerStoppedAt === null) {
        state.triggerStoppedAt = t;
      }
      break;
    }
    case 'callHelp': {
      if (state.helpCalledAt !== null) {
        say(
          state,
          'info',
          'Help already called. Update the team with any change.',
          'تم طلب المساعدة بالفعل. حدّث الفريق بأي تغيير.',
        );
      } else {
        state.helpCalledAt = t;
        say(
          state,
          'good',
          'Help called with SBAR: “anaphylaxis” + airway/breathing/circulation signs + what you need. Keep treating — do not wait idle for the team.',
          'تم طلب المساعدة بـ SBAR: «تأق» + علامات مجرى الهواء/التنفس/الدورة الدموية + ما تحتاجه. واصل العلاج — لا تنتظر الفريق دون عمل.',
        );
      }
      break;
    }
    case 'adrenaline': {
      if (state.adrenalineAt !== null) {
        say(
          state,
          'info',
          'First IM adrenaline already given. Reassess — use Repeat IM adrenaline if there is no improvement after about 5 minutes.',
          'أُعطيت جرعة الأدرينالين العضلية الأولى بالفعل. أعد التقييم — استخدم تكرار الأدرينالين إن لم يحدث تحسن بعد نحو 5 دقائق.',
        );
      } else {
        state.adrenalineAt = t;
        if (state.adjunctsBeforeAdrenaline) {
          say(
            state,
            'warn',
            'IM adrenaline given into the anterolateral thigh per local protocol — but adjuncts went first. Adrenaline is the first-line treatment; nothing should delay it. Note the time.',
            'أُعطي الأدرينالين عضلياً في الجهة الخارجية للفخذ حسب البروتوكول المحلي — لكن العلاجات المساعدة سبقته. الأدرينالين هو علاج الخط الأول؛ لا شيء يجب أن يؤخره. سجّل الوقت.',
          );
        } else {
          say(
            state,
            'good',
            'IM adrenaline given into the anterolateral thigh per local protocol — first-line treatment, without delay. Note the time and reassess airway, breathing and circulation.',
            'أُعطي الأدرينالين عضلياً في الجهة الخارجية للفخذ حسب البروتوكول المحلي — علاج الخط الأول، دون تأخير. سجّل الوقت وأعد تقييم مجرى الهواء والتنفس والدورة الدموية.',
          );
        }
      }
      break;
    }
    case 'position': {
      if (state.positionedAt !== null) {
        say(
          state,
          'info',
          'Already positioned safely. She must not stand or walk, even if she feels better.',
          'في وضعية آمنة بالفعل. يجب ألا تقف أو تمشي، حتى لو شعرت بتحسن.',
        );
      } else {
        state.positionedAt = t;
        say(
          state,
          'good',
          'Lying flat with legs raised; she must not stand or walk — sudden standing can collapse the circulation in anaphylaxis. Sit her up only if breathing demands it, and use the recovery position if she vomits or is unconscious and breathing.',
          'مستلقية مع رفع الساقين؛ يجب ألا تقف أو تمشي — الوقوف المفاجئ قد ينهار معه الدورة الدموية في التأق. أجلسها فقط إن فرض التنفس ذلك، واستخدم وضعية الإفاقة إن تقيأت أو فقدت الوعي مع التنفس.',
        );
      }
      break;
    }
    case 'oxygen': {
      if (state.oxygenAt !== null) {
        say(
          state,
          'info',
          'Oxygen already running — keep titrating to the local target and reassess breathing.',
          'الأكسجين جارٍ بالفعل — واصل المعايرة حسب الهدف المحلي وأعد تقييم التنفس.',
        );
      } else {
        state.oxygenAt = t;
        say(
          state,
          'good',
          'Oxygen started and titrated to the local target range. Watch airway swelling, wheeze, respiratory rate and SpO₂.',
          'بدأ الأكسجين وعُوير حسب النطاق المحلي المستهدف. راقب تورم مجرى الهواء والصفير ومعدل التنفس والتشبع.',
        );
      }
      break;
    }
    case 'ivFluids': {
      if (state.ivFluidsAt !== null) {
        say(
          state,
          'info',
          'IV access secured and prescribed fluids already running. Keep reassessing BP and lungs.',
          'المنفذ الوريدي مؤمّن والسوائل الموصوفة جارية بالفعل. واصل إعادة تقييم الضغط والرئتين.',
        );
      } else {
        state.ivFluidsAt = t;
        say(
          state,
          'good',
          'IV access secured (the stopped infusion line kept) and prescribed IV fluids started with reassessment planned: BP, lung sounds and response. Fluids support the circulation — they do not replace adrenaline.',
          'أُمّن المنفذ الوريدي (أُبقي على خط التسريب الموقوف) وبدأت السوائل الوريدية الموصوفة مع خطة إعادة تقييم: الضغط وأصوات الرئة والاستجابة. السوائل تدعم الدورة الدموية — ولا تحل محل الأدرينالين.',
        );
      }
      break;
    }
    case 'repeatAdrenaline': {
      if (state.adrenalineAt === null) {
        state.sequenceIssues += 1;
        say(
          state,
          'warn',
          'There is no first dose to repeat. Give IM adrenaline now — it is the first-line treatment.',
          'لا توجد جرعة أولى لتكرارها. أعطِ الأدرينالين عضلياً الآن — إنه علاج الخط الأول.',
        );
      } else if (state.repeatAdrenalineAt !== null) {
        say(
          state,
          'info',
          'Repeat IM adrenaline already given. Keep reassessing and update the emergency team — further treatment is a senior decision per local protocol.',
          'كُرر الأدرينالين عضلياً بالفعل. واصل إعادة التقييم وحدّث فريق الطوارئ — العلاج الإضافي قرار الأقدم حسب البروتوكول المحلي.',
        );
      } else if (t - state.adrenalineAt < ANAPHYLAXIS_REPEAT_INTERVAL_SECONDS) {
        state.sequenceIssues += 1;
        say(
          state,
          'warn',
          'Too soon to judge the first dose. Reassess airway, breathing and circulation; repeat IM adrenaline after about 5 minutes if there is no improvement, per local protocol.',
          'من المبكر الحكم على الجرعة الأولى. أعد تقييم مجرى الهواء والتنفس والدورة الدموية؛ كرر الأدرينالين عضلياً بعد نحو 5 دقائق إن لم يحدث تحسن، حسب البروتوكول المحلي.',
        );
      } else {
        state.repeatAdrenalineAt = t;
        say(
          state,
          'good',
          'Repeat IM adrenaline given per local protocol because improvement was incomplete. Note the time, keep monitoring, and update the emergency team.',
          'كُرر الأدرينالين عضلياً حسب البروتوكول المحلي لأن التحسن كان غير مكتمل. سجّل الوقت، واصل المراقبة، وحدّث فريق الطوارئ.',
        );
      }
      break;
    }
    case 'adjuncts': {
      if (state.adjunctsAt !== null) {
        say(
          state,
          'info',
          'Adjuncts already given. They are second-line only — adrenaline and reassessment remain the priorities.',
          'أُعطيت العلاجات المساعدة بالفعل. هي خط ثانٍ فقط — الأدرينالين وإعادة التقييم يبقيان الأولوية.',
        );
      } else {
        state.adjunctsAt = t;
        if (state.adrenalineAt === null) {
          state.adjunctsBeforeAdrenaline = true;
          state.sequenceIssues += 1;
          say(
            state,
            'bad',
            'Adjuncts before adrenaline: an antihistamine or steroid does not treat airway swelling or shock and must never delay IM adrenaline. Give adrenaline now.',
            'علاجات مساعدة قبل الأدرينالين: مضاد الهيستامين أو الستيرويد لا يعالج تورم مجرى الهواء أو الصدمة ويجب ألا يؤخر الأدرينالين عضلياً أبداً. أعطِ الأدرينالين الآن.',
          );
        } else {
          say(
            state,
            'good',
            'Adjuncts given after adrenaline, per prescription and local protocol — second-line only, for skin symptoms. Keep reassessing airway, breathing and circulation.',
            'أُعطيت العلاجات المساعدة بعد الأدرينالين، حسب الوصفة والبروتوكول المحلي — خط ثانٍ فقط، لأعراض الجلد. واصل إعادة تقييم مجرى الهواء والتنفس والدورة الدموية.',
          );
        }
      }
      break;
    }
    case 'reassess': {
      state.reassessCount += 1;
      if (state.firstReassessAt === null) state.firstReassessAt = t;
      const v = anaphylaxisVitals(state);
      const improving = state.phase === 'stabilising' || anaphylaxisCoreComplete(state);
      say(
        state,
        improving ? 'good' : 'warn',
        `Reassessment: airway ${v.airway.replace(/-/g, ' ')}, HR ${v.heartRate}, RR ${v.respiratoryRate}, BP ${v.systolicBp}/${v.diastolicBp}, SpO₂ ${v.spo2}%. ${improving ? 'Core actions are in — keep observing for a biphasic reaction, document the allergy (drug, time, reaction) and hand over clearly.' : 'Core actions are not complete yet — trigger, help and IM adrenaline come first; then observe, document and hand over.'}`,
        `إعادة التقييم: مجرى الهواء ${v.airway === 'settling' ? 'يستقر' : v.airway === 'improving' ? 'يتحسن' : 'تورم وصفير'}، نبض ${v.heartRate}، تنفس ${v.respiratoryRate}، ضغط ${v.systolicBp}/${v.diastolicBp}، تشبع ${v.spo2}٪. ${improving ? 'اكتملت الإجراءات الأساسية — واصل المراقبة تحسباً لتفاعل ثنائي الطور، وثّق الحساسية (الدواء والوقت والتفاعل) وسلّم الحالة بوضوح.' : 'الإجراءات الأساسية لم تكتمل بعد — المسبب والمساعدة والأدرينالين عضلياً أولاً؛ ثم راقب ووثّق وسلّم.'}`,
      );
      break;
    }
  }
  return state;
}

/** Advance the simulation clock. Pure; input state is not mutated. */
export function tickAnaphylaxis(input: AnaphylaxisState, dt: number): AnaphylaxisState {
  if (dt <= 0 || input.phase === 'ended') return input;
  const state = clone(input);
  state.t += dt;

  if (!state.warnedAt3Min && state.t >= 180 && state.adrenalineAt === null) {
    state.warnedAt3Min = true;
    say(
      state,
      'warn',
      '3 simulation-minutes gone and no IM adrenaline yet. Airway swelling and wheeze are worsening — adrenaline first, everything else after.',
      'مرت 3 دقائق محاكاة ولا أدرينالين عضلي بعد. تورم مجرى الهواء والصفير يسوءان — الأدرينالين أولاً، وكل شيء آخر بعده.',
    );
  }
  if (
    !state.warnedAt5Min &&
    state.t >= ANAPHYLAXIS_EARLY_ADRENALINE_SECONDS &&
    state.adrenalineAt === null
  ) {
    state.warnedAt5Min = true;
    say(
      state,
      'bad',
      '5 simulation-minutes without IM adrenaline. In a real ward this delay can be fatal — give it now, call the emergency team, and expect to need a repeat dose.',
      '5 دقائق محاكاة دون أدرينالين عضلي. في جناح حقيقي قد يكون هذا التأخير قاتلاً — أعطه الآن، اطلب فريق الطوارئ، وتوقع الحاجة إلى جرعة مكررة.',
    );
  }
  if (
    repeatAdrenalineIndicated(state) &&
    state.t - (state.adrenalineAt as number) >= ANAPHYLAXIS_REPEAT_INTERVAL_SECONDS &&
    !state.feedback.some((f) => f.text.en.includes('still not improving'))
  ) {
    say(
      state,
      'warn',
      'Reassessment: still not improving after the first dose. Repeat IM adrenaline per local protocol and update the emergency team.',
      'إعادة التقييم: ما زالت لا تتحسن بعد الجرعة الأولى. كرر الأدرينالين عضلياً حسب البروتوكول المحلي وحدّث فريق الطوارئ.',
    );
  }

  // Stabilising gate (deterministic teaching model): core actions
  // in, plus a response interval after the effective dose. This is
  // a simulated trend, never a promise about a real patient.
  const dueAt = stabilisingDueAt(state);
  if (state.phase === 'active' && dueAt !== null && state.t >= dueAt) {
    state.phase = 'stabilising';
    state.stabilisingAt = state.t;
    say(
      state,
      'good',
      'Simulated trend is stabilising: airway swelling easing, wheeze settling, BP and SpO₂ recovering. Keep observing for a biphasic reaction, document the allergy and hand over clearly — real outcomes vary.',
      'اتجاه المحاكاة يستقر: تورم مجرى الهواء يخف، الصفير يهدأ، الضغط والتشبع يتحسنان. واصل المراقبة تحسباً لتفاعل ثنائي الطور، وثّق الحساسية وسلّم الحالة بوضوح — النتائج الحقيقية تختلف.',
    );
  }

  if (state.t >= ANAPHYLAXIS_MAX_SECONDS) {
    state.phase = 'ended';
    state.endedAt = state.t;
    say(
      state,
      'info',
      'Scenario window ended. In a real ward, observation, senior review and allergy documentation continue per local protocol — review the debrief for what to improve.',
      'انتهت نافذة السيناريو. في جناح حقيقي تستمر المراقبة ومراجعة الأقدم وتوثيق الحساسية حسب البروتوكول المحلي — راجع التقييم لتعرف ما يجب تحسينه.',
    );
  }
  return state;
}

/** Learner ends the scenario early (or finishes after stabilising). */
export function endAnaphylaxisScenario(input: AnaphylaxisState): AnaphylaxisState {
  if (input.phase === 'ended') return input;
  const state = clone(input);
  state.phase = 'ended';
  state.endedAt = state.t;
  return state;
}

/** Next-step guidance prompt, derived from the checklist. */
export function nextAnaphylaxisPrompt(state: AnaphylaxisState): Bilingual {
  if (state.phase === 'stabilising') {
    return {
      en: 'Stabilising in simulation — reassess and observe, then finish for your debrief.',
      ar: 'تستقر في المحاكاة — أعد التقييم وراقب، ثم أنهِ لترى تقييمك.',
    };
  }
  if (state.phase === 'ended') {
    return { en: 'Scenario ended — review your debrief.', ar: 'انتهى السيناريو — راجع تقييمك.' };
  }
  if (state.assessedAt === null) {
    return {
      en: 'Assess ABCDE quickly — recognise anaphylaxis.',
      ar: 'قيّم ABCDE بسرعة — تعرّف على التأق.',
    };
  }
  if (state.triggerStoppedAt === null) {
    return { en: 'Stop the trigger — what just started?', ar: 'أوقف المسبب — ما الذي بدأ للتو؟' };
  }
  if (state.helpCalledAt === null) {
    return { en: 'Call for help now: say “anaphylaxis”.', ar: 'اطلب المساعدة الآن: قل «تأق».' };
  }
  if (state.adrenalineAt === null) {
    return {
      en: 'IM adrenaline now — first-line, do not delay.',
      ar: 'الأدرينالين عضلياً الآن — الخط الأول، لا تؤخره.',
    };
  }
  if (state.positionedAt === null) {
    return {
      en: 'Position safely: lie flat, legs raised, never stand.',
      ar: 'الوضعية الآمنة: استلقاء ورفع الساقين، لا وقوف أبداً.',
    };
  }
  if (state.oxygenAt === null) {
    return {
      en: 'Give oxygen and titrate to the local target.',
      ar: 'أعطِ الأكسجين وعايره حسب الهدف المحلي.',
    };
  }
  if (state.ivFluidsAt === null) {
    return {
      en: 'Secure IV access and start prescribed fluids.',
      ar: 'أمّن منفذاً وريدياً وابدأ السوائل الموصوفة.',
    };
  }
  if (
    repeatAdrenalineIndicated(state) &&
    state.t - (state.adrenalineAt as number) >= ANAPHYLAXIS_REPEAT_INTERVAL_SECONDS
  ) {
    return {
      en: 'Still not improving — repeat IM adrenaline per protocol.',
      ar: 'ما زالت لا تتحسن — كرر الأدرينالين عضلياً حسب البروتوكول.',
    };
  }
  if (state.adjunctsAt === null) {
    return {
      en: 'Adjuncts now if prescribed — only after adrenaline.',
      ar: 'العلاجات المساعدة الآن إن وُصفت — بعد الأدرينالين فقط.',
    };
  }
  if (state.reassessCount === 0) {
    return {
      en: 'Reassess, observe for a biphasic reaction, document and hand over.',
      ar: 'أعد التقييم، راقب تحسباً لتفاعل ثنائي الطور، وثّق وسلّم.',
    };
  }
  return {
    en: 'Keep observing and reassessing; re-escalate if she worsens.',
    ar: 'واصل المراقبة وإعادة التقييم؛ صعّد مجدداً إن ساءت حالتها.',
  };
}

export interface AnaphylaxisScoreReport {
  total: number;
  maxTotal: number;
  decisions: DecisionScore[];
  outcome: 'stabilising' | 'not-stabilised';
}

const timed = (at: number | null, fullBy: number, halfBy: number, max: number): number =>
  at === null ? 0 : at <= fullBy ? max : at <= halfBy ? Math.round(max / 2) : Math.round(max / 4);

const atText = (at: number | null): Bilingual =>
  at === null
    ? { en: 'Not done', ar: 'لم يُنفَّذ' }
    : { en: `Done at ${Math.round(at / 60)} min`, ar: `نُفِّذ عند ${Math.round(at / 60)} دقيقة` };

/** Per-decision scoring for the debrief. Max total = 100. */
export function scoreAnaphylaxisScenario(state: AnaphylaxisState): AnaphylaxisScoreReport {
  const adrenalineTiming =
    state.adrenalineAt === null
      ? 0
      : state.adrenalineAt <= 180
        ? 20
        : state.adrenalineAt <= ANAPHYLAXIS_EARLY_ADRENALINE_SECONDS
          ? 15
          : state.adrenalineAt <= 600
            ? 10
            : 5;
  const adrenalineFirstLineBonus =
    state.adrenalineAt !== null && !state.adjunctsBeforeAdrenaline ? 5 : 0;

  const repeatIndicated =
    state.adrenalineAt !== null && state.adrenalineAt > ANAPHYLAXIS_EARLY_ADRENALINE_SECONDS;
  const repeatPoints =
    state.adrenalineAt === null
      ? 0
      : repeatIndicated
        ? state.repeatAdrenalineAt !== null
          ? 5
          : 0
        : state.repeatAdrenalineAt === null
          ? 5
          : 2;

  const adjunctPoints = state.adjunctsAt === null ? 2 : state.adjunctsBeforeAdrenaline ? 0 : 5;

  const reassessedAfterAdrenaline =
    state.firstReassessAt !== null &&
    state.adrenalineAt !== null &&
    state.firstReassessAt >= state.adrenalineAt;

  const decisions: DecisionScore[] = [
    {
      id: 'recognise',
      label: {
        en: 'Recognise: ABCDE + full vitals early',
        ar: 'التعرف: ABCDE + العلامات كاملة مبكراً',
      },
      points: timed(state.assessedAt, 180, 360, 10),
      maxPoints: 10,
      detail: atText(state.assessedAt),
    },
    {
      id: 'stop-trigger',
      label: {
        en: 'Stop the trigger (IV antibiotic infusion)',
        ar: 'إيقاف المسبب (تسريب المضاد الحيوي الوريدي)',
      },
      points: timed(state.triggerStoppedAt, 180, 360, 10),
      maxPoints: 10,
      detail: atText(state.triggerStoppedAt),
    },
    {
      id: 'call-help',
      label: {
        en: 'Call for help / emergency team (SBAR)',
        ar: 'طلب المساعدة / فريق الطوارئ (SBAR)',
      },
      points: timed(state.helpCalledAt, 180, 360, 10),
      maxPoints: 10,
      detail: atText(state.helpCalledAt),
    },
    {
      id: 'adrenaline',
      label: {
        en: 'IM adrenaline first-line, without delay',
        ar: 'الأدرينالين عضلياً خطاً أول، دون تأخير',
      },
      points: adrenalineTiming + adrenalineFirstLineBonus,
      maxPoints: 25,
      detail: {
        en:
          state.adrenalineAt === null
            ? 'Not given — the first-line treatment was missed'
            : `${atText(state.adrenalineAt).en}${state.adjunctsBeforeAdrenaline ? ' · adjuncts went first' : ' · before any adjuncts'}`,
        ar:
          state.adrenalineAt === null
            ? 'لم يُعطَ — فات علاج الخط الأول'
            : `${atText(state.adrenalineAt).ar}${state.adjunctsBeforeAdrenaline ? ' · سبقته العلاجات المساعدة' : ' · قبل أي علاجات مساعدة'}`,
      },
    },
    {
      id: 'position',
      label: {
        en: 'Safe positioning — lie flat, legs raised, never stand',
        ar: 'وضعية آمنة — استلقاء ورفع الساقين، لا وقوف',
      },
      points: timed(state.positionedAt, 600, 1200, 5),
      maxPoints: 5,
      detail: atText(state.positionedAt),
    },
    {
      id: 'oxygen',
      label: { en: 'Oxygen titrated to local target', ar: 'أكسجين معاير حسب الهدف المحلي' },
      points: timed(state.oxygenAt, 600, 1200, 10),
      maxPoints: 10,
      detail: atText(state.oxygenAt),
    },
    {
      id: 'iv-fluids',
      label: { en: 'IV access + prescribed IV fluids', ar: 'منفذ وريدي + سوائل وريدية موصوفة' },
      points: timed(state.ivFluidsAt, 900, 1800, 10),
      maxPoints: 10,
      detail: atText(state.ivFluidsAt),
    },
    {
      id: 'repeat-adrenaline',
      label: {
        en: 'Repeat IM adrenaline if no improvement (~5 min)',
        ar: 'تكرار الأدرينالين عضلياً إن لم يحدث تحسن (~5 دقائق)',
      },
      points: repeatPoints,
      maxPoints: 5,
      detail: {
        en:
          state.adrenalineAt === null
            ? 'No first dose to repeat'
            : repeatIndicated
              ? state.repeatAdrenalineAt !== null
                ? `${atText(state.repeatAdrenalineAt).en} · needed after a late first dose`
                : 'Needed after a late first dose — not given'
              : state.repeatAdrenalineAt === null
                ? 'Not needed — early first dose worked in simulation'
                : 'Given although the early first dose was working in simulation',
        ar:
          state.adrenalineAt === null
            ? 'لا جرعة أولى لتكرارها'
            : repeatIndicated
              ? state.repeatAdrenalineAt !== null
                ? `${atText(state.repeatAdrenalineAt).ar} · لزم بعد جرعة أولى متأخرة`
                : 'لزم بعد جرعة أولى متأخرة — لم يُعطَ'
              : state.repeatAdrenalineAt === null
                ? 'لم يلزم — الجرعة الأولى المبكرة نجحت في المحاكاة'
                : 'أُعطي رغم أن الجرعة الأولى المبكرة كانت تنجح في المحاكاة',
      },
    },
    {
      id: 'adjuncts',
      label: { en: 'Adjuncts only after adrenaline', ar: 'العلاجات المساعدة بعد الأدرينالين فقط' },
      points: adjunctPoints,
      maxPoints: 5,
      detail: {
        en:
          state.adjunctsAt === null
            ? 'Not given — second-line only, not essential'
            : state.adjunctsBeforeAdrenaline
              ? 'Given before adrenaline — sequence error'
              : `${atText(state.adjunctsAt).en} · after adrenaline`,
        ar:
          state.adjunctsAt === null
            ? 'لم تُعطَ — خط ثانٍ فقط، ليست أساسية'
            : state.adjunctsBeforeAdrenaline
              ? 'أُعطيت قبل الأدرينالين — خطأ في الترتيب'
              : `${atText(state.adjunctsAt).ar} · بعد الأدرينالين`,
      },
    },
    {
      id: 'reassess-observe',
      label: {
        en: 'Reassess, observe (biphasic watch), document allergy + hand over',
        ar: 'إعادة التقييم والمراقبة (ثنائي الطور) وتوثيق الحساسية والتسليم',
      },
      points: reassessedAfterAdrenaline ? 10 : state.reassessCount > 0 ? 4 : 0,
      maxPoints: 10,
      detail: {
        en: state.reassessCount === 0 ? 'Not done' : `${state.reassessCount} reassessment(s)`,
        ar: state.reassessCount === 0 ? 'لم يُنفَّذ' : `${state.reassessCount} إعادة تقييم`,
      },
    },
  ];

  return {
    total: decisions.reduce((sum, d) => sum + d.points, 0),
    maxTotal: decisions.reduce((sum, d) => sum + d.maxPoints, 0),
    decisions,
    outcome: state.stabilisingAt !== null ? 'stabilising' : 'not-stabilised',
  };
}
