/**
 * Acute stroke simulation engine tests: BE-FAST recognition,
 * last-known-well, escalation, glucose mimic check, nil-by-mouth,
 * imaging without delay, BP caution, unsafe trap actions,
 * deterministic vitals, scoring and honest labelling. Same actions
 * at the same simulation times always produce the same outcome.
 */
import {
  applyStrokeAction,
  createStrokeScenario,
  endStrokeScenario,
  nextStrokePrompt,
  scoreStrokeScenario,
  strokeCoreComplete,
  strokeVitals,
  tickStroke,
  type StrokeState,
} from './strokeEngine';
import {
  STROKE_ACTIONS,
  STROKE_DISCLAIMER,
  STROKE_RELATED_LESSON_IDS,
} from './strokeScenario';
import { lessonMeta } from '../data/catalog-index';

function advance(state: StrokeState, seconds: number): StrokeState {
  let s = state;
  let remaining = seconds;
  while (remaining > 0) {
    const step = Math.min(60, remaining);
    s = tickStroke(s, step);
    remaining -= step;
  }
  return s;
}

/** Textbook pathway: BE-FAST -> LKW -> escalate -> glucose -> NPO -> imaging -> BP -> reassess -> handover. */
function perfectRun(): StrokeState {
  let s = createStrokeScenario();
  s = advance(s, 60);
  s = applyStrokeAction(s, 'assessBeFast');
  s = applyStrokeAction(s, 'lastKnownWell');
  s = applyStrokeAction(s, 'escalate');
  s = applyStrokeAction(s, 'glucoseCheck');
  s = applyStrokeAction(s, 'nilByMouth');
  s = advance(s, 240); // t=300
  s = applyStrokeAction(s, 'urgentImaging');
  s = applyStrokeAction(s, 'bpCaution');
  s = advance(s, 300); // core + 5 min transfer -> imaging phase
  s = applyStrokeAction(s, 'neuroReassess');
  s = applyStrokeAction(s, 'handover');
  return s;
}

describe('stroke engine — recognition & escalation pathway', () => {
  it('starts active, prompts BE-FAST, and shows simulated vitals', () => {
    const s = createStrokeScenario();
    expect(s.phase).toBe('active');
    expect(nextStrokePrompt(s).en).toMatch(/BE-FAST/);
    const v = strokeVitals(s);
    expect(v.heartRate).toBe(88);
    expect(v.systolicBp).toBe(178);
    expect(v.glucose).toBeNull();
    expect(v.neuroStatus.en).toMatch(/face droop/i);
  });

  it('perfect pathway reaches imaging phase and scores 100/100', () => {
    const s = perfectRun();
    expect(strokeCoreComplete(s)).toBe(true);
    expect(s.phase).toBe('imaging');
    expect(s.safetyIssues).toBe(0);
    const ended = endStrokeScenario(s);
    const score = scoreStrokeScenario(ended);
    expect(score.maxTotal).toBe(100);
    expect(score.total).toBe(100);
    expect(score.outcome).toBe('transferred-for-imaging');
    expect(score.decisions).toHaveLength(9);
  });

  it('is deterministic: identical runs give identical vitals and score', () => {
    const a = perfectRun();
    const b = perfectRun();
    expect(strokeVitals(a)).toEqual(strokeVitals(b));
    expect(scoreStrokeScenario(a)).toEqual(scoreStrokeScenario(b));
    expect(a.feedback).toEqual(b.feedback);
  });

  it('does not mutate the input state', () => {
    const s = createStrokeScenario();
    const next = applyStrokeAction(s, 'assessBeFast');
    expect(s.beFastAt).toBeNull();
    expect(next.beFastAt).toBe(0);
    const ticked = tickStroke(s, 60);
    expect(s.t).toBe(0);
    expect(ticked.t).toBe(60);
  });

  it('glucose result is qualitative simulated, never a threshold', () => {
    let s = createStrokeScenario();
    s = applyStrokeAction(s, 'glucoseCheck');
    expect(strokeVitals(s).glucose).toBe('not-low-simulated');
    const feedback = s.feedback[s.feedback.length - 1].text.en;
    expect(feedback).toMatch(/never delay imaging/i);
    expect(feedback).not.toMatch(/\d+\s*(mmol|mg\/dL)/i);
  });

  it('unsafe trap actions are penalised and worsen the simulated picture', () => {
    let s = createStrokeScenario();
    s = advance(s, 60);
    s = applyStrokeAction(s, 'oralIntake');
    s = applyStrokeAction(s, 'antithromboticEarly');
    s = applyStrokeAction(s, 'rapidBpLowering');
    expect(s.safetyIssues).toBe(3);
    expect(s.feedback.filter((f) => f.kind === 'bad')).toHaveLength(3);
    s = advance(s, 600);
    const v = strokeVitals(s);
    expect(v.spo2).toBeLessThan(97); // aspiration effect
    expect(v.systolicBp).toBeLessThan(178); // rapid lowering effect
    expect(v.neuroStatus.en).toMatch(/drowsier/i);
    const safety = scoreStrokeScenario(endStrokeScenario(s)).decisions.find(
      (d) => d.id === 'safety',
    );
    expect(safety?.points).toBe(0);
  });

  it('repeat trap clicks do not double-count safety issues', () => {
    let s = createStrokeScenario();
    s = applyStrokeAction(s, 'oralIntake');
    s = applyStrokeAction(s, 'oralIntake');
    expect(s.safetyIssues).toBe(1);
  });

  it('delay warns at 15 min (no escalation) and 30 min (no imaging), neuro worsens', () => {
    let s = createStrokeScenario();
    s = advance(s, 1800);
    expect(s.warnedAt15Min).toBe(true);
    expect(s.warnedAt30Min).toBe(true);
    expect(s.feedback.some((f) => f.kind === 'bad')).toBe(true);
    expect(strokeVitals(s).neuroStatus.en).toMatch(/drowsier/i);
    const score = scoreStrokeScenario(endStrokeScenario(s));
    expect(score.outcome).toBe('not-transferred');
    expect(score.total).toBe(10); // safety points only
  });

  it('late imaging scores half imaging points; scenario ends at 60 min', () => {
    let s = createStrokeScenario();
    s = advance(s, 2400); // 40 min
    s = applyStrokeAction(s, 'urgentImaging');
    const imaging = scoreStrokeScenario(endStrokeScenario(s)).decisions.find(
      (d) => d.id === 'imaging',
    );
    expect(imaging?.points).toBe(10);
    const ended = advance(createStrokeScenario(), 3600);
    expect(ended.phase).toBe('ended');
  });

  it('prompt walks the pathway in order', () => {
    let s = createStrokeScenario();
    s = applyStrokeAction(s, 'assessBeFast');
    expect(nextStrokePrompt(s).en).toMatch(/last completely normal/i);
    s = applyStrokeAction(s, 'lastKnownWell');
    expect(nextStrokePrompt(s).en).toMatch(/Escalate/i);
    s = applyStrokeAction(s, 'escalate');
    expect(nextStrokePrompt(s).en).toMatch(/glucose/i);
    s = applyStrokeAction(s, 'glucoseCheck');
    expect(nextStrokePrompt(s).en).toMatch(/nil by mouth/i);
    s = applyStrokeAction(s, 'nilByMouth');
    expect(nextStrokePrompt(s).en).toMatch(/imaging/i);
  });

  it('every action is bilingual EN-first with Arabic underneath', () => {
    expect(STROKE_ACTIONS).toHaveLength(12);
    for (const action of STROKE_ACTIONS) {
      expect(action.label.en.length).toBeGreaterThan(0);
      expect(action.label.ar.length).toBeGreaterThan(0);
      expect(action.hint.ar.length).toBeGreaterThan(0);
    }
  });

  it('honest labelling: study simulation, not a protocol or certification', () => {
    expect(STROKE_DISCLAIMER.en).toMatch(/study simulation/i);
    expect(STROKE_DISCLAIMER.en).toMatch(/not a clinical protocol/i);
    expect(STROKE_DISCLAIMER.en).toMatch(/not a certification/i);
    expect(STROKE_DISCLAIMER.ar.length).toBeGreaterThan(0);
  });

  it('related lessons are real catalog entries', () => {
    expect(STROKE_RELATED_LESSON_IDS.length).toBeGreaterThanOrEqual(3);
    for (const id of STROKE_RELATED_LESSON_IDS) {
      expect(lessonMeta(id)).toBeDefined();
    }
  });
});
