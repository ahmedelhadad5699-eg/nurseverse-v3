/**
 * Diabetic ketoacidosis (DKA) simulation engine tests (Phase 16):
 * ABCDE, capillary glucose AND ketones inside the 15-minute
 * teaching window, VBG/bloods, SBAR escalation, fluids as
 * prescribed, potassium reviewed before insulin, insulin infusion
 * only as prescribed, trigger search, hourly monitoring, unsafe
 * trap actions, deterministic vitals, scoring, persisted
 * progress/analytics wiring and honest labelling. Same actions at
 * the same simulation times always produce the same outcome.
 */
import {
  applyDkaAction,
  createDkaScenario,
  dkaCoreComplete,
  dkaVitals,
  endDkaScenario,
  nextDkaPrompt,
  scoreDkaScenario,
  tickDka,
  type DkaState,
} from './dkaEngine';
import { DKA_ACTIONS, DKA_DISCLAIMER, DKA_RELATED_LESSON_IDS } from './dkaScenario';
import { lessonMeta } from '../data/catalog-index';
import {
  applySimulationResult,
  sanitizeSimulationProgress,
} from './progress';
import { buildSimulationAnalytics, simulationOutcomeLabel } from './analytics';

function advance(state: DkaState, seconds: number): DkaState {
  let s = state;
  let remaining = seconds;
  while (remaining > 0) {
    const step = Math.min(60, remaining);
    s = tickDka(s, step);
    remaining -= step;
  }
  return s;
}

/** Textbook pathway: ABCDE -> glucose/ketones -> VBG -> escalate -> fluids -> potassium -> insulin -> trigger -> hourly -> handover. */
function perfectRun(): DkaState {
  let s = createDkaScenario();
  s = advance(s, 60);
  s = applyDkaAction(s, 'assessAbcde');
  s = applyDkaAction(s, 'glucoseKetones');
  s = applyDkaAction(s, 'vbgIvBloods');
  s = applyDkaAction(s, 'escalate');
  s = advance(s, 540); // t=600
  s = applyDkaAction(s, 'fluidsPrescribed');
  s = applyDkaAction(s, 'potassiumCheck');
  s = applyDkaAction(s, 'insulinPrescribed');
  s = applyDkaAction(s, 'triggerSearch');
  s = advance(s, 1800); // core + 30 min treatment -> stabilising phase
  s = applyDkaAction(s, 'hourlyMonitoring');
  s = applyDkaAction(s, 'handover');
  return s;
}

describe('DKA engine — recognition & safe sequencing', () => {
  it('starts active, prompts ABCDE, and hides labs until checked', () => {
    const s = createDkaScenario();
    expect(s.phase).toBe('active');
    expect(nextDkaPrompt(s).en).toMatch(/ABCDE/i);
    const v = dkaVitals(s);
    expect(v.heartRate).toBe(118);
    expect(v.respiratoryRate).toBe(28);
    expect(v.glucoseMgDl).toBeNull();
    expect(v.ketonesMmolL).toBeNull();
    expect(v.ph).toBeNull();
    expect(v.consciousness.en).toMatch(/Kussmaul/i);
  });

  it('perfect pathway reaches stabilising phase and scores 100/100', () => {
    const s = perfectRun();
    expect(dkaCoreComplete(s)).toBe(true);
    expect(s.phase).toBe('stabilising');
    expect(s.safetyIssues).toBe(0);
    const score = scoreDkaScenario(endDkaScenario(s));
    expect(score.maxTotal).toBe(100);
    expect(score.total).toBe(100);
    expect(score.outcome).toBe('dka-stabilising');
    expect(score.decisions).toHaveLength(10);
  });

  it('is deterministic: identical runs give identical vitals and score', () => {
    const a = perfectRun();
    const b = perfectRun();
    expect(dkaVitals(a)).toEqual(dkaVitals(b));
    expect(scoreDkaScenario(a)).toEqual(scoreDkaScenario(b));
    expect(a.feedback).toEqual(b.feedback);
  });

  it('does not mutate the input state', () => {
    const s = createDkaScenario();
    const next = applyDkaAction(s, 'assessAbcde');
    expect(s.assessedAt).toBeNull();
    expect(next.assessedAt).toBe(0);
    const ticked = tickDka(s, 60);
    expect(s.t).toBe(0);
    expect(ticked.t).toBe(60);
  });

  it('glucose/ketones and pH appear only after their checks, with no dose modelled', () => {
    let s = createDkaScenario();
    s = applyDkaAction(s, 'glucoseKetones');
    expect(dkaVitals(s).glucoseMgDl).toBe(520);
    expect(dkaVitals(s).ketonesMmolL).toBe(4.8);
    expect(dkaVitals(s).ph).toBeNull();
    s = applyDkaAction(s, 'vbgIvBloods');
    expect(dkaVitals(s).ph).toBe(7.18);
    const feedback = s.feedback[s.feedback.length - 1].text.en;
    expect(feedback).toMatch(/triad/i);
    expect(feedback).not.toMatch(/\d+\s*(units|ml\/kg|mmol\/kg)/i);
  });

  it('recognition inside 15 min scores full; late check is warned and scores less', () => {
    const early = applyDkaAction(advance(createDkaScenario(), 840), 'glucoseKetones');
    const earlyPts = scoreDkaScenario(endDkaScenario(early)).decisions.find(
      (d) => d.id === 'glucose-ketones',
    )?.points;
    expect(earlyPts).toBe(15);
    const late = applyDkaAction(advance(createDkaScenario(), 1200), 'glucoseKetones');
    expect(late.feedback[late.feedback.length - 1].kind).toBe('warn');
    const latePts = scoreDkaScenario(endDkaScenario(late)).decisions.find(
      (d) => d.id === 'glucose-ketones',
    )?.points;
    expect(latePts).toBe(8);
  });

  it('potassium after insulin scores reduced; before insulin scores full', () => {
    let wrongOrder = createDkaScenario();
    wrongOrder = applyDkaAction(wrongOrder, 'insulinPrescribed');
    wrongOrder = applyDkaAction(wrongOrder, 'potassiumCheck');
    const wrongPts = scoreDkaScenario(endDkaScenario(wrongOrder)).decisions.find(
      (d) => d.id === 'potassium',
    )?.points;
    expect(wrongPts).toBe(4);
    let rightOrder = createDkaScenario();
    rightOrder = applyDkaAction(rightOrder, 'vbgIvBloods');
    rightOrder = applyDkaAction(rightOrder, 'potassiumCheck');
    rightOrder = applyDkaAction(rightOrder, 'insulinPrescribed');
    const rightPts = scoreDkaScenario(endDkaScenario(rightOrder)).decisions.find(
      (d) => d.id === 'potassium',
    )?.points;
    expect(rightPts).toBe(10);
  });

  it('unsafe trap actions are penalised and worsen the simulated picture', () => {
    let s = createDkaScenario();
    s = advance(s, 60);
    s = applyDkaAction(s, 'insulinBeforePotassium');
    s = applyDkaAction(s, 'sendHomeOral');
    s = applyDkaAction(s, 'stopInsulinEarly');
    expect(s.safetyIssues).toBe(3);
    expect(s.feedback.filter((f) => f.kind === 'bad')).toHaveLength(3);
    s = applyDkaAction(s, 'glucoseKetones');
    s = advance(s, 1800);
    const v = dkaVitals(s);
    expect(v.heartRate).toBeGreaterThan(118);
    expect(v.consciousness.en).toMatch(/voice only/i);
    const safety = scoreDkaScenario(endDkaScenario(s)).decisions.find(
      (d) => d.id === 'safety',
    );
    expect(safety?.points).toBe(0);
  });

  it('repeat trap clicks do not double-count safety issues', () => {
    let s = createDkaScenario();
    s = applyDkaAction(s, 'sendHomeOral');
    s = applyDkaAction(s, 'sendHomeOral');
    expect(s.safetyIssues).toBe(1);
  });

  it('stopping insulin early blocks the stabilising phase', () => {
    let s = perfectRun();
    // perfectRun already stabilised; rebuild and stop insulin before gate.
    s = createDkaScenario();
    s = applyDkaAction(s, 'assessAbcde');
    s = applyDkaAction(s, 'glucoseKetones');
    s = applyDkaAction(s, 'escalate');
    s = applyDkaAction(s, 'fluidsPrescribed');
    s = applyDkaAction(s, 'potassiumCheck');
    s = applyDkaAction(s, 'insulinPrescribed');
    s = applyDkaAction(s, 'stopInsulinEarly');
    s = advance(s, 3600);
    expect(s.phase).toBe('active');
    expect(scoreDkaScenario(endDkaScenario(s)).outcome).toBe('dka-not-stabilised');
  });

  it('delay warns at 15 min (no labs) and 60 min (no pathway), patient worsens', () => {
    const s = advance(createDkaScenario(), 3600);
    expect(s.warnedAt15Min).toBe(true);
    expect(s.warnedAt60Min).toBe(true);
    expect(s.feedback.some((f) => f.kind === 'bad')).toBe(true);
    expect(dkaVitals(s).heartRate).toBeGreaterThan(118);
    const score = scoreDkaScenario(endDkaScenario(s));
    expect(score.outcome).toBe('dka-not-stabilised');
    expect(score.total).toBe(10); // safety points only
  });

  it('scenario ends at 120 simulation-minutes', () => {
    expect(advance(createDkaScenario(), 7200).phase).toBe('ended');
  });

  it('prompt walks the pathway in order', () => {
    let s = createDkaScenario();
    s = applyDkaAction(s, 'assessAbcde');
    expect(nextDkaPrompt(s).en).toMatch(/glucose AND ketones/i);
    s = applyDkaAction(s, 'glucoseKetones');
    expect(nextDkaPrompt(s).en).toMatch(/blood gas/i);
    s = applyDkaAction(s, 'vbgIvBloods');
    expect(nextDkaPrompt(s).en).toMatch(/Escalate/i);
    s = applyDkaAction(s, 'escalate');
    expect(nextDkaPrompt(s).en).toMatch(/fluids/i);
    s = applyDkaAction(s, 'fluidsPrescribed');
    expect(nextDkaPrompt(s).en).toMatch(/potassium/i);
    s = applyDkaAction(s, 'potassiumCheck');
    expect(nextDkaPrompt(s).en).toMatch(/Insulin/i);
    s = applyDkaAction(s, 'insulinPrescribed');
    expect(nextDkaPrompt(s).en).toMatch(/trigger/i);
  });

  it('every action is bilingual EN-first with Arabic underneath', () => {
    expect(DKA_ACTIONS).toHaveLength(13);
    for (const action of DKA_ACTIONS) {
      expect(action.label.en.length).toBeGreaterThan(0);
      expect(action.label.ar.length).toBeGreaterThan(0);
      expect(action.hint.ar.length).toBeGreaterThan(0);
    }
  });

  it('honest labelling: study simulation, not a protocol or certification', () => {
    expect(DKA_DISCLAIMER.en).toMatch(/study simulation/i);
    expect(DKA_DISCLAIMER.en).toMatch(/not a clinical protocol/i);
    expect(DKA_DISCLAIMER.en).toMatch(/not a certification/i);
    expect(DKA_DISCLAIMER.ar.length).toBeGreaterThan(0);
  });

  it('related lessons are real catalog entries', () => {
    expect(DKA_RELATED_LESSON_IDS.length).toBeGreaterThanOrEqual(3);
    for (const id of DKA_RELATED_LESSON_IDS) {
      expect(lessonMeta(id)).toBeDefined();
    }
  });

  it('completed run persists under dka and surfaces in analytics', () => {
    const score = scoreDkaScenario(endDkaScenario(perfectRun()));
    const progress = applySimulationResult(
      {},
      {
        scenarioId: 'dka',
        score: score.total,
        maxScore: score.maxTotal,
        outcome: score.outcome,
        completedAtISO: '2026-12-08T00:00:00.000Z',
        durationSeconds: 2400,
      },
    );
    expect(progress.dka?.attempts).toBe(1);
    expect(progress.dka?.bestScore).toBe(100);
    expect(sanitizeSimulationProgress(JSON.parse(JSON.stringify(progress))).dka?.attempts).toBe(1);
    const analytics = buildSimulationAnalytics(progress);
    expect(analytics.totalScenarios).toBe(7);
    const row = analytics.rows.find((r) => r.scenarioId === 'dka');
    expect(row?.attempted).toBe(true);
    expect(row?.bestPct).toBe(100);
    expect(row?.label.en).toMatch(/Ketoacidosis/i);
    expect(simulationOutcomeLabel('dka-stabilising').en).toMatch(/stabilising/i);
    expect(simulationOutcomeLabel('dka-not-stabilised').ar.length).toBeGreaterThan(0);
  });
});
