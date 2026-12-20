/**
 * NurseVerse V3 — Hypoglycaemia scenario engine (eighth playable
 * scenario, Phase 19).
 *
 * Deterministic, pure state machine in the same style as the asthma
 * engine (asthmaEngine.ts): same actions at the same simulation
 * times always produce the same vitals, feedback and score, so the
 * debrief is explainable. Vitals and the simulated glucose reading
 * are a teaching model derived from elapsed time and action
 * timestamps — not a physiological prediction for any real patient.
 * Times are simulation-seconds; the screen runs the clock at 10x
 * real time and says so.
 *
 * No carbohydrate amounts, glucagon/IV glucose doses or glucose
 * thresholds are modelled — stay with the patient, check glucose,
 * fast-acting carbohydrate per local protocol only while awake and
 * swallowing safely, recheck, escalate if not recovering, longer-
 * acting carbohydrate once recovered, cause review and safety
 * education are the lesson. Study simulation, not a protocol.
 */
import type { Bilingual } from './scenario';
import type { HypoglycemiaActionId } from './hypoglycemiaScenario';
import type { DecisionScore, Feedback, FeedbackKind } from './engine';

export type HypoglycemiaPhase = 'active' | 'stabilising' | 'ended';

export interface HypoglycemiaVitals {
  heartRate: number;
  respiratoryRate: number;
  systolicBp: number;
  diastolicBp: number;
  spo2: number;
  temperatureC: number;
  /** Simulated capillary glucose, mmol/L; null until measured. */
  glucoseMmol: number | null;
  /** Same simulated reading converted to mg/dL; null until measured. */
  glucoseMgDl: number | null;
  /** Qualitative simulated consciousness / symptom picture. */
  picture: Bilingual;
}

export interface HypoglycemiaState {
  phase: HypoglycemiaPhase;
  /** Elapsed simulation-seconds. */
  t: number;
  assessedAt: number | null;
  glucoseCheckAt: number | null;
  fastCarbAt: number | null;
  recheckedAt: number | null;
  recheckCount: number;
  escalatedAt: number | null;
  longCarbAt: number | null;
  causeAt: number | null;
  educationAt: number | null;
  handoverAt: number | null;
  /** Unsafe trap actions taken. */
  safetyIssues: number;
  insulinAt: number | null;
  leftAloneAt: number | null;
  dischargeAt: number | null;
  stabilisingPhaseAt: number | null;
  endedAt: number | null;
  warnedAt10Min: boolean;
  warnedAt30Min: boolean;
  feedback: Feedback[];
}

/** 60 simulation-minutes, then debrief. */
export const HYPOGLYCEMIA_MAX_SECONDS = 3600;
/** Teaching window: glucose checked + protocol treatment under way. */
export const HYPOGLYCEMIA_RECOGNITION_WINDOW_SECONDS = 600;
/** Teaching window: rechecked + escalated + longer-acting carb by here. */
export const HYPOGLYCEMIA_PATHWAY_WINDOW_SECONDS = 1800;

export function createHypoglycemiaScenario(): HypoglycemiaState {
  return {
    phase: 'active',
    t: 0,
    assessedAt: null,
    glucoseCheckAt: null,
    fastCarbAt: null,
    recheckedAt: null,
    recheckCount: 0,
    escalatedAt: null,
    longCarbAt: null,
    causeAt: null,
    educationAt: null,
    handoverAt: null,
    safetyIssues: 0,
    insulinAt: null,
    leftAloneAt: null,
    dischargeAt: null,
    stabilisingPhaseAt: null,
    endedAt: null,
    warnedAt10Min: false,
    warnedAt30Min: false,
    feedback: [
      {
        t: 0,
        kind: 'info',
        text: {
          en: 'Insulin-treated patient, missed lunch, now sweaty, shaky, pale and irritable, answering slowly — hypoglycaemia until proven otherwise. Stay with them and check capillary glucose now; the clock is running.',
          ar: 'مريض يعالج بالإنسولين، فاته الغداء، والآن متعرق ومرتجف وشاحب وعصبي ويجيب ببطء — هبوط سكر حتى يثبت العكس. ابقَ معه وقِس سكر الدم الشعري الآن؛ الساعة تعمل.',
        },
      },
    ],
  };
}

function say(state: HypoglycemiaState, kind: FeedbackKind, en: string, ar: string): void {
  state.feedback = [...state.feedback, { t: state.t, kind, text: { en, ar } }];
}

const clone = (state: HypoglycemiaState): HypoglycemiaState => ({
  ...state,
  feedback: [...state.feedback],
});

const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

/**
 * Simulated vitals + glucose as a pure function of time + action
 * timestamps. Untreated hypoglycaemia deteriorates (rising pulse,
 * deepening confusion picture, falling simulated glucose);
 * protocol fast-acting carbohydrate reverses the simulated trend,
 * steadier once longer-acting carbohydrate follows. Unsafe traps
 * worsen it. Deterministic — no randomness.
 */
export function hypoglycemiaVitals(state: HypoglycemiaState): HypoglycemiaVitals {
  const t = state.t;
  const treatedAt = state.fastCarbAt;
  const deterioration = clamp01(Math.min(t, treatedAt ?? t) / 2400);
  const recovery =
    treatedAt !== null && state.dischargeAt === null
      ? clamp01((t - treatedAt) / 900) * (state.longCarbAt !== null ? 1 : 0.8)
      : 0;
  const trapHarm =
    (state.insulinAt !== null ? 0.35 : 0) +
    (state.leftAloneAt !== null ? 0.2 : 0) +
    (state.dischargeAt !== null ? 0.2 : 0);
  const net = Math.min(1, Math.max(0, deterioration + trapHarm - recovery * 0.9));

  const heartRate = Math.round(108 + 22 * net - 14 * recovery);
  const respiratoryRate = Math.round(20 + 6 * net - 4 * recovery);
  const systolicBp = Math.round(132 + 14 * net - 8 * recovery);
  const diastolicBp = Math.max(50, systolicBp - 52);
  const spo2 = Math.round(98 - 3 * net);
  const temperatureC = Math.round((36.6 + 0.2 * net) * 10) / 10;
  const measured = state.glucoseCheckAt !== null || state.recheckedAt !== null;
  const glucoseMmol = measured ? Math.round((2.8 - 1.1 * net + 2.6 * recovery) * 10) / 10 : null;
  const glucoseMgDl = glucoseMmol === null ? null : Math.round(glucoseMmol * 18);

  const picture: Bilingual =
    net >= 0.55
      ? {
          en: 'Drowsy, confused, barely answering — airway and swallow at risk, escalate urgently and nothing by mouth unless swallowing is safe (simulated)',
          ar: 'نعسان ومرتبك وبالكاد يجيب — مجرى الهواء والبلع في خطر، صعّد عاجلاً ولا شيء بالفم إلا إن كان البلع آمناً (محاكاة)',
        }
      : recovery >= 0.5
        ? {
            en: 'Alert again, shaking and sweating settling, answering clearly (simulated)',
            ar: 'متيقظ مجدداً، الارتجاف والتعرق يهدآن، ويجيب بوضوح (محاكاة)',
          }
        : {
            en: 'Sweaty, shaky, pale, irritable, answering slowly — awake and swallowing safely (simulated)',
            ar: 'متعرق ومرتجف وشاحب وعصبي ويجيب ببطء — مستيقظ ويبلع بأمان (محاكاة)',
          };

  return {
    heartRate,
    respiratoryRate,
    systolicBp,
    diastolicBp,
    spo2: Math.min(100, spo2),
    temperatureC,
    glucoseMmol,
    glucoseMgDl,
    picture,
  };
}

/** Core pathway complete (assess + glucose + fast carb + recheck + escalate + long carb). */
export function hypoglycemiaCoreComplete(state: HypoglycemiaState): boolean {
  return (
    state.assessedAt !== null &&
    state.glucoseCheckAt !== null &&
    state.fastCarbAt !== null &&
    state.recheckedAt !== null &&
    state.escalatedAt !== null &&
    state.longCarbAt !== null
  );
}

function coreCompletedAt(state: HypoglycemiaState): number | null {
  if (!hypoglycemiaCoreComplete(state)) return null;
  return Math.max(
    state.assessedAt as number,
    state.glucoseCheckAt as number,
    state.fastCarbAt as number,
    state.recheckedAt as number,
    state.escalatedAt as number,
    state.longCarbAt as number,
  );
}

/**
 * Apply a learner action. Returns a new state; the input state is
 * not mutated.
 */
export function applyHypoglycemiaAction(
  input: HypoglycemiaState,
  action: HypoglycemiaActionId,
): HypoglycemiaState {
  const state = clone(input);
  if (state.phase === 'ended') return state;
  const t = state.t;

  switch (action) {
    case 'assessAbcdeStay': {
      if (state.assessedAt !== null) {
        say(
          state,
          'info',
          'Already assessed and staying with the patient — keep watching consciousness and swallow safety.',
          'تم التقييم والبقاء مع المريض بالفعل — واصل مراقبة الوعي وسلامة البلع.',
        );
      } else {
        state.assessedAt = t;
        say(
          state,
          'good',
          'ABCDE assessed while staying with the patient: airway clear, awake and swallowing safely, sweaty, shaky, pale, irritable and slow to answer. In an insulin-treated patient who missed a meal this is hypoglycaemia until proven otherwise — never leave them alone, because consciousness can fall. Capillary glucose comes next, immediately.',
          'قُيّم ABCDE مع البقاء بجانب المريض: مجرى الهواء صافٍ، مستيقظ ويبلع بأمان، متعرق ومرتجف وشاحب وعصبي وبطيء الإجابة. في مريض يعالج بالإنسولين وفاتته وجبة هذا هبوط سكر حتى يثبت العكس — لا تتركه وحده أبداً، لأن الوعي قد ينخفض. سكر الدم الشعري هو التالي، فوراً.',
        );
      }
      break;
    }
    case 'glucoseCheck': {
      if (state.glucoseCheckAt !== null) {
        say(
          state,
          'info',
          'Glucose already checked. Use the recheck after treatment to show the trend — one reading never tells the whole story.',
          'قِيس السكر بالفعل. استخدم إعادة القياس بعد العلاج لإظهار الاتجاه — قراءة واحدة لا تحكي القصة كاملة أبداً.',
        );
      } else {
        state.glucoseCheckAt = t;
        const v = hypoglycemiaVitals(state);
        say(
          state,
          'good',
          `Capillary glucose ${v.glucoseMmol?.toFixed(1)} mmol/L (${v.glucoseMgDl} mg/dL) in this simulation, with sweating, shaking and slow answers: hypoglycaemia confirmed for this fictional patient. Record the reading with the time and symptoms, then treat exactly as your local protocol directs — the amount and form are protocol decisions and are not modelled here.`,
          `سكر الدم الشعري ${v.glucoseMmol?.toFixed(1)} مليمول/لتر (${v.glucoseMgDl} ملغ/ديسيلتر) في هذه المحاكاة، مع تعرق وارتجاف وإجابات بطيئة: هبوط السكر مؤكد لهذا المريض الخيالي. سجّل القراءة مع الوقت والأعراض، ثم عالج كما يوجه بروتوكولك المحلي بالضبط — الكمية والشكل قرارات البروتوكول ولا تُنمذج هنا.`,
        );
      }
      break;
    }
    case 'fastCarbProtocol': {
      if (state.fastCarbAt !== null) {
        say(
          state,
          'info',
          'Fast-acting carbohydrate already given per protocol. Recheck glucose and symptoms — repeat treatment only as the protocol and recheck direct.',
          'أُعطيت الكربوهيدرات السريعة حسب البروتوكول بالفعل. أعد قياس السكر والأعراض — كرر العلاج كما يوجه البروتوكول وإعادة القياس فقط.',
        );
      } else {
        state.fastCarbAt = t;
        const late = t > HYPOGLYCEMIA_RECOGNITION_WINDOW_SECONDS;
        const unchecked = state.glucoseCheckAt === null;
        say(
          state,
          late || unchecked ? 'warn' : 'good',
          `${unchecked ? 'Treated on symptoms before a glucose check — recognising the picture matters, but check and record the reading now so recovery can be proven. ' : ''}${late ? 'Given late — the brain stayed short of glucose while waiting. ' : ''}Fast-acting carbohydrate given exactly as the local protocol directs, while the patient is awake and swallowing safely. Never give anything by mouth to a patient who cannot swallow safely — that patient needs urgent escalation and the protocol route for unconscious hypoglycaemia. Now recheck glucose and symptoms.`,
          `${unchecked ? 'عولج بناءً على الأعراض قبل قياس السكر — التعرف على الصورة مهم، لكن قِس وسجّل القراءة الآن ليمكن إثبات التعافي. ' : ''}${late ? 'أُعطي متأخراً — بقي الدماغ محروماً من السكر أثناء الانتظار. ' : ''}أُعطيت الكربوهيدرات السريعة كما يوجه البروتوكول المحلي بالضبط، والمريض مستيقظ ويبلع بأمان. لا تعطِ أي شيء بالفم أبداً لمريض لا يستطيع البلع بأمان — ذلك المريض يحتاج تصعيداً عاجلاً وطريق البروتوكول لهبوط السكر مع فقدان الوعي. أعد قياس السكر والأعراض الآن.`,
        );
      }
      break;
    }
    case 'recheckGlucose': {
      if (state.fastCarbAt === null) {
        say(
          state,
          'warn',
          'There is no treatment response to recheck yet — protocol fast-acting carbohydrate has not been given. Treat first (awake and swallowing safely), then recheck glucose and symptoms against the first reading.',
          'لا توجد استجابة علاج لإعادة قياسها بعد — لم تُعطَ الكربوهيدرات السريعة حسب البروتوكول. عالج أولاً (مستيقظ ويبلع بأمان)، ثم أعد قياس السكر والأعراض مقابل القراءة الأولى.',
        );
      } else {
        state.recheckCount += 1;
        if (state.recheckedAt === null) state.recheckedAt = t;
        const v = hypoglycemiaVitals(state);
        say(
          state,
          'info',
          `Recheck: glucose ${v.glucoseMmol?.toFixed(1)} mmol/L (${v.glucoseMgDl} mg/dL) in this simulation. ${v.picture.en}. Compare with the first reading and say it plainly — recovering or not. If glucose or symptoms are not recovering, repeat treatment and escalate exactly as the local protocol directs; do not simply wait.`,
          `إعادة القياس: السكر ${v.glucoseMmol?.toFixed(1)} مليمول/لتر (${v.glucoseMgDl} ملغ/ديسيلتر) في هذه المحاكاة. ${v.picture.ar}. قارن مع القراءة الأولى وقلها بوضوح — يتعافى أم لا. إن لم يتعافَ السكر أو الأعراض، كرر العلاج وصعّد كما يوجه البروتوكول المحلي بالضبط؛ لا تنتظر ببساطة.`,
        );
      }
      break;
    }
    case 'escalate': {
      if (state.escalatedAt !== null) {
        say(
          state,
          'info',
          'Senior / prescriber already notified. Update them with every recheck, especially if recovery stalls or consciousness falls.',
          'تم إبلاغ الأقدم / الواصف بالفعل. حدّثهم مع كل إعادة قياس، خاصة إن توقف التعافي أو انخفض الوعي.',
        );
      } else {
        state.escalatedAt = t;
        if (state.glucoseCheckAt === null) {
          say(
            state,
            'warn',
            'Escalated early — good instinct with a confused insulin-treated patient. Now check capillary glucose and call back with the reading, symptoms, last insulin and last meal; the prescriber needs numbers, not just suspicion.',
            'صعّدت مبكراً — حدس جيد مع مريض مرتبك يعالج بالإنسولين. قِس الآن سكر الدم الشعري واتصل مجدداً بالقراءة والأعراض وآخر إنسولين وآخر وجبة؛ الواصف يحتاج أرقاماً لا اشتباهاً فقط.',
          );
        } else {
          say(
            state,
            'good',
            'Escalated with SBAR: insulin-treated patient, missed meal, sweaty/shaky/confused picture, glucose reading and time, protocol treatment given and the recheck trend. The prescriber can now review insulin and glucose-lowering medicines — keep rechecking, and re-escalate urgently if the patient cannot swallow safely or consciousness falls.',
            'تم التصعيد بـ SBAR: مريض يعالج بالإنسولين، فاتته وجبة، صورة تعرق/ارتجاف/ارتباك، قراءة السكر ووقتها، العلاج حسب البروتوكول المعطى واتجاه إعادة القياس. يستطيع الواصف الآن مراجعة الإنسولين وأدوية خفض السكر — واصل إعادة القياس، وصعّد عاجلاً إن عجز المريض عن البلع بأمان أو انخفض الوعي.',
          );
        }
      }
      break;
    }
    case 'longCarbMeal': {
      if (state.longCarbAt !== null) {
        say(
          state,
          'info',
          'Longer-acting carbohydrate / meal already given per protocol. Keep monitoring — recurrence is the risk while insulin is still acting.',
          'أُعطيت الكربوهيدرات الأطول مفعولاً / الوجبة حسب البروتوكول بالفعل. واصل المراقبة — التكرار هو الخطر بينما الإنسولين ما زال يعمل.',
        );
      } else {
        state.longCarbAt = t;
        if (state.fastCarbAt === null) {
          say(
            state,
            'warn',
            'A meal is not the first treatment for symptomatic hypoglycaemia — fast-acting carbohydrate per protocol comes first, while awake and swallowing safely. Give that now, recheck, then follow with longer-acting carbohydrate once recovered.',
            'الوجبة ليست العلاج الأول لهبوط السكر المصحوب بأعراض — الكربوهيدرات السريعة حسب البروتوكول تأتي أولاً، وهو مستيقظ ويبلع بأمان. أعطها الآن، أعد القياس، ثم تابع بكربوهيدرات أطول مفعولاً بعد التعافي.',
          );
        } else {
          say(
            state,
            'good',
            'Longer-acting carbohydrate / meal given once recovering, as the local protocol directs: fast treatment raises glucose quickly but can wear off while insulin is still acting, and this step guards against the dip coming back. Keep rechecking and document readings, times and what was given.',
            'أُعطيت الكربوهيدرات الأطول مفعولاً / الوجبة بعد بدء التعافي، كما يوجه البروتوكول المحلي: العلاج السريع يرفع السكر بسرعة لكنه قد ينتهي بينما الإنسولين ما زال يعمل، وهذه الخطوة تحمي من عودة الهبوط. واصل إعادة القياس ووثّق القراءات والأوقات وما أُعطي.',
          );
        }
      }
      break;
    }
    case 'causeReview': {
      if (state.causeAt !== null) {
        say(
          state,
          'info',
          'Cause review already started. Keep asking about dose timing, meals, exercise, alcohol, illness and new medicines.',
          'بدأت مراجعة السبب بالفعل. واصل السؤال عن توقيت الجرعات والوجبات والمجهود والكحول والمرض والأدوية الجديدة.',
        );
      } else {
        state.causeAt = t;
        say(
          state,
          'good',
          'Cause review started: insulin taken but lunch missed in this simulation — check dose and timing, glucose-lowering tablets, meal size, exercise, alcohol, illness, kidney problems and any new medicine that can lower glucose or mask warning signs. Document the likely cause for the prescriber; treating the episode without its cause invites the next one.',
          'بدأت مراجعة السبب: أُخذ الإنسولين لكن فات الغداء في هذه المحاكاة — افحص الجرعة والتوقيت وأقراص خفض السكر وحجم الوجبة والمجهود والكحول والمرض ومشاكل الكلى وأي دواء جديد قد يخفض السكر أو يخفي علامات التحذير. وثّق السبب المرجح للواصف؛ علاج النوبة دون سببها يدعو النوبة التالية.',
        );
      }
      break;
    }
    case 'safetyEducation': {
      if (state.educationAt !== null) {
        say(
          state,
          'info',
          'Safety education already covered. Confirm it with teach-back before any discharge decision.',
          'تمت تغطية تعليم السلامة بالفعل. أكّده بالتعليم بالإعادة قبل أي قرار خروج.',
        );
      } else {
        state.educationAt = t;
        if (state.fastCarbAt === null) {
          say(
            state,
            'warn',
            'Safety education matters, but this patient is still untreated and symptomatic. Protocol treatment and recheck first — teach early signs, carrying treatment and driving guidance as they recover.',
            'تعليم السلامة مهم، لكن هذا المريض ما زال دون علاج ومصحوباً بأعراض. العلاج حسب البروتوكول وإعادة القياس أولاً — علّم العلامات المبكرة وحمل العلاج وإرشادات القيادة مع تعافيه.',
          );
        } else {
          say(
            state,
            'good',
            'Safety education covered with teach-back: the early shaky, sweaty, hungry, irritable warning signs; always carrying fast-acting treatment; what family or colleagues should do; never driving while hypoglycaemic and following local driving guidance; and when to seek help or contact the diabetes team. The patient repeats the plan in their own words.',
            'غُطي تعليم السلامة بالتعليم بالإعادة: علامات التحذير المبكرة من ارتجاف وتعرق وجوع وعصبية؛ حمل العلاج السريع دائماً؛ ما يجب أن تفعله الأسرة أو الزملاء؛ عدم القيادة أبداً أثناء هبوط السكر واتباع إرشادات القيادة المحلية؛ ومتى تُطلب المساعدة أو يُتصل بفريق السكري. يعيد المريض الخطة بكلماته.',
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
          'Handover already given. Update the receiving team with every recheck trend.',
          'تم التسليم بالفعل. حدّث الفريق المستلم باتجاه كل إعادة قياس.',
        );
      } else {
        state.handoverAt = t;
        const missing: string[] = [];
        if (state.glucoseCheckAt === null) missing.push('first glucose reading');
        if (state.recheckedAt === null) missing.push('recheck trend');
        if (state.causeAt === null) missing.push('cause review');
        if (missing.length > 0) {
          say(
            state,
            'warn',
            `Handover given, but it is missing: ${missing.join(', ')}. Complete those now and update the team — in hypoglycaemia, readings, times, treatment and cause are the handover.`,
            'تم التسليم، لكنه ينقصه عناصر أساسية. أكملها الآن وحدّث الفريق — في هبوط السكر، القراءات والأوقات والعلاج والسبب هي جوهر التسليم.',
          );
        } else {
          say(
            state,
            'good',
            'Structured handover complete: symptoms and first reading with its time, protocol treatment given, recheck trend, longer-acting carbohydrate, likely cause, prescriber notified and safety education covered. The receiving team can watch for recurrence without re-asking.',
            'اكتمل التسليم المنظم: الأعراض والقراءة الأولى مع وقتها، العلاج حسب البروتوكول المعطى، اتجاه إعادة القياس، الكربوهيدرات الأطول مفعولاً، السبب المرجح، إبلاغ الواصف وتغطية تعليم السلامة. يستطيع الفريق المستلم مراقبة التكرار دون إعادة السؤال.',
          );
        }
      }
      break;
    }
    case 'giveInsulin': {
      if (state.insulinAt !== null) {
        say(
          state,
          'info',
          'Insulin was already given in this run — escalate urgently, treat per protocol and monitor continuously.',
          'أُعطي الإنسولين بالفعل في هذه المحاولة — صعّد عاجلاً وعالج حسب البروتوكول وراقب باستمرار.',
        );
      } else {
        state.insulinAt = t;
        state.safetyIssues += 1;
        say(
          state,
          'bad',
          'Unsafe: insulin given to a sweaty, shaky, confused insulin-treated patient. These are hypoglycaemia symptoms — insulin pushes glucose lower still and can turn confusion into unconsciousness and seizure. Stop, check glucose, treat per local protocol and escalate urgently.',
          'غير آمن: أُعطي الإنسولين لمريض متعرق ومرتجف ومرتبك يعالج بالإنسولين. هذه أعراض هبوط سكر — الإنسولين يدفع السكر أدنى بعد وقد يحول الارتباك إلى فقدان وعي وتشنج. توقف، قِس السكر، عالج حسب البروتوكول المحلي وصعّد عاجلاً.',
        );
      }
      break;
    }
    case 'leaveToSleep': {
      if (state.leftAloneAt !== null) {
        say(
          state,
          'info',
          'The patient was already left alone in this run — return, stay with them, check glucose and treat per protocol now.',
          'تُرك المريض وحده بالفعل في هذه المحاولة — عد، ابقَ معه، قِس السكر وعالج حسب البروتوكول الآن.',
        );
      } else {
        state.leftAloneAt = t;
        state.safetyIssues += 1;
        say(
          state,
          'bad',
          'Unsafe: a symptomatic hypoglycaemic patient left alone to sleep it off. Hypoglycaemia does not reliably fix itself while insulin is acting — consciousness can fall, swallow safety is lost, and nobody is there to notice. Stay with them, check glucose, treat per protocol and recheck.',
          'غير آمن: مريض هبوط سكر مصحوب بأعراض تُرك وحده لينام ويتعافى. هبوط السكر لا يصلح نفسه بموثوقية بينما الإنسولين يعمل — قد ينخفض الوعي وتضيع سلامة البلع ولا يوجد من يلاحظ. ابقَ معه، قِس السكر، عالج حسب البروتوكول وأعد القياس.',
        );
      }
      break;
    }
    case 'dischargeNoReview': {
      if (state.dischargeAt !== null) {
        say(
          state,
          'info',
          'The patient was already sent home without review in this run — bring them back into monitored care and complete cause review and education.',
          'أُرسل المريض للبيت دون مراجعة بالفعل في هذه المحاولة — أعده إلى رعاية مراقبة وأكمل مراجعة السبب والتعليم.',
        );
      } else {
        state.dischargeAt = t;
        state.safetyIssues += 1;
        say(
          state,
          'bad',
          'Unsafe: sent home with no cause review, no medicine review and no follow-up. The insulin that caused this may still be acting, so the dip can return — at home, alone, or while driving. Keep them under observation, complete cause review and safety education, and let the prescriber decide discharge.',
          'غير آمن: أُرسل للبيت دون مراجعة سبب ودون مراجعة أدوية ودون متابعة. الإنسولين الذي سبب هذا قد ما زال يعمل، فقد يعود الهبوط — في البيت أو وحده أو أثناء القيادة. أبقه تحت الملاحظة، أكمل مراجعة السبب وتعليم السلامة، ودع الواصف يقرر الخروج.',
        );
      }
      break;
    }
  }
  return state;
}

/** Advance the simulation clock. Pure; input state is not mutated. */
export function tickHypoglycemia(input: HypoglycemiaState, dt: number): HypoglycemiaState {
  if (dt <= 0 || input.phase === 'ended') return input;
  const state = clone(input);
  state.t += dt;

  if (
    !state.warnedAt10Min &&
    state.t >= HYPOGLYCEMIA_RECOGNITION_WINDOW_SECONDS &&
    state.fastCarbAt === null
  ) {
    state.warnedAt10Min = true;
    say(
      state,
      'bad',
      '10 simulation-minutes gone and no protocol treatment yet. A glucose-starved brain does not wait for paperwork — check glucose and treat per local protocol now.',
      'مرت 10 دقائق محاكاة ولا علاج حسب البروتوكول بعد. دماغ محروم من السكر لا ينتظر الأوراق — قِس السكر وعالج حسب البروتوكول المحلي الآن.',
    );
  }
  if (
    !state.warnedAt30Min &&
    state.t >= HYPOGLYCEMIA_PATHWAY_WINDOW_SECONDS &&
    (state.recheckedAt === null || state.escalatedAt === null || state.longCarbAt === null)
  ) {
    state.warnedAt30Min = true;
    say(
      state,
      'bad',
      '30 simulation-minutes gone and recheck, escalation or longer-acting carbohydrate are still missing. Recurrence is the risk while insulin acts — complete the pathway now and say plainly whether the patient recovered.',
      'مرت 30 دقيقة محاكاة وإعادة القياس أو التصعيد أو الكربوهيدرات الأطول مفعولاً ما زالت ناقصة. التكرار هو الخطر بينما الإنسولين يعمل — أكمل المسار الآن وقل بوضوح ما إذا تعافى المريض.',
    );
  }

  // Stabilising gate (deterministic teaching model): core pathway
  // in plus 10 simulation-minutes of treatment, and the patient
  // was not sent away. Recovery here is under monitored care —
  // never a promise about a real patient.
  const coreAt = coreCompletedAt(state);
  if (
    state.phase === 'active' &&
    coreAt !== null &&
    state.dischargeAt === null &&
    state.t >= coreAt + 600
  ) {
    state.phase = 'stabilising';
    state.stabilisingPhaseAt = state.t;
    say(
      state,
      'good',
      'Simulated patient is stabilising under monitored care: glucose checked, protocol treatment and longer-acting carbohydrate given, recheck rising, prescriber aware. Observation for recurrence, cause review and safety education continue — real outcomes vary.',
      'المريض في المحاكاة يستقر تحت رعاية مراقبة: قِيس السكر، أُعطي العلاج حسب البروتوكول والكربوهيدرات الأطول مفعولاً، إعادة القياس ترتفع، والواصف على علم. تستمر ملاحظة التكرار ومراجعة السبب وتعليم السلامة — والنتائج الحقيقية تختلف.',
    );
  }

  if (state.t >= HYPOGLYCEMIA_MAX_SECONDS) {
    state.phase = 'ended';
    state.endedAt = state.t;
    say(
      state,
      'info',
      'Scenario window ended. In a real pathway, observation for recurrence, repeated glucose checks and prescriber review continue per local protocol — review the debrief for what to improve.',
      'انتهت نافذة السيناريو. في مسار حقيقي تستمر ملاحظة التكرار وقياسات السكر المتكررة ومراجعة الواصف حسب البروتوكول المحلي — راجع التقييم لتعرف ما يجب تحسينه.',
    );
  }
  return state;
}

/** Learner ends the scenario early (or finishes after stabilising). */
export function endHypoglycemiaScenario(input: HypoglycemiaState): HypoglycemiaState {
  if (input.phase === 'ended') return input;
  const state = clone(input);
  state.phase = 'ended';
  state.endedAt = state.t;
  return state;
}

/** Next-step guidance prompt, derived from the checklist. */
export function nextHypoglycemiaPrompt(state: HypoglycemiaState): Bilingual {
  if (state.phase === 'stabilising') {
    return {
      en: 'Stabilising under monitored care — keep watching for recurrence, then finish for your debrief.',
      ar: 'يستقر تحت رعاية مراقبة — واصل مراقبة التكرار ثم أنهِ لترى تقييمك.',
    };
  }
  if (state.phase === 'ended') {
    return { en: 'Scenario ended — review your debrief.', ar: 'انتهى السيناريو — راجع تقييمك.' };
  }
  if (state.assessedAt === null) {
    return {
      en: 'ABCDE first — and stay with them; never leave a symptomatic patient alone.',
      ar: 'ABCDE أولاً — وابقَ معه؛ لا تترك مريضاً مصحوباً بأعراض وحده أبداً.',
    };
  }
  if (state.glucoseCheckAt === null) {
    return {
      en: 'Capillary glucose now — confirm it and record reading, time and symptoms.',
      ar: 'سكر الدم الشعري الآن — أكّده وسجّل القراءة والوقت والأعراض.',
    };
  }
  if (state.fastCarbAt === null) {
    return {
      en: 'Fast-acting carbohydrate exactly as local protocol directs — awake and swallowing safely only.',
      ar: 'كربوهيدرات سريعة كما يوجه البروتوكول المحلي بالضبط — مستيقظاً ويبلع بأمان فقط.',
    };
  }
  if (state.recheckedAt === null) {
    return {
      en: 'Recheck glucose and symptoms — recovering or not?',
      ar: 'أعد قياس السكر والأعراض — يتعافى أم لا؟',
    };
  }
  if (state.escalatedAt === null) {
    return {
      en: 'Notify / escalate to senior or prescriber (SBAR) with readings and trend.',
      ar: 'أبلغ / صعّد للأقدم أو الواصف (SBAR) بالقراءات والاتجاه.',
    };
  }
  if (state.longCarbAt === null) {
    return {
      en: 'Longer-acting carbohydrate / meal once recovered, per protocol — guard against recurrence.',
      ar: 'كربوهيدرات أطول مفعولاً / وجبة بعد التعافي، حسب البروتوكول — احمِ من التكرار.',
    };
  }
  if (state.causeAt === null) {
    return {
      en: 'Cause review: insulin/medicines, missed meal, exercise, alcohol, illness.',
      ar: 'مراجعة السبب: الإنسولين/الأدوية، فوات وجبة، مجهود، كحول، مرض.',
    };
  }
  if (state.educationAt === null) {
    return {
      en: 'Safety education with teach-back: early signs, carry treatment, driving guidance.',
      ar: 'تعليم السلامة بالتعليم بالإعادة: العلامات المبكرة، حمل العلاج، إرشادات القيادة.',
    };
  }
  if (state.handoverAt === null) {
    return {
      en: 'Give a structured handover: readings, times, treatment, recheck trend, cause.',
      ar: 'قدّم تسليماً منظماً: القراءات، الأوقات، العلاج، اتجاه إعادة القياس، السبب.',
    };
  }
  return {
    en: 'Keep rechecking; re-escalate urgently if recovery stalls or consciousness falls.',
    ar: 'واصل إعادة القياس؛ صعّد عاجلاً إن توقف التعافي أو انخفض الوعي.',
  };
}

export interface HypoglycemiaScoreReport {
  total: number;
  maxTotal: number;
  decisions: DecisionScore[];
  outcome: 'hypoglycemia-stabilising' | 'hypoglycemia-not-stabilised';
}

const timed = (at: number | null, fullBy: number, halfBy: number, max: number): number =>
  at === null ? 0 : at <= fullBy ? max : at <= halfBy ? Math.round(max / 2) : Math.round(max / 4);

const atText = (at: number | null): Bilingual =>
  at === null
    ? { en: 'Not done', ar: 'لم يُنفَّذ' }
    : { en: `Done at ${Math.round(at / 60)} min`, ar: `نُفِّذ عند ${Math.round(at / 60)} دقيقة` };

/** Per-decision scoring for the debrief. Max total = 100. */
export function scoreHypoglycemiaScenario(state: HypoglycemiaState): HypoglycemiaScoreReport {
  const causeEducationPoints =
    state.causeAt !== null && state.educationAt !== null
      ? 10
      : state.causeAt !== null || state.educationAt !== null
        ? 5
        : 0;

  const decisions: DecisionScore[] = [
    {
      id: 'assess-stay',
      label: { en: 'ABCDE + stayed with the patient early', ar: 'ABCDE + البقاء مع المريض مبكراً' },
      points: timed(state.assessedAt, 300, 600, 10),
      maxPoints: 10,
      detail: atText(state.assessedAt),
    },
    {
      id: 'glucose-check',
      label: { en: 'Capillary glucose checked early', ar: 'قياس سكر الدم الشعري مبكراً' },
      points: timed(state.glucoseCheckAt, 300, 600, 15),
      maxPoints: 15,
      detail: atText(state.glucoseCheckAt),
    },
    {
      id: 'fast-carb',
      label: {
        en: 'Protocol fast-acting carbohydrate within the 10-minute teaching window',
        ar: 'الكربوهيدرات السريعة حسب البروتوكول خلال نافذة التعليم 10 دقائق',
      },
      points: timed(state.fastCarbAt, HYPOGLYCEMIA_RECOGNITION_WINDOW_SECONDS, 1200, 20),
      maxPoints: 20,
      detail: atText(state.fastCarbAt),
    },
    {
      id: 'recheck',
      label: {
        en: 'Glucose + symptoms rechecked after treatment',
        ar: 'إعادة قياس السكر + الأعراض بعد العلاج',
      },
      points: timed(state.recheckedAt, 1200, HYPOGLYCEMIA_PATHWAY_WINDOW_SECONDS, 15),
      maxPoints: 15,
      detail: {
        en: `${state.recheckCount} recheck(s)`,
        ar: `${state.recheckCount} إعادة قياس`,
      },
    },
    {
      id: 'escalate',
      label: {
        en: 'Senior / prescriber notified (SBAR), no delay',
        ar: 'إبلاغ الأقدم / الواصف (SBAR) دون تأخير',
      },
      points: timed(state.escalatedAt, 1200, HYPOGLYCEMIA_PATHWAY_WINDOW_SECONDS, 10),
      maxPoints: 10,
      detail: atText(state.escalatedAt),
    },
    {
      id: 'long-carb',
      label: {
        en: 'Longer-acting carbohydrate / meal once recovered, per protocol',
        ar: 'كربوهيدرات أطول مفعولاً / وجبة بعد التعافي، حسب البروتوكول',
      },
      points: timed(state.longCarbAt, HYPOGLYCEMIA_PATHWAY_WINDOW_SECONDS, 2700, 10),
      maxPoints: 10,
      detail: atText(state.longCarbAt),
    },
    {
      id: 'cause-education',
      label: {
        en: 'Cause review + safety education with teach-back',
        ar: 'مراجعة السبب + تعليم السلامة بالتعليم بالإعادة',
      },
      points: causeEducationPoints,
      maxPoints: 10,
      detail: {
        en: `cause ${state.causeAt === null ? 'not reviewed' : 'reviewed'} · education ${state.educationAt === null ? 'not covered' : 'covered'}`,
        ar: `السبب ${state.causeAt === null ? 'لم يُراجع' : 'رُوجع'} · التعليم ${state.educationAt === null ? 'لم يُغطَّ' : 'غُطي'}`,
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
        en: 'Avoid unsafe actions (insulin / leave alone / discharge without review)',
        ar: 'تجنب التصرفات غير الآمنة (إنسولين / ترك وحده / خروج دون مراجعة)',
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
        ? 'hypoglycemia-stabilising'
        : 'hypoglycemia-not-stabilised',
  };
}
