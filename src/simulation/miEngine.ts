/**
 * NurseVerse V3 — Acute chest pain / suspected MI scenario engine
 * (fifth playable scenario).
 *
 * Deterministic, pure state machine in the same style as the stroke
 * engine (strokeEngine.ts): same actions at the same simulation
 * times always produce the same vitals, feedback and score, so the
 * debrief is explainable. Vitals and pain are a teaching model
 * derived from elapsed time and action timestamps — not a
 * physiological prediction for any real patient, and nursing
 * actions here do not "open the artery": they buy the cardiology
 * team time and information. Times are simulation-seconds; the
 * screen runs the clock at 10x real time and says so, because the
 * teaching window is the first minutes.
 *
 * No drug doses, reperfusion eligibility windows or troponin
 * thresholds are modelled — rest, prompt ECG, escalation,
 * monitoring and not delaying reperfusion are the lesson. Study
 * simulation, not a clinical protocol.
 */
import type { Bilingual } from './scenario';
import type { MiActionId } from './miScenario';
import type { DecisionScore, Feedback, FeedbackKind } from './engine';

export type MiPhase = 'active' | 'reperfusion' | 'ended';

export interface MiVitals {
  heartRate: number;
  respiratoryRate: number;
  systolicBp: number;
  diastolicBp: number;
  spo2: number;
  temperatureC: number;
  /** Simulated pain score 0–10. */
  painScore: number;
  /** Qualitative simulated ECG result; null until recorded. */
  ecg: 'st-elevation-simulated' | null;
  /** Simulated rhythm picture; worsens with delay / unsafe actions. */
  rhythmStatus: Bilingual;
}

export interface MiState {
  phase: MiPhase;
  /** Elapsed simulation-seconds. */
  t: number;
  // Checklist timestamps (simulation-seconds), null = not done.
  assessedAt: number | null;
  ecgAt: number | null;
  escalatedAt: number | null;
  monitoringAt: number | null;
  ivBloodsAt: number | null;
  medsCheckAt: number | null;
  reperfusionAt: number | null;
  firstReassessAt: number | null;
  reassessCount: number;
  handoverAt: number | null;
  /** Unsafe trap actions taken (exertion / delayed ECG / unprescribed meds). */
  safetyIssues: number;
  exertionAt: number | null;
  delayEcgAt: number | null;
  unprescribedMedsAt: number | null;
  reperfusionPhaseAt: number | null;
  endedAt: number | null;
  warnedAt10Min: boolean;
  warnedAt30Min: boolean;
  feedback: Feedback[];
}

/** 60 simulation-minutes, then debrief. */
export const MI_MAX_SECONDS = 3600;
/** Teaching window: 12-lead ECG recorded by here (local protocol rules). */
export const MI_ECG_WINDOW_SECONDS = 600;
/** Teaching window: reperfusion pathway activated by here. */
export const MI_REPERFUSION_WINDOW_SECONDS = 1800;

export function createMiScenario(): MiState {
  return {
    phase: 'active',
    t: 0,
    assessedAt: null,
    ecgAt: null,
    escalatedAt: null,
    monitoringAt: null,
    ivBloodsAt: null,
    medsCheckAt: null,
    reperfusionAt: null,
    firstReassessAt: null,
    reassessCount: 0,
    handoverAt: null,
    safetyIssues: 0,
    exertionAt: null,
    delayEcgAt: null,
    unprescribedMedsAt: null,
    reperfusionPhaseAt: null,
    endedAt: null,
    warnedAt10Min: false,
    warnedAt30Min: false,
    feedback: [
      {
        t: 0,
        kind: 'info',
        text: {
          en: 'Crushing central chest pain radiating to arm and jaw, sweating, nausea, breathlessness — treat as suspected MI until proven otherwise. Act — the clock is running.',
          ar: 'ألم صدر مركزي ساحق ينتشر للذراع والفك، تعرّق وغثيان وضيق نفس — تعامل كاشتباه جلطة قلبية حتى يثبت العكس. تصرّف — الساعة تعمل.',
        },
      },
    ],
  };
}

function say(state: MiState, kind: FeedbackKind, en: string, ar: string): void {
  state.feedback = [...state.feedback, { t: state.t, kind, text: { en, ar } }];
}

const clone = (state: MiState): MiState => ({
  ...state,
  feedback: [...state.feedback],
});

const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

/**
 * Simulated vitals as a pure function of time + action timestamps.
 * The blocked artery does not open with nursing actions in this
 * model; delay and unsafe actions worsen pain, vitals and rhythm
 * stability, while timely reperfusion-pathway activation stops
 * further simulated deterioration. Deterministic — no randomness.
 */
export function miVitals(state: MiState): MiVitals {
  const t = state.t;
  // Deterioration accrues until the reperfusion pathway is
  // activated, then freezes.
  const deterioration = clamp01(Math.min(t, state.reperfusionAt ?? t) / 3600);
  const exertion = state.exertionAt !== null ? clamp01((t - state.exertionAt) / 600) : 0;
  const medsDrop =
    state.unprescribedMedsAt !== null ? clamp01((t - state.unprescribedMedsAt) / 600) : 0;

  const heartRate = Math.round(96 + 18 * deterioration + 14 * exertion);
  const respiratoryRate = Math.round(20 + 6 * deterioration + 4 * exertion);
  const systolicBp = Math.round(148 + 10 * deterioration - 34 * medsDrop);
  const diastolicBp = Math.max(40, systolicBp - 58);
  const spo2 = Math.round(96 - 4 * deterioration - 3 * exertion);
  const temperatureC = Math.round((36.7 + 0.2 * deterioration) * 10) / 10;
  const painScore = Math.min(
    10,
    Math.round(8 + 2 * deterioration + exertion - (state.reperfusionAt !== null ? 1 : 0)),
  );

  const unstable = deterioration >= 0.5 || exertion >= 0.5 || medsDrop >= 0.5;
  const rhythmStatus: Bilingual = unstable
    ? {
        en: 'Frequent ectopic beats on the monitor — arrhythmia risk rising (simulated)',
        ar: 'ضربات إضافية متكررة على المراقبة — خطر اضطراب النظم يرتفع (محاكاة)',
      }
    : {
        en: 'Sinus tachycardia on the monitor; no sustained arrhythmia yet (simulated)',
        ar: 'تسارع جيبي على المراقبة؛ لا اضطراب نظم مستمر بعد (محاكاة)',
      };

  return {
    heartRate,
    respiratoryRate,
    systolicBp,
    diastolicBp,
    spo2: Math.min(100, spo2),
    temperatureC,
    painScore,
    ecg: state.ecgAt === null ? null : 'st-elevation-simulated',
    rhythmStatus,
  };
}

/** Core pathway complete (assess + ECG + escalate + monitoring + reperfusion). */
export function miCoreComplete(state: MiState): boolean {
  return (
    state.assessedAt !== null &&
    state.ecgAt !== null &&
    state.escalatedAt !== null &&
    state.monitoringAt !== null &&
    state.reperfusionAt !== null
  );
}

function coreCompletedAt(state: MiState): number | null {
  if (!miCoreComplete(state)) return null;
  return Math.max(
    state.assessedAt as number,
    state.ecgAt as number,
    state.escalatedAt as number,
    state.monitoringAt as number,
    state.reperfusionAt as number,
  );
}

/**
 * Apply a learner action. Returns a new state; the input state is
 * not mutated.
 */
export function applyMiAction(input: MiState, action: MiActionId): MiState {
  const state = clone(input);
  if (state.phase === 'ended') return state;
  const t = state.t;

  switch (action) {
    case 'assessAbcdePain': {
      if (state.assessedAt !== null) {
        say(
          state,
          'info',
          'Already assessed and rested — use Repeat pain score + vitals to record change over time.',
          'تم التقييم والإراحة بالفعل — استخدم تكرار درجة الألم والعلامات لتسجيل التغير مع الوقت.',
        );
      } else {
        state.assessedAt = t;
        say(
          state,
          'good',
          'Exertion stopped, patient rested sitting up as comfortable, ABCDE assessed. Pain history: heavy central pain for 40 minutes at rest, radiating to left arm and jaw, with sweating, nausea and breathlessness — a classic suspected-MI story. Never dismiss it as indigestion.',
          'أُوقف المجهود، وأُريح المريض جالساً بما يريحه، وقُيّم ABCDE. تاريخ الألم: ألم مركزي ثقيل منذ 40 دقيقة أثناء الراحة ينتشر للذراع اليسرى والفك مع تعرق وغثيان وضيق نفس — قصة كلاسيكية لاشتباه جلطة قلبية. لا تستبعده أبداً كعسر هضم.',
        );
      }
      break;
    }
    case 'ecg12': {
      if (state.ecgAt !== null) {
        say(
          state,
          'info',
          '12-lead ECG already recorded. Repeat it if pain changes or the senior asks — and keep the tracing with the patient.',
          'سُجل تخطيط القلب بالفعل. كرره إن تغير الألم أو طلب الأقدم — وأبقِ التخطيط مع المريض.',
        );
      } else {
        state.ecgAt = t;
        const late = t > MI_ECG_WINDOW_SECONDS;
        say(
          state,
          late ? 'warn' : 'good',
          `${late ? 'ECG recorded late — heart muscle was lost while waiting. ' : ''}12-lead ECG recorded: ST elevation in this simulation, consistent with STEMI. This tracing, with its recording time, goes to the senior / cardiology team immediately — it drives the reperfusion decision.`,
          `${late ? 'سُجل التخطيط متأخراً — فُقدت عضلة قلب أثناء الانتظار. ' : ''}سُجل تخطيط القلب 12 قطباً: ارتفاع ST في هذه المحاكاة بما يوافق جلطة STEMI. يذهب هذا التخطيط مع وقت تسجيله إلى الأقدم / فريق القلب فوراً — فهو يقود قرار إعادة التروية.`,
        );
      }
      break;
    }
    case 'escalate': {
      if (state.escalatedAt !== null) {
        say(
          state,
          'info',
          'Senior / cardiology already escalated to. Update them with any change in pain, rhythm or vitals.',
          'تم التصعيد للأقدم / طبيب القلب بالفعل. حدّثهم بأي تغير في الألم أو النظم أو العلامات.',
        );
      } else {
        state.escalatedAt = t;
        if (state.ecgAt === null) {
          say(
            state,
            'warn',
            'Escalated early — good instinct. Now record the 12-lead ECG at once and call back with it; the team needs the tracing and pain-onset time, not just suspicion.',
            'صعّدت مبكراً — حدس جيد. سجّل الآن تخطيط القلب فوراً واتصل مجدداً به؛ الفريق يحتاج التخطيط ووقت بداية الألم لا الاشتباه فقط.',
          );
        } else {
          say(
            state,
            'good',
            'Escalated with SBAR: "I suspect acute MI" + pain onset + ECG finding and time + vitals. Cardiology is responding — keep preparing for the reperfusion pathway, do not wait idle.',
            'تم التصعيد بـ SBAR: «أشتبه في جلطة قلبية حادة» + بداية الألم + نتيجة التخطيط ووقته + العلامات. فريق القلب يستجيب — واصل التحضير لمسار إعادة التروية ولا تنتظر دون عمل.',
          );
        }
      }
      break;
    }
    case 'cardiacMonitoring': {
      if (state.monitoringAt !== null) {
        say(
          state,
          'info',
          'Already monitored with a defibrillator available. Keep eyes on the rhythm and report ectopics or change at once.',
          'مراقب بالفعل وجهاز الصدمات متاح. أبقِ عينك على النظم وأبلغ فوراً عن الضربات الإضافية أو أي تغير.',
        );
      } else {
        state.monitoringAt = t;
        say(
          state,
          'good',
          'Cardiac monitoring attached and a defibrillator is at the bedside: lethal arrhythmia risk is highest in the first hours of MI, and a monitored patient who arrests gets shocked in seconds, not minutes. This patient is never left alone unmonitored.',
          'رُكّبت مراقبة القلب وجهاز الصدمات بجانب السرير: خطر اضطراب النظم القاتل أعلى في الساعات الأولى للجلطة، والمريض المراقب الذي يتوقف قلبه يُصدم في ثوانٍ لا دقائق. لا يُترك هذا المريض وحده دون مراقبة أبداً.',
        );
      }
      break;
    }
    case 'ivAccessBloods': {
      if (state.ivBloodsAt !== null) {
        say(
          state,
          'info',
          'IV access and bloods already done. Label and send per protocol; chase results without leaving the patient unmonitored.',
          'تم المنفذ الوريدي والتحاليل بالفعل. ضع الملصقات وأرسل حسب البروتوكول؛ وتابع النتائج دون ترك المريض دون مراقبة.',
        );
      } else {
        state.ivBloodsAt = t;
        say(
          state,
          'good',
          'IV access secured and bloods taken including troponin, per local protocol. Remember the order of priorities: bloods never delay the ECG, escalation or reperfusion — a troponin result is not needed before the STEMI pathway moves.',
          'أُمّن المنفذ الوريدي وأُخذت التحاليل شاملة التروبونين حسب البروتوكول المحلي. تذكّر ترتيب الأولويات: التحاليل لا تؤخر أبداً التخطيط أو التصعيد أو إعادة التروية — نتيجة التروبونين ليست لازمة قبل تحرك مسار STEMI.',
        );
      }
      break;
    }
    case 'medsCheck': {
      if (state.medsCheckAt !== null) {
        say(
          state,
          'info',
          'Allergy / bleeding check already done and medicines given only as prescribed. Document what was given and when for handover.',
          'تم فحص الحساسية / النزيف بالفعل والأدوية أُعطيت كما وُصفت فقط. وثّق ما أُعطي ومتى للتسليم.',
        );
      } else {
        state.medsCheckAt = t;
        say(
          state,
          'good',
          'Allergies, bleeding risk, regular medicines and recent doses checked and reported; antiplatelet and any other medicines are given only as prescribed / per local protocol, and documented with times. Drug choice and dose are prescriber decisions — your job is the safety check around them.',
          'فُحصت الحساسية وخطر النزيف والأدوية المعتادة والجرعات الحديثة وأُبلغ عنها؛ مضاد الصفائح وأي أدوية أخرى تُعطى فقط كما وُصفت / حسب البروتوكول المحلي وتُوثق بأوقاتها. اختيار الدواء وجرعته قرار الواصف — مهمتك فحص السلامة حولهما.',
        );
      }
      break;
    }
    case 'reperfusionPathway': {
      if (state.reperfusionAt !== null) {
        say(
          state,
          'info',
          'Reperfusion pathway already activated. Stay with the patient, keep monitoring, and hand over onset and ECG times to the receiving team.',
          'فُعّل مسار إعادة التروية بالفعل. ابقَ مع المريض وواصل المراقبة وسلّم وقتي البداية والتخطيط للفريق المستلم.',
        );
      } else {
        state.reperfusionAt = t;
        if (state.ecgAt === null || state.escalatedAt === null) {
          say(
            state,
            'warn',
            'Reperfusion pathway activation started, but the ECG and/or escalation is still missing. Complete both now in parallel — the pathway runs on the tracing and a team ready to act.',
            'بدأ تفعيل مسار إعادة التروية، لكن التخطيط و/أو التصعيد ما زال ناقصاً. أكملهما الآن بالتوازي — المسار يعمل بالتخطيط وفريق جاهز للتصرف.',
          );
        } else {
          say(
            state,
            'good',
            'Reperfusion pathway activated and transfer prepared as the senior directs: monitor attached, IV access secured, ECG and pain-onset time travelling with the patient. Non-urgent tasks and paperwork wait — heart muscle first.',
            'فُعّل مسار إعادة التروية وجهّز النقل كما يوجه الأقدم: المراقبة موصلة، المنفذ الوريدي مؤمّن، والتخطيط ووقت بداية الألم يرافقان المريض. المهام غير العاجلة والأوراق تنتظر — عضلة القلب أولاً.',
          );
        }
      }
      break;
    }
    case 'reassessPainVitals': {
      state.reassessCount += 1;
      if (state.firstReassessAt === null) state.firstReassessAt = t;
      const v = miVitals(state);
      say(
        state,
        'info',
        `Reassessment: pain ${v.painScore}/10, HR ${v.heartRate}, RR ${v.respiratoryRate}, BP ${v.systolicBp}/${v.diastolicBp}, SpO2 ${v.spo2}%. ${v.rhythmStatus.en}. Worsening pain, breathlessness or rhythm change is an immediate re-escalation.`,
        `إعادة التقييم: الألم ${v.painScore}/10، نبض ${v.heartRate}، تنفس ${v.respiratoryRate}، ضغط ${v.systolicBp}/${v.diastolicBp}، تشبع ${v.spo2}٪. ${v.rhythmStatus.ar}. ازدياد الألم أو ضيق النفس أو تغير النظم تصعيد فوري مجدداً.`,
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
        if (state.ecgAt === null) missing.push('ECG finding/time');
        if (state.medsCheckAt === null) missing.push('allergy/medicines check');
        if (state.monitoringAt === null) missing.push('monitoring status');
        if (missing.length > 0) {
          say(
            state,
            'warn',
            `Handover given, but it is missing: ${missing.join(', ')}. Complete those now and update the team — in MI, onset time, ECG and safety checks are the handover.`,
            'تم التسليم، لكنه ينقصه عناصر أساسية. أكملها الآن وحدّث الفريق — في الجلطة القلبية، وقت البداية والتخطيط وفحوص السلامة هي جوهر التسليم.',
          );
        } else {
          say(
            state,
            'good',
            'Structured handover complete: pain onset and story, ECG finding with recording time, vitals and rhythm, IV access and bloods sent, medicines given with times, allergies and bleeding risk. The receiving team can act without re-asking.',
            'اكتمل التسليم المنظم: بداية الألم وقصته، نتيجة التخطيط مع وقت تسجيله، العلامات والنظم، المنفذ الوريدي والتحاليل المرسلة، الأدوية المعطاة بأوقاتها، الحساسية وخطر النزيف. يستطيع الفريق المستلم التصرف دون إعادة السؤال.',
          );
        }
      }
      break;
    }
    case 'exertionWalk': {
      if (state.exertionAt !== null) {
        say(
          state,
          'info',
          'The patient already exerted in this run — rest them now, monitor closely and report any pain or rhythm change.',
          'بذل المريض مجهوداً بالفعل في هذه المحاولة — أرحه الآن وراقب عن قرب وأبلغ عن أي ألم أو تغير نظم.',
        );
      } else {
        state.exertionAt = t;
        state.safetyIssues += 1;
        say(
          state,
          'bad',
          'Unsafe: the patient was walked while ischaemic. Exertion raises the heart oxygen demand exactly when supply is blocked, worsening pain and arrhythmia risk — patients with suspected MI rest, use a bedpan/commode with help, and are moved by trolley or wheelchair, never walked. Rest them now and re-escalate.',
          'غير آمن: مُشي بالمريض أثناء نقص التروية. المجهود يرفع احتياج القلب للأكسجين بالضبط حين يكون الإمداد مسدوداً، فيزيد الألم وخطر اضطراب النظم — مرضى اشتباه الجلطة يرتاحون ويستخدمون المبولة/الكرسي بمساعدة ويُنقلون بالترولي أو الكرسي المتحرك ولا يُمشى بهم أبداً. أرحه الآن وصعّد مجدداً.',
        );
      }
      break;
    }
    case 'delayEcg': {
      if (state.delayEcgAt !== null) {
        say(
          state,
          'info',
          'Paperwork already delayed care in this run — from now on, ECG and escalation come before every form.',
          'أخرت الأوراق الرعاية بالفعل في هذه المحاولة — من الآن، التخطيط والتصعيد قبل كل نموذج.',
        );
      } else {
        state.delayEcgAt = t;
        state.safetyIssues += 1;
        say(
          state,
          'bad',
          'Unsafe: registration and paperwork came before the ECG. In suspected MI the ECG is a minutes-level emergency — every delay is heart muscle lost and reperfusion postponed. Record the ECG now, escalate with it, and let administration catch up around the patient.',
          'غير آمن: جاء التسجيل والأوراق قبل تخطيط القلب. في اشتباه الجلطة التخطيط طارئ على مستوى الدقائق — كل تأخير عضلة قلب تُفقد وإعادة تروية تُؤجل. سجّل التخطيط الآن وصعّد به، ودع الإدارة تلحق حول المريض.',
        );
      }
      break;
    }
    case 'unprescribedMeds': {
      if (state.unprescribedMedsAt !== null) {
        say(
          state,
          'info',
          'Unprescribed medicines were already given in this run — make sure the senior knows exactly what and when, and monitor BP closely.',
          'أُعطيت أدوية دون وصفة بالفعل في هذه المحاولة — تأكد أن الأقدم يعرف بالضبط ماذا ومتى، وراقب الضغط عن قرب.',
        );
      } else {
        state.unprescribedMedsAt = t;
        state.safetyIssues += 1;
        say(
          state,
          'bad',
          'Unsafe: GTN/morphine given without a prescription or a blood-pressure check. These medicines can drop blood pressure dangerously in some infarcts and interact with what the patient already took. Medicines in MI are prescriber / protocol decisions after assessment — report what was given, monitor BP and rhythm closely, and re-escalate.',
          'غير آمن: أُعطي نيتروجليسرين/مورفين دون وصفة أو قياس ضغط. هذه الأدوية قد تخفض الضغط بشكل خطير في بعض الجلطات وتتفاعل مع ما تناوله المريض بالفعل. أدوية الجلطة قرارات واصف / بروتوكول بعد التقييم — أبلغ عما أُعطي، راقب الضغط والنظم عن قرب، وصعّد مجدداً.',
        );
      }
      break;
    }
  }
  return state;
}

/** Advance the simulation clock. Pure; input state is not mutated. */
export function tickMi(input: MiState, dt: number): MiState {
  if (dt <= 0 || input.phase === 'ended') return input;
  const state = clone(input);
  state.t += dt;

  if (!state.warnedAt10Min && state.t >= MI_ECG_WINDOW_SECONDS && state.ecgAt === null) {
    state.warnedAt10Min = true;
    say(
      state,
      'bad',
      '10 simulation-minutes gone and no 12-lead ECG yet. In a real pathway this is already a breach — record the ECG now and escalate with it.',
      'مرت 10 دقائق محاكاة ولا تخطيط قلب بعد. في مسار حقيقي هذا تجاوز بالفعل — سجّل التخطيط الآن وصعّد به.',
    );
  }
  if (
    !state.warnedAt30Min &&
    state.t >= MI_REPERFUSION_WINDOW_SECONDS &&
    state.reperfusionAt === null
  ) {
    state.warnedAt30Min = true;
    say(
      state,
      'bad',
      '30 simulation-minutes gone and the reperfusion pathway has not been activated. In a real pathway this is a senior/cardiology emergency — remove whatever is delaying transfer and activate now.',
      'مرت 30 دقيقة محاكاة ومسار إعادة التروية لم يُفعَّل. في مسار حقيقي هذه حالة طارئة للأقدم/فريق القلب — أزل ما يؤخر النقل وفعّل الآن.',
    );
  }

  // Reperfusion gate (deterministic teaching model): core pathway
  // in plus 5 simulation-minutes of transfer preparation. The
  // artery does not open here — the patient reaches the team that
  // can reperfuse. Never a promise about a real patient.
  const coreAt = coreCompletedAt(state);
  if (state.phase === 'active' && coreAt !== null && state.t >= coreAt + 300) {
    state.phase = 'reperfusion';
    state.reperfusionPhaseAt = state.t;
    say(
      state,
      'good',
      'Patient is in the reperfusion pathway in this simulation, monitored, with onset and ECG times handed over. Keep watching pain and rhythm — reperfusion decisions belong to the cardiology team; real outcomes vary.',
      'المريض في مسار إعادة التروية في هذه المحاكاة، مراقباً، مع تسليم وقتي البداية والتخطيط. واصل مراقبة الألم والنظم — قرارات إعادة التروية لفريق القلب؛ والنتائج الحقيقية تختلف.',
    );
  }

  if (state.t >= MI_MAX_SECONDS) {
    state.phase = 'ended';
    state.endedAt = state.t;
    say(
      state,
      'info',
      'Scenario window ended. In a real pathway, monitoring, senior review and coronary-care continue per local protocol — review the debrief for what to improve.',
      'انتهت نافذة السيناريو. في مسار حقيقي تستمر المراقبة ومراجعة الأقدم ورعاية القلب حسب البروتوكول المحلي — راجع التقييم لتعرف ما يجب تحسينه.',
    );
  }
  return state;
}

/** Learner ends the scenario early (or finishes after reperfusion). */
export function endMiScenario(input: MiState): MiState {
  if (input.phase === 'ended') return input;
  const state = clone(input);
  state.phase = 'ended';
  state.endedAt = state.t;
  return state;
}

/** Next-step guidance prompt, derived from the checklist. */
export function nextMiPrompt(state: MiState): Bilingual {
  if (state.phase === 'reperfusion') {
    return {
      en: 'In the reperfusion pathway — repeat pain score and vitals, then finish for your debrief.',
      ar: 'في مسار إعادة التروية — كرر درجة الألم والعلامات ثم أنهِ لترى تقييمك.',
    };
  }
  if (state.phase === 'ended') {
    return { en: 'Scenario ended — review your debrief.', ar: 'انتهى السيناريو — راجع تقييمك.' };
  }
  if (state.assessedAt === null) {
    return {
      en: 'Rest the patient, ABCDE and pain history — stop all exertion.',
      ar: 'أرح المريض، ABCDE وتاريخ الألم — أوقف كل مجهود.',
    };
  }
  if (state.ecgAt === null) {
    return {
      en: '12-lead ECG now — minutes matter, paperwork waits.',
      ar: 'تخطيط قلب 12 قطباً الآن — الدقائق مهمة، الأوراق تنتظر.',
    };
  }
  if (state.escalatedAt === null) {
    return {
      en: 'Escalate now (SBAR): say "I suspect acute MI" with the ECG.',
      ar: 'صعّد الآن (SBAR): قل «أشتبه في جلطة قلبية حادة» مع التخطيط.',
    };
  }
  if (state.monitoringAt === null) {
    return {
      en: 'Cardiac monitoring on, defibrillator at the bedside.',
      ar: 'شغّل مراقبة القلب، وجهاز الصدمات بجانب السرير.',
    };
  }
  if (state.ivBloodsAt === null) {
    return {
      en: 'IV access + bloods incl. troponin — without delaying reperfusion.',
      ar: 'منفذ وريدي + تحاليل تشمل التروبونين — دون تأخير إعادة التروية.',
    };
  }
  if (state.medsCheckAt === null) {
    return {
      en: 'Allergy / bleeding check; medicines only as prescribed.',
      ar: 'فحص الحساسية / النزيف؛ الأدوية كما وُصفت فقط.',
    };
  }
  if (state.reperfusionAt === null) {
    return {
      en: 'Activate the reperfusion pathway now — prepare transfer.',
      ar: 'فعّل مسار إعادة التروية الآن — جهّز النقل.',
    };
  }
  if (state.reassessCount === 0) {
    return {
      en: 'Repeat pain score, vitals and rhythm check.',
      ar: 'كرر درجة الألم والعلامات وفحص النظم.',
    };
  }
  if (state.handoverAt === null) {
    return {
      en: 'Give a structured handover: onset, ECG, vitals, medicines, allergies.',
      ar: 'قدّم تسليماً منظماً: البداية، التخطيط، العلامات، الأدوية، الحساسية.',
    };
  }
  return {
    en: 'Keep monitoring; re-escalate at once if pain, breathlessness or rhythm worsens.',
    ar: 'واصل المراقبة؛ صعّد فوراً إن ساء الألم أو ضيق النفس أو النظم.',
  };
}

export interface MiScoreReport {
  total: number;
  maxTotal: number;
  decisions: DecisionScore[];
  outcome: 'reperfusion-pathway' | 'not-reperfused';
}

const timed = (at: number | null, fullBy: number, halfBy: number, max: number): number =>
  at === null ? 0 : at <= fullBy ? max : at <= halfBy ? Math.round(max / 2) : Math.round(max / 4);

const atText = (at: number | null): Bilingual =>
  at === null
    ? { en: 'Not done', ar: 'لم يُنفَّذ' }
    : { en: `Done at ${Math.round(at / 60)} min`, ar: `نُفِّذ عند ${Math.round(at / 60)} دقيقة` };

/** Per-decision scoring for the debrief. Max total = 100. */
export function scoreMiScenario(state: MiState): MiScoreReport {
  const reassessHandoverPoints =
    state.reassessCount > 0 && state.handoverAt !== null
      ? 5
      : state.reassessCount > 0 || state.handoverAt !== null
        ? 2
        : 0;

  const decisions: DecisionScore[] = [
    {
      id: 'rest-assess',
      label: {
        en: 'Rest + ABCDE and pain history early',
        ar: 'الإراحة + ABCDE وتاريخ الألم مبكراً',
      },
      points: timed(state.assessedAt, 300, 600, 15),
      maxPoints: 15,
      detail: atText(state.assessedAt),
    },
    {
      id: 'ecg',
      label: {
        en: '12-lead ECG within the 10-minute teaching window',
        ar: 'تخطيط قلب 12 قطباً خلال نافذة التعليم 10 دقائق',
      },
      points: timed(state.ecgAt, MI_ECG_WINDOW_SECONDS, 1200, 20),
      maxPoints: 20,
      detail: atText(state.ecgAt),
    },
    {
      id: 'escalate',
      label: {
        en: 'Escalate to senior / cardiology (SBAR)',
        ar: 'التصعيد للأقدم / طبيب القلب (SBAR)',
      },
      points: timed(state.escalatedAt, 900, 1800, 15),
      maxPoints: 15,
      detail: atText(state.escalatedAt),
    },
    {
      id: 'monitoring',
      label: {
        en: 'Cardiac monitoring + defibrillator available',
        ar: 'مراقبة القلب + جهاز صدمات متاح',
      },
      points: timed(state.monitoringAt, 900, 1800, 10),
      maxPoints: 10,
      detail: atText(state.monitoringAt),
    },
    {
      id: 'iv-bloods',
      label: {
        en: 'IV access + bloods incl. troponin, no reperfusion delay',
        ar: 'منفذ وريدي + تحاليل تشمل التروبونين، دون تأخير إعادة التروية',
      },
      points: state.ivBloodsAt === null ? 0 : 5,
      maxPoints: 5,
      detail: atText(state.ivBloodsAt),
    },
    {
      id: 'meds-check',
      label: {
        en: 'Allergy / bleeding check; medicines only as prescribed',
        ar: 'فحص الحساسية / النزيف؛ الأدوية كما وُصفت فقط',
      },
      points: state.medsCheckAt === null ? 0 : 5,
      maxPoints: 5,
      detail: atText(state.medsCheckAt),
    },
    {
      id: 'reperfusion',
      label: {
        en: 'Reperfusion pathway activated without delay',
        ar: 'تفعيل مسار إعادة التروية دون تأخير',
      },
      points:
        state.reperfusionAt === null
          ? 0
          : state.reperfusionAt <= MI_REPERFUSION_WINDOW_SECONDS
            ? 15
            : 8,
      maxPoints: 15,
      detail: atText(state.reperfusionAt),
    },
    {
      id: 'reassess-handover',
      label: {
        en: 'Repeat pain/vitals + structured handover',
        ar: 'تكرار الألم/العلامات + تسليم منظم',
      },
      points: reassessHandoverPoints,
      maxPoints: 5,
      detail: {
        en: `${state.reassessCount} reassessment(s) · handover ${state.handoverAt === null ? 'not given' : 'given'}`,
        ar: `${state.reassessCount} إعادة تقييم · التسليم ${state.handoverAt === null ? 'لم يُقدَّم' : 'قُدِّم'}`,
      },
    },
    {
      id: 'safety',
      label: {
        en: 'Avoid unsafe actions (exertion / paperwork before ECG / unprescribed medicines)',
        ar: 'تجنب التصرفات غير الآمنة (المجهود / الأوراق قبل التخطيط / أدوية دون وصفة)',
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
    outcome: state.reperfusionPhaseAt !== null ? 'reperfusion-pathway' : 'not-reperfused',
  };
}
