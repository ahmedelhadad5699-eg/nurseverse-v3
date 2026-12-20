/**
 * Code Blue simulation engine tests: state transitions, protocol
 * timing windows, vitals response and scoring. Deterministic — the
 * same actions at the same simulation times always score the same.
 */
import {
  applyAction,
  compressionFraction,
  createScenario,
  displayRhythm,
  endScenario,
  nextPrompt,
  scoreScenario,
  tick,
  type SimState,
} from './engine';
import { RELATED_LESSON_IDS } from './scenario';
import { ecgPath, tickVitals, INITIAL_VITALS, type Vitals } from './vitals';
import { lessonMeta } from '../data/catalog-index';

/** Advance in 1-second steps, optionally running an action at a time. */
function advance(state: SimState, seconds: number): SimState {
  let s = state;
  for (let i = 0; i < seconds; i += 1) s = tick(s, 1);
  return s;
}

/** Textbook run: recognise → help → compressions → monitor → shock ×2 → epi → cause → ROSC. */
function perfectRun(): SimState {
  let s = createScenario();
  s = advance(s, 5);
  s = applyAction(s, 'checkResponse');
  s = applyAction(s, 'callHelp');
  s = applyAction(s, 'toggleCompressions');
  s = advance(s, 20);
  s = applyAction(s, 'attachMonitor');
  s = applyAction(s, 'ventilate');
  s = advance(s, 35); // t=60
  s = applyAction(s, 'shock'); // shock 1 for VF
  s = advance(s, 120); // 2-minute cycle, compressions running
  s = applyAction(s, 'rhythmCheck'); // still VF
  s = applyAction(s, 'shock'); // shock 2 → PEA
  s = applyAction(s, 'toggleCompressions'); // resume immediately
  s = applyAction(s, 'epinephrine'); // after 2nd shock: correct window
  s = applyAction(s, 'checkCauses', 'hypokalemia');
  s = advance(s, 120); // ROSC gate should fire during this cycle
  return s;
}

describe('code blue engine — protocol sequence', () => {
  it('starts in VF arrest with no monitor and prompts recognition', () => {
    const s = createScenario();
    expect(s.phase).toBe('arrest');
    expect(s.rhythm).toBe('vf');
    expect(displayRhythm(s)).toBe('no-monitor');
    expect(nextPrompt(s).en).toMatch(/responsiveness/i);
  });

  it('textbook run reaches ROSC with a high score', () => {
    const s = perfectRun();
    expect(s.phase).toBe('rosc');
    expect(s.rhythm).toBe('sinus');
    expect(s.roscAt).not.toBeNull();
    const score = scoreScenario(s);
    expect(score.outcome).toBe('rosc');
    expect(score.maxTotal).toBe(100);
    expect(score.total).toBeGreaterThanOrEqual(90);
    expect(score.compressionFraction).toBeGreaterThan(0.8);
  });

  it('shock before monitor attachment is unsafe and does not count', () => {
    let s = createScenario();
    s = applyAction(s, 'toggleCompressions');
    s = applyAction(s, 'shock');
    expect(s.shocksDelivered).toBe(0);
    expect(s.unsafeShocks).toBe(1);
    expect(scoreScenario(s).decisions.find((d) => d.id === 'shock-safety')?.points).toBe(0);
  });

  it('PEA after second shock must not be shocked', () => {
    let s = createScenario();
    s = applyAction(s, 'checkResponse');
    s = applyAction(s, 'callHelp');
    s = applyAction(s, 'toggleCompressions');
    s = advance(s, 30);
    s = applyAction(s, 'attachMonitor');
    s = applyAction(s, 'shock');
    s = advance(s, 120);
    s = applyAction(s, 'rhythmCheck');
    s = applyAction(s, 'shock');
    expect(s.rhythm).toBe('pea');
    s = applyAction(s, 'toggleCompressions');
    s = advance(s, 120);
    s = applyAction(s, 'rhythmCheck');
    expect(displayRhythm(s)).toBe('pea');
    const before = s.shocksDelivered;
    s = applyAction(s, 'shock');
    expect(s.shocksDelivered).toBe(before);
    expect(s.unsafeShocks).toBe(1);
    expect(s.feedback[s.feedback.length - 1].text.en).toMatch(/not shockable/i);
  });

  it('epinephrine before initial shocks in VF is mistimed; repeat <3 min is mistimed', () => {
    let s = createScenario();
    s = applyAction(s, 'toggleCompressions');
    s = applyAction(s, 'epinephrine');
    expect(s.mistimedEpinephrine).toBe(1);
    s = advance(s, 60);
    s = applyAction(s, 'epinephrine');
    expect(s.mistimedEpinephrine).toBe(2);
    expect(scoreScenario(s).decisions.find((d) => d.id === 'epinephrine')?.points).toBe(5);
  });

  it('wrong reversible cause does not treat; correct cause does', () => {
    let s = createScenario();
    s = applyAction(s, 'checkCauses', 'tamponade');
    expect(s.causeTreatedAt).toBeNull();
    s = applyAction(s, 'checkCauses', 'hypokalemia');
    expect(s.causeTreatedAt).not.toBeNull();
  });

  it('doing nothing ends without ROSC at the scenario window', () => {
    const s = advance(createScenario(), 721);
    expect(s.phase).toBe('ended');
    expect(scoreScenario(s).outcome).toBe('no-rosc');
    expect(scoreScenario(s).total).toBeLessThan(20);
  });

  it('delayed actions score less than early actions', () => {
    let early = createScenario();
    early = advance(early, 5);
    early = applyAction(early, 'checkResponse');
    early = applyAction(early, 'callHelp');
    early = applyAction(early, 'toggleCompressions');

    let late = createScenario();
    late = advance(late, 200);
    late = applyAction(late, 'checkResponse');
    late = applyAction(late, 'callHelp');
    late = applyAction(late, 'toggleCompressions');

    expect(scoreScenario(early).total).toBeGreaterThan(scoreScenario(late).total);
  });

  it('endScenario freezes the state for debrief', () => {
    const s = endScenario(advance(createScenario(), 30));
    expect(s.phase).toBe('ended');
    expect(tick(s, 60).t).toBe(s.t);
    expect(applyAction(s, 'callHelp').helpCalledAt).toBeNull();
  });

  it('applyAction and tick do not mutate the input state', () => {
    const s = createScenario();
    const s2 = applyAction(s, 'callHelp');
    expect(s.helpCalledAt).toBeNull();
    expect(s2.helpCalledAt).toBe(0);
    const s3 = tick(s, 10);
    expect(s.t).toBe(0);
    expect(s3.t).toBe(10);
  });
});

describe('vitals model', () => {
  it('ETCO2 and perfusion rise with compressions, fall when paused', () => {
    let v = { ...INITIAL_VITALS };
    for (let i = 0; i < 60; i += 1) {
      v = tickVitals(
        v,
        { rhythm: 'vf', compressionsOn: true, ventilating: true, secondsSinceEpinephrine: null },
        1,
      );
    }
    const duringCpr = v;
    expect(duringCpr.perfusion).toBeGreaterThan(60);
    expect(duringCpr.etco2).toBeGreaterThan(15);
    expect(duringCpr.spo2).toBeNull(); // no reliable reading in arrest
    expect(duringCpr.heartRate).toBeNull(); // VF has no organised rate

    for (let i = 0; i < 30; i += 1) {
      v = tickVitals(
        v,
        { rhythm: 'vf', compressionsOn: false, ventilating: true, secondsSinceEpinephrine: null },
        1,
      );
    }
    expect(v.perfusion).toBeLessThan(duringCpr.perfusion);
    expect(v.etco2).toBeLessThan(duringCpr.etco2);
  });

  it('ROSC vitals: ETCO2 jumps, SpO2 returns, sinus rate shown', () => {
    let v: Vitals = { perfusion: 70, etco2: 18, spo2: null, heartRate: null };
    for (let i = 0; i < 60; i += 1) {
      v = tickVitals(
        v,
        { rhythm: 'sinus', compressionsOn: false, ventilating: true, secondsSinceEpinephrine: 120 },
        1,
      );
    }
    expect(v.etco2).toBeGreaterThan(32);
    expect(v.spo2).not.toBeNull();
    expect(v.spo2 as number).toBeGreaterThan(92);
    expect(v.heartRate).toBe(92);
  });

  it('compression fraction reflects pauses', () => {
    let s = createScenario();
    s = applyAction(s, 'toggleCompressions');
    s = advance(s, 80);
    s = applyAction(s, 'toggleCompressions');
    s = advance(s, 20);
    expect(compressionFraction(s)).toBeCloseTo(0.8, 1);
  });

  it('ECG paths differ by rhythm and are deterministic', () => {
    const vf = ecgPath('vf', 300, 80, 0);
    const sinus = ecgPath('sinus', 300, 80, 0);
    const flat = ecgPath('no-monitor', 300, 80, 0);
    expect(vf).not.toBe(sinus);
    expect(ecgPath('vf', 300, 80, 0)).toBe(vf);
    expect(flat).toContain('40.0'); // flat line at mid-height
    expect(vf.startsWith('M0')).toBe(true);
  });
});

describe('related lessons are real catalog entries', () => {
  it('every related lesson ID exists in the catalog index', () => {
    for (const id of RELATED_LESSON_IDS) {
      const meta = lessonMeta(id);
      expect(meta).toBeDefined();
      expect(meta?.title.length).toBeGreaterThan(0);
    }
  });
});
