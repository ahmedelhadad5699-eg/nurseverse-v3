/**
 * Acute chest pain / suspected MI simulation engine tests: rest +
 * ABCDE/pain history, 12-lead ECG inside the 10-minute teaching
 * window, SBAR escalation, cardiac monitoring, IV/bloods, allergy/
 * bleeding medicine check, reperfusion pathway without delay,
 * unsafe trap actions, deterministic vitals, scoring, persisted
 * progress/analytics wiring and honest labelling. Same actions at
 * the same simulation times always produce the same outcome.
 */
import {
  applyMiAction,
  createMiScenario,
  endMiScenario,
  miCoreComplete,
  miVitals,
  nextMiPrompt,
  scoreMiScenario,
  tickMi,
  type MiState,
} from './miEngine';
import { MI_ACTIONS, MI_DISCLAIMER, MI_RELATED_LESSON_IDS } from './miScenario';
import { lessonMeta } from '../data/catalog-index';
import {
  applySimulationResult,
  sanitizeSimulationProgress,
} from './progress';
import { buildSimulationAnalytics, simulationOutcomeLabel } from './analytics';

function advance(state: MiState, seconds: number): MiState {
  let s = state;
  let remaining = seconds;
  while (remaining > 0) {
    const step = Math.min(60, remaining);
    s = tickMi(s, step);
    remaining -= step;
  }
  return s;
}

/** Textbook pathway: rest/assess -> ECG -> escalate -> monitor -> IV/bloods -> meds check -> reperfusion -> reassess -> handover. */
function perfectRun(): MiState {
  let s = createMiScenario();
  s = advance(s, 60);
  s = applyMiAction(s, 'assessAbcdePain');
  s = applyMiAction(s, 'ecg12');
  s = applyMiAction(s, 'escalate');
  s = applyMiAction(s, 'cardiacMonitoring');
  s = applyMiAction(s, 'ivAccessBloods');
  s = applyMiAction(s, 'medsCheck');
  s = advance(s, 240); // t=300
  s = applyMiAction(s, 'reperfusionPathway');
  s = advance(s, 300); // core + 5 min preparation -> reperfusion phase
  s = applyMiAction(s, 'reassessPainVitals');
  s = applyMiAction(s, 'handover');
  return s;
}

describe('MI engine — recognition & reperfusion pathway', () => {
  it('starts active, prompts rest/assessment, and shows simulated vitals', () => {
    const s = createMiScenario();
    expect(s.phase).toBe('active');
    expect(nextMiPrompt(s).en).toMatch(/Rest the patient/i);
    const v = miVitals(s);
    expect(v.heartRate).toBe(96);
    expect(v.systolicBp).toBe(148);
    expect(v.painScore).toBe(8);
    expect(v.ecg).toBeNull();
    expect(v.rhythmStatus.en).toMatch(/sinus tachycardia/i);
  });

  it('perfect pathway reaches reperfusion phase and scores 100/100', () => {
    const s = perfectRun();
    expect(miCoreComplete(s)).toBe(true);
    expect(s.phase).toBe('reperfusion');
    expect(s.safetyIssues).toBe(0);
    const score = scoreMiScenario(endMiScenario(s));
    expect(score.maxTotal).toBe(100);
    expect(score.total).toBe(100);
    expect(score.outcome).toBe('reperfusion-pathway');
    expect(score.decisions).toHaveLength(9);
  });

  it('is deterministic: identical runs give identical vitals and score', () => {
    const a = perfectRun();
    const b = perfectRun();
    expect(miVitals(a)).toEqual(miVitals(b));
    expect(scoreMiScenario(a)).toEqual(scoreMiScenario(b));
    expect(a.feedback).toEqual(b.feedback);
  });

  it('does not mutate the input state', () => {
    const s = createMiScenario();
    const next = applyMiAction(s, 'assessAbcdePain');
    expect(s.assessedAt).toBeNull();
    expect(next.assessedAt).toBe(0);
    const ticked = tickMi(s, 60);
    expect(s.t).toBe(0);
    expect(ticked.t).toBe(60);
  });

  it('ECG result is qualitative simulated ST elevation, never a dose/threshold', () => {
    let s = createMiScenario();
    s = applyMiAction(s, 'ecg12');
    expect(miVitals(s).ecg).toBe('st-elevation-simulated');
    const feedback = s.feedback[s.feedback.length - 1].text.en;
    expect(feedback).toMatch(/ST elevation/i);
    expect(feedback).not.toMatch(/\d+\s*(mg|mcg|mmol)/i);
  });

  it('ECG inside 10 min scores full; late ECG is warned and scores less', () => {
    const early = applyMiAction(advance(createMiScenario(), 540), 'ecg12');
    const earlyPts = scoreMiScenario(endMiScenario(early)).decisions.find(
      (d) => d.id === 'ecg',
    )?.points;
    expect(earlyPts).toBe(20);
    const late = applyMiAction(advance(createMiScenario(), 900), 'ecg12');
    expect(late.feedback[late.feedback.length - 1].kind).toBe('warn');
    const latePts = scoreMiScenario(endMiScenario(late)).decisions.find(
      (d) => d.id === 'ecg',
    )?.points;
    expect(latePts).toBe(10);
  });

  it('unsafe trap actions are penalised and worsen the simulated picture', () => {
    let s = createMiScenario();
    s = advance(s, 60);
    s = applyMiAction(s, 'exertionWalk');
    s = applyMiAction(s, 'delayEcg');
    s = applyMiAction(s, 'unprescribedMeds');
    expect(s.safetyIssues).toBe(3);
    expect(s.feedback.filter((f) => f.kind === 'bad')).toHaveLength(3);
    s = advance(s, 600);
    const v = miVitals(s);
    expect(v.heartRate).toBeGreaterThan(96); // exertion effect
    expect(v.systolicBp).toBeLessThan(148); // unprescribed-meds BP drop
    expect(v.rhythmStatus.en).toMatch(/ectopic/i);
    const safety = scoreMiScenario(endMiScenario(s)).decisions.find(
      (d) => d.id === 'safety',
    );
    expect(safety?.points).toBe(0);
  });

  it('repeat trap clicks do not double-count safety issues', () => {
    let s = createMiScenario();
    s = applyMiAction(s, 'exertionWalk');
    s = applyMiAction(s, 'exertionWalk');
    expect(s.safetyIssues).toBe(1);
  });

  it('delay warns at 10 min (no ECG) and 30 min (no reperfusion), rhythm worsens', () => {
    const s = advance(createMiScenario(), 1800);
    expect(s.warnedAt10Min).toBe(true);
    expect(s.warnedAt30Min).toBe(true);
    expect(s.feedback.some((f) => f.kind === 'bad')).toBe(true);
    expect(miVitals(s).rhythmStatus.en).toMatch(/ectopic/i);
    const score = scoreMiScenario(endMiScenario(s));
    expect(score.outcome).toBe('not-reperfused');
    expect(score.total).toBe(10); // safety points only
  });

  it('late reperfusion scores reduced points; scenario ends at 60 min', () => {
    let s = advance(createMiScenario(), 2400); // 40 min
    s = applyMiAction(s, 'reperfusionPathway');
    const reperfusion = scoreMiScenario(endMiScenario(s)).decisions.find(
      (d) => d.id === 'reperfusion',
    );
    expect(reperfusion?.points).toBe(8);
    expect(advance(createMiScenario(), 3600).phase).toBe('ended');
  });

  it('prompt walks the pathway in order', () => {
    let s = createMiScenario();
    s = applyMiAction(s, 'assessAbcdePain');
    expect(nextMiPrompt(s).en).toMatch(/12-lead ECG/i);
    s = applyMiAction(s, 'ecg12');
    expect(nextMiPrompt(s).en).toMatch(/Escalate/i);
    s = applyMiAction(s, 'escalate');
    expect(nextMiPrompt(s).en).toMatch(/monitoring/i);
    s = applyMiAction(s, 'cardiacMonitoring');
    expect(nextMiPrompt(s).en).toMatch(/troponin/i);
    s = applyMiAction(s, 'ivAccessBloods');
    expect(nextMiPrompt(s).en).toMatch(/Allergy/i);
    s = applyMiAction(s, 'medsCheck');
    expect(nextMiPrompt(s).en).toMatch(/reperfusion/i);
  });

  it('every action is bilingual EN-first with Arabic underneath', () => {
    expect(MI_ACTIONS).toHaveLength(12);
    for (const action of MI_ACTIONS) {
      expect(action.label.en.length).toBeGreaterThan(0);
      expect(action.label.ar.length).toBeGreaterThan(0);
      expect(action.hint.ar.length).toBeGreaterThan(0);
    }
  });

  it('honest labelling: study simulation, not a protocol or certification', () => {
    expect(MI_DISCLAIMER.en).toMatch(/study simulation/i);
    expect(MI_DISCLAIMER.en).toMatch(/not a clinical protocol/i);
    expect(MI_DISCLAIMER.en).toMatch(/not a certification/i);
    expect(MI_DISCLAIMER.ar.length).toBeGreaterThan(0);
  });

  it('related lessons are real catalog entries', () => {
    expect(MI_RELATED_LESSON_IDS.length).toBeGreaterThanOrEqual(3);
    for (const id of MI_RELATED_LESSON_IDS) {
      expect(lessonMeta(id)).toBeDefined();
    }
  });

  it('completed run persists under mi and surfaces in analytics', () => {
    const score = scoreMiScenario(endMiScenario(perfectRun()));
    const progress = applySimulationResult(
      {},
      {
        scenarioId: 'mi',
        score: score.total,
        maxScore: score.maxTotal,
        outcome: score.outcome,
        completedAtISO: '2026-12-08T00:00:00.000Z',
        durationSeconds: 600,
      },
    );
    expect(progress.mi?.attempts).toBe(1);
    expect(progress.mi?.bestScore).toBe(100);
    // Survives a persisted-payload round trip (sanitiser keeps 'mi').
    expect(sanitizeSimulationProgress(JSON.parse(JSON.stringify(progress))).mi?.attempts).toBe(1);
    const analytics = buildSimulationAnalytics(progress);
    expect(analytics.totalScenarios).toBe(5);
    const row = analytics.rows.find((r) => r.scenarioId === 'mi');
    expect(row?.attempted).toBe(true);
    expect(row?.bestPct).toBe(100);
    expect(row?.label.en).toMatch(/Chest Pain \/ MI/i);
    expect(simulationOutcomeLabel('reperfusion-pathway').en).toMatch(/Reperfusion/i);
    expect(simulationOutcomeLabel('not-reperfused').ar.length).toBeGreaterThan(0);
  });
});
