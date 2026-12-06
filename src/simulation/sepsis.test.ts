/**
 * Sepsis simulation engine tests: first-hour bundle sequence,
 * sequence issues, deterministic vitals, scoring and honest
 * labelling. Same actions at the same simulation times always
 * produce the same outcome.
 */
import {
  applySepsisAction,
  createSepsisScenario,
  endSepsisScenario,
  nextSepsisPrompt,
  scoreSepsisScenario,
  sepsisVitals,
  tickSepsis,
  type SepsisState,
} from './sepsisEngine';
import {
  SEPSIS_DISCLAIMER,
  SEPSIS_RELATED_LESSON_IDS,
} from './sepsisScenario';
import { lessonMeta } from '../data/catalog-index';

function advance(state: SepsisState, seconds: number): SepsisState {
  let s = state;
  let remaining = seconds;
  while (remaining > 0) {
    const step = Math.min(60, remaining);
    s = tickSepsis(s, step);
    remaining -= step;
  }
  return s;
}

/** Textbook first hour: recognise → escalate → O₂ → cultures → antibiotics → fluids → urine → source → reassess. */
function perfectRun(): SepsisState {
  let s = createSepsisScenario();
  s = advance(s, 60);
  s = applySepsisAction(s, 'assess');
  s = applySepsisAction(s, 'escalate');
  s = applySepsisAction(s, 'oxygen');
  s = applySepsisAction(s, 'culturesLactate');
  s = advance(s, 240); // t=300
  s = applySepsisAction(s, 'antibiotics');
  s = applySepsisAction(s, 'fluids');
  s = applySepsisAction(s, 'urineMonitoring');
  s = applySepsisAction(s, 'identifySource', 'chest');
  s = advance(s, 900); // core + 10 min response → stabilising
  s = applySepsisAction(s, 'reassess');
  return s;
}

describe('sepsis engine — first-hour bundle', () => {
  it('starts deteriorating and prompts assessment', () => {
    const s = createSepsisScenario();
    expect(s.phase).toBe('active');
    expect(nextSepsisPrompt(s).en).toMatch(/ABCDE/);
    const v = sepsisVitals(s);
    expect(v.heartRate).toBe(118);
    expect(v.spo2).toBe(93);
    expect(v.lactate).toBeNull();
    expect(v.urineOutputMlPerHour).toBeNull();
  });

  it('textbook run stabilises with a full score', () => {
    const s = perfectRun();
    expect(s.phase).toBe('stabilising');
    expect(s.stabilisingAt).not.toBeNull();
    const score = scoreSepsisScenario(s);
    expect(score.outcome).toBe('stabilising');
    expect(score.maxTotal).toBe(100);
    expect(score.total).toBe(100);
    const v = sepsisVitals(s);
    expect(v.systolicBp).toBeGreaterThan(96);
    expect(v.spo2).toBeGreaterThan(93);
  });

  it('is deterministic: identical runs give identical vitals, feedback and score', () => {
    const a = perfectRun();
    const b = perfectRun();
    expect(sepsisVitals(a)).toEqual(sepsisVitals(b));
    expect(a.feedback).toEqual(b.feedback);
    expect(scoreSepsisScenario(a)).toEqual(scoreSepsisScenario(b));
  });

  it('doing nothing deteriorates, warns, and ends not stabilised', () => {
    let s = advance(createSepsisScenario(), 3600);
    const v = sepsisVitals(s);
    expect(v.heartRate).toBeGreaterThan(118);
    expect(v.systolicBp).toBeLessThan(96);
    expect(v.spo2).toBeLessThan(93);
    expect(s.feedback.some((f) => /first-hour window has passed/.test(f.text.en))).toBe(true);
    s = advance(s, 1800);
    expect(s.phase).toBe('ended');
    expect(scoreSepsisScenario(s).outcome).toBe('not-stabilised');
    expect(scoreSepsisScenario(s).total).toBeLessThan(20);
  });

  it('cultures after antibiotics lose the sequence points but still count', () => {
    let s = createSepsisScenario();
    s = applySepsisAction(s, 'assess');
    s = applySepsisAction(s, 'antibiotics');
    s = applySepsisAction(s, 'culturesLactate');
    expect(s.sequenceIssues).toBe(1);
    expect(s.culturesLactateAt).not.toBeNull();
    const decision = scoreSepsisScenario(s).decisions.find(
      (d) => d.id === 'cultures-lactate',
    );
    expect(decision?.points).toBe(10); // timing only, no sequence bonus
    expect(s.feedback[s.feedback.length - 1].text.en).toMatch(/after antibiotics/);
  });

  it('treatment before assessment is flagged as a sequence issue', () => {
    let s = createSepsisScenario();
    s = applySepsisAction(s, 'fluids');
    expect(s.sequenceIssues).toBe(1);
    expect(s.feedback[s.feedback.length - 1].text.en).toMatch(/before a recorded assessment/);
  });

  it('wrong source does not identify; correct source does', () => {
    let s = createSepsisScenario();
    s = applySepsisAction(s, 'identifySource', 'urinary');
    expect(s.sourceIdentifiedAt).toBeNull();
    s = applySepsisAction(s, 'identifySource', 'chest');
    expect(s.sourceIdentifiedAt).not.toBeNull();
  });

  it('lactate results after sampling; urine shows only when monitored', () => {
    let s = createSepsisScenario();
    s = applySepsisAction(s, 'culturesLactate');
    expect(sepsisVitals(s).lactate).toBeNull();
    s = advance(s, 600);
    expect(sepsisVitals(s).lactate).toBe(3.4);
    expect(sepsisVitals(s).urineOutputMlPerHour).toBeNull();
    s = applySepsisAction(s, 'urineMonitoring');
    expect(sepsisVitals(s).urineOutputMlPerHour).toBe(15);
  });

  it('late antibiotics score half; delayed recognition scores less', () => {
    let late = advance(createSepsisScenario(), 4200); // 70 min
    late = applySepsisAction(late, 'assess');
    late = applySepsisAction(late, 'antibiotics');
    const score = scoreSepsisScenario(late);
    expect(score.decisions.find((d) => d.id === 'antibiotics')?.points).toBe(10);
    expect(score.decisions.find((d) => d.id === 'recognise')?.points).toBeLessThan(15);
  });

  it('endScenario freezes state; actions/ticks do not mutate input', () => {
    const s = createSepsisScenario();
    const s2 = applySepsisAction(s, 'assess');
    expect(s.assessedAt).toBeNull();
    expect(s2.assessedAt).toBe(0);
    const ended = endSepsisScenario(advance(s, 120));
    expect(ended.phase).toBe('ended');
    expect(tickSepsis(ended, 600).t).toBe(ended.t);
    expect(applySepsisAction(ended, 'antibiotics').antibioticsAt).toBeNull();
  });

  it('disclaimer labels it educational, not VR, not certification, not clinically approved', () => {
    expect(SEPSIS_DISCLAIMER.en).toMatch(/Educational simulation only/);
    expect(SEPSIS_DISCLAIMER.en).toMatch(/not VR/);
    expect(SEPSIS_DISCLAIMER.en).toMatch(/not a certification/);
    expect(SEPSIS_DISCLAIMER.en).toMatch(/not clinically approved/);
    expect(SEPSIS_DISCLAIMER.ar).toMatch(/[؀-ۿ]/);
  });
});

describe('sepsis related lessons are real catalog entries', () => {
  it('every related lesson ID exists in the catalog index', () => {
    for (const id of SEPSIS_RELATED_LESSON_IDS) {
      const meta = lessonMeta(id);
      expect(meta).toBeDefined();
      expect(meta?.title.length).toBeGreaterThan(0);
    }
  });
});
