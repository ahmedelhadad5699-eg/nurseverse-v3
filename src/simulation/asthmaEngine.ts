/**
 * NurseVerse V3 — Acute asthma exacerbation scenario engine
 * (seventh playable scenario, Phase 17).
 *
 * Deterministic, pure state machine in the same style as the DKA
 * engine (dkaEngine.ts): same actions at the same simulation times
 * always produce the same vitals, feedback and score, so the
 * debrief is explainable. Vitals and peak flow are a teaching
 * model derived from elapsed time and action timestamps — not a
 * physiological prediction for any real patient. Times are
 * simulation-seconds; the screen runs the clock at 10x real time
 * and says so, because the teaching window is the first hour of
 * positioning, prescribed treatment, reassessment and escalation.
 *
 * No drug doses, oxygen targets or peak-flow thresholds are
 * modelled — sit upright, assess SpO2/breathing, peak flow only
 * if able, prescribed bronchodilator without delay, honest
 * reassessment, early SBAR escalation, prescribed steroids,
 * trigger review and action-plan education are the lesson.
 * Study simulation, not a clinical protocol.
 */
import type { Bilingual } from './scenario';
import type { AsthmaActionId } from './asthmaScenario';
import type { DecisionScore, Feedback, FeedbackKind } from './engine';

export type AsthmaPhase = 'active' | 'stabilising' | 'ended';

export interface AsthmaVitals {
  heartRate: number;
  respiratoryRate: number;
  systolicBp: number;
  diastolicBp: number;
  spo2: number;
  temperatureC: number;
  /** Simulated peak flow, % of personal best; null until measured. */
  peakFlowPctBest: number | null;
  /** Qualitative simulated speech / work-of-breathing picture. */
  speech: Bilingual;
}

export interface AsthmaState {
  phase: AsthmaPhase;
  /** Elapsed simulation-seconds. */
  t: number;
  assessedAt: number | null;
  spo2AssessAt: number | null;
  peakFlowAt: number | null;
  bronchodilatorAt: number | null;
  reassessedAt: number | null;
  reassessmentCount: number;
  escalatedAt: number | null;
  steroidsAt: number | null;
  triggerAt: number | null;
  educationAt: number | null;
  handoverAt: number | null;
  /** Unsafe trap actions taken. */
  safetyIssues: number;
  lieFlatAt: number | null;
  delayEscalationAt: number | null;
  dischargeAt: number | null;
  stabilisingPhaseAt: number | null;
  endedAt: number | null;
  warnedAt15Min: boolean;
  warnedAt60Min: boolean;
  feedback: Feedback[];
}

/** 120 simulation-minutes, then debrief. */
export const ASTHMA_MAX_SECONDS = 7200;
/** Teaching window: prescribed bronchodilator under way by here. */
export const ASTHMA_RECOGNITION_WINDOW_SECONDS = 900;
/** Teaching window: reassessed + escalated + steroids by here. */
export const ASTHMA_PATHWAY_WINDOW_SECONDS = 3600;

export function createAsthmaScenario(): AsthmaState {
  return {
    phase: 'active',
    t: 0,
    assessedAt: null,
    spo2AssessAt: null,
    peakFlowAt: null,
    bronchodilatorAt: null,
    reassessedAt: null,
    reassessmentCount: 0,
    escalatedAt: null,
    steroidsAt: null,
    triggerAt: null,
    educationAt: null,
    handoverAt: null,
    safetyIssues: 0,
    lieFlatAt: null,
    delayEscalationAt: null,
    dischargeAt: null,
    stabilisingPhaseAt: null,
    endedAt: null,
    warnedAt15Min: false,
    warnedAt60Min: false,
    feedback: [
      {
        t: 0,
        kind: 'info',
        text: {
          en: 'Known asthma, a night of worsening wheeze, sitting forward, fast breathing, accessory muscles, speech in short phrases, reliever helping less — this is an acute exacerbation until proven otherwise. Sit them upright and act — the clock is running.',
          ar: 'ربو معروف، ليلة من تزايد الصفير، جلوس مائل للأمام، تنفس سريع، عضلات مساعدة، كلام بعبارات قصيرة، وبخاخ الإغاثة يساعد أقل — هذه نوبة حادة حتى يثبت العكس. أجلسه منتصباً وتصرّف — الساعة تعمل.',
        },
      },
    ],
  };
}

function say(state: AsthmaState, kind: FeedbackKind, en: string, ar: string): void {
  state.feedback = [...state.feedback, { t: state.t, kind, text: { en, ar } }];
}

const clone = (state: AsthmaState): AsthmaState => ({
  ...state,
  feedback: [...state.feedback],
});

const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

/**
 * Simulated vitals as a pure function of time + action timestamps.
 * Untreated exacerbation deteriorates (rising rate and pulse,
 * falling SpO2, speech shrinking to single words, then a silent
 * chest picture); prescribed bronchodilator reverses the simulated
 * trend, faster with prescribed steroids and escalation in place.
 * Unsafe traps worsen it. Deterministic — no randomness.
 */
export function asthmaVitals(state: AsthmaState): AsthmaVitals {
  const t = state.t;
  const treatedAt = state.bronchodilatorAt;
  const deterioration = clamp01(Math.min(t, treatedAt ?? t) / 5400);
  const recovery =
    treatedAt !== null && state.dischargeAt === null
      ? clamp01((t - treatedAt) / 2700) *
        (state.steroidsAt !== null ? 1 : 0.7) *
        (state.escalatedAt !== null ? 1 : 0.85)
      : 0;
  const trapHarm =
    (state.lieFlatAt !== null ? 0.2 : 0) +
    (state.delayEscalationAt !== null ? 0.15 : 0) +
    (state.dischargeAt !== null ? 0.2 : 0);
  const net = Math.min(1, Math.max(0, deterioration + trapHarm - recovery * 0.85));

  const heartRate = Math.round(124 + 24 * net - 10 * recovery);
  const respiratoryRate = Math.round(32 + 8 * net - 10 * recovery);
  const systolicBp = Math.round(128 + 12 * net - 8 * recovery);
  const diastolicBp = Math.max(50, systolicBp - 48);
  const spo2 = Math.round(91 - 6 * net + 6 * recovery);
  const temperatureC = Math.round((37.2 + 0.4 * net) * 10) / 10;
  const peakFlowPctBest =
    state.peakFlowAt === null ? null : Math.round(45 - 15 * net + 35 * recovery);

  const speech: Bilingual =
    net >= 0.55
      ? {
          en: 'Single words only, chest going quiet, tiring — silent chest is danger, escalate urgently (simulated)',
          ar: 'كلمات مفردة فقط، الصدر يهدأ، وإرهاق ظاهر — الصدر الصامت خطر، صعّد عاجلاً (محاكاة)',
        }
      : recovery >= 0.4
        ? {
            en: 'Speaking in full sentences, accessory muscles settling (simulated)',
            ar: 'يتكلم بجمل كاملة، والعضلات المساعدة تهدأ (محاكاة)',
          }
        : {
            en: 'Short phrases, sitting forward, accessory muscles working (simulated)',
            ar: 'عبارات قصيرة، جالس مائلاً للأمام، والعضلات المساعدة تعمل (محاكاة)',
          };

  return {
    heartRate,
    respiratoryRate,
    systolicBp,
    diastolicBp,
    spo2: Math.min(100, spo2),
    temperatureC,
    peakFlowPctBest,
    speech,
  };
}

/** Core pathway complete (assess + SpO2 + bronchodilator + reassess + escalate + steroids). */
export function asthmaCoreComplete(state: AsthmaState): boolean {
  return (
    state.assessedAt !== null &&
    state.spo2AssessAt !== null &&
    state.bronchodilatorAt !== null &&
    state.reassessedAt !== null &&
    state.escalatedAt !== null &&
    state.steroidsAt !== null
  );
}

function coreCompletedAt(state: AsthmaState): number | null {
  if (!asthmaCoreComplete(state)) return null;
  return Math.max(
    state.assessedAt as number,
    state.spo2AssessAt as number,
    state.bronchodilatorAt as number,
    state.reassessedAt as number,
    state.escalatedAt as number,
    state.steroidsAt as number,
  );
}

/**
 * Apply a learner action. Returns a new state; the input state is
 * not mutated.
 */
export function applyAsthmaAction(input: AsthmaState, action: AsthmaActionId): AsthmaState {
  const state = clone(input);
  if (state.phase === 'ended') return state;
  const t = state.t;

  switch (action) {
    case 'assessAbcdeSitUp': {
      if (state.assessedAt !== null) {
        say(
          state,
          'info',
          'Already assessed and sat upright — use reassessment to record change over time.',
          'تم التقييم والإجلاس منتصباً بالفعل — استخدم إعادة التقييم لتسجيل التغير مع الوقت.',
        );
      } else {
        state.assessedAt = t;
        say(
          state,
          'good',
          'ABCDE assessed with the patient sat upright and tight clothing loosened: airway clear, fast laboured breathing, accessory muscles working, speech in short phrases, fast pulse. Upright positioning itself eases the work of breathing — never force a breathless patient flat. SpO2 and a focused respiratory assessment come next, in parallel with prescribed treatment.',
          'قُيّم ABCDE والمريض جالس منتصباً والملابس الضيقة مفكوكة: مجرى الهواء صافٍ، تنفس سريع مجهد، عضلات مساعدة تعمل، كلام بعبارات قصيرة، نبض سريع. الجلوس المنتصب نفسه يسهّل جهد التنفس — لا تجبر مريضاً ضيق النفس على الاستلقاء أبداً. تشبع الأكسجين وتقييم تنفسي مركز هما التاليان، بالتوازي مع العلاج الموصوف.',
        );
      }
      break;
    }
    case 'spo2RespAssess': {
      if (state.spo2AssessAt !== null) {
        say(
          state,
          'info',
          'SpO2 and respiratory assessment already done. Repeat them at every reassessment — the trend decides escalation.',
          'تم قياس التشبع والتقييم التنفسي بالفعل. كررهما عند كل إعادة تقييم — الاتجاه يقرر التصعيد.',
        );
      } else {
        state.spo2AssessAt = t;
        const v = asthmaVitals(state);
        say(
          state,
          'good',
          `SpO2 ${v.spo2}% in this simulation with a respiratory rate of ${v.respiratoryRate}, speech in short phrases and widespread wheeze: a significant exacerbation. Oxygen, if prescribed, is titrated to the prescribed target range per local protocol — no target is modelled here. Note the severity signs you can defend at handover: rate, speech, accessory muscles, wheeze or silent chest, and exhaustion.`,
          `التشبع ${v.spo2}٪ في هذه المحاكاة مع معدل تنفس ${v.respiratoryRate} وكلام بعبارات قصيرة وصفير واسع: نوبة مهمة. الأكسجين إن وُصف يُعاير للنطاق المستهدف الموصوف حسب البروتوكول المحلي — لا هدف مُنمذج هنا. سجّل علامات الشدة التي تستطيع الدفاع عنها عند التسليم: المعدل، الكلام، العضلات المساعدة، الصفير أو الصدر الصامت، والإرهاق.`,
        );
      }
      break;
    }
    case 'peakFlow': {
      if (state.peakFlowAt !== null) {
        say(
          state,
          'info',
          'Peak flow already measured. Repeat it only if the patient is able — the trend beside symptoms and SpO2 is what matters.',
          'قِيست ذروة التدفق بالفعل. كررها فقط إن استطاع المريض — الاتجاه بجانب الأعراض والتشبع هو المهم.',
        );
      } else {
        state.peakFlowAt = t;
        const v = asthmaVitals(state);
        if (state.bronchodilatorAt === null && t > ASTHMA_RECOGNITION_WINDOW_SECONDS) {
          say(
            state,
            'warn',
            `Peak flow ${v.peakFlowPctBest}% of personal best in this simulation — but prescribed bronchodilator is still not given. Peak flow must never delay treatment; give the prescribed bronchodilator now.`,
            `ذروة التدفق ${v.peakFlowPctBest}٪ من أفضل قيمة شخصية في هذه المحاكاة — لكن موسع الشعب الموصوف لم يُعطَ بعد. يجب ألا تؤخر ذروة التدفق العلاج أبداً؛ أعطِ الموسع الموصوف الآن.`,
          );
        } else {
          say(
            state,
            'good',
            `Peak flow measured because the patient was able: ${v.peakFlowPctBest}% of personal best in this simulation. Record it with the time and symptoms — a rising trend after treatment supports recovery, and a falling one is an escalation trigger. If the patient cannot do it, that itself is severity information; never delay prescribed treatment to obtain it.`,
            `قِيست ذروة التدفق لأن المريض استطاع: ${v.peakFlowPctBest}٪ من أفضل قيمة شخصية في هذه المحاكاة. سجّلها مع الوقت والأعراض — اتجاه صاعد بعد العلاج يدعم التعافي، واتجاه نازل محفّز للتصعيد. وإن لم يستطع المريض فذلك نفسه معلومة شدة؛ لا تؤخر العلاج الموصوف أبداً للحصول عليها.`,
          );
        }
      }
      break;
    }
    case 'bronchodilatorPrescribed': {
      if (state.bronchodilatorAt !== null) {
        say(
          state,
          'info',
          'Prescribed bronchodilator already given. Reassess the response and report it — repeat treatment only as prescribed.',
          'أُعطي موسع الشعب الموصوف بالفعل. أعد تقييم الاستجابة وأبلغ عنها — كرر العلاج كما وُصف فقط.',
        );
      } else {
        state.bronchodilatorAt = t;
        const late = t > ASTHMA_RECOGNITION_WINDOW_SECONDS;
        say(
          state,
          late ? 'warn' : 'good',
          `${late ? 'Given late — the airways stayed narrowed while waiting. ' : ''}Prescribed bronchodilator given via spacer/nebuliser exactly as prescribed, with technique observed: this is the treatment that opens the airways in an exacerbation. Dose, device and repeats are prescriber decisions — no doses are modelled here. Now reassess honestly: breathing, speech, SpO2 and wheeze.`,
          `${late ? 'أُعطي متأخراً — بقيت مجاري الهواء ضيقة أثناء الانتظار. ' : ''}أُعطي موسع الشعب الموصوف عبر فاصل/رذاذ كما وُصف بالضبط، مع ملاحظة التقنية: هذا هو العلاج الذي يفتح مجاري الهواء في النوبة. الجرعة والجهاز والتكرار قرارات الواصف — لا جرعات مُنمذجة هنا. أعد التقييم الآن بصدق: التنفس، الكلام، التشبع والصفير.`,
        );
      }
      break;
    }
    case 'reassessResponse': {
      if (state.bronchodilatorAt === null) {
        say(
          state,
          'warn',
          'There is no treatment response to reassess yet — prescribed bronchodilator has not been given. Give it as prescribed first, then reassess breathing, speech, SpO2 and wheeze against your first assessment.',
          'لا توجد استجابة علاج لإعادة تقييمها بعد — لم يُعطَ موسع الشعب الموصوف. أعطه كما وُصف أولاً، ثم أعد تقييم التنفس والكلام والتشبع والصفير مقابل تقييمك الأول.',
        );
      } else {
        state.reassessmentCount += 1;
        if (state.reassessedAt === null) state.reassessedAt = t;
        const v = asthmaVitals(state);
        say(
          state,
          'info',
          `Reassessment: RR ${v.respiratoryRate}, SpO2 ${v.spo2}%, HR ${v.heartRate}. ${v.speech.en}. Compare with arrival and say it plainly — better, same, or worse. A poor response, a chest going silent, or exhaustion means escalate now, not after another wait.`,
          `إعادة التقييم: معدل التنفس ${v.respiratoryRate}، التشبع ${v.spo2}٪، النبض ${v.heartRate}. ${v.speech.ar}. قارن مع الوصول وقلها بوضوح — أفضل، كما هو، أم أسوأ. الاستجابة الضعيفة أو صدر يصمت أو إرهاق تعني التصعيد الآن لا بعد انتظار آخر.`,
        );
      }
      break;
    }
    case 'escalate': {
      if (state.escalatedAt !== null) {
        say(
          state,
          'info',
          'Senior / respiratory team already escalated to. Update them at every reassessment, especially if speech shrinks or the chest goes quiet.',
          'تم التصعيد للأقدم / فريق التنفس بالفعل. حدّثهم عند كل إعادة تقييم، خاصة إن تقلص الكلام أو صمت الصدر.',
        );
      } else {
        state.escalatedAt = t;
        if (state.spo2AssessAt === null) {
          say(
            state,
            'warn',
            'Escalated early — good instinct with a breathless patient. Now measure SpO2, assess breathing and speech, and call back with numbers; the team needs severity, not just suspicion.',
            'صعّدت مبكراً — حدس جيد مع مريض ضيق النفس. قِس الآن التشبع وقيّم التنفس والكلام واتصل مجدداً بالأرقام؛ الفريق يحتاج الشدة لا الاشتباه فقط.',
          );
        } else {
          say(
            state,
            'good',
            'Escalated with SBAR: acute asthma exacerbation + SpO2 and respiratory rate + speech and accessory-muscle signs + prescribed treatment given and the response so far. Senior and respiratory help are responding — keep reassessing, and re-escalate at once for silent chest, exhaustion or falling SpO2.',
            'تم التصعيد بـ SBAR: نوبة ربو حادة + التشبع ومعدل التنفس + علامات الكلام والعضلات المساعدة + العلاج الموصوف المعطى والاستجابة حتى الآن. الأقدم ومساعدة التنفس يستجيبان — واصل إعادة التقييم، وصعّد فوراً عند صمت الصدر أو الإرهاق أو انخفاض التشبع.',
          );
        }
      }
      break;
    }
    case 'steroidsPrescribed': {
      if (state.steroidsAt !== null) {
        say(
          state,
          'info',
          'Prescribed steroids already given. They work over hours — keep reassessing breathing and SpO2 meanwhile.',
          'أُعطيت الستيرويدات الموصوفة بالفعل. تعمل خلال ساعات — واصل إعادة تقييم التنفس والتشبع في الأثناء.',
        );
      } else {
        state.steroidsAt = t;
        if (state.bronchodilatorAt === null) {
          say(
            state,
            'warn',
            'Prescribed steroids given, but the prescribed bronchodilator is still missing — that is the immediate airway-opening treatment. Give it as prescribed now, in parallel; steroids calm inflammation over hours and never replace it.',
            'أُعطيت الستيرويدات الموصوفة، لكن موسع الشعب الموصوف ما زال ناقصاً — وهو علاج فتح مجرى الهواء الفوري. أعطه كما وُصف الآن بالتوازي؛ الستيرويدات تهدئ الالتهاب خلال ساعات ولا تحل محله أبداً.',
          );
        } else {
          say(
            state,
            'good',
            'Prescribed steroids given as prescribed without delay: they calm the airway inflammation driving this exacerbation and reduce relapse, working over hours while the bronchodilator holds the airways open. Dose and route are prescriber decisions — your job is timely giving, allergy check and documentation.',
            'أُعطيت الستيرويدات الموصوفة كما وُصفت دون تأخير: تهدئ التهاب مجرى الهواء المحرك لهذه النوبة وتقلل الانتكاس، وتعمل خلال ساعات بينما يبقي الموسع مجاري الهواء مفتوحة. الجرعة والطريق قرارات الواصف — مهمتك الإعطاء في الوقت وفحص الحساسية والتوثيق.',
          );
        }
      }
      break;
    }
    case 'triggerAllergyReview': {
      if (state.triggerAt !== null) {
        say(
          state,
          'info',
          'Trigger and allergy review already started. Keep asking about preventer use, reliever overuse and recent exposures.',
          'بدأت مراجعة المحفزات والحساسية بالفعل. واصل السؤال عن استخدام الوقائي والإفراط في الإغاثة والتعرضات الأخيرة.',
        );
      } else {
        state.triggerAt = t;
        say(
          state,
          'good',
          'Trigger and allergy review started: a cold over the past days in this simulation, with reliever use climbing — check infection, smoke or allergen exposure, missed preventer doses, reliever overuse and drug allergy, and document them. Treating today’s attack without finding its driver invites the next one.',
          'بدأت مراجعة المحفزات والحساسية: نزلة برد خلال الأيام الماضية في هذه المحاكاة، مع تزايد استخدام بخاخ الإغاثة — افحص العدوى والتعرض للدخان أو مسببات الحساسية وفوات جرعات الوقائي والإفراط في الإغاثة وحساسية الأدوية ووثّقها. علاج نوبة اليوم دون إيجاد محركها يدعو النوبة التالية.',
        );
      }
      break;
    }
    case 'inhalerActionPlan': {
      if (state.educationAt !== null) {
        say(
          state,
          'info',
          'Inhaler technique and action plan already covered. Check understanding with teach-back before discharge decisions.',
          'تمت تغطية تقنية البخاخ وخطة العمل بالفعل. تحقق من الفهم بإعادة الشرح قبل قرارات الخروج.',
        );
      } else {
        state.educationAt = t;
        if (state.bronchodilatorAt === null) {
          say(
            state,
            'warn',
            'Action-plan education matters, but this patient is still untreated and breathless. Prescribed bronchodilator and reassessment first — teach technique and the written plan as breathing eases.',
            'تعليم خطة العمل مهم، لكن هذا المريض ما زال دون علاج وضيق النفس. موسع الشعب الموصوف وإعادة التقييم أولاً — علّم التقنية والخطة المكتوبة مع تحسن التنفس.',
          );
        } else {
          say(
            state,
            'good',
            'Inhaler technique watched and corrected, spacer use checked, and a written action plan agreed: daily preventer, how to step up reliever use as prescribed when symptoms worsen, and exactly when to seek urgent help. Teach-back confirms understanding — this is what stops tonight becoming another emergency.',
            'شُوهِدت تقنية البخاخ وصُححت، وفُحص استخدام الفاصل، واتُّفق على خطة عمل مكتوبة: الوقائي اليومي، وكيف يُزاد استخدام الإغاثة كما وُصف عند تفاقم الأعراض، ومتى تُطلب المساعدة العاجلة بالضبط. إعادة الشرح تؤكد الفهم — وهذا ما يمنع الليلة من أن تصبح طارئاً آخر.',
          );
        }
      }
      break;
    }
    case 'handover': {
      if (state.handoverAt !== null) {
        say(
          state,
          'info',
          'Handover already given. Update the receiving team with every reassessment trend.',
          'تم التسليم بالفعل. حدّث الفريق المستلم باتجاه كل إعادة تقييم.',
        );
      } else {
        state.handoverAt = t;
        const missing: string[] = [];
        if (state.spo2AssessAt === null) missing.push('SpO2/respiratory assessment');
        if (state.reassessedAt === null) missing.push('treatment response');
        if (state.triggerAt === null) missing.push('trigger review');
        if (missing.length > 0) {
          say(
            state,
            'warn',
            `Handover given, but it is missing: ${missing.join(', ')}. Complete those now and update the team — in asthma, severity, SpO2 trend and treatment response are the handover.`,
            'تم التسليم، لكنه ينقصه عناصر أساسية. أكملها الآن وحدّث الفريق — في الربو، الشدة واتجاه التشبع واستجابة العلاج هي جوهر التسليم.',
          );
        } else {
          say(
            state,
            'good',
            'Structured handover complete: severity on arrival, SpO2 and peak-flow trend, prescribed bronchodilator and steroids given, response at reassessment, trigger found, inhaler technique and action plan covered. The receiving team can continue without re-asking.',
            'اكتمل التسليم المنظم: الشدة عند الوصول، اتجاه التشبع وذروة التدفق، موسع الشعب والستيرويدات الموصوفة المعطاة، الاستجابة عند إعادة التقييم، المحفّز وُجد، تقنية البخاخ وخطة العمل مغطاة. يستطيع الفريق المستلم الاستمرار دون إعادة السؤال.',
          );
        }
      }
      break;
    }
    case 'lieFlatSedate': {
      if (state.lieFlatAt !== null) {
        say(
          state,
          'info',
          'The patient was already laid flat and sedated in this run — sit them upright, escalate urgently and monitor continuously.',
          'أُرقِد المريض مسطحاً وخُدّر بالفعل في هذه المحاولة — أجلسه منتصباً وصعّد عاجلاً وراقب باستمرار.',
        );
      } else {
        state.lieFlatAt = t;
        state.safetyIssues += 1;
        say(
          state,
          'bad',
          'Unsafe: a breathless, tiring asthma patient laid flat and sedated. Lying flat worsens the work of breathing and sedation suppresses the respiratory drive that is keeping them alive — this is how exacerbations become respiratory failure. Sit them upright, give prescribed treatment, escalate urgently and monitor continuously.',
          'غير آمن: مريض ربو ضيق النفس ومرهق أُرقِد مسطحاً وخُدّر. الاستلقاء يفاقم جهد التنفس والتخدير يثبط دافع التنفس الذي يبقيه حياً — هكذا تتحول النوبات إلى فشل تنفسي. أجلسه منتصباً، أعطِ العلاج الموصوف، صعّد عاجلاً وراقب باستمرار.',
        );
      }
      break;
    }
    case 'delayEscalation': {
      if (state.delayEscalationAt !== null) {
        say(
          state,
          'info',
          'Escalation was already delayed in this run — escalate now with SpO2, speech and response, and say how long the poor response has lasted.',
          'تأخر التصعيد بالفعل في هذه المحاولة — صعّد الآن بالتشبع والكلام والاستجابة، وقل منذ متى استمرت الاستجابة الضعيفة.',
        );
      } else {
        state.delayEscalationAt = t;
        state.safetyIssues += 1;
        say(
          state,
          'bad',
          'Unsafe: poor response met with reassurance and waiting instead of escalation. In asthma, a chest going quiet can mean too little air moving to make wheeze, and exhaustion precedes collapse. Poor response, silent chest or exhaustion is an escalation trigger — call senior/respiratory help now with SpO2, speech and treatment response.',
          'غير آمن: استجابة ضعيفة قوبلت بالطمأنة والانتظار بدل التصعيد. في الربو، صدر يصمت قد يعني هواءً أقل من أن يصنع صفيراً، والإرهاق يسبق الانهيار. الاستجابة الضعيفة أو الصدر الصامت أو الإرهاق محفّز تصعيد — اطلب مساعدة الأقدم/التنفس الآن بالتشبع والكلام واستجابة العلاج.',
        );
      }
      break;
    }
    case 'dischargeNoPlan': {
      if (state.dischargeAt !== null) {
        say(
          state,
          'info',
          'The patient was already discharged without a plan in this run — bring them back into monitored care and complete technique and action-plan education.',
          'خُرج المريض دون خطة بالفعل في هذه المحاولة — أعده إلى رعاية مراقبة وأكمل تعليم التقنية وخطة العمل.',
        );
      } else {
        state.dischargeAt = t;
        state.safetyIssues += 1;
        say(
          state,
          'bad',
          'Unsafe: discharged home with no inhaler-technique check and no written action plan. Asthma relapses, often at night; without a plan the patient cannot tell worsening from emergency or when to seek help. Keep them under observation, complete technique and action-plan education, and let the senior decide discharge.',
          'غير آمن: خُرج للبيت دون فحص تقنية بخاخ ودون خطة عمل مكتوبة. الربو ينتكس، غالباً ليلاً؛ ودون خطة لا يستطيع المريض تمييز التفاقم من الطارئ أو متى يطلب المساعدة. أبقه تحت الملاحظة، أكمل تعليم التقنية وخطة العمل، ودع الأقدم يقرر الخروج.',
        );
      }
      break;
    }
  }
  return state;
}

/** Advance the simulation clock. Pure; input state is not mutated. */
export function tickAsthma(input: AsthmaState, dt: number): AsthmaState {
  if (dt <= 0 || input.phase === 'ended') return input;
  const state = clone(input);
  state.t += dt;

  if (
    !state.warnedAt15Min &&
    state.t >= ASTHMA_RECOGNITION_WINDOW_SECONDS &&
    state.bronchodilatorAt === null
  ) {
    state.warnedAt15Min = true;
    say(
      state,
      'bad',
      '15 simulation-minutes gone and no prescribed bronchodilator yet. Narrowed airways do not wait for paperwork — give the prescribed treatment now and reassess.',
      'مرت 15 دقيقة محاكاة ولا موسع شعب موصوف بعد. مجاري الهواء الضيقة لا تنتظر الأوراق — أعطِ العلاج الموصوف الآن وأعد التقييم.',
    );
  }
  if (
    !state.warnedAt60Min &&
    state.t >= ASTHMA_PATHWAY_WINDOW_SECONDS &&
    (state.reassessedAt === null || state.escalatedAt === null || state.steroidsAt === null)
  ) {
    state.warnedAt60Min = true;
    say(
      state,
      'bad',
      '60 simulation-minutes gone and reassessment, escalation or prescribed steroids are still missing. In a real pathway this is a senior emergency — complete the pathway now and say plainly how the patient responded.',
      'مرت 60 دقيقة محاكاة وإعادة التقييم أو التصعيد أو الستيرويدات الموصوفة ما زالت ناقصة. في مسار حقيقي هذه حالة طارئة للأقدم — أكمل المسار الآن وقل بوضوح كيف استجاب المريض.',
    );
  }

  // Stabilising gate (deterministic teaching model): core pathway
  // in plus 30 simulation-minutes of treatment, and the patient
  // was not discharged away. Breathing eases here under monitored
  // care — never a promise about a real patient.
  const coreAt = coreCompletedAt(state);
  if (
    state.phase === 'active' &&
    coreAt !== null &&
    state.dischargeAt === null &&
    state.t >= coreAt + 1800
  ) {
    state.phase = 'stabilising';
    state.stabilisingPhaseAt = state.t;
    say(
      state,
      'good',
      'Simulated patient is stabilising under monitored care: sat upright, prescribed bronchodilator and steroids given, SpO2 and speech improving at reassessment, senior aware. Observation, trigger review and action-plan education continue — real outcomes vary.',
      'المريض في المحاكاة يستقر تحت رعاية مراقبة: جالس منتصباً، موسع الشعب والستيرويدات الموصوفة أُعطيت، التشبع والكلام يتحسنان عند إعادة التقييم، والأقدم على علم. تستمر الملاحظة ومراجعة المحفزات وتعليم خطة العمل — والنتائج الحقيقية تختلف.',
    );
  }

  if (state.t >= ASTHMA_MAX_SECONDS) {
    state.phase = 'ended';
    state.endedAt = state.t;
    say(
      state,
      'info',
      'Scenario window ended. In a real pathway, observation, repeated reassessment and senior/respiratory review continue per local protocol — review the debrief for what to improve.',
      'انتهت نافذة السيناريو. في مسار حقيقي تستمر الملاحظة وإعادة التقييم المتكررة ومراجعة الأقدم/التنفس حسب البروتوكول المحلي — راجع التقييم لتعرف ما يجب تحسينه.',
    );
  }
  return state;
}

/** Learner ends the scenario early (or finishes after stabilising). */
export function endAsthmaScenario(input: AsthmaState): AsthmaState {
  if (input.phase === 'ended') return input;
  const state = clone(input);
  state.phase = 'ended';
  state.endedAt = state.t;
  return state;
}

/** Next-step guidance prompt, derived from the checklist. */
export function nextAsthmaPrompt(state: AsthmaState): Bilingual {
  if (state.phase === 'stabilising') {
    return {
      en: 'Stabilising under monitored care — keep reassessing, then finish for your debrief.',
      ar: 'يستقر تحت رعاية مراقبة — واصل إعادة التقييم ثم أنهِ لترى تقييمك.',
    };
  }
  if (state.phase === 'ended') {
    return { en: 'Scenario ended — review your debrief.', ar: 'انتهى السيناريو — راجع تقييمك.' };
  }
  if (state.assessedAt === null) {
    return {
      en: 'ABCDE first — and sit them upright; never force them flat.',
      ar: 'ABCDE أولاً — وأجلسه منتصباً؛ لا تجبره على الاستلقاء أبداً.',
    };
  }
  if (state.spo2AssessAt === null) {
    return {
      en: 'SpO2 + respiratory assessment: rate, speech, accessory muscles, wheeze or silent chest.',
      ar: 'التشبع + تقييم تنفسي: المعدل، الكلام، العضلات المساعدة، الصفير أو الصدر الصامت.',
    };
  }
  if (state.bronchodilatorAt === null) {
    return {
      en: 'Prescribed bronchodilator via spacer/nebuliser as prescribed — without delay. Peak flow only if able.',
      ar: 'موسع الشعب الموصوف عبر فاصل/رذاذ كما وُصف — دون تأخير. ذروة التدفق فقط إن استطاع.',
    };
  }
  if (state.reassessedAt === null) {
    return {
      en: 'Reassess the response: breathing, speech, SpO2, wheeze — better, same, or worse?',
      ar: 'أعد تقييم الاستجابة: التنفس، الكلام، التشبع، الصفير — أفضل، كما هو، أم أسوأ؟',
    };
  }
  if (state.escalatedAt === null) {
    return {
      en: 'Escalate now (SBAR) — poor response, silent chest or exhaustion must not wait.',
      ar: 'صعّد الآن (SBAR) — الاستجابة الضعيفة أو الصدر الصامت أو الإرهاق لا يجب أن تنتظر.',
    };
  }
  if (state.steroidsAt === null) {
    return {
      en: 'Prescribed steroids as prescribed — do not delay them.',
      ar: 'الستيرويدات الموصوفة كما وُصفت — لا تؤخرها.',
    };
  }
  if (state.triggerAt === null) {
    return {
      en: 'Trigger + allergy review: infection, smoke, missed preventer, reliever overuse.',
      ar: 'مراجعة المحفزات والحساسية: عدوى، دخان، فوات الوقائي، إفراط الإغاثة.',
    };
  }
  if (state.educationAt === null) {
    return {
      en: 'Check inhaler technique and agree a written action plan.',
      ar: 'افحص تقنية البخاخ واتفق على خطة عمل مكتوبة.',
    };
  }
  if (state.handoverAt === null) {
    return {
      en: 'Give a structured handover: severity, SpO2 trend, treatment, response, trigger.',
      ar: 'قدّم تسليماً منظماً: الشدة، اتجاه التشبع، العلاج، الاستجابة، المحفّز.',
    };
  }
  return {
    en: 'Keep reassessing; re-escalate at once for silent chest, exhaustion or falling SpO2.',
    ar: 'واصل إعادة التقييم؛ صعّد فوراً عند صمت الصدر أو الإرهاق أو انخفاض التشبع.',
  };
}

export interface AsthmaScoreReport {
  total: number;
  maxTotal: number;
  decisions: DecisionScore[];
  outcome: 'asthma-stabilising' | 'asthma-not-stabilised';
}

const timed = (at: number | null, fullBy: number, halfBy: number, max: number): number =>
  at === null ? 0 : at <= fullBy ? max : at <= halfBy ? Math.round(max / 2) : Math.round(max / 4);

const atText = (at: number | null): Bilingual =>
  at === null
    ? { en: 'Not done', ar: 'لم يُنفَّذ' }
    : { en: `Done at ${Math.round(at / 60)} min`, ar: `نُفِّذ عند ${Math.round(at / 60)} دقيقة` };

/** Per-decision scoring for the debrief. Max total = 100. */
export function scoreAsthmaScenario(state: AsthmaState): AsthmaScoreReport {
  const triggerEducationPoints =
    state.triggerAt !== null && state.educationAt !== null
      ? 5
      : state.triggerAt !== null || state.educationAt !== null
        ? 2
        : 0;

  const decisions: DecisionScore[] = [
    {
      id: 'assess-sit-up',
      label: { en: 'ABCDE + sat upright early', ar: 'ABCDE + الإجلاس منتصباً مبكراً' },
      points: timed(state.assessedAt, 600, 1200, 10),
      maxPoints: 10,
      detail: atText(state.assessedAt),
    },
    {
      id: 'spo2-resp',
      label: { en: 'SpO2 + respiratory assessment early', ar: 'التشبع + التقييم التنفسي مبكراً' },
      points: timed(state.spo2AssessAt, 600, 1200, 10),
      maxPoints: 10,
      detail: atText(state.spo2AssessAt),
    },
    {
      id: 'peak-flow',
      label: {
        en: 'Peak flow if able, without delaying treatment',
        ar: 'ذروة التدفق إن استطاع، دون تأخير العلاج',
      },
      points: state.peakFlowAt === null ? 0 : 5,
      maxPoints: 5,
      detail: atText(state.peakFlowAt),
    },
    {
      id: 'bronchodilator',
      label: {
        en: 'Prescribed bronchodilator within the 15-minute teaching window',
        ar: 'موسع الشعب الموصوف خلال نافذة التعليم 15 دقيقة',
      },
      points: timed(state.bronchodilatorAt, ASTHMA_RECOGNITION_WINDOW_SECONDS, 1800, 20),
      maxPoints: 20,
      detail: atText(state.bronchodilatorAt),
    },
    {
      id: 'reassess',
      label: { en: 'Response reassessed after treatment', ar: 'إعادة تقييم الاستجابة بعد العلاج' },
      points: timed(state.reassessedAt, 2700, ASTHMA_PATHWAY_WINDOW_SECONDS, 10),
      maxPoints: 10,
      detail: {
        en: `${state.reassessmentCount} reassessment(s)`,
        ar: `${state.reassessmentCount} إعادة تقييم`,
      },
    },
    {
      id: 'escalate',
      label: {
        en: 'Escalate to senior / respiratory team (SBAR), no delay',
        ar: 'التصعيد للأقدم / فريق التنفس (SBAR) دون تأخير',
      },
      points: timed(state.escalatedAt, 1800, ASTHMA_PATHWAY_WINDOW_SECONDS, 15),
      maxPoints: 15,
      detail: atText(state.escalatedAt),
    },
    {
      id: 'steroids',
      label: {
        en: 'Prescribed steroids as prescribed without delay',
        ar: 'الستيرويدات الموصوفة كما وُصفت دون تأخير',
      },
      points: timed(state.steroidsAt, ASTHMA_PATHWAY_WINDOW_SECONDS, 5400, 10),
      maxPoints: 10,
      detail: atText(state.steroidsAt),
    },
    {
      id: 'trigger-education',
      label: {
        en: 'Trigger/allergy review + inhaler technique & action plan',
        ar: 'مراجعة المحفزات/الحساسية + تقنية البخاخ وخطة العمل',
      },
      points: triggerEducationPoints,
      maxPoints: 5,
      detail: {
        en: `trigger ${state.triggerAt === null ? 'not reviewed' : 'reviewed'} · action plan ${state.educationAt === null ? 'not covered' : 'covered'}`,
        ar: `المحفزات ${state.triggerAt === null ? 'لم تُراجع' : 'رُوجعت'} · خطة العمل ${state.educationAt === null ? 'لم تُغطَّ' : 'غُطيت'}`,
      },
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
        en: 'Avoid unsafe actions (lie flat/sedate / delay escalation / discharge without plan)',
        ar: 'تجنب التصرفات غير الآمنة (إرقاد/تخدير / تأخير التصعيد / خروج دون خطة)',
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
    outcome: state.stabilisingPhaseAt !== null ? 'asthma-stabilising' : 'asthma-not-stabilised',
  };
}
