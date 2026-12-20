/**
 * NurseVerse V3 — Code Blue scenario engine (goal 10 foundation).
 *
 * Deterministic, pure state machine: same actions at the same times
 * always produce the same outcome, so scoring is explainable in the
 * debrief. The learner acts freely from an action palette (like a
 * real code) and the engine judges sequence and timing against the
 * standard AHA-style adult arrest sequence. Educational only — see
 * scenario.ts disclaimer. Times are simulation-seconds; the screen
 * runs the clock at 3× real time and says so.
 */

import { CAUSE_OPTIONS, type ActionId, type Bilingual } from './scenario';
import { INITIAL_VITALS, tickVitals, type DisplayRhythm, type Rhythm, type Vitals } from './vitals';

export type Phase = 'arrest' | 'rosc' | 'ended';
export type FeedbackKind = 'good' | 'warn' | 'bad' | 'info';

export interface Feedback {
  /** Simulation time, seconds. */
  t: number;
  kind: FeedbackKind;
  text: Bilingual;
}

export interface SimState {
  phase: Phase;
  /** Elapsed simulation-seconds. */
  t: number;
  rhythm: Rhythm;
  vitals: Vitals;
  // Checklist timestamps (simulation-seconds), null = not done.
  recognizedAt: number | null;
  helpCalledAt: number | null;
  compressionsStartedAt: number | null;
  monitorAttachedAt: number | null;
  firstShockAt: number | null;
  ventilatedAt: number | null;
  causeTreatedAt: number | null;
  // Live flags / counters.
  compressionsOn: boolean;
  ventilating: boolean;
  monitorAttached: boolean;
  /** Rhythm has been seen on the monitor at least once. */
  rhythmKnown: boolean;
  shocksDelivered: number;
  epinephrineDoses: number[];
  /** Shock delivered to a non-shockable rhythm or after ROSC. */
  unsafeShocks: number;
  /** Epinephrine given outside its teaching window. */
  mistimedEpinephrine: number;
  /** Accumulated compression time / total arrest time, for fraction. */
  compressionSeconds: number;
  arrestSeconds: number;
  /** When the current 2-minute CPR cycle started (last shock/check). */
  cycleStartedAt: number;
  peaSince: number | null;
  roscAt: number | null;
  endedAt: number | null;
  feedback: Feedback[];
}

export const MAX_SIM_SECONDS = 720; // 12 simulation-minutes, then debrief.
export const CYCLE_SECONDS = 120; // 2-minute CPR cycles.
export const EPINEPHRINE_MIN_INTERVAL = 180; // q3–5 min.
export const EPINEPHRINE_MAX_INTERVAL = 300;

export function createScenario(): SimState {
  return {
    phase: 'arrest',
    t: 0,
    rhythm: 'vf',
    vitals: { ...INITIAL_VITALS },
    recognizedAt: null,
    helpCalledAt: null,
    compressionsStartedAt: null,
    monitorAttachedAt: null,
    firstShockAt: null,
    ventilatedAt: null,
    causeTreatedAt: null,
    compressionsOn: false,
    ventilating: false,
    monitorAttached: false,
    rhythmKnown: false,
    shocksDelivered: 0,
    epinephrineDoses: [],
    unsafeShocks: 0,
    mistimedEpinephrine: 0,
    compressionSeconds: 0,
    arrestSeconds: 0,
    cycleStartedAt: 0,
    peaSince: null,
    roscAt: null,
    endedAt: null,
    feedback: [
      {
        t: 0,
        kind: 'info',
        text: {
          en: 'You find the patient unresponsive in bed. Act — the clock is running.',
          ar: 'وجدت المريض فاقداً للوعي في السرير. تصرّف — الساعة تعمل.',
        },
      },
    ],
  };
}

function say(state: SimState, kind: FeedbackKind, en: string, ar: string): void {
  state.feedback = [...state.feedback, { t: state.t, kind, text: { en, ar } }];
}

const clone = (state: SimState): SimState => ({
  ...state,
  vitals: { ...state.vitals },
  epinephrineDoses: [...state.epinephrineDoses],
  feedback: [...state.feedback],
});

/** What the monitor shows right now. */
export function displayRhythm(state: SimState): DisplayRhythm {
  if (!state.monitorAttached) return 'no-monitor';
  if (state.phase === 'rosc') return 'sinus';
  if (state.compressionsOn && state.shocksDelivered > 0 && !state.rhythmKnown) {
    return 'artifact';
  }
  if (state.compressionsOn && state.t - state.cycleStartedAt > 5 && state.shocksDelivered > 0) {
    // During a CPR cycle the trace is compression artifact until a check.
    return 'artifact';
  }
  return state.rhythm === 'sinus' ? 'sinus' : state.rhythm;
}

export function compressionFraction(state: SimState): number {
  if (state.arrestSeconds <= 0) return 0;
  return Math.min(1, state.compressionSeconds / state.arrestSeconds);
}

/** Seconds until the next rhythm/pulse check is due (negative = overdue). */
export function secondsToRhythmCheck(state: SimState): number {
  return state.cycleStartedAt + CYCLE_SECONDS - state.t;
}

/**
 * Apply a learner action. `causeId` is required for 'checkCauses'
 * (the screen opens the Hs & Ts choices first). Returns a new state;
 * the input state is not mutated.
 */
export function applyAction(input: SimState, action: ActionId, causeId?: string): SimState {
  const state = clone(input);
  if (state.phase === 'ended') return state;
  const t = state.t;

  switch (action) {
    case 'checkResponse': {
      if (state.recognizedAt !== null) {
        say(
          state,
          'info',
          'Already assessed: unresponsive, not breathing normally, no pulse.',
          'تم التقييم بالفعل: لا استجابة، لا تنفس طبيعي، لا نبض.',
        );
      } else {
        state.recognizedAt = t;
        say(
          state,
          'good',
          'Unresponsive, no normal breathing, no pulse within 10 seconds — cardiac arrest recognised.',
          'لا استجابة، لا تنفس طبيعي، لا نبض خلال 10 ثوانٍ — تم التعرف على توقف القلب.',
        );
      }
      break;
    }
    case 'callHelp': {
      if (state.helpCalledAt !== null) {
        say(state, 'info', 'The code team is already on the way.', 'فريق الكود في الطريق بالفعل.');
      } else {
        state.helpCalledAt = t;
        say(
          state,
          'good',
          'Help called — code team and defibrillator are coming. Do not leave the patient.',
          'تم طلب المساعدة — فريق الكود وجهاز الصدمات قادمان. لا تترك المريض.',
        );
      }
      break;
    }
    case 'toggleCompressions': {
      if (state.phase === 'rosc') {
        say(
          state,
          'warn',
          'ROSC achieved — compressions are no longer needed. Monitor and support ABCs.',
          'عاد النبض — لم تعد الضغطات لازمة. راقب وادعم مجرى الهواء والتنفس والدورة الدموية.',
        );
        break;
      }
      state.compressionsOn = !state.compressionsOn;
      if (state.compressionsOn) {
        if (state.compressionsStartedAt === null) {
          state.compressionsStartedAt = t;
          say(
            state,
            'good',
            'Compressions started: 100–120/min, 5–6 cm deep, full recoil, minimal interruptions.',
            'بدأت الضغطات: 100–120/دقيقة، عمق 5–6 سم، ارتداد كامل، أقل انقطاع ممكن.',
          );
          if (state.recognizedAt === null) {
            say(
              state,
              'warn',
              'You started compressions before a formal check — recognition is still scored. Assess responsiveness, breathing and pulse (≤10 s).',
              'بدأت الضغطات قبل فحص رسمي — التعرف على التوقف ما زال يُقيَّم. افحص الاستجابة والتنفس والنبض (≤10 ثوانٍ).',
            );
          }
        } else {
          say(
            state,
            'good',
            'Compressions resumed. Minimise every pause.',
            'استؤنفت الضغطات. قلّل كل توقف إلى الحد الأدنى.',
          );
        }
      } else {
        say(
          state,
          'warn',
          'Compressions paused — perfusion and ETCO2 will fall. Resume as soon as possible.',
          'توقفت الضغطات — سينخفض الإرواء وثاني أكسيد الكربون الزفيري. استأنف بأسرع ما يمكن.',
        );
      }
      break;
    }
    case 'attachMonitor': {
      if (state.monitorAttached) {
        say(
          state,
          'info',
          'Monitor/defibrillator pads are already attached.',
          'أقطاب المراقبة/الصدمات مركّبة بالفعل.',
        );
      } else {
        state.monitorAttached = true;
        state.monitorAttachedAt = t;
        state.rhythmKnown = true;
        say(
          state,
          'good',
          state.rhythm === 'vf'
            ? 'Monitor attached: ventricular fibrillation — a shockable rhythm. Charge the defibrillator while compressions continue.'
            : 'Monitor attached: organised rhythm without a pulse (PEA) — not shockable.',
          state.rhythm === 'vf'
            ? 'تم تركيب المراقبة: رجفان بطيني — نظم قابل للصدمة. اشحن جهاز الصدمات أثناء استمرار الضغطات.'
            : 'تم تركيب المراقبة: نظم منظّم بلا نبض (PEA) — غير قابل للصدمة.',
        );
      }
      break;
    }
    case 'rhythmCheck': {
      if (!state.monitorAttached) {
        say(
          state,
          'warn',
          'Attach the monitor/defibrillator first — you cannot check a rhythm you cannot see.',
          'ركّب المراقبة/جهاز الصدمات أولاً — لا يمكنك فحص نظم لا تراه.',
        );
        break;
      }
      if (state.phase === 'rosc') {
        say(
          state,
          'info',
          'Sinus rhythm with a pulse — ROSC. Continue post-resuscitation monitoring.',
          'نظم جيبي مع نبض — عاد النبض. واصل مراقبة ما بعد الإنعاش.',
        );
        break;
      }
      state.compressionsOn = false;
      state.rhythmKnown = true;
      state.cycleStartedAt = t;
      if (state.rhythm === 'vf') {
        say(
          state,
          'warn',
          'Rhythm check: still VF, no pulse. Shock now, then resume compressions immediately.',
          'فحص النظم: ما زال رجفاناً بطينياً، لا نبض. أعطِ صدمة الآن ثم استأنف الضغطات فوراً.',
        );
      } else {
        say(
          state,
          'warn',
          'Rhythm check: organised rhythm, no pulse — PEA. Do NOT shock. Resume compressions, give epinephrine, treat reversible causes.',
          'فحص النظم: نظم منظّم بلا نبض — PEA. لا تعطِ صدمة. استأنف الضغطات، أعطِ الأدرينالين، وعالج الأسباب القابلة للعلاج.',
        );
      }
      break;
    }
    case 'shock': {
      if (state.phase === 'rosc') {
        state.unsafeShocks += 1;
        say(
          state,
          'bad',
          'Unsafe: never shock a patient with ROSC and a pulse.',
          'غير آمن: لا تصدم أبداً مريضاً عاد نبضه.',
        );
        break;
      }
      if (!state.monitorAttached || !state.rhythmKnown) {
        state.unsafeShocks += 1;
        say(
          state,
          'bad',
          'Unsafe: identify the rhythm on the monitor before shocking. Attach pads and check first.',
          'غير آمن: حدّد النظم على المراقبة قبل الصدمة. ركّب الأقطاب وافحص أولاً.',
        );
        break;
      }
      if (state.rhythm !== 'vf') {
        state.unsafeShocks += 1;
        say(
          state,
          'bad',
          'PEA is not shockable — a shock will not help and interrupts compressions. CPR, epinephrine and reversible causes are the treatment.',
          'PEA غير قابل للصدمة — الصدمة لن تفيد وتقطع الضغطات. العلاج هو الضغطات والأدرينالين وعلاج الأسباب.',
        );
        break;
      }
      state.shocksDelivered += 1;
      if (state.firstShockAt === null) state.firstShockAt = t;
      state.cycleStartedAt = t;
      state.rhythmKnown = false;
      const perfusionOk = state.vitals.perfusion >= 40;
      if (state.shocksDelivered >= 2 && perfusionOk) {
        state.rhythm = 'pea';
        state.peaSince = t;
        say(
          state,
          'good',
          'Shock delivered. Resume compressions immediately for 2 minutes — do not check the rhythm yet. The organised rhythm will be assessed at the next check.',
          'تمت الصدمة. استأنف الضغطات فوراً لدقيقتين — لا تفحص النظم بعد. سيُقيَّم النظم المنظّم في الفحص التالي.',
        );
      } else if (state.shocksDelivered >= 2 && !perfusionOk) {
        say(
          state,
          'warn',
          'Shock delivered, but perfusion was low — VF is likely to persist. Resume compressions immediately and improve quality before the next check.',
          'تمت الصدمة لكن الإرواء كان منخفضاً — غالباً سيستمر الرجفان. استأنف الضغطات فوراً وحسّن جودتها قبل الفحص التالي.',
        );
      } else {
        say(
          state,
          'good',
          'Shock delivered for VF. Resume compressions immediately for 2 minutes before the next rhythm check.',
          'تمت الصدمة للرجفان البطيني. استأنف الضغطات فوراً لدقيقتين قبل فحص النظم التالي.',
        );
      }
      break;
    }
    case 'epinephrine': {
      if (state.phase === 'rosc') {
        say(
          state,
          'warn',
          'ROSC achieved — arrest-dose epinephrine is no longer indicated. Post-resuscitation care is directed by the team leader.',
          'عاد النبض — لم يعد أدرينالين التوقف مطلوباً. رعاية ما بعد الإنعاش بتوجيه قائد الفريق.',
        );
        break;
      }
      const last = state.epinephrineDoses[state.epinephrineDoses.length - 1];
      if (last !== undefined && t - last < EPINEPHRINE_MIN_INTERVAL) {
        state.mistimedEpinephrine += 1;
        say(
          state,
          'warn',
          `Too soon: epinephrine 1 mg IV is repeated every 3–5 minutes. Last dose was ${Math.round(t - last)} s ago — this dose is not counted as correctly timed.`,
          `مبكر جداً: يُكرَّر الأدرينالين 1 ملغ وريدياً كل 3–5 دقائق. آخر جرعة منذ ${Math.round(t - last)} ثانية — لا تُحسب هذه الجرعة صحيحة التوقيت.`,
        );
        state.epinephrineDoses = [...state.epinephrineDoses, t];
        break;
      }
      state.epinephrineDoses = [...state.epinephrineDoses, t];
      if (state.rhythm === 'vf' && state.shocksDelivered < 2) {
        state.mistimedEpinephrine += 1;
        say(
          state,
          'warn',
          'Epinephrine given, but in VF defibrillation comes first — epinephrine is taught after the second shock, then every 3–5 minutes. Do not delay shocks for drugs.',
          'أُعطي الأدرينالين، لكن في الرجفان البطيني الصدمة أولاً — يُعطى الأدرينالين بعد الصدمة الثانية ثم كل 3–5 دقائق. لا تؤخر الصدمات من أجل الأدوية.',
        );
      } else {
        say(
          state,
          'good',
          'Epinephrine 1 mg IV given. Repeat every 3–5 minutes while arrest continues; keep compressions going.',
          'أُعطي الأدرينالين 1 ملغ وريدياً. كرّره كل 3–5 دقائق ما دام التوقف مستمراً، وواصل الضغطات.',
        );
      }
      break;
    }
    case 'ventilate': {
      if (state.ventilating) {
        say(
          state,
          'info',
          'Bag-valve-mask ventilation with oxygen is already running. Avoid hyperventilation.',
          'التهوية بالكيس والقناع مع الأكسجين جارية بالفعل. تجنّب فرط التهوية.',
        );
      } else {
        state.ventilating = true;
        if (state.ventilatedAt === null) state.ventilatedAt = t;
        say(
          state,
          'good',
          'Ventilating with bag-valve mask + oxygen. With compressions, avoid hyperventilation — it reduces venous return.',
          'التهوية بالكيس والقناع + أكسجين. مع الضغطات تجنّب فرط التهوية — يقلّل العود الوريدي.',
        );
      }
      break;
    }
    case 'checkCauses': {
      const option = CAUSE_OPTIONS.find((o) => o.id === causeId);
      if (!option) {
        say(
          state,
          'info',
          'Review the Hs & Ts: hypoxia, hypovolemia, hypo/hyperkalemia, hypothermia, toxins, tamponade, tension pneumothorax, thrombosis.',
          'راجع الأسباب: نقص الأكسجين، نقص الحجم، اضطراب البوتاسيوم، انخفاض الحرارة، السموم، الاندحاس، الاسترواح الصدري الضاغط، الجلطات.',
        );
        break;
      }
      say(state, option.correct ? 'good' : 'warn', option.feedback.en, option.feedback.ar);
      if (option.correct && state.causeTreatedAt === null) {
        state.causeTreatedAt = t;
      }
      break;
    }
  }
  return state;
}

/** Advance the simulation clock. Pure; input state is not mutated. */
export function tick(input: SimState, dt: number): SimState {
  if (dt <= 0 || input.phase === 'ended') return input;
  const state = clone(input);
  state.t += dt;

  if (state.phase === 'arrest') {
    state.arrestSeconds += dt;
    if (state.compressionsOn) state.compressionSeconds += dt;
  }

  const lastEpi = state.epinephrineDoses[state.epinephrineDoses.length - 1];
  state.vitals = tickVitals(
    state.vitals,
    {
      rhythm: state.rhythm,
      compressionsOn: state.compressionsOn,
      ventilating: state.ventilating,
      secondsSinceEpinephrine: lastEpi === undefined ? null : state.t - lastEpi,
    },
    dt,
  );

  // ROSC gate (deterministic teaching model): organised rhythm +
  // epinephrine given + reversible cause addressed + sustained
  // perfusion from good compressions.
  if (
    state.phase === 'arrest' &&
    state.rhythm === 'pea' &&
    state.peaSince !== null &&
    state.t - state.peaSince >= 45 &&
    state.epinephrineDoses.length >= 1 &&
    state.causeTreatedAt !== null &&
    state.vitals.perfusion >= 55
  ) {
    state.phase = 'rosc';
    state.rhythm = 'sinus';
    state.roscAt = state.t;
    state.compressionsOn = false;
    say(
      state,
      'good',
      'ETCO2 jumps and a pulse is palpable — ROSC. Stop compressions, support ABCs, 12-lead ECG and post-resuscitation care per local protocol.',
      'قفز ثاني أكسيد الكربون الزفيري وأصبح النبض محسوساً — عاد النبض. أوقف الضغطات، ادعم مجرى الهواء والتنفس والدورة الدموية، تخطيط قلب 12 مسرى ورعاية ما بعد الإنعاش حسب البروتوكول المحلي.',
    );
  }

  if (state.phase === 'arrest' && state.t >= MAX_SIM_SECONDS) {
    state.phase = 'ended';
    state.endedAt = state.t;
    say(
      state,
      'info',
      'Scenario window ended without ROSC. In a real arrest the team continues per local protocol and senior decision — review the debrief for what to improve.',
      'انتهت نافذة السيناريو دون عودة النبض. في التوقف الحقيقي يواصل الفريق حسب البروتوكول المحلي وقرار الأقدم — راجع التقييم لتعرف ما يجب تحسينه.',
    );
  }
  return state;
}

/** Learner ends the scenario early (or finishes after ROSC). */
export function endScenario(input: SimState): SimState {
  if (input.phase === 'ended') return input;
  const state = clone(input);
  state.phase = 'ended';
  state.endedAt = state.t;
  return state;
}

/** Next-step guidance prompt, derived from the checklist. */
export function nextPrompt(state: SimState): Bilingual {
  if (state.phase === 'rosc') {
    return { en: 'ROSC — finish to see your debrief.', ar: 'عاد النبض — أنهِ لترى تقييمك.' };
  }
  if (state.phase === 'ended') {
    return { en: 'Scenario ended — review your debrief.', ar: 'انتهى السيناريو — راجع تقييمك.' };
  }
  if (state.recognizedAt === null) {
    return {
      en: 'Check responsiveness, breathing and pulse (≤10 s).',
      ar: 'افحص الاستجابة والتنفس والنبض (≤10 ثوانٍ).',
    };
  }
  if (state.helpCalledAt === null) {
    return { en: 'Call for help / activate the code team.', ar: 'اطلب المساعدة / فعّل فريق الكود.' };
  }
  if (state.compressionsStartedAt === null) {
    return { en: 'Start chest compressions now.', ar: 'ابدأ الضغطات الصدرية الآن.' };
  }
  if (!state.monitorAttached) {
    return {
      en: 'Attach the monitor/defibrillator without stopping compressions.',
      ar: 'ركّب المراقبة/جهاز الصدمات دون إيقاف الضغطات.',
    };
  }
  if (state.rhythm === 'vf' && state.rhythmKnown) {
    return {
      en: 'VF is shockable — deliver a shock, then resume compressions immediately.',
      ar: 'الرجفان البطيني قابل للصدمة — أعطِ صدمة ثم استأنف الضغطات فوراً.',
    };
  }
  if (!state.compressionsOn) {
    return {
      en: 'Resume compressions — every pause drops perfusion.',
      ar: 'استأنف الضغطات — كل توقف يخفض الإرواء.',
    };
  }
  if (state.rhythm === 'pea' && state.rhythmKnown && state.epinephrineDoses.length === 0) {
    return {
      en: 'PEA: epinephrine 1 mg IV as soon as possible, keep compressing.',
      ar: 'PEA: أدرينالين 1 ملغ وريدياً بأسرع ما يمكن، وواصل الضغطات.',
    };
  }
  if (state.causeTreatedAt === null && state.shocksDelivered >= 1) {
    return {
      en: 'Think reversible causes (Hs & Ts) — check the chart clues.',
      ar: 'فكّر في الأسباب القابلة للعلاج — افحص أدلة الملف.',
    };
  }
  if (secondsToRhythmCheck(state) <= 0) {
    return {
      en: 'Two minutes are up — brief rhythm & pulse check.',
      ar: 'مرّت دقيقتان — فحص قصير للنظم والنبض.',
    };
  }
  return {
    en: 'Continue high-quality compressions until the next rhythm check.',
    ar: 'واصل ضغطات عالية الجودة حتى فحص النظم التالي.',
  };
}

export interface DecisionScore {
  id: string;
  label: Bilingual;
  points: number;
  maxPoints: number;
  detail: Bilingual;
}

export interface ScoreReport {
  total: number;
  maxTotal: number;
  decisions: DecisionScore[];
  outcome: 'rosc' | 'no-rosc';
  compressionFraction: number;
}

const timed = (at: number | null, fullBy: number, halfBy: number, max: number): number =>
  at === null ? 0 : at <= fullBy ? max : at <= halfBy ? Math.round(max / 2) : Math.round(max / 4);

const atText = (at: number | null): Bilingual =>
  at === null
    ? { en: 'Not done', ar: 'لم يُنفَّذ' }
    : { en: `Done at ${Math.round(at)} s`, ar: `نُفِّذ عند ${Math.round(at)} ثانية` };

/** Per-decision scoring for the debrief. Max total = 100. */
export function scoreScenario(state: SimState): ScoreReport {
  const fraction = compressionFraction(state);
  const epiInWindow = state.epinephrineDoses.length > 0 && state.mistimedEpinephrine === 0;
  const epiPartial = state.epinephrineDoses.length > 0 && !epiInWindow;

  const decisions: DecisionScore[] = [
    {
      id: 'recognize',
      label: { en: 'Recognise arrest (≤10 s check)', ar: 'التعرف على التوقف (فحص ≤10 ثوانٍ)' },
      points: timed(state.recognizedAt, 30, 60, 10),
      maxPoints: 10,
      detail: atText(state.recognizedAt),
    },
    {
      id: 'call-help',
      label: { en: 'Call for help / code team', ar: 'طلب المساعدة / فريق الكود' },
      points: timed(state.helpCalledAt, 60, 120, 10),
      maxPoints: 10,
      detail: atText(state.helpCalledAt),
    },
    {
      id: 'compressions-start',
      label: { en: 'Start compressions early', ar: 'بدء الضغطات مبكراً' },
      points: timed(state.compressionsStartedAt, 60, 120, 15),
      maxPoints: 15,
      detail: atText(state.compressionsStartedAt),
    },
    {
      id: 'compression-fraction',
      label: { en: 'Compression fraction ≥80%', ar: 'نسبة وقت الضغطات ≥80٪' },
      points: Math.round(Math.min(1, fraction / 0.8) * 10),
      maxPoints: 10,
      detail: {
        en: `${Math.round(fraction * 100)}% of arrest time`,
        ar: `${Math.round(fraction * 100)}٪ من وقت التوقف`,
      },
    },
    {
      id: 'rhythm-id',
      label: { en: 'Attach monitor & identify rhythm', ar: 'تركيب المراقبة وتحديد النظم' },
      points: timed(state.monitorAttachedAt, 120, 240, 10),
      maxPoints: 10,
      detail: atText(state.monitorAttachedAt),
    },
    {
      id: 'defibrillation',
      label: { en: 'Defibrillate VF early', ar: 'صدمة مبكرة للرجفان البطيني' },
      points: timed(state.firstShockAt, 180, 300, 15),
      maxPoints: 15,
      detail: {
        en:
          state.firstShockAt === null
            ? 'No shock delivered'
            : `First shock at ${Math.round(state.firstShockAt)} s · ${state.shocksDelivered} shock(s) total`,
        ar:
          state.firstShockAt === null
            ? 'لم تُعطَ أي صدمة'
            : `أول صدمة عند ${Math.round(state.firstShockAt)} ثانية · مجموع الصدمات ${state.shocksDelivered}`,
      },
    },
    {
      id: 'epinephrine',
      label: {
        en: 'Epinephrine 1 mg IV timing (after 2nd shock / ASAP in PEA, q3–5 min)',
        ar: 'توقيت الأدرينالين 1 ملغ وريدياً (بعد الصدمة الثانية / بأسرع ما يمكن في PEA، كل 3–5 دقائق)',
      },
      points: epiInWindow ? 10 : epiPartial ? 5 : 0,
      maxPoints: 10,
      detail: {
        en:
          state.epinephrineDoses.length === 0
            ? 'Not given'
            : `${state.epinephrineDoses.length} dose(s)${state.mistimedEpinephrine > 0 ? `, ${state.mistimedEpinephrine} mistimed` : ', correctly timed'}`,
        ar:
          state.epinephrineDoses.length === 0
            ? 'لم يُعطَ'
            : `${state.epinephrineDoses.length} جرعة${state.mistimedEpinephrine > 0 ? `، منها ${state.mistimedEpinephrine} بتوقيت خاطئ` : ' بتوقيت صحيح'}`,
      },
    },
    {
      id: 'ventilation',
      label: { en: 'Ventilate with BVM + O₂', ar: 'التهوية بالكيس والقناع + أكسجين' },
      points: timed(state.ventilatedAt, 180, 360, 5),
      maxPoints: 5,
      detail: atText(state.ventilatedAt),
    },
    {
      id: 'reversible-cause',
      label: { en: 'Identify & flag reversible cause', ar: 'تحديد السبب القابل للعلاج وإبلاغه' },
      points: state.causeTreatedAt === null ? 0 : 10,
      maxPoints: 10,
      detail:
        state.causeTreatedAt === null
          ? { en: 'Hypokalemia (K⁺ 2.8) was not flagged', ar: 'لم يُبلَّغ عن نقص البوتاسيوم (2.8)' }
          : atText(state.causeTreatedAt),
    },
    {
      id: 'shock-safety',
      label: {
        en: 'Shock safety (never shock PEA / ROSC / unknown rhythm)',
        ar: 'سلامة الصدمة (لا صدمة في PEA / بعد عودة النبض / نظم مجهول)',
      },
      points: state.unsafeShocks === 0 ? 5 : 0,
      maxPoints: 5,
      detail: {
        en:
          state.unsafeShocks === 0
            ? 'No unsafe shocks'
            : `${state.unsafeShocks} unsafe shock attempt(s)`,
        ar:
          state.unsafeShocks === 0
            ? 'لا صدمات غير آمنة'
            : `${state.unsafeShocks} محاولة صدمة غير آمنة`,
      },
    },
  ];

  return {
    total: decisions.reduce((sum, d) => sum + d.points, 0),
    maxTotal: decisions.reduce((sum, d) => sum + d.maxPoints, 0),
    decisions,
    outcome: state.roscAt !== null ? 'rosc' : 'no-rosc',
    compressionFraction: fraction,
  };
}
