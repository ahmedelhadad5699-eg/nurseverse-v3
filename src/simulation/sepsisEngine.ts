/**
 * NurseVerse V3 — Sepsis scenario engine (goal 10 foundation,
 * second playable scenario).
 *
 * Deterministic, pure state machine in the same style as the Code
 * Blue engine (engine.ts): same actions at the same simulation
 * times always produce the same vitals, feedback and score, so the
 * debrief is explainable. Vitals are a teaching model derived from
 * elapsed time and treatment timestamps — not a physiological
 * prediction for any real patient. Times are simulation-seconds;
 * the screen runs the clock at 30× real time and says so, because
 * the teaching window is the first hour.
 */
import type { Bilingual } from './scenario';
import { SOURCE_OPTIONS, type SepsisActionId } from './sepsisScenario';
import type { DecisionScore, Feedback, FeedbackKind } from './engine';

export type SepsisPhase = 'active' | 'stabilising' | 'ended';

export interface SepsisVitals {
  heartRate: number;
  respiratoryRate: number;
  systolicBp: number;
  diastolicBp: number;
  meanArterialPressure: number;
  spo2: number;
  temperatureC: number;
  /** Simulated lactate; null until sampled and resulted. */
  lactate: number | null;
  /** Simulated urine output; null until monitoring is started. */
  urineOutputMlPerHour: number | null;
}

export interface SepsisState {
  phase: SepsisPhase;
  /** Elapsed simulation-seconds. */
  t: number;
  // Checklist timestamps (simulation-seconds), null = not done.
  assessedAt: number | null;
  escalatedAt: number | null;
  oxygenAt: number | null;
  culturesLactateAt: number | null;
  /** Order recorded at action time (timestamps alone cannot show it). */
  culturesBeforeAntibiotics: boolean | null;
  antibioticsAt: number | null;
  fluidsAt: number | null;
  urineMonitoringAt: number | null;
  sourceIdentifiedAt: number | null;
  firstReassessAt: number | null;
  reassessCount: number;
  /** Cultures taken after antibiotics, or treatment before assessment. */
  sequenceIssues: number;
  stabilisingAt: number | null;
  endedAt: number | null;
  warnedAt30Min: boolean;
  warnedAt60Min: boolean;
  feedback: Feedback[];
}

/** 90 simulation-minutes, then debrief. */
export const SEPSIS_MAX_SECONDS = 5400;
/** First-hour bundle teaching window. */
export const SEPSIS_BUNDLE_WINDOW_SECONDS = 3600;

export function createSepsisScenario(): SepsisState {
  return {
    phase: 'active',
    t: 0,
    assessedAt: null,
    escalatedAt: null,
    oxygenAt: null,
    culturesLactateAt: null,
    culturesBeforeAntibiotics: null,
    antibioticsAt: null,
    fluidsAt: null,
    urineMonitoringAt: null,
    sourceIdentifiedAt: null,
    firstReassessAt: null,
    reassessCount: 0,
    sequenceIssues: 0,
    stabilisingAt: null,
    endedAt: null,
    warnedAt30Min: false,
    warnedAt60Min: false,
    feedback: [
      {
        t: 0,
        kind: 'info',
        text: {
          en: 'The call bell rings: new confusion, fast breathing, mottled knees, very little urine. Act — the clock is running.',
          ar: 'يرن جرس الاستدعاء: تشوش جديد، تنفس سريع، ركب مبرقشة، بول قليل جداً. تصرّف — الساعة تعمل.',
        },
      },
    ],
  };
}

function say(state: SepsisState, kind: FeedbackKind, en: string, ar: string): void {
  state.feedback = [...state.feedback, { t: state.t, kind, text: { en, ar } }];
}

const clone = (state: SepsisState): SepsisState => ({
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
 * timestamps. Untreated, the patient deteriorates over the first
 * hour; oxygen, fluids and (with a delay) antibiotics each pull
 * the numbers back. Deterministic — no randomness anywhere.
 */
export function sepsisVitals(state: SepsisState): SepsisVitals {
  const t = state.t;
  // Deterioration accrues until antibiotics start, then freezes.
  const deterioration = clamp01(Math.min(t, state.antibioticsAt ?? t) / 3600);
  const oxygenEffect = ramp(t, state.oxygenAt, 300);
  const fluidsEffect = ramp(t, state.fluidsAt, 900);
  // Antibiotic effect is delayed: nothing for 20 min, then ramps.
  const antibioticsEffect =
    state.antibioticsAt === null ? 0 : clamp01((t - state.antibioticsAt - 1200) / 1800);

  const heartRate = Math.round(
    118 + 16 * deterioration - 8 * fluidsEffect - 12 * antibioticsEffect,
  );
  const respiratoryRate = Math.round(
    26 + 7 * deterioration - 2 * oxygenEffect - 5 * antibioticsEffect,
  );
  const systolicBp = Math.round(
    96 - 20 * deterioration + 13 * fluidsEffect + 7 * antibioticsEffect,
  );
  const diastolicBp = Math.max(30, systolicBp - 38);
  const spo2 = Math.round(93 - 5 * deterioration + 4 * oxygenEffect + 2 * antibioticsEffect);
  const temperatureC = Math.round((38.9 + 0.4 * deterioration - 0.6 * antibioticsEffect) * 10) / 10;

  let lactate: number | null = null;
  if (state.culturesLactateAt !== null && t >= state.culturesLactateAt + 600) {
    const treatedLongEnough =
      state.fluidsAt !== null &&
      state.antibioticsAt !== null &&
      t >= Math.max(state.fluidsAt, state.antibioticsAt) + 1800;
    lactate = treatedLongEnough ? 2.4 : 3.4;
  }

  const urineOutputMlPerHour =
    state.urineMonitoringAt === null ? null : Math.round(15 + 22 * ramp(t, state.fluidsAt, 1800));

  return {
    heartRate,
    respiratoryRate,
    systolicBp,
    diastolicBp,
    meanArterialPressure: Math.round((systolicBp + 2 * diastolicBp) / 3),
    spo2: Math.min(100, spo2),
    temperatureC,
    lactate,
    urineOutputMlPerHour,
  };
}

/** Core bundle complete (escalate + oxygen + antibiotics + fluids). */
export function sepsisCoreComplete(state: SepsisState): boolean {
  return (
    state.escalatedAt !== null &&
    state.oxygenAt !== null &&
    state.antibioticsAt !== null &&
    state.fluidsAt !== null
  );
}

function coreCompletedAt(state: SepsisState): number | null {
  if (!sepsisCoreComplete(state)) return null;
  return Math.max(
    state.escalatedAt as number,
    state.oxygenAt as number,
    state.antibioticsAt as number,
    state.fluidsAt as number,
  );
}

/**
 * Apply a learner action. `sourceId` is required for
 * 'identifySource' (the screen opens the source choices first).
 * Returns a new state; the input state is not mutated.
 */
export function applySepsisAction(
  input: SepsisState,
  action: SepsisActionId,
  sourceId?: string,
): SepsisState {
  const state = clone(input);
  if (state.phase === 'ended') return state;
  const t = state.t;
  const beforeAssessment = state.assessedAt === null;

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
          'ABCDE + vitals: RR 26, SpO₂ 93% on air, HR 118, BP 96/58, temp 38.9 °C, new confusion, low urine output. Suspected infection + organ-dysfunction signs — treat as sepsis until a senior says otherwise.',
          'ABCDE + العلامات: تنفس 26، تشبع 93٪ على الهواء، نبض 118، ضغط 96/58، حرارة 38.9، تشوش جديد، بول قليل. عدوى مشتبه بها + علامات خلل أعضاء — تعامل كإنتان حتى يقول الأقدم غير ذلك.',
        );
      }
      break;
    }
    case 'escalate': {
      if (state.escalatedAt !== null) {
        say(
          state,
          'info',
          'Senior / rapid-response team already escalated to. Update them with any change.',
          'تم التصعيد للأقدم / فريق الاستجابة بالفعل. حدّثهم بأي تغيير.',
        );
      } else {
        state.escalatedAt = t;
        if (beforeAssessment) {
          state.sequenceIssues += 1;
          say(
            state,
            'warn',
            'Escalated, but without an ABCDE assessment your SBAR has no numbers. Assess now and call back with the vitals.',
            'تم التصعيد، لكن دون تقييم ABCDE لا أرقام في بلاغك. قيّم الآن واتصل مجدداً بالعلامات الحيوية.',
          );
        } else {
          say(
            state,
            'good',
            'Escalated with SBAR: “I suspect sepsis” + vitals + what you need. Senior help is coming — keep treating, do not wait idle.',
            'تم التصعيد بـ SBAR: «أشتبه في إنتان» + العلامات + ما تحتاجه. مساعدة الأقدم قادمة — واصل العلاج ولا تنتظر دون عمل.',
          );
        }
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
          'Oxygen started and titrated to the local target range. Watch respiratory rate, SpO₂ and work of breathing.',
          'بدأ الأكسجين وعُوير حسب النطاق المحلي المستهدف. راقب معدل التنفس والتشبع وجهد التنفس.',
        );
      }
      break;
    }
    case 'culturesLactate': {
      if (state.culturesLactateAt !== null) {
        say(
          state,
          'info',
          'Blood cultures and lactate already taken. The lactate result appears on the monitor when it is back.',
          'أُخذت مزارع الدم واللاكتات بالفعل. تظهر نتيجة اللاكتات على المراقبة عند عودتها.',
        );
      } else {
        state.culturesLactateAt = t;
        state.culturesBeforeAntibiotics = state.antibioticsAt === null;
        if (state.antibioticsAt !== null) {
          state.sequenceIssues += 1;
          say(
            state,
            'warn',
            'Cultures taken after antibiotics — they may be sterilised and less useful. Ideally cultures come first, but only when they do not delay antibiotics. Lactate still matters.',
            'أُخذت المزارع بعد المضادات — قد تكون عقيمة وأقل فائدة. الأفضل أن تسبق المزارع المضادات، بشرط ألا تؤخرها. اللاكتات ما زال مهماً.',
          );
        } else {
          say(
            state,
            'good',
            'Blood cultures + lactate taken before antibiotics, without delaying them. Secure IV access while you are there.',
            'أُخذت مزارع الدم + اللاكتات قبل المضادات ودون تأخيرها. أمّن منفذاً وريدياً أثناء ذلك.',
          );
        }
      }
      break;
    }
    case 'antibiotics': {
      if (state.antibioticsAt !== null) {
        say(
          state,
          'info',
          'Prescribed antibiotics already given. Document time, drug and allergy check per local policy.',
          'أُعطيت المضادات الموصوفة بالفعل. وثّق الوقت والدواء وفحص الحساسية حسب السياسة المحلية.',
        );
      } else {
        state.antibioticsAt = t;
        if (beforeAssessment) {
          state.sequenceIssues += 1;
          say(
            state,
            'warn',
            'Antibiotics given before a recorded assessment — allergy, prescription and baseline vitals must be checked first. Assess now and document.',
            'أُعطيت المضادات قبل تقييم مسجل — يجب فحص الحساسية والوصفة والعلامات الأساسية أولاً. قيّم الآن ووثّق.',
          );
        } else if (state.culturesLactateAt === null) {
          say(
            state,
            'warn',
            'Antibiotics given without cultures/lactate first. Do not delay antibiotics for sampling — but take cultures and lactate now and tell the senior.',
            'أُعطيت المضادات دون مزارع/لاكتات قبلها. لا تؤخر المضادات من أجل العينات — لكن خذ المزارع واللاكتات الآن وأبلغ الأقدم.',
          );
        } else {
          say(
            state,
            'good',
            'Prescribed antibiotics given per local protocol after allergy and prescription checks. Note the time — the first-hour clock is satisfied for this step.',
            'أُعطيت المضادات الموصوفة حسب البروتوكول المحلي بعد فحص الحساسية والوصفة. سجّل الوقت — اكتملت هذه الخطوة ضمن الساعة الأولى.',
          );
        }
      }
      break;
    }
    case 'fluids': {
      if (state.fluidsAt !== null) {
        say(
          state,
          'info',
          'Prescribed fluids already running. Keep reassessing BP, lungs, urine output and fluid balance before any further bolus.',
          'السوائل الموصوفة جارية بالفعل. واصل إعادة تقييم الضغط والرئتين والبول وتوازن السوائل قبل أي دفعة أخرى.',
        );
      } else {
        state.fluidsAt = t;
        if (beforeAssessment) {
          state.sequenceIssues += 1;
          say(
            state,
            'warn',
            'Fluids started before a recorded assessment — contraindications and baseline observations come first. Assess now, especially lungs and BP.',
            'بدأت السوائل قبل تقييم مسجل — موانع الاستعمال والملاحظات الأساسية أولاً. قيّم الآن، خاصة الرئتين والضغط.',
          );
        } else {
          say(
            state,
            'good',
            'Prescribed IV fluids started with reassessment planned: BP/MAP, lung sounds, urine output and fluid balance. Fluids are a drug — watch for overload.',
            'بدأت السوائل الوريدية الموصوفة مع خطة إعادة تقييم: الضغط، أصوات الرئة، كمية البول وتوازن السوائل. السوائل دواء — راقب فرط الحمل.',
          );
        }
      }
      break;
    }
    case 'urineMonitoring': {
      if (state.urineMonitoringAt !== null) {
        say(
          state,
          'info',
          'Urine output and fluid balance already being monitored hourly.',
          'كمية البول وتوازن السوائل يُراقبان كل ساعة بالفعل.',
        );
      } else {
        state.urineMonitoringAt = t;
        say(
          state,
          'good',
          'Hourly urine output + fluid-balance chart started (catheter only if indicated). Falling output is an organ-dysfunction signal — report it.',
          'بدأت مراقبة البول كل ساعة + جدول توازن السوائل (القسطرة عند الحاجة فقط). انخفاض الكمية علامة خلل أعضاء — أبلغ عنه.',
        );
      }
      break;
    }
    case 'identifySource': {
      const option = SOURCE_OPTIONS.find((o) => o.id === sourceId);
      if (!option) {
        say(
          state,
          'info',
          'Think source: chest, urinary, abdomen, skin/soft tissue, line, wound. Use the stem clues.',
          'فكّر في المصدر: صدر، بول، بطن، جلد/أنسجة رخوة، قسطرة، جرح. استخدم أدلة الحالة.',
        );
        break;
      }
      say(state, option.correct ? 'good' : 'warn', option.feedback.en, option.feedback.ar);
      if (option.correct && state.sourceIdentifiedAt === null) {
        state.sourceIdentifiedAt = t;
      }
      break;
    }
    case 'reassess': {
      state.reassessCount += 1;
      if (state.firstReassessAt === null) state.firstReassessAt = t;
      const v = sepsisVitals(state);
      const improving = sepsisCoreComplete(state);
      say(
        state,
        improving ? 'good' : 'warn',
        `Reassessment: HR ${v.heartRate}, RR ${v.respiratoryRate}, BP ${v.systolicBp}/${v.diastolicBp} (MAP ${v.meanArterialPressure}), SpO₂ ${v.spo2}%, temp ${v.temperatureC} °C${v.lactate !== null ? `, lactate ${v.lactate} mmol/L (simulated)` : ''}. ${improving ? 'Core bundle is in — keep monitoring and update the senior.' : 'Core bundle is not complete yet — finish it and re-escalate if she is not improving.'}`,
        `إعادة التقييم: نبض ${v.heartRate}، تنفس ${v.respiratoryRate}، ضغط ${v.systolicBp}/${v.diastolicBp} (متوسط ${v.meanArterialPressure})، تشبع ${v.spo2}٪، حرارة ${v.temperatureC}${v.lactate !== null ? `، لاكتات ${v.lactate} (محاكاة)` : ''}. ${improving ? 'اكتملت الحزمة الأساسية — واصل المراقبة وحدّث الأقدم.' : 'الحزمة الأساسية لم تكتمل بعد — أكملها وصعّد مجدداً إن لم تتحسن.'}`,
      );
      break;
    }
  }
  return state;
}

/** Advance the simulation clock. Pure; input state is not mutated. */
export function tickSepsis(input: SepsisState, dt: number): SepsisState {
  if (dt <= 0 || input.phase === 'ended') return input;
  const state = clone(input);
  state.t += dt;

  if (!state.warnedAt30Min && state.t >= 1800 && state.antibioticsAt === null) {
    state.warnedAt30Min = true;
    say(
      state,
      'warn',
      '30 simulation-minutes gone and antibiotics are not in yet. She is deteriorating — escalate again and do not let sampling or paperwork delay treatment.',
      'مرت 30 دقيقة محاكاة والمضادات لم تُعطَ بعد. حالتها تتدهور — صعّد مجدداً ولا تدع العينات أو الأوراق تؤخر العلاج.',
    );
  }
  if (
    !state.warnedAt60Min &&
    state.t >= SEPSIS_BUNDLE_WINDOW_SECONDS &&
    !sepsisCoreComplete(state)
  ) {
    state.warnedAt60Min = true;
    say(
      state,
      'bad',
      'The first-hour window has passed with the core bundle incomplete. In a real ward this is a senior/rapid-response emergency — finish the bundle and keep reassessing.',
      'مرت نافذة الساعة الأولى والحزمة الأساسية غير مكتملة. في جناح حقيقي هذه حالة طارئة للأقدم/فريق الاستجابة — أكمل الحزمة وواصل إعادة التقييم.',
    );
  }

  // Stabilising gate (deterministic teaching model): core bundle in
  // plus 10 simulation-minutes of response time. This is a simulated
  // trend, never a promise about a real patient.
  const coreAt = coreCompletedAt(state);
  if (state.phase === 'active' && coreAt !== null && state.t >= coreAt + 600) {
    state.phase = 'stabilising';
    state.stabilisingAt = state.t;
    say(
      state,
      'good',
      'Simulated trend is stabilising: BP and SpO₂ recovering, heart and respiratory rates settling. Keep monitoring, repeat observations/lactate per protocol, and hand over clearly — real outcomes vary.',
      'اتجاه المحاكاة يستقر: الضغط والتشبع يتحسنان، والنبض والتنفس يهدآن. واصل المراقبة، كرر الملاحظات/اللاكتات حسب البروتوكول، وسلّم الحالة بوضوح — النتائج الحقيقية تختلف.',
    );
  }

  if (state.t >= SEPSIS_MAX_SECONDS) {
    state.phase = 'ended';
    state.endedAt = state.t;
    say(
      state,
      'info',
      'Scenario window ended. In a real ward, monitoring, senior review and escalation continue per local protocol — review the debrief for what to improve.',
      'انتهت نافذة السيناريو. في جناح حقيقي تستمر المراقبة ومراجعة الأقدم والتصعيد حسب البروتوكول المحلي — راجع التقييم لتعرف ما يجب تحسينه.',
    );
  }
  return state;
}

/** Learner ends the scenario early (or finishes after stabilising). */
export function endSepsisScenario(input: SepsisState): SepsisState {
  if (input.phase === 'ended') return input;
  const state = clone(input);
  state.phase = 'ended';
  state.endedAt = state.t;
  return state;
}

/** Next-step guidance prompt, derived from the checklist. */
export function nextSepsisPrompt(state: SepsisState): Bilingual {
  if (state.phase === 'stabilising') {
    return {
      en: 'Stabilising in simulation — reassess, then finish for your debrief.',
      ar: 'تستقر في المحاكاة — أعد التقييم ثم أنهِ لترى تقييمك.',
    };
  }
  if (state.phase === 'ended') {
    return { en: 'Scenario ended — review your debrief.', ar: 'انتهى السيناريو — راجع تقييمك.' };
  }
  if (state.assessedAt === null) {
    return {
      en: 'Assess ABCDE + full vitals — recognise sepsis early.',
      ar: 'قيّم ABCDE + العلامات كاملة — تعرّف على الإنتان مبكراً.',
    };
  }
  if (state.escalatedAt === null) {
    return {
      en: 'Escalate now (SBAR): say “I suspect sepsis”.',
      ar: 'صعّد الآن (SBAR): قل «أشتبه في إنتان».',
    };
  }
  if (state.oxygenAt === null) {
    return {
      en: 'Give oxygen and titrate to the local target.',
      ar: 'أعطِ الأكسجين وعايره حسب الهدف المحلي.',
    };
  }
  if (state.culturesLactateAt === null && state.antibioticsAt === null) {
    return {
      en: 'Blood cultures + lactate first — only if they do not delay antibiotics.',
      ar: 'مزارع الدم + اللاكتات أولاً — بشرط ألا تؤخر المضادات.',
    };
  }
  if (state.antibioticsAt === null) {
    return {
      en: 'Give the prescribed antibiotics per local protocol — inside the first hour.',
      ar: 'أعطِ المضادات الموصوفة حسب البروتوكول المحلي — داخل الساعة الأولى.',
    };
  }
  if (state.fluidsAt === null) {
    return {
      en: 'Start prescribed IV fluids and plan reassessment.',
      ar: 'ابدأ السوائل الوريدية الموصوفة وخطط لإعادة التقييم.',
    };
  }
  if (state.urineMonitoringAt === null) {
    return {
      en: 'Start hourly urine-output + fluid-balance monitoring.',
      ar: 'ابدأ مراقبة البول كل ساعة + توازن السوائل.',
    };
  }
  if (state.sourceIdentifiedAt === null) {
    return {
      en: 'Identify the likely source and tell the senior.',
      ar: 'حدّد المصدر المرجح وأبلغ الأقدم.',
    };
  }
  if (state.reassessCount === 0) {
    return {
      en: 'Reassess vitals and response to treatment.',
      ar: 'أعد تقييم العلامات والاستجابة للعلاج.',
    };
  }
  return {
    en: 'Keep monitoring and reassessing; re-escalate if she worsens.',
    ar: 'واصل المراقبة وإعادة التقييم؛ صعّد مجدداً إن ساءت حالتها.',
  };
}

export interface SepsisScoreReport {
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
export function scoreSepsisScenario(state: SepsisState): SepsisScoreReport {
  const culturesBeforeAntibiotics = state.culturesBeforeAntibiotics === true;
  const reassessedAfterTreatment =
    state.firstReassessAt !== null &&
    ((state.antibioticsAt !== null && state.firstReassessAt >= state.antibioticsAt) ||
      (state.fluidsAt !== null && state.firstReassessAt >= state.fluidsAt));

  const decisions: DecisionScore[] = [
    {
      id: 'recognise',
      label: {
        en: 'Recognise: ABCDE + full vitals early',
        ar: 'التعرف: ABCDE + العلامات كاملة مبكراً',
      },
      points: timed(state.assessedAt, 600, 1200, 15),
      maxPoints: 15,
      detail: atText(state.assessedAt),
    },
    {
      id: 'escalate',
      label: {
        en: 'Escalate to senior / rapid response (SBAR)',
        ar: 'التصعيد للأقدم / فريق الاستجابة (SBAR)',
      },
      points: timed(state.escalatedAt, 900, 1800, 15),
      maxPoints: 15,
      detail: atText(state.escalatedAt),
    },
    {
      id: 'oxygen',
      label: { en: 'Oxygen titrated to local target', ar: 'أكسجين معاير حسب الهدف المحلي' },
      points: timed(state.oxygenAt, 900, 1800, 10),
      maxPoints: 10,
      detail: atText(state.oxygenAt),
    },
    {
      id: 'cultures-lactate',
      label: {
        en: 'Blood cultures + lactate, before antibiotics if no delay',
        ar: 'مزارع دم + لاكتات، قبل المضادات إن لم تؤخرها',
      },
      points: timed(state.culturesLactateAt, 1800, 3600, 10) + (culturesBeforeAntibiotics ? 5 : 0),
      maxPoints: 15,
      detail: {
        en:
          state.culturesLactateAt === null
            ? 'Not taken'
            : `${atText(state.culturesLactateAt).en}${culturesBeforeAntibiotics ? ' · before antibiotics' : ' · after antibiotics'}`,
        ar:
          state.culturesLactateAt === null
            ? 'لم تُؤخذ'
            : `${atText(state.culturesLactateAt).ar}${culturesBeforeAntibiotics ? ' · قبل المضادات' : ' · بعد المضادات'}`,
      },
    },
    {
      id: 'antibiotics',
      label: {
        en: 'Prescribed antibiotics inside the first hour',
        ar: 'المضادات الموصوفة داخل الساعة الأولى',
      },
      points:
        state.antibioticsAt === null
          ? 0
          : state.antibioticsAt <= SEPSIS_BUNDLE_WINDOW_SECONDS
            ? 20
            : 10,
      maxPoints: 20,
      detail: atText(state.antibioticsAt),
    },
    {
      id: 'fluids',
      label: {
        en: 'Prescribed IV fluids + reassessment plan',
        ar: 'سوائل وريدية موصوفة + خطة إعادة تقييم',
      },
      points: timed(state.fluidsAt, 3600, 5400, 10),
      maxPoints: 10,
      detail: atText(state.fluidsAt),
    },
    {
      id: 'urine-monitoring',
      label: { en: 'Hourly urine output + fluid balance', ar: 'بول كل ساعة + توازن سوائل' },
      points: timed(state.urineMonitoringAt, 3600, 5400, 5),
      maxPoints: 5,
      detail: atText(state.urineMonitoringAt),
    },
    {
      id: 'source',
      label: { en: 'Identify the likely source (chest)', ar: 'تحديد المصدر المرجح (الصدر)' },
      points: state.sourceIdentifiedAt === null ? 0 : 5,
      maxPoints: 5,
      detail:
        state.sourceIdentifiedAt === null
          ? { en: 'Chest source was not identified', ar: 'لم يُحدَّد المصدر الصدري' }
          : atText(state.sourceIdentifiedAt),
    },
    {
      id: 'reassess',
      label: { en: 'Reassess after treatment', ar: 'إعادة التقييم بعد العلاج' },
      points: reassessedAfterTreatment ? 5 : state.reassessCount > 0 ? 2 : 0,
      maxPoints: 5,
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
