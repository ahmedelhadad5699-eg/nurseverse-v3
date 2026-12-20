/**
 * NurseVerse V3 — Diabetic ketoacidosis (DKA) scenario engine
 * (sixth playable scenario, Phase 16).
 *
 * Deterministic, pure state machine in the same style as the MI
 * engine (miEngine.ts): same actions at the same simulation times
 * always produce the same vitals, feedback and score, so the
 * debrief is explainable. Vitals, glucose, ketones and pH are a
 * teaching model derived from elapsed time and action timestamps
 * — not a physiological prediction for any real patient. Times
 * are simulation-seconds; the screen runs the clock at 10x real
 * time and says so, because the teaching window is the first
 * hour of recognition and safe sequencing.
 *
 * No fluid volumes, insulin rates, potassium thresholds or
 * bicarbonate decisions are modelled — recognition (glucose AND
 * ketones), fluids as prescribed, potassium knowledge before
 * insulin, escalation, trigger search and hourly monitoring are
 * the lesson. Study simulation, not a clinical protocol.
 */
import type { Bilingual } from './scenario';
import type { DkaActionId } from './dkaScenario';
import type { DecisionScore, Feedback, FeedbackKind } from './engine';

export type DkaPhase = 'active' | 'stabilising' | 'ended';

export interface DkaVitals {
  heartRate: number;
  respiratoryRate: number;
  systolicBp: number;
  diastolicBp: number;
  spo2: number;
  temperatureC: number;
  /** Simulated capillary glucose, mg/dL; null until checked. */
  glucoseMgDl: number | null;
  /** Simulated capillary ketones, mmol/L; null until checked. */
  ketonesMmolL: number | null;
  /** Simulated venous pH; null until VBG taken. */
  ph: number | null;
  /** Qualitative simulated consciousness picture. */
  consciousness: Bilingual;
}

export interface DkaState {
  phase: DkaPhase;
  /** Elapsed simulation-seconds. */
  t: number;
  assessedAt: number | null;
  glucoseKetonesAt: number | null;
  vbgAt: number | null;
  escalatedAt: number | null;
  fluidsAt: number | null;
  potassiumCheckAt: number | null;
  insulinAt: number | null;
  /** True when insulin started before potassium was reviewed (order, not clock). */
  potassiumAfterInsulin: boolean;
  triggerAt: number | null;
  firstMonitoringAt: number | null;
  monitoringCount: number;
  handoverAt: number | null;
  /** Unsafe trap actions taken. */
  safetyIssues: number;
  insulinBeforePotassiumAt: number | null;
  sendHomeAt: number | null;
  stopInsulinAt: number | null;
  stabilisingPhaseAt: number | null;
  endedAt: number | null;
  warnedAt15Min: boolean;
  warnedAt60Min: boolean;
  feedback: Feedback[];
}

/** 120 simulation-minutes, then debrief. */
export const DKA_MAX_SECONDS = 7200;
/** Teaching window: glucose AND ketones checked by here. */
export const DKA_RECOGNITION_WINDOW_SECONDS = 900;
/** Teaching window: fluids + insulin pathway under way by here. */
export const DKA_PATHWAY_WINDOW_SECONDS = 3600;

export function createDkaScenario(): DkaState {
  return {
    phase: 'active',
    t: 0,
    assessedAt: null,
    glucoseKetonesAt: null,
    vbgAt: null,
    escalatedAt: null,
    fluidsAt: null,
    potassiumCheckAt: null,
    insulinAt: null,
    potassiumAfterInsulin: false,
    triggerAt: null,
    firstMonitoringAt: null,
    monitoringCount: 0,
    handoverAt: null,
    safetyIssues: 0,
    insulinBeforePotassiumAt: null,
    sendHomeAt: null,
    stopInsulinAt: null,
    stabilisingPhaseAt: null,
    endedAt: null,
    warnedAt15Min: false,
    warnedAt60Min: false,
    feedback: [
      {
        t: 0,
        kind: 'info',
        text: {
          en: 'Type 1 diabetes, missed insulin, vomiting, abdominal pain, deep fast breathing, fruity breath, dehydration — suspect DKA until proven otherwise. Act — the clock is running.',
          ar: 'سكري نوع أول، فوات أنسولين، قيء، ألم بطن، تنفس عميق سريع، نَفَس فاكهي، جفاف — اشتبه في الحماض الكيتوني حتى يثبت العكس. تصرّف — الساعة تعمل.',
        },
      },
    ],
  };
}

function say(state: DkaState, kind: FeedbackKind, en: string, ar: string): void {
  state.feedback = [...state.feedback, { t: state.t, kind, text: { en, ar } }];
}

const clone = (state: DkaState): DkaState => ({
  ...state,
  feedback: [...state.feedback],
});

const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

/**
 * Simulated vitals as a pure function of time + action timestamps.
 * Untreated DKA deteriorates (tachycardia, Kussmaul breathing,
 * falling BP, rising glucose/ketones, falling pH); prescribed
 * fluids slow the slide and prescribed insulin after a potassium
 * check reverses the simulated trend. Unsafe traps worsen it.
 * Deterministic — no randomness.
 */
export function dkaVitals(state: DkaState): DkaVitals {
  const t = state.t;
  const treatedAt =
    state.fluidsAt !== null && state.insulinAt !== null
      ? Math.max(state.fluidsAt, state.insulinAt)
      : null;
  const deterioration = clamp01(Math.min(t, treatedAt ?? t) / 7200);
  const recovery =
    treatedAt !== null && state.stopInsulinAt === null ? clamp01((t - treatedAt) / 3600) : 0;
  const trapHarm =
    (state.insulinBeforePotassiumAt !== null ? 0.15 : 0) +
    (state.sendHomeAt !== null ? 0.2 : 0) +
    (state.stopInsulinAt !== null ? 0.15 : 0);
  const net = Math.min(1, Math.max(0, deterioration + trapHarm - recovery * 0.8));

  const heartRate = Math.round(118 + 26 * net);
  const respiratoryRate = Math.round(28 + 10 * net - 6 * recovery);
  const systolicBp = Math.round(104 - 24 * net + 10 * recovery);
  const diastolicBp = Math.max(40, systolicBp - 42);
  const spo2 = Math.round(97 - 3 * net);
  const temperatureC = Math.round((37.4 + 0.6 * net) * 10) / 10;
  const glucoseMgDl =
    state.glucoseKetonesAt === null ? null : Math.round(520 + 80 * net - 220 * recovery);
  const ketonesMmolL =
    state.glucoseKetonesAt === null
      ? null
      : Math.round((4.8 + 1.6 * net - 2.6 * recovery) * 10) / 10;
  const ph =
    state.vbgAt === null ? null : Math.round((7.18 - 0.12 * net + 0.1 * recovery) * 100) / 100;

  const consciousness: Bilingual =
    net >= 0.55
      ? {
          en: 'Drowsy, responding to voice only — escalate urgently (simulated)',
          ar: 'نعسان، يستجيب للصوت فقط — صعّد عاجلاً (محاكاة)',
        }
      : recovery >= 0.4
        ? {
            en: 'More alert, breathing easing as treatment works (simulated)',
            ar: 'أكثر يقظة، والتنفس يهدأ مع عمل العلاج (محاكاة)',
          }
        : {
            en: 'Drowsy but rousable, deep fast (Kussmaul) breathing (simulated)',
            ar: 'نعسان لكنه يستجيب للإيقاظ، تنفس عميق سريع (كوسماول) (محاكاة)',
          };

  return {
    heartRate,
    respiratoryRate,
    systolicBp,
    diastolicBp,
    spo2: Math.min(100, spo2),
    temperatureC,
    glucoseMgDl,
    ketonesMmolL,
    ph,
    consciousness,
  };
}

/** Core pathway complete (assess + glucose/ketones + escalate + fluids + potassium + insulin). */
export function dkaCoreComplete(state: DkaState): boolean {
  return (
    state.assessedAt !== null &&
    state.glucoseKetonesAt !== null &&
    state.escalatedAt !== null &&
    state.fluidsAt !== null &&
    state.potassiumCheckAt !== null &&
    state.insulinAt !== null
  );
}

function coreCompletedAt(state: DkaState): number | null {
  if (!dkaCoreComplete(state)) return null;
  return Math.max(
    state.assessedAt as number,
    state.glucoseKetonesAt as number,
    state.escalatedAt as number,
    state.fluidsAt as number,
    state.potassiumCheckAt as number,
    state.insulinAt as number,
  );
}

/**
 * Apply a learner action. Returns a new state; the input state is
 * not mutated.
 */
export function applyDkaAction(input: DkaState, action: DkaActionId): DkaState {
  const state = clone(input);
  if (state.phase === 'ended') return state;
  const t = state.t;

  switch (action) {
    case 'assessAbcde': {
      if (state.assessedAt !== null) {
        say(
          state,
          'info',
          'Already assessed — use hourly monitoring to record change over time.',
          'تم التقييم بالفعل — استخدم المراقبة كل ساعة لتسجيل التغير مع الوقت.',
        );
      } else {
        state.assessedAt = t;
        say(
          state,
          'good',
          'ABCDE assessed: airway clear, deep fast Kussmaul breathing blowing off acid, racing pulse, low-normal BP, dry skin and mucous membranes, drowsy but rousable. This is a dehydrated, acidotic patient — DKA until proven otherwise, and the bedside checks come next.',
          'قُيّم ABCDE: مجرى الهواء صافٍ، تنفس كوسماول عميق سريع يطرد الحمض، نبض سريع، ضغط منخفض-طبيعي، جلد وأغشية جافة، نعسان لكنه يستجيب. هذا مريض جاف ولديه حماض — حماض كيتوني حتى يثبت العكس، والفحوص بجانب السرير هي التالية.',
        );
      }
      break;
    }
    case 'glucoseKetones': {
      if (state.glucoseKetonesAt !== null) {
        say(
          state,
          'info',
          'Glucose and ketones already checked. Repeat them hourly — the trend guides treatment, not one value.',
          'فُحص السكر والكيتونات بالفعل. كررهما كل ساعة — الاتجاه يوجه العلاج لا قيمة واحدة.',
        );
      } else {
        state.glucoseKetonesAt = t;
        const late = t > DKA_RECOGNITION_WINDOW_SECONDS;
        say(
          state,
          late ? 'warn' : 'good',
          `${late ? 'Checked late — acidosis deepened while waiting. ' : ''}Capillary glucose is high and ketones are raised in this simulation: two of the DKA triad at the bedside. The blood gas completes it with acidosis — take it now, with IV access and bloods.`,
          `${late ? 'فُحص متأخراً — تعمّق الحماض أثناء الانتظار. ' : ''}سكر الدم الشعيري مرتفع والكيتونات مرتفعة في هذه المحاكاة: عنصران من ثلاثي الحماض الكيتوني بجانب السرير. غازات الدم تكمله بالحماض — خذها الآن مع المنفذ الوريدي والتحاليل.`,
        );
      }
      break;
    }
    case 'vbgIvBloods': {
      if (state.vbgAt !== null) {
        say(
          state,
          'info',
          'Blood gas and bloods already taken. Chase the potassium result — insulin waits for it.',
          'أُخذت غازات الدم والتحاليل بالفعل. تابع نتيجة البوتاسيوم — الأنسولين ينتظرها.',
        );
      } else {
        state.vbgAt = t;
        say(
          state,
          'good',
          'Venous blood gas taken with IV access and bloods per local protocol: in this simulation the pH confirms metabolic acidosis, completing the DKA triad — hyperglycaemia, ketosis, acidosis. Potassium and bicarbonate from this sample steer the prescriber next steps.',
          'أُخذت غازات الدم الوريدية مع المنفذ الوريدي والتحاليل حسب البروتوكول المحلي: في هذه المحاكاة يؤكد الأس الهيدروجيني الحماض الأيضي مكملاً ثلاثي الحماض الكيتوني — ارتفاع سكر، كيتونات، حماض. البوتاسيوم والبيكربونات من هذه العينة يوجهان خطوات الواصف التالية.',
        );
      }
      break;
    }
    case 'escalate': {
      if (state.escalatedAt !== null) {
        say(
          state,
          'info',
          'Senior / diabetes team already escalated to. Update them with hourly glucose, ketones and potassium.',
          'تم التصعيد للأقدم / فريق السكري بالفعل. حدّثهم بالسكر والكيتونات والبوتاسيوم كل ساعة.',
        );
      } else {
        state.escalatedAt = t;
        if (state.glucoseKetonesAt === null) {
          say(
            state,
            'warn',
            'Escalated early — good instinct. Now check capillary glucose AND ketones at once and call back with them; the team needs numbers, not just suspicion.',
            'صعّدت مبكراً — حدس جيد. افحص الآن السكر والكيتونات الشعيرية فوراً واتصل مجدداً بهما؛ الفريق يحتاج أرقاماً لا اشتباهاً فقط.',
          );
        } else {
          say(
            state,
            'good',
            'Escalated with SBAR: "I suspect DKA" + glucose and ketones + breathing and consciousness + fluids started. Senior and diabetes team are responding — keep the sequence moving, do not wait idle.',
            'تم التصعيد بـ SBAR: «أشتبه في حماض كيتوني» + السكر والكيتونات + التنفس والوعي + بدء السوائل. الأقدم وفريق السكري يستجيبان — واصل التسلسل ولا تنتظر دون عمل.',
          );
        }
      }
      break;
    }
    case 'fluidsPrescribed': {
      if (state.fluidsAt !== null) {
        say(
          state,
          'info',
          'Prescribed fluids already running. Keep strict fluid balance and report urine output and overload signs.',
          'السوائل الموصوفة تعمل بالفعل. حافظ على توازن سوائل صارم وأبلغ عن إخراج البول وعلامات الحمل الزائد.',
        );
      } else {
        state.fluidsAt = t;
        say(
          state,
          'good',
          'IV fluids started as prescribed: restoring circulation is the first treatment in DKA — it improves perfusion, helps clear ketones and makes insulin safer. Volume and rate are prescriber decisions; your job is timely start, fluid balance and watching for overload.',
          'بدأت السوائل الوريدية كما وُصفت: استعادة الدورة الدموية هي العلاج الأول في الحماض الكيتوني — تحسّن التروية وتساعد على تصفية الكيتونات وتجعل الأنسولين أكثر أماناً. الحجم والمعدل قرارات الواصف؛ مهمتك البدء في الوقت وتوازن السوائل ومراقبة الحمل الزائد.',
        );
      }
      break;
    }
    case 'potassiumCheck': {
      if (state.potassiumCheckAt !== null) {
        say(
          state,
          'info',
          'Potassium already reviewed. It shifts during treatment — recheck per protocol and report every result.',
          'رُوجع البوتاسيوم بالفعل. يتحرك أثناء العلاج — أعد فحصه حسب البروتوكول وأبلغ عن كل نتيجة.',
        );
      } else {
        state.potassiumCheckAt = t;
        if (state.vbgAt === null) {
          say(
            state,
            'warn',
            'You are looking for the potassium, but no blood gas/bloods have been taken yet. Take them now — insulin must not start blind to potassium.',
            'تبحث عن البوتاسيوم، لكن لم تُؤخذ غازات دم/تحاليل بعد. خذها الآن — يجب ألا يبدأ الأنسولين دون معرفة البوتاسيوم.',
          );
        } else {
          say(
            state,
            'good',
            'Potassium result reviewed and reported before insulin: insulin drives potassium into cells, so a level that looks acceptable now can fall fast during treatment. Replacement, if any, is prescribed — your safety check is knowing the number first and rechecking it.',
            'رُوجعت نتيجة البوتاسيوم وأُبلغ عنها قبل الأنسولين: الأنسولين يدفع البوتاسيوم داخل الخلايا، فمستوى يبدو مقبولاً الآن قد ينخفض بسرعة أثناء العلاج. التعويض إن وُجد موصوف — فحص السلامة عندك هو معرفة الرقم أولاً وإعادة فحصه.',
          );
        }
      }
      break;
    }
    case 'insulinPrescribed': {
      if (state.insulinAt !== null) {
        say(
          state,
          'info',
          'Prescribed insulin infusion already running. Keep pump checks and hourly glucose/ketones going.',
          'تسريب الأنسولين الموصوف يعمل بالفعل. واصل فحوص المضخة والسكر/الكيتونات كل ساعة.',
        );
      } else {
        state.insulinAt = t;
        if (state.potassiumCheckAt === null) state.potassiumAfterInsulin = true;
        if (state.potassiumCheckAt === null || state.fluidsAt === null) {
          say(
            state,
            'warn',
            'Insulin started, but fluids and/or the potassium check are still missing. Complete both now in parallel and tell the senior — sequence is the safety lesson of DKA.',
            'بدأ الأنسولين، لكن السوائل و/أو فحص البوتاسيوم ما زال ناقصاً. أكملهما الآن بالتوازي وأخبر الأقدم — التسلسل هو درس السلامة في الحماض الكيتوني.',
          );
        } else {
          say(
            state,
            'good',
            'Insulin infusion started as prescribed, with pump and line checks, after fluids and a reviewed potassium. Insulin switches off ketone production — glucose falling is expected, but ketones and acidosis clearing is the real goal.',
            'بدأ تسريب الأنسولين كما وُصف، مع فحص المضخة والخط، بعد السوائل ومراجعة البوتاسيوم. الأنسولين يوقف إنتاج الكيتونات — انخفاض السكر متوقع، لكن زوال الكيتونات والحماض هو الهدف الحقيقي.',
          );
        }
      }
      break;
    }
    case 'triggerSearch': {
      if (state.triggerAt !== null) {
        say(
          state,
          'info',
          'Trigger already being sought. Keep asking about infection symptoms, insulin supply and sick-day understanding.',
          'البحث عن المحفّز جارٍ بالفعل. واصل السؤال عن أعراض العدوى وإمداد الأنسولين وفهم أيام المرض.',
        );
      } else {
        state.triggerAt = t;
        say(
          state,
          'good',
          'Trigger search started: two days of illness and missed insulin in this simulation — infection, missed doses, pump failure or new illness drive most DKA. Finding and treating the trigger, plus sick-day education later, is how recurrence is prevented.',
          'بدأ البحث عن المحفّز: يومان من المرض وفوات الأنسولين في هذه المحاكاة — العدوى أو فوات الجرعات أو عطل المضخة أو مرض جديد تقود معظم الحماض الكيتوني. إيجاد المحفّز وعلاجه، مع تعليم أيام المرض لاحقاً، هو طريق منع التكرار.',
        );
      }
      break;
    }
    case 'hourlyMonitoring': {
      state.monitoringCount += 1;
      if (state.firstMonitoringAt === null) state.firstMonitoringAt = t;
      const v = dkaVitals(state);
      say(
        state,
        'info',
        `Hourly check: glucose ${v.glucoseMgDl ?? '—'} mg/dL, ketones ${v.ketonesMmolL ?? '—'} mmol/L, HR ${v.heartRate}, RR ${v.respiratoryRate}, BP ${v.systolicBp}/${v.diastolicBp}. Cardiac monitoring on, fluid balance charted. Report falling potassium, worsening consciousness or overload signs at once.`,
        `فحص الساعة: السكر ${v.glucoseMgDl ?? '—'} ملغ/ديسيلتر، الكيتونات ${v.ketonesMmolL ?? '—'} مليمول/لتر، نبض ${v.heartRate}، تنفس ${v.respiratoryRate}، ضغط ${v.systolicBp}/${v.diastolicBp}. مراقبة القلب تعمل وتوازن السوائل مسجل. أبلغ فوراً عن انخفاض البوتاسيوم أو تدهور الوعي أو علامات الحمل الزائد.`,
      );
      break;
    }
    case 'handover': {
      if (state.handoverAt !== null) {
        say(
          state,
          'info',
          'Handover already given. Update the receiving team with hourly values.',
          'تم التسليم بالفعل. حدّث الفريق المستلم بقيم كل ساعة.',
        );
      } else {
        state.handoverAt = t;
        const missing: string[] = [];
        if (state.glucoseKetonesAt === null) missing.push('glucose/ketones');
        if (state.potassiumCheckAt === null) missing.push('potassium');
        if (state.triggerAt === null) missing.push('trigger');
        if (missing.length > 0) {
          say(
            state,
            'warn',
            `Handover given, but it is missing: ${missing.join(', ')}. Complete those now and update the team — in DKA, glucose, ketones, pH and potassium are the handover.`,
            'تم التسليم، لكنه ينقصه عناصر أساسية. أكملها الآن وحدّث الفريق — في الحماض الكيتوني، السكر والكيتونات والأس الهيدروجيني والبوتاسيوم هي جوهر التسليم.',
          );
        } else {
          say(
            state,
            'good',
            'Structured handover complete: glucose and ketones with trend, pH, potassium, fluids and insulin running as prescribed, trigger found, hourly monitoring and fluid balance in place. The receiving team can continue without re-asking.',
            'اكتمل التسليم المنظم: السكر والكيتونات مع الاتجاه، الأس الهيدروجيني، البوتاسيوم، السوائل والأنسولين يعملان كما وُصفا، المحفّز وُجد، المراقبة كل ساعة وتوازن السوائل قائمان. يستطيع الفريق المستلم الاستمرار دون إعادة السؤال.',
          );
        }
      }
      break;
    }
    case 'insulinBeforePotassium': {
      if (state.insulinBeforePotassiumAt !== null) {
        say(
          state,
          'info',
          'Insulin was already given blind to potassium in this run — get the result now and tell the senior exactly what happened.',
          'أُعطي الأنسولين بالفعل دون معرفة البوتاسيوم في هذه المحاولة — احصل على النتيجة الآن وأخبر الأقدم بالضبط بما حدث.',
        );
      } else {
        state.insulinBeforePotassiumAt = t;
        state.safetyIssues += 1;
        say(
          state,
          'bad',
          'Unsafe: insulin given without knowing the potassium. Insulin drives potassium into cells; if the level was already low, this can trigger dangerous arrhythmia. In DKA the potassium result guards the insulin — fluids first, potassium known, then insulin as prescribed. Escalate and monitor the heart now.',
          'غير آمن: أُعطي الأنسولين دون معرفة البوتاسيوم. الأنسولين يدفع البوتاسيوم داخل الخلايا؛ وإن كان المستوى منخفضاً أصلاً فقد يثير اضطراب نظم خطيراً. في الحماض الكيتوني نتيجة البوتاسيوم تحرس الأنسولين — السوائل أولاً، البوتاسيوم معروف، ثم الأنسولين كما وُصف. صعّد وراقب القلب الآن.',
        );
      }
      break;
    }
    case 'sendHomeOral': {
      if (state.sendHomeAt !== null) {
        say(
          state,
          'info',
          'The patient was already sent home in this run — bring them back into monitored care and escalate.',
          'أُرسل المريض للبيت بالفعل في هذه المحاولة — أعده إلى رعاية مراقبة وصعّد.',
        );
      } else {
        state.sendHomeAt = t;
        state.safetyIssues += 1;
        say(
          state,
          'bad',
          'Unsafe: a vomiting, dehydrated, acidotic patient sent home to drink fluids. They cannot rehydrate by mouth, ketones keep rising and consciousness can fall. DKA is hospital care: IV fluids, insulin as prescribed, hourly monitoring and senior review. Keep the patient and escalate now.',
          'غير آمن: مريض يتقيأ وجاف ولديه حماض أُرسل للبيت ليشرب سوائل. لا يستطيع تعويض السوائل بالفم، والكيتونات تستمر في الارتفاع والوعي قد ينخفض. الحماض الكيتوني رعاية مستشفى: سوائل وريدية، أنسولين كما وُصف، مراقبة كل ساعة ومراجعة أقدم. أبقِ المريض وصعّد الآن.',
        );
      }
      break;
    }
    case 'stopInsulinEarly': {
      if (state.stopInsulinAt !== null) {
        say(
          state,
          'info',
          'Insulin was already stopped early in this run — tell the senior; ketones and acidosis decide when it stops, not glucose alone.',
          'أُوقف الأنسولين مبكراً بالفعل في هذه المحاولة — أخبر الأقدم؛ الكيتونات والحماض يقرران متى يتوقف لا السكر وحده.',
        );
      } else {
        state.stopInsulinAt = t;
        state.safetyIssues += 1;
        say(
          state,
          'bad',
          'Unsafe: insulin stopped because glucose looked normal. Glucose falls before ketones clear; stopping insulin lets ketone production restart and acidosis return. The infusion continues as prescribed until ketones and acidosis resolve, with glucose-containing fluids added by the prescriber if needed. Restart the pathway with the senior now.',
          'غير آمن: أُوقف الأنسولين لأن السكر بدا طبيعياً. السكر ينخفض قبل زوال الكيتونات؛ وإيقاف الأنسولين يعيد إنتاج الكيتونات والحماض. يستمر التسريب كما وُصف حتى تزول الكيتونات والحماض، مع سوائل محتوية على سكر يضيفها الواصف عند الحاجة. أعد المسار مع الأقدم الآن.',
        );
      }
      break;
    }
  }
  return state;
}

/** Advance the simulation clock. Pure; input state is not mutated. */
export function tickDka(input: DkaState, dt: number): DkaState {
  if (dt <= 0 || input.phase === 'ended') return input;
  const state = clone(input);
  state.t += dt;

  if (
    !state.warnedAt15Min &&
    state.t >= DKA_RECOGNITION_WINDOW_SECONDS &&
    state.glucoseKetonesAt === null
  ) {
    state.warnedAt15Min = true;
    say(
      state,
      'bad',
      '15 simulation-minutes gone and no glucose/ketones check yet. DKA cannot be recognised or treated blind — check both at the bedside now.',
      'مرت 15 دقيقة محاكاة ولا فحص سكر/كيتونات بعد. لا يمكن التعرف على الحماض الكيتوني أو علاجه دون قياس — افحص الاثنين بجانب السرير الآن.',
    );
  }
  if (
    !state.warnedAt60Min &&
    state.t >= DKA_PATHWAY_WINDOW_SECONDS &&
    (state.fluidsAt === null || state.insulinAt === null)
  ) {
    state.warnedAt60Min = true;
    say(
      state,
      'bad',
      '60 simulation-minutes gone and the fluids/insulin pathway is not fully under way. In a real pathway this is a senior emergency — remove whatever is delaying prescribed fluids, potassium review and insulin.',
      'مرت 60 دقيقة محاكاة ومسار السوائل/الأنسولين لم يكتمل. في مسار حقيقي هذه حالة طارئة للأقدم — أزل ما يؤخر السوائل الموصوفة ومراجعة البوتاسيوم والأنسولين.',
    );
  }

  // Stabilising gate (deterministic teaching model): core pathway
  // in plus 30 simulation-minutes of treatment. The acidosis does
  // not vanish here — the simulated patient is turning the corner
  // under monitored care. Never a promise about a real patient.
  const coreAt = coreCompletedAt(state);
  if (
    state.phase === 'active' &&
    coreAt !== null &&
    state.stopInsulinAt === null &&
    state.t >= coreAt + 1800
  ) {
    state.phase = 'stabilising';
    state.stabilisingPhaseAt = state.t;
    say(
      state,
      'good',
      'Simulated patient is stabilising under monitored DKA care: fluids and prescribed insulin running, hourly glucose/ketones trending down, potassium watched. Resolution is judged by ketones and acidosis clearing — real outcomes vary.',
      'المريض في المحاكاة يستقر تحت رعاية حماض كيتوني مراقبة: السوائل والأنسولين الموصوف يعملان، السكر/الكيتونات كل ساعة في اتجاه نزولي، والبوتاسيوم مراقب. يُحكم على الزوال بزوال الكيتونات والحماض — والنتائج الحقيقية تختلف.',
    );
  }

  if (state.t >= DKA_MAX_SECONDS) {
    state.phase = 'ended';
    state.endedAt = state.t;
    say(
      state,
      'info',
      'Scenario window ended. In a real pathway, hourly monitoring, senior review and diabetes-team care continue per local protocol — review the debrief for what to improve.',
      'انتهت نافذة السيناريو. في مسار حقيقي تستمر المراقبة كل ساعة ومراجعة الأقدم ورعاية فريق السكري حسب البروتوكول المحلي — راجع التقييم لتعرف ما يجب تحسينه.',
    );
  }
  return state;
}

/** Learner ends the scenario early (or finishes after stabilising). */
export function endDkaScenario(input: DkaState): DkaState {
  if (input.phase === 'ended') return input;
  const state = clone(input);
  state.phase = 'ended';
  state.endedAt = state.t;
  return state;
}

/** Next-step guidance prompt, derived from the checklist. */
export function nextDkaPrompt(state: DkaState): Bilingual {
  if (state.phase === 'stabilising') {
    return {
      en: 'Stabilising under monitored care — hourly glucose/ketones, then finish for your debrief.',
      ar: 'يستقر تحت رعاية مراقبة — سكر/كيتونات كل ساعة ثم أنهِ لترى تقييمك.',
    };
  }
  if (state.phase === 'ended') {
    return { en: 'Scenario ended — review your debrief.', ar: 'انتهى السيناريو — راجع تقييمك.' };
  }
  if (state.assessedAt === null) {
    return {
      en: 'ABCDE first — airway, Kussmaul breathing, dehydration, consciousness.',
      ar: 'ABCDE أولاً — مجرى الهواء، تنفس كوسماول، الجفاف، الوعي.',
    };
  }
  if (state.glucoseKetonesAt === null) {
    return {
      en: 'Capillary glucose AND ketones now — both, at the bedside.',
      ar: 'سكر وكيتونات شعيرية الآن — الاثنان بجانب السرير.',
    };
  }
  if (state.vbgAt === null) {
    return {
      en: 'Venous blood gas + IV access and bloods — pH and potassium steer care.',
      ar: 'غازات دم وريدية + منفذ وريدي وتحاليل — الأس الهيدروجيني والبوتاسيوم يوجهان الرعاية.',
    };
  }
  if (state.escalatedAt === null) {
    return {
      en: 'Escalate now (SBAR): say "I suspect DKA" with glucose, ketones and pH.',
      ar: 'صعّد الآن (SBAR): قل «أشتبه في حماض كيتوني» مع السكر والكيتونات والأس الهيدروجيني.',
    };
  }
  if (state.fluidsAt === null) {
    return {
      en: 'IV fluids as prescribed — circulation first, without delay.',
      ar: 'سوائل وريدية كما وُصفت — الدورة الدموية أولاً دون تأخير.',
    };
  }
  if (state.potassiumCheckAt === null) {
    return {
      en: 'Review the potassium result BEFORE any insulin.',
      ar: 'راجع نتيجة البوتاسيوم قبل أي أنسولين.',
    };
  }
  if (state.insulinAt === null) {
    return {
      en: 'Insulin infusion only as prescribed, with pump checks.',
      ar: 'تسريب الأنسولين كما وُصف فقط، مع فحوص المضخة.',
    };
  }
  if (state.triggerAt === null) {
    return {
      en: 'Find the trigger: infection, missed insulin, new illness.',
      ar: 'ابحث عن المحفّز: عدوى، فوات أنسولين، مرض جديد.',
    };
  }
  if (state.monitoringCount === 0) {
    return {
      en: 'Hourly glucose/ketones, cardiac monitoring, fluid balance.',
      ar: 'سكر/كيتونات كل ساعة، مراقبة قلب، توازن سوائل.',
    };
  }
  if (state.handoverAt === null) {
    return {
      en: 'Give a structured handover: glucose, ketones, pH, potassium, trigger.',
      ar: 'قدّم تسليماً منظماً: السكر، الكيتونات، الأس الهيدروجيني، البوتاسيوم، المحفّز.',
    };
  }
  return {
    en: 'Keep hourly monitoring; re-escalate at once if consciousness, potassium or breathing worsens.',
    ar: 'واصل المراقبة كل ساعة؛ صعّد فوراً إن ساء الوعي أو البوتاسيوم أو التنفس.',
  };
}

export interface DkaScoreReport {
  total: number;
  maxTotal: number;
  decisions: DecisionScore[];
  outcome: 'dka-stabilising' | 'dka-not-stabilised';
}

const timed = (at: number | null, fullBy: number, halfBy: number, max: number): number =>
  at === null ? 0 : at <= fullBy ? max : at <= halfBy ? Math.round(max / 2) : Math.round(max / 4);

const atText = (at: number | null): Bilingual =>
  at === null
    ? { en: 'Not done', ar: 'لم يُنفَّذ' }
    : { en: `Done at ${Math.round(at / 60)} min`, ar: `نُفِّذ عند ${Math.round(at / 60)} دقيقة` };

/** Per-decision scoring for the debrief. Max total = 100. */
export function scoreDkaScenario(state: DkaState): DkaScoreReport {
  const monitoringHandoverPoints =
    state.monitoringCount > 0 && state.handoverAt !== null
      ? 5
      : state.monitoringCount > 0 || state.handoverAt !== null
        ? 2
        : 0;

  const decisions: DecisionScore[] = [
    {
      id: 'assess',
      label: { en: 'ABCDE + dehydration/consciousness early', ar: 'ABCDE + الجفاف/الوعي مبكراً' },
      points: timed(state.assessedAt, 600, 1200, 10),
      maxPoints: 10,
      detail: atText(state.assessedAt),
    },
    {
      id: 'glucose-ketones',
      label: {
        en: 'Glucose AND ketones within the 15-minute teaching window',
        ar: 'السكر والكيتونات خلال نافذة التعليم 15 دقيقة',
      },
      points: timed(state.glucoseKetonesAt, DKA_RECOGNITION_WINDOW_SECONDS, 1800, 15),
      maxPoints: 15,
      detail: atText(state.glucoseKetonesAt),
    },
    {
      id: 'vbg-bloods',
      label: {
        en: 'Venous blood gas + IV access and bloods',
        ar: 'غازات دم وريدية + منفذ وريدي وتحاليل',
      },
      points: timed(state.vbgAt, 1800, 3600, 10),
      maxPoints: 10,
      detail: atText(state.vbgAt),
    },
    {
      id: 'escalate',
      label: {
        en: 'Escalate to senior / diabetes team (SBAR)',
        ar: 'التصعيد للأقدم / فريق السكري (SBAR)',
      },
      points: timed(state.escalatedAt, 1800, 3600, 10),
      maxPoints: 10,
      detail: atText(state.escalatedAt),
    },
    {
      id: 'fluids',
      label: { en: 'IV fluids as prescribed without delay', ar: 'سوائل وريدية كما وُصفت دون تأخير' },
      points: timed(state.fluidsAt, 2700, DKA_PATHWAY_WINDOW_SECONDS, 15),
      maxPoints: 15,
      detail: atText(state.fluidsAt),
    },
    {
      id: 'potassium',
      label: { en: 'Potassium reviewed before insulin', ar: 'مراجعة البوتاسيوم قبل الأنسولين' },
      points: state.potassiumCheckAt === null ? 0 : state.potassiumAfterInsulin ? 4 : 10,
      maxPoints: 10,
      detail: atText(state.potassiumCheckAt),
    },
    {
      id: 'insulin',
      label: {
        en: 'Insulin infusion only as prescribed + pump check',
        ar: 'تسريب الأنسولين كما وُصف فقط + فحص المضخة',
      },
      points: timed(state.insulinAt, DKA_PATHWAY_WINDOW_SECONDS, 5400, 10),
      maxPoints: 10,
      detail: atText(state.insulinAt),
    },
    {
      id: 'trigger',
      label: {
        en: 'Trigger sought (infection / missed insulin / illness)',
        ar: 'البحث عن المحفّز (عدوى / فوات أنسولين / مرض)',
      },
      points: state.triggerAt === null ? 0 : 5,
      maxPoints: 5,
      detail: atText(state.triggerAt),
    },
    {
      id: 'monitoring-handover',
      label: { en: 'Hourly monitoring + structured handover', ar: 'مراقبة كل ساعة + تسليم منظم' },
      points: monitoringHandoverPoints,
      maxPoints: 5,
      detail: {
        en: `${state.monitoringCount} hourly check(s) · handover ${state.handoverAt === null ? 'not given' : 'given'}`,
        ar: `${state.monitoringCount} فحص ساعة · التسليم ${state.handoverAt === null ? 'لم يُقدَّم' : 'قُدِّم'}`,
      },
    },
    {
      id: 'safety',
      label: {
        en: 'Avoid unsafe actions (insulin blind to potassium / send home / stop insulin early)',
        ar: 'تجنب التصرفات غير الآمنة (أنسولين دون بوتاسيوم / إرسال للبيت / إيقاف الأنسولين مبكراً)',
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
    outcome: state.stabilisingPhaseAt !== null ? 'dka-stabilising' : 'dka-not-stabilised',
  };
}
