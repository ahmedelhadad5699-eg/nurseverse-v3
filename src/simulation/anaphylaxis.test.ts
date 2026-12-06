/**
 * Anaphylaxis simulation engine tests: adrenaline-first sequence,
 * sequence issues (adjuncts first, wrong trigger, repeat too
 * early), late-dose repeat requirement, deterministic vitals,
 * scoring and honest labelling. Same actions at the same
 * simulation times always produce the same outcome.
 */
import {
  anaphylaxisVitals,
  applyAnaphylaxisAction,
  createAnaphylaxisScenario,
  endAnaphylaxisScenario,
  nextAnaphylaxisPrompt,
  repeatAdrenalineIndicated,
  scoreAnaphylaxisScenario,
  tickAnaphylaxis,
  type AnaphylaxisState,
} from './anaphylaxisEngine';
import {
  ANAPHYLAXIS_DISCLAIMER,
  ANAPHYLAXIS_RELATED_LESSON_IDS,
} from './anaphylaxisScenario';
import { lessonMeta } from '../data/catalog-index';

function advance(state: AnaphylaxisState, seconds: number): AnaphylaxisState {
  let s = state;
  let remaining = seconds;
  while (remaining > 0) {
    const step = Math.min(60, remaining);
    s = tickAnaphylaxis(s, step);
    remaining -= step;
  }
  return s;
}

/** Textbook run: recognise → stop trigger → help → IM adrenaline → position → O₂ → fluids → adjuncts → reassess. */
function perfectRun(): AnaphylaxisState {
  let s = createAnaphylaxisScenario();
  s = advance(s, 60);
  s = applyAnaphylaxisAction(s, 'assess');
  s = applyAnaphylaxisAction(s, 'stopTrigger', 'antibiotic-infusion');
  s = applyAnaphylaxisAction(s, 'callHelp');
  s = applyAnaphylaxisAction(s, 'adrenaline');
  s = applyAnaphylaxisAction(s, 'position');
  s = applyAnaphylaxisAction(s, 'oxygen');
  s = applyAnaphylaxisAction(s, 'ivFluids');
  s = applyAnaphylaxisAction(s, 'adjuncts');
  s = advance(s, 300); // adrenaline + 5 min response → stabilising
  s = applyAnaphylaxisAction(s, 'reassess');
  return s;
}

describe('anaphylaxis engine — adrenaline first', () => {
  it('starts with airway/breathing/circulation signs and prompts assessment', () => {
    const s = createAnaphylaxisScenario();
    expect(s.phase).toBe('active');
    expect(nextAnaphylaxisPrompt(s).en).toMatch(/ABCDE/);
    const v = anaphylaxisVitals(s);
    expect(v.heartRate).toBe(122);
    expect(v.systolicBp).toBe(88);
    expect(v.spo2).toBe(91);
    expect(v.airway).toBe('swelling-and-wheeze');
  });

  it('textbook run stabilises with a full score', () => {
    const s = perfectRun();
    expect(s.phase).toBe('stabilising');
    expect(s.stabilisingAt).not.toBeNull();
    const score = scoreAnaphylaxisScenario(s);
    expect(score.outcome).toBe('stabilising');
    expect(score.maxTotal).toBe(100);
    expect(score.total).toBe(100);
    const v = anaphylaxisVitals(s);
    expect(v.systolicBp).toBeGreaterThan(88);
    expect(v.spo2).toBeGreaterThan(91);
    expect(v.airway).toBe('settling');
  });

  it('is deterministic: identical runs give identical vitals, feedback and score', () => {
    const a = perfectRun();
    const b = perfectRun();
    expect(anaphylaxisVitals(a)).toEqual(anaphylaxisVitals(b));
    expect(a.feedback).toEqual(b.feedback);
    expect(scoreAnaphylaxisScenario(a)).toEqual(scoreAnaphylaxisScenario(b));
  });

  it('doing nothing deteriorates, warns, and ends not stabilised', () => {
    let s = advance(createAnaphylaxisScenario(), 600);
    const v = anaphylaxisVitals(s);
    expect(v.heartRate).toBeGreaterThan(122);
    expect(v.systolicBp).toBeLessThan(88);
    expect(v.spo2).toBeLessThan(91);
    expect(s.feedback.some((f) => /without IM adrenaline/.test(f.text.en))).toBe(true);
    s = advance(s, 1200);
    expect(s.phase).toBe('ended');
    expect(scoreAnaphylaxisScenario(s).outcome).toBe('not-stabilised');
    expect(scoreAnaphylaxisScenario(s).total).toBeLessThan(20);
  });

  it('adjuncts before adrenaline are a sequence error and lose first-line points', () => {
    let s = createAnaphylaxisScenario();
    s = applyAnaphylaxisAction(s, 'assess');
    s = applyAnaphylaxisAction(s, 'adjuncts');
    expect(s.adjunctsBeforeAdrenaline).toBe(true);
    expect(s.sequenceIssues).toBe(1);
    expect(s.feedback[s.feedback.length - 1].kind).toBe('bad');
    s = applyAnaphylaxisAction(s, 'adrenaline');
    const score = scoreAnaphylaxisScenario(s);
    expect(score.decisions.find((d) => d.id === 'adrenaline')?.points).toBe(20);
    expect(score.decisions.find((d) => d.id === 'adjuncts')?.points).toBe(0);
  });

  it('wrong trigger choices do not stop the trigger; the infusion does', () => {
    let s = createAnaphylaxisScenario();
    s = applyAnaphylaxisAction(s, 'stopTrigger', 'keep-running');
    expect(s.triggerStoppedAt).toBeNull();
    expect(s.sequenceIssues).toBe(1);
    s = applyAnaphylaxisAction(s, 'stopTrigger', 'antibiotic-infusion');
    expect(s.triggerStoppedAt).not.toBeNull();
  });

  it('late first dose needs a repeat dose to stabilise', () => {
    let s = advance(createAnaphylaxisScenario(), 420); // 7 min, no adrenaline
    s = applyAnaphylaxisAction(s, 'assess');
    s = applyAnaphylaxisAction(s, 'stopTrigger', 'antibiotic-infusion');
    s = applyAnaphylaxisAction(s, 'callHelp');
    s = applyAnaphylaxisAction(s, 'adrenaline');
    expect(repeatAdrenalineIndicated(s)).toBe(true);
    s = advance(s, 600); // response interval passes, still not stabilised
    expect(s.phase).toBe('active');
    expect(s.feedback.some((f) => /still not improving/.test(f.text.en))).toBe(true);
    s = applyAnaphylaxisAction(s, 'repeatAdrenaline');
    expect(s.repeatAdrenalineAt).not.toBeNull();
    s = advance(s, 300);
    expect(s.phase).toBe('stabilising');
    const score = scoreAnaphylaxisScenario(s);
    expect(score.decisions.find((d) => d.id === 'repeat-adrenaline')?.points).toBe(5);
    expect(score.decisions.find((d) => d.id === 'adrenaline')?.points).toBeLessThan(25);
  });

  it('repeat too early or without a first dose is flagged, not recorded', () => {
    let s = createAnaphylaxisScenario();
    s = applyAnaphylaxisAction(s, 'repeatAdrenaline');
    expect(s.repeatAdrenalineAt).toBeNull();
    expect(s.sequenceIssues).toBe(1);
    s = applyAnaphylaxisAction(s, 'adrenaline');
    s = advance(s, 60);
    s = applyAnaphylaxisAction(s, 'repeatAdrenaline');
    expect(s.repeatAdrenalineAt).toBeNull();
    expect(s.sequenceIssues).toBe(2);
  });

  it('endScenario freezes state; actions/ticks do not mutate input', () => {
    const s = createAnaphylaxisScenario();
    const s2 = applyAnaphylaxisAction(s, 'assess');
    expect(s.assessedAt).toBeNull();
    expect(s2.assessedAt).toBe(0);
    const ended = endAnaphylaxisScenario(advance(s, 120));
    expect(ended.phase).toBe('ended');
    expect(tickAnaphylaxis(ended, 600).t).toBe(ended.t);
    expect(applyAnaphylaxisAction(ended, 'adrenaline').adrenalineAt).toBeNull();
  });

  it('disclaimer labels it educational, not VR, not certification, not clinically approved', () => {
    expect(ANAPHYLAXIS_DISCLAIMER.en).toMatch(/Educational simulation only/);
    expect(ANAPHYLAXIS_DISCLAIMER.en).toMatch(/not VR/);
    expect(ANAPHYLAXIS_DISCLAIMER.en).toMatch(/not a certification/);
    expect(ANAPHYLAXIS_DISCLAIMER.en).toMatch(/not clinically approved/);
    expect(ANAPHYLAXIS_DISCLAIMER.ar).toMatch(/[؀-ۿ]/);
  });
});

describe('anaphylaxis related lessons are real catalog entries', () => {
  it('every related lesson ID exists in the catalog index', () => {
    for (const id of ANAPHYLAXIS_RELATED_LESSON_IDS) {
      const meta = lessonMeta(id);
      expect(meta).toBeDefined();
      expect(meta?.title.length).toBeGreaterThan(0);
    }
  });
});
