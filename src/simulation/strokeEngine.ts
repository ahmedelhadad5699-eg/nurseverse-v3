/**
 * NurseVerse V3 — Acute stroke scenario engine (fourth playable
 * scenario).
 *
 * Deterministic, pure state machine in the same style as the
 * sepsis engine (sepsisEngine.ts): same actions at the same
 * simulation times always produce the same vitals, feedback and
 * score, so the debrief is explainable. Vitals and the neuro
 * picture are a teaching model derived from elapsed time and
 * action timestamps — not a physiological prediction for any real
 * patient, and nursing actions here do not "cure" the deficit:
 * they buy the stroke team time and information. Times are
 * simulation-seconds; the screen runs the clock at 10x real time
 * and says so, because the teaching window is the first minutes.
 *
 * No doses, eligibility windows or BP/glucose thresholds are
 * modelled — recognition, escalation and not delaying imaging are
 * the lesson. Study simulation, not a clinical protocol.
 */
import type { Bilingual } from './scenario';
import type { StrokeActionId } from './strokeScenario';
import type { DecisionScore, Feedback, FeedbackKind } from './engine';

export type StrokePhase = 'active' | 'imaging' | 'ended';

export interface StrokeVitals {
  heartRate: number;
  respiratoryRate: number;
  systolicBp: number;
  diastolicBp: number;
  spo2: number;
  temperatureC: number;
  /** Qualitative simulated result; null until checked. No threshold taught. */
  glucose: 'not-low-simulated' | null;
  /** Simulated neuro picture, worsens with delay / unsafe actions. */
  neuroStatus: Bilingual;
}

export interface StrokeState {
  phase: StrokePhase;
  /** Elapsed simulation-seconds. */
  t: number;
  // Checklist timestamps (simulation-seconds), null = not done.
  beFastAt: number | null;
  lastKnownWellAt: number | null;
  escalatedAt: number | null;
  glucoseAt: number | null;
  nilByMouthAt: number | null;
  imagingAt: number | null;
  bpCautionAt: number | null;
  firstNeuroReassessAt: number | null;
  neuroReassessCount: number;
  handoverAt: number | null;
  /** Unsafe trap actions taken (oral intake / early antithrombotic / rapid BP lowering). */
  safetyIssues: number;
  oralIntakeAt: number | null;
  antithromboticEarlyAt: number | null;
  rapidBpLoweringAt: number | null;
  imagingPhaseAt: number | null;
  endedAt: number | null;
  warnedAt15Min: boolean;
  warnedAt30Min: boolean;
  feedback: Feedback[];
}

/** 60 simulation-minutes, then debrief. */
export const STROKE_MAX_SECONDS = 3600;
/** Teaching window: imaging transfer should be under way by here. */
export const STROKE_IMAGING_WINDOW_SECONDS = 1800;

export function createStrokeScenario(): StrokeState {
  return {
    phase: 'active',
    t: 0,
    beFastAt: null,
    lastKnownWellAt: null,
    escalatedAt: null,
    glucoseAt: null,
    nilByMouthAt: null,
    imagingAt: null,
    bpCautionAt: null,
    firstNeuroReassessAt: null,
    neuroReassessCount: 0,
    handoverAt: null,
    safetyIssues: 0,
    oralIntakeAt: null,
    antithromboticEarlyAt: null,
    rapidBpLoweringAt: null,
    imagingPhaseAt: null,
    endedAt: null,
    warnedAt15Min: false,
    warnedAt30Min: false,
    feedback: [
      {
        t: 0,
        kind: 'info',
        text: {
          en: 'Face droop, right arm weakness, slurred speech — and a spouse who saw it start. Act — the clock is running.',
          ar: 'تدلي وجه، ضعف ذراع يمنى، ثقل كلام — وشريك رأى البداية. تصرّف — الساعة تعمل.',
        },
      },
    ],
  };
}

function say(state: StrokeState, kind: FeedbackKind, en: string, ar: string): void {
  state.feedback = [...state.feedback, { t: state.t, kind, text: { en, ar } }];
}

const clone = (state: StrokeState): StrokeState => ({
  ...state,
  feedback: [...state.feedback],
});

const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

/**
 * Simulated vitals as a pure function of time + action timestamps.
 * The deficit itself does not resolve with nursing actions in this
 * model; delay and unsafe actions worsen the neuro picture and
 * oxygenation, while timely escalation/imaging stops further
 * simulated deterioration. Deterministic — no randomness.
 */
export function strokeVitals(state: StrokeState): StrokeVitals {
  const t = state.t;
  // Deterioration accrues until imaging transfer starts, then freezes.
  const deterioration = clamp01(Math.min(t, state.imagingAt ?? t) / 3600);
  const aspiration = state.oralIntakeAt !== null ? clamp01((t - state.oralIntakeAt) / 600) : 0;
  const bpDrop =
    state.rapidBpLoweringAt !== null ? clamp01((t - state.rapidBpLoweringAt) / 600) : 0;

  const heartRate = Math.round(88 + 10 * deterioration + 8 * aspiration);
  const respiratoryRate = Math.round(18 + 4 * deterioration + 6 * aspiration);
  const systolicBp = Math.round(178 + 14 * deterioration - 38 * bpDrop);
  const diastolicBp = Math.max(40, systolicBp - 82);
  const spo2 = Math.round(97 - 2 * deterioration - 6 * aspiration);
  const temperatureC = Math.round((36.8 + 0.3 * deterioration) * 10) / 10;

  const worsened = deterioration >= 0.5 || state.rapidBpLoweringAt !== null || aspiration >= 0.5;
  const neuroStatus: Bilingual = worsened
    ? {
        en: 'Drowsier, speech harder to understand, right arm weaker (simulated)',
        ar: 'أكثر نعاساً، الكلام أصعب فهماً، الذراع اليمنى أضعف (محاكاة)',
      }
    : {
        en: 'Alert, face droop, right arm drift, slurred speech (simulated)',
        ar: 'يقظ، تدلي وجه، انحراف ذراع يمنى، ثقل كلام (محاكاة)',
      };

  return {
    heartRate,
    respiratoryRate,
    systolicBp,
    diastolicBp,
    spo2: Math.min(100, spo2),
    temperatureC,
    glucose: state.glucoseAt === null ? null : 'not-low-simulated',
    neuroStatus,
  };
}

/** Core pathway complete (recognise + LKW + escalate + glucose + NPO + imaging). */
export function strokeCoreComplete(state: StrokeState): boolean {
  return (
    state.beFastAt !== null &&
    state.lastKnownWellAt !== null &&
    state.escalatedAt !== null &&
    state.glucoseAt !== null &&
    state.nilByMouthAt !== null &&
    state.imagingAt !== null
  );
}

function coreCompletedAt(state: StrokeState): number | null {
  if (!strokeCoreComplete(state)) return null;
  return Math.max(
    state.beFastAt as number,
    state.lastKnownWellAt as number,
    state.escalatedAt as number,
    state.glucoseAt as number,
    state.nilByMouthAt as number,
    state.imagingAt as number,
  );
}

/**
 * Apply a learner action. Returns a new state; the input state is
 * not mutated.
 */
export function applyStrokeAction(input: StrokeState, action: StrokeActionId): StrokeState {
  const state = clone(input);
  if (state.phase === 'ended') return state;
  const t = state.t;

  switch (action) {
    case 'assessBeFast': {
      if (state.beFastAt !== null) {
        say(
          state,
          'info',
          'BE-FAST already assessed — use Repeat neuro observations to record change over time.',
          'تم تقييم BE-FAST بالفعل — استخدم تكرار ملاحظات الأعصاب لتسجيل التغير مع الوقت.',
        );
      } else {
        state.beFastAt = t;
        say(
          state,
          'good',
          'BE-FAST positive: Balance unsteady, Eyes — no new visual loss reported, Face droop on one side, Arm — right arm drift/weakness, Speech slurred, Time to act now. ABCDE vitals recorded. Treat as acute stroke until the stroke team says otherwise.',
          'BE-FAST إيجابي: التوازن غير ثابت، العينان — لا فقدان بصر جديد مبلغ عنه، تدلي وجه في جانب واحد، الذراع — انحراف/ضعف أيمن، الكلام ثقيل، الوقت للتصرف الآن. سُجلت علامات ABCDE. تعامل كسكتة حادة حتى يقول فريق السكتة غير ذلك.',
        );
      }
      break;
    }
    case 'lastKnownWell': {
      if (state.lastKnownWellAt !== null) {
        say(
          state,
          'info',
          'Last-known-well already established — keep the witness contact details with the notes for the stroke team.',
          'حُدد آخر وقت طبيعي بالفعل — أبقِ بيانات تواصل الشاهد مع الملاحظات لفريق السكتة.',
        );
      } else {
        state.lastKnownWellAt = t;
        say(
          state,
          'good',
          'Spouse confirms: completely normal earlier this morning, symptoms first noticed at breakfast. Last-known-well, symptom onset, regular medicines (including any blood thinners), allergies and witness contact recorded — this timing drives stroke-team decisions, so state it in every handover.',
          'يؤكد الشريك: كان طبيعياً تماماً في وقت أبكر من هذا الصباح، ولوحظت الأعراض أول مرة أثناء الإفطار. سُجل آخر وقت طبيعي وبداية الأعراض والأدوية المعتادة (بما فيها أي مسيلات دم) والحساسية وتواصل الشاهد — هذا التوقيت يقود قرارات فريق السكتة، فاذكره في كل تسليم.',
        );
      }
      break;
    }
    case 'escalate': {
      if (state.escalatedAt !== null) {
        say(
          state,
          'info',
          'Senior / stroke team already escalated to. Update them with any change, especially consciousness or weakness.',
          'تم التصعيد للأقدم / فريق السكتة بالفعل. حدّثهم بأي تغيير، خاصة الوعي أو الضعف.',
        );
      } else {
        state.escalatedAt = t;
        if (state.beFastAt === null || state.lastKnownWellAt === null) {
          say(
            state,
            'warn',
            'Escalated early — good instinct in stroke. Now complete BE-FAST and last-known-well at once and call back with them; the team needs findings and timing, not just suspicion.',
            'صعّدت مبكراً — حدس جيد في السكتة. أكمل الآن BE-FAST وآخر وقت طبيعي فوراً واتصل مجدداً بهما؛ الفريق يحتاج النتائج والتوقيت لا الاشتباه فقط.',
          );
        } else {
          say(
            state,
            'good',
            'Escalated with SBAR: "I suspect acute stroke" + BE-FAST findings + last-known-well + vitals. Stroke team is responding — keep preparing for imaging, do not wait idle.',
            'تم التصعيد بـ SBAR: «أشتبه في سكتة حادة» + نتائج BE-FAST + آخر وقت طبيعي + العلامات. فريق السكتة يستجيب — واصل التحضير للتصوير ولا تنتظر دون عمل.',
          );
        }
      }
      break;
    }
    case 'glucoseCheck': {
      if (state.glucoseAt !== null) {
        say(
          state,
          'info',
          'Glucose already checked in this scenario. Repeat only if the clinical picture changes or protocol directs.',
          'فُحص السكر بالفعل في هذا السيناريو. كرره فقط إن تغيرت الصورة السريرية أو وجّه البروتوكول.',
        );
      } else {
        state.glucoseAt = t;
        say(
          state,
          'good',
          'Capillary glucose checked: not low in this simulation, so hypoglycaemia is not explaining the picture. Report the result to the stroke team — and note the rule: a glucose check must never delay imaging.',
          'فُحص سكر الدم الشعيري: ليس منخفضاً في هذه المحاكاة، فهبوط السكر لا يفسر الصورة. أبلغ النتيجة لفريق السكتة — وتذكّر القاعدة: فحص السكر يجب ألا يؤخر التصوير أبداً.',
        );
      }
      break;
    }
    case 'nilByMouth': {
      if (state.nilByMouthAt !== null) {
        say(
          state,
          'info',
          'Already nil by mouth. Keep the sign up and remind patient, family and team — including oral medicines.',
          'صائم عن الفم بالفعل. أبقِ اللافتة وذكّر المريض والعائلة والفريق — بما يشمل الأدوية بالفم.',
        );
      } else {
        state.nilByMouthAt = t;
        say(
          state,
          'good',
          'Nil by mouth started and signposted: swallowing after stroke is often unsafe, and aspiration can cause serious harm. Nothing orally — food, drink or medicines — until swallow is assessed by a trained clinician per local protocol.',
          'بدأ الصيام عن الفم ووُضعت لافتته: البلع بعد السكتة غالباً غير آمن، والاستنشاق قد يسبب ضرراً جسيماً. لا شيء بالفم — طعاماً أو شراباً أو أدوية — حتى يُقيَّم البلع من سريري مدرب حسب البروتوكول المحلي.',
        );
      }
      break;
    }
    case 'urgentImaging': {
      if (state.imagingAt !== null) {
        say(
          state,
          'info',
          'Urgent imaging already under way. Stay with the patient, keep monitoring, and hand over timing and findings to the imaging team.',
          'التصوير العاجل جارٍ بالفعل. ابقَ مع المريض وواصل المراقبة وسلّم التوقيت والنتائج لفريق التصوير.',
        );
      } else {
        state.imagingAt = t;
        if (state.escalatedAt === null) {
          say(
            state,
            'warn',
            'Imaging transfer started, but the senior / stroke team has not been escalated to yet. Escalate now in parallel — imaging findings need a team ready to act on them.',
            'بدأ النقل للتصوير، لكن لم يُصعَّد للأقدم / فريق السكتة بعد. صعّد الآن بالتوازي — نتائج التصوير تحتاج فريقاً جاهزاً للتصرف بناءً عليها.',
          );
        } else {
          say(
            state,
            'good',
            'Transferred for urgent brain imaging without delay: monitor attached, IV access secured, last-known-well and BE-FAST findings travelling with the patient. Non-urgent tasks and paperwork wait — brain first.',
            'نُقل لتصوير دماغ عاجل دون تأخير: المراقبة موصلة، المنفذ الوريدي مؤمّن، وآخر وقت طبيعي ونتائج BE-FAST ترافق المريض. المهام غير العاجلة والأوراق تنتظر — الدماغ أولاً.',
          );
        }
      }
      break;
    }
    case 'bpCaution': {
      if (state.bpCautionAt !== null) {
        say(
          state,
          'info',
          'BP already measured and reported. Keep measuring per protocol and report change — management stays senior-directed.',
          'قيس الضغط وأُبلغ عنه بالفعل. واصل القياس حسب البروتوكول وأبلغ عن التغير — يبقى التعامل بتوجيه الأقدم.',
        );
      } else {
        state.bpCautionAt = t;
        const v = strokeVitals(state);
        say(
          state,
          'good',
          `BP measured (${v.systolicBp}/${v.diastolicBp} simulated) and reported to the senior / stroke team. You do not rapidly lower BP on your own in acute stroke: whether and how to manage it depends on imaging and senior / local-protocol direction.`,
          `قيس الضغط (${v.systolicBp}/${v.diastolicBp} محاكاة) وأُبلغ للأقدم / فريق السكتة. لا تخفض الضغط بسرعة بنفسك في السكتة الحادة: ما إذا كان يجب التعامل معه وكيف يعتمد على التصوير وتوجيه الأقدم / البروتوكول المحلي.`,
        );
      }
      break;
    }
    case 'neuroReassess': {
      state.neuroReassessCount += 1;
      if (state.firstNeuroReassessAt === null) state.firstNeuroReassessAt = t;
      const v = strokeVitals(state);
      say(
        state,
        'info',
        `Neuro reassessment: ${v.neuroStatus.en}. HR ${v.heartRate}, RR ${v.respiratoryRate}, BP ${v.systolicBp}/${v.diastolicBp}, SpO2 ${v.spo2}%. Any fall in consciousness or worsening weakness is an immediate re-escalation.`,
        `إعادة تقييم الأعصاب: ${v.neuroStatus.ar}. نبض ${v.heartRate}، تنفس ${v.respiratoryRate}، ضغط ${v.systolicBp}/${v.diastolicBp}، تشبع ${v.spo2}٪. أي هبوط في الوعي أو زيادة في الضعف تصعيد فوري مجدداً.`,
      );
      break;
    }
    case 'handover': {
      if (state.handoverAt !== null) {
        say(
          state,
          'info',
          'Handover already given. Update the receiving team with any new change.',
          'تم التسليم بالفعل. حدّث الفريق المستلم بأي تغيير جديد.',
        );
      } else {
        state.handoverAt = t;
        const missing: string[] = [];
        if (state.lastKnownWellAt === null) missing.push('last-known-well');
        if (state.glucoseAt === null) missing.push('glucose result');
        if (state.nilByMouthAt === null) missing.push('nil-by-mouth status');
        if (missing.length > 0) {
          say(
            state,
            'warn',
            `Handover given, but it is missing: ${missing.join(', ')}. Complete those now and update the team — in stroke, timing and safety status are the handover.`,
            `تم التسليم، لكنه ينقصه عناصر أساسية. أكملها الآن وحدّث الفريق — في السكتة، التوقيت وحالة السلامة هما جوهر التسليم.`,
          );
        } else {
          say(
            state,
            'good',
            'Structured handover complete: BE-FAST findings, last-known-well and onset, glucose result, nil-by-mouth status, medicines/allergies and current vitals. The receiving team can act without re-asking.',
            'اكتمل التسليم المنظم: نتائج BE-FAST، آخر وقت طبيعي والبداية، نتيجة السكر، حالة الصيام عن الفم، الأدوية/الحساسية والعلامات الحالية. يستطيع الفريق المستلم التصرف دون إعادة السؤال.',
          );
        }
      }
      break;
    }
    case 'oralIntake': {
      if (state.oralIntakeAt !== null) {
        say(
          state,
          'info',
          'Oral intake already happened in this run — keep nil by mouth from now and watch breathing closely.',
          'حدث تناول بالفم بالفعل في هذه المحاولة — أبقِه صائماً من الآن وراقب التنفس عن قرب.',
        );
      } else {
        state.oralIntakeAt = t;
        state.safetyIssues += 1;
        say(
          state,
          'bad',
          'Unsafe: drink/oral medicines given before swallow was assessed. After stroke, swallowing is often impaired and aspiration can follow. Stop oral intake, sit the patient up if safe, watch breathing and SpO2, keep nil by mouth and tell the senior at once.',
          'غير آمن: أُعطي شراب/أدوية بالفم قبل تقييم البلع. بعد السكتة غالباً يضعف البلع وقد يحدث استنشاق. أوقف التناول بالفم، أجلس المريض إن كان آمناً، راقب التنفس والتشبع، أبقِه صائماً وأبلغ الأقدم فوراً.',
        );
      }
      break;
    }
    case 'antithromboticEarly': {
      if (state.antithromboticEarlyAt !== null) {
        say(
          state,
          'info',
          'An antithrombotic was already given early in this run — make sure the stroke team knows exactly what and when.',
          'أُعطي مضاد تجلط مبكراً بالفعل في هذه المحاولة — تأكد أن فريق السكتة يعرف بالضبط ماذا ومتى.',
        );
      } else {
        state.antithromboticEarlyAt = t;
        state.safetyIssues += 1;
        say(
          state,
          'bad',
          'Unsafe: aspirin/blood thinner given before brain imaging. Until imaging excludes bleeding, antithrombotics can worsen a haemorrhagic stroke. These medicines are given only on senior / stroke-team direction after imaging, per local protocol. Tell the team immediately what was given.',
          'غير آمن: أُعطي أسبرين/مسيل دم قبل تصوير الدماغ. حتى يستبعد التصوير النزيف، قد تفاقم مضادات التجلط سكتة نزفية. تُعطى هذه الأدوية فقط بتوجيه الأقدم / فريق السكتة بعد التصوير، حسب البروتوكول المحلي. أبلغ الفريق فوراً بما أُعطي.',
        );
      }
      break;
    }
    case 'rapidBpLowering': {
      if (state.rapidBpLoweringAt !== null) {
        say(
          state,
          'info',
          'BP was already rapidly lowered in this run — keep close neuro and BP monitoring and keep the senior informed.',
          'خُفض الضغط بسرعة بالفعل في هذه المحاولة — واصل مراقبة الأعصاب والضغط عن قرب وأبقِ الأقدم على اطلاع.',
        );
      } else {
        state.rapidBpLoweringAt = t;
        state.safetyIssues += 1;
        say(
          state,
          'bad',
          'Unsafe: BP rapidly lowered on your own initiative. In acute stroke, blood-pressure management is a senior / local-protocol decision that depends on imaging — abrupt lowering can harm the vulnerable brain. Report what was done, monitor neuro status and BP closely, and re-escalate.',
          'غير آمن: خُفض الضغط بسرعة بمبادرة منك. في السكتة الحادة، التعامل مع ضغط الدم قرار الأقدم / البروتوكول المحلي ويعتمد على التصوير — الخفض المفاجئ قد يضر الدماغ الهش. أبلغ عما حدث، راقب حالة الأعصاب والضغط عن قرب، وصعّد مجدداً.',
        );
      }
      break;
    }
  }
  return state;
}

/** Advance the simulation clock. Pure; input state is not mutated. */
export function tickStroke(input: StrokeState, dt: number): StrokeState {
  if (dt <= 0 || input.phase === 'ended') return input;
  const state = clone(input);
  state.t += dt;

  if (!state.warnedAt15Min && state.t >= 900 && state.escalatedAt === null) {
    state.warnedAt15Min = true;
    say(
      state,
      'warn',
      '15 simulation-minutes gone and the stroke team has not been escalated to yet. Escalate now — recognition without escalation does not help the brain.',
      'مرت 15 دقيقة محاكاة ولم يُصعَّد لفريق السكتة بعد. صعّد الآن — التعرف دون تصعيد لا يفيد الدماغ.',
    );
  }
  if (
    !state.warnedAt30Min &&
    state.t >= STROKE_IMAGING_WINDOW_SECONDS &&
    state.imagingAt === null
  ) {
    state.warnedAt30Min = true;
    say(
      state,
      'bad',
      '30 simulation-minutes gone and urgent imaging has not started. In a real pathway this is a senior/stroke-team emergency — remove whatever is delaying the scanner and transfer now.',
      'مرت 30 دقيقة محاكاة والتصوير العاجل لم يبدأ. في مسار حقيقي هذه حالة طارئة للأقدم/فريق السكتة — أزل ما يؤخر جهاز التصوير وانقل الآن.',
    );
  }

  // Imaging gate (deterministic teaching model): core pathway in
  // plus 5 simulation-minutes of transfer time. The deficit does
  // not resolve — the patient reaches the team that can decide
  // treatment after imaging. Never a promise about a real patient.
  const coreAt = coreCompletedAt(state);
  if (state.phase === 'active' && coreAt !== null && state.t >= coreAt + 300) {
    state.phase = 'imaging';
    state.imagingPhaseAt = state.t;
    say(
      state,
      'good',
      'Patient is in the urgent imaging pathway in this simulation, with timing and findings handed over. Keep monitoring and repeat neuro observations — treatment decisions after imaging belong to the stroke team; real outcomes vary.',
      'المريض في مسار التصوير العاجل في هذه المحاكاة، مع تسليم التوقيت والنتائج. واصل المراقبة وكرر ملاحظات الأعصاب — قرارات العلاج بعد التصوير لفريق السكتة؛ والنتائج الحقيقية تختلف.',
    );
  }

  if (state.t >= STROKE_MAX_SECONDS) {
    state.phase = 'ended';
    state.endedAt = state.t;
    say(
      state,
      'info',
      'Scenario window ended. In a real pathway, monitoring, senior review and stroke-unit care continue per local protocol — review the debrief for what to improve.',
      'انتهت نافذة السيناريو. في مسار حقيقي تستمر المراقبة ومراجعة الأقدم ورعاية وحدة السكتة حسب البروتوكول المحلي — راجع التقييم لتعرف ما يجب تحسينه.',
    );
  }
  return state;
}

/** Learner ends the scenario early (or finishes after imaging). */
export function endStrokeScenario(input: StrokeState): StrokeState {
  if (input.phase === 'ended') return input;
  const state = clone(input);
  state.phase = 'ended';
  state.endedAt = state.t;
  return state;
}

/** Next-step guidance prompt, derived from the checklist. */
export function nextStrokePrompt(state: StrokeState): Bilingual {
  if (state.phase === 'imaging') {
    return {
      en: 'In the imaging pathway — repeat neuro observations, then finish for your debrief.',
      ar: 'في مسار التصوير — كرر ملاحظات الأعصاب ثم أنهِ لترى تقييمك.',
    };
  }
  if (state.phase === 'ended') {
    return { en: 'Scenario ended — review your debrief.', ar: 'انتهى السيناريو — راجع تقييمك.' };
  }
  if (state.beFastAt === null) {
    return {
      en: 'Assess BE-FAST + ABCDE vitals — recognise stroke fast.',
      ar: 'قيّم BE-FAST + علامات ABCDE — تعرّف على السكتة بسرعة.',
    };
  }
  if (state.lastKnownWellAt === null) {
    return {
      en: 'Ask the witness: when was the patient last completely normal?',
      ar: 'اسأل الشاهد: متى كان المريض طبيعياً تماماً آخر مرة؟',
    };
  }
  if (state.escalatedAt === null) {
    return {
      en: 'Escalate now (SBAR): say "I suspect acute stroke".',
      ar: 'صعّد الآن (SBAR): قل «أشتبه في سكتة حادة».',
    };
  }
  if (state.glucoseAt === null) {
    return {
      en: 'Check capillary glucose — without delaying imaging.',
      ar: 'افحص سكر الدم الشعيري — دون تأخير التصوير.',
    };
  }
  if (state.nilByMouthAt === null) {
    return {
      en: 'Keep nil by mouth — aspiration caution.',
      ar: 'أبقِه صائماً عن الفم — احذر الاستنشاق.',
    };
  }
  if (state.imagingAt === null) {
    return {
      en: 'Urgent brain imaging now — do not let anything delay transfer.',
      ar: 'تصوير دماغ عاجل الآن — لا تدع شيئاً يؤخر النقل.',
    };
  }
  if (state.bpCautionAt === null) {
    return {
      en: 'Measure and report BP — no rapid lowering on your own.',
      ar: 'قِس الضغط وأبلغ عنه — لا خفض سريعاً بنفسك.',
    };
  }
  if (state.neuroReassessCount === 0) {
    return {
      en: 'Repeat neuro observations and vitals.',
      ar: 'كرر ملاحظات الأعصاب والعلامات الحيوية.',
    };
  }
  if (state.handoverAt === null) {
    return {
      en: 'Give a structured handover: findings, timing, glucose, NPO.',
      ar: 'قدّم تسليماً منظماً: النتائج، التوقيت، السكر، الصيام.',
    };
  }
  return {
    en: 'Keep monitoring; re-escalate at once if consciousness or weakness worsens.',
    ar: 'واصل المراقبة؛ صعّد فوراً إن ساء الوعي أو الضعف.',
  };
}

export interface StrokeScoreReport {
  total: number;
  maxTotal: number;
  decisions: DecisionScore[];
  outcome: 'transferred-for-imaging' | 'not-transferred';
}

const timed = (at: number | null, fullBy: number, halfBy: number, max: number): number =>
  at === null ? 0 : at <= fullBy ? max : at <= halfBy ? Math.round(max / 2) : Math.round(max / 4);

const atText = (at: number | null): Bilingual =>
  at === null
    ? { en: 'Not done', ar: 'لم يُنفَّذ' }
    : { en: `Done at ${Math.round(at / 60)} min`, ar: `نُفِّذ عند ${Math.round(at / 60)} دقيقة` };

/** Per-decision scoring for the debrief. Max total = 100. */
export function scoreStrokeScenario(state: StrokeState): StrokeScoreReport {
  const reassessHandoverPoints =
    state.neuroReassessCount > 0 && state.handoverAt !== null
      ? 5
      : state.neuroReassessCount > 0 || state.handoverAt !== null
        ? 2
        : 0;

  const decisions: DecisionScore[] = [
    {
      id: 'recognise-befast',
      label: {
        en: 'Recognise: BE-FAST + ABCDE vitals early',
        ar: 'التعرف: BE-FAST + علامات ABCDE مبكراً',
      },
      points: timed(state.beFastAt, 300, 600, 15),
      maxPoints: 15,
      detail: atText(state.beFastAt),
    },
    {
      id: 'last-known-well',
      label: {
        en: 'Establish last-known-well + key history',
        ar: 'تحديد آخر وقت طبيعي + التاريخ المهم',
      },
      points: timed(state.lastKnownWellAt, 600, 1200, 10),
      maxPoints: 10,
      detail: atText(state.lastKnownWellAt),
    },
    {
      id: 'escalate',
      label: {
        en: 'Escalate to senior / stroke team (SBAR)',
        ar: 'التصعيد للأقدم / فريق السكتة (SBAR)',
      },
      points: timed(state.escalatedAt, 600, 1200, 15),
      maxPoints: 15,
      detail: atText(state.escalatedAt),
    },
    {
      id: 'glucose',
      label: {
        en: 'Capillary glucose check (mimic check, no imaging delay)',
        ar: 'فحص سكر الدم الشعيري (فحص محاكاة، دون تأخير التصوير)',
      },
      points: timed(state.glucoseAt, 900, 1800, 10),
      maxPoints: 10,
      detail: atText(state.glucoseAt),
    },
    {
      id: 'nil-by-mouth',
      label: { en: 'Nil by mouth + aspiration caution', ar: 'الصيام عن الفم + حذر الاستنشاق' },
      points: timed(state.nilByMouthAt, 900, 1800, 10),
      maxPoints: 10,
      detail: atText(state.nilByMouthAt),
    },
    {
      id: 'imaging',
      label: { en: 'Urgent brain imaging without delay', ar: 'تصوير دماغ عاجل دون تأخير' },
      points:
        state.imagingAt === null ? 0 : state.imagingAt <= STROKE_IMAGING_WINDOW_SECONDS ? 20 : 10,
      maxPoints: 20,
      detail: atText(state.imagingAt),
    },
    {
      id: 'bp-caution',
      label: {
        en: 'BP measured + reported, no rapid self-lowering',
        ar: 'قياس الضغط والإبلاغ عنه، دون خفض سريع ذاتي',
      },
      points: state.bpCautionAt === null ? 0 : 5,
      maxPoints: 5,
      detail: atText(state.bpCautionAt),
    },
    {
      id: 'reassess-handover',
      label: {
        en: 'Repeat neuro observations + structured handover',
        ar: 'تكرار ملاحظات الأعصاب + تسليم منظم',
      },
      points: reassessHandoverPoints,
      maxPoints: 5,
      detail: {
        en: `${state.neuroReassessCount} neuro reassessment(s) · handover ${state.handoverAt === null ? 'not given' : 'given'}`,
        ar: `${state.neuroReassessCount} إعادة تقييم أعصاب · التسليم ${state.handoverAt === null ? 'لم يُقدَّم' : 'قُدِّم'}`,
      },
    },
    {
      id: 'safety',
      label: {
        en: 'Avoid unsafe actions (oral intake / antithrombotic before imaging / rapid BP lowering)',
        ar: 'تجنب التصرفات غير الآمنة (تناول بالفم / مضاد تجلط قبل التصوير / خفض ضغط سريع)',
      },
      points: Math.max(0, 10 - state.safetyIssues * 4),
      maxPoints: 10,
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
    outcome: state.imagingPhaseAt !== null ? 'transferred-for-imaging' : 'not-transferred',
  };
}
