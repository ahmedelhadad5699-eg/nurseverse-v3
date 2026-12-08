/**
 * Acute asthma exacerbation simulation engine tests (Phase 17):
 * ABCDE + sit upright, SpO2/respiratory assessment, peak flow if
 * able, prescribed bronchodilator inside the 15-minute teaching
 * window, reassessment, SBAR escalation, prescribed steroids,
 * trigger/allergy review, inhaler technique + action plan,
 * handover, unsafe trap actions, deterministic vitals, scoring,
 * persisted progress/analytics wiring and honest labelling. Same
 * actions at the same simulation times always produce the same
 * outcome.
 */
import {
  applyAsthmaAction,
  asthmaCoreComplete,
  asthmaVitals,
  createAsthmaScenario,
  endAsthmaScenario,
  nextAsthmaPrompt,
  scoreAsthmaScenario,
  tickAsthma,
  type AsthmaState,
} from './asthmaEngine';
import {
  ASTHMA_ACTIONS,
  ASTHMA_DISCLAIMER,
  ASTHMA_RELATED_LESSON_IDS,
} from './asthmaScenario';
import { lessonMeta } from '../data/catalog-index';
import {
  applySimulationResult,
  sanitizeSimulationProgress,
} from './progress';
import { buildSimulationAnalytics, simulationOutcomeLabel } from './analytics';

function advance(state: AsthmaState, seconds: number): AsthmaState {
  let s = state;
  let remaining = seconds;
  while (remaining > 0) {
    const step = Math.min(60, remaining);
    s = tickAsthma(s, step);
    remaining -= step;
  }
  return s;
}

/** Textbook pathway: ABCDE/sit up -> SpO2 -> peak flow -> bronchodilator -> reassess -> escalate -> steroids -> trigger -> education -> handover. */
function perfectRun(): AsthmaState {
  let s = createAsthmaScenario();
  s = advance(s, 60);
  s = applyAsthmaAction(s, 'assessAbcdeSitUp');
  s = applyAsthmaAction(s, 'spo2RespAssess');
  s = applyAsthmaAction(s, 'peakFlow');
  s = applyAsthmaAction(s, 'bronchodilatorPrescribed');
  s = advance(s, 540); // t=600
  s = applyAsthmaAction(s, 'reassessResponse');
  s = applyAsthmaAction(s, 'escalate');
  s = applyAsthmaAction(s, 'steroidsPrescribed');
  s = applyAsthmaAction(s, 'triggerAllergyReview');
  s = advance(s, 1800); // core + 30 min treatment -> stabilising phase
  s = applyAsthmaAction(s, 'inhalerActionPlan');
  s = applyAsthmaAction(s, 'handover');
  return s;
}

describe('Asthma engine — recognition & safe sequencing', () => {
  it('starts active, prompts ABCDE/sit upright, and hides peak flow until measured', () => {
    const s = createAsthmaScenario();
    expect(s.phase).toBe('active');
    expect(nextAsthmaPrompt(s).en).toMatch(/ABCDE/i);
    expect(nextAsthmaPrompt(s).en).toMatch(/upright/i);
    const v = asthmaVitals(s);
    expect(v.heartRate).toBe(124);
    expect(v.respiratoryRate).toBe(32);
    expect(v.spo2).toBe(91);
    expect(v.peakFlowPctBest).toBeNull();
    expect(v.speech.en).toMatch(/Short phrases/i);
  });

  it('perfect pathway reaches stabilising phase and scores 100/100', () => {
    const s = perfectRun();
    expect(asthmaCoreComplete(s)).toBe(true);
    expect(s.phase).toBe('stabilising');
    expect(s.safetyIssues).toBe(0);
    const score = scoreAsthmaScenario(endAsthmaScenario(s));
    expect(score.maxTotal).toBe(100);
    expect(score.total).toBe(100);
    expect(score.outcome).toBe('asthma-stabilising');
    expect(score.decisions).toHaveLength(10);
  });

  it('is deterministic: identical runs give identical vitals and score', () => {
    const a = perfectRun();
    const b = perfectRun();
    expect(asthmaVitals(a)).toEqual(asthmaVitals(b));
    expect(scoreAsthmaScenario(a)).toEqual(scoreAsthmaScenario(b));
    expect(a.feedback).toEqual(b.feedback);
  });

  it('does not mutate the input state', () => {
    const s = createAsthmaScenario();
    const next = applyAsthmaAction(s, 'assessAbcdeSitUp');
    expect(s.assessedAt).toBeNull();
    expect(next.assessedAt).toBe(0);
    const ticked = tickAsthma(s, 60);
    expect(s.t).toBe(0);
    expect(ticked.t).toBe(60);
  });

  it('peak flow appears only after measuring, with no dose modelled', () => {
    let s = createAsthmaScenario();
    s = applyAsthmaAction(s, 'peakFlow');
    expect(asthmaVitals(s).peakFlowPctBest).toBe(45);
    s = applyAsthmaAction(s, 'bronchodilatorPrescribed');
    const feedback = s.feedback[s.feedback.length - 1].text.en;
    expect(feedback).toMatch(/as prescribed/i);
    expect(feedback).not.toMatch(/\d+\s*(mg|mcg|puffs|nebul)/i);
  });

  it('bronchodilator inside 15 min scores full; late treatment is warned and scores less', () => {
    const early = applyAsthmaAction(advance(createAsthmaScenario(), 840), 'bronchodilatorPrescribed');
    const earlyPts = scoreAsthmaScenario(endAsthmaScenario(early)).decisions.find(
      (d) => d.id === 'bronchodilator',
    );
    expect(earlyPts?.points).toBe(20);
    const lateState = applyAsthmaAction(advance(createAsthmaScenario(), 1200), 'bronchodilatorPrescribed');
    const latePts = scoreAsthmaScenario(endAsthmaScenario(lateState)).decisions.find(
      (d) => d.id === 'bronchodilator',
    );
    expect(latePts?.points).toBeLessThan(20);
    expect(lateState.feedback[lateState.feedback.length - 1].kind).toBe('warn');
    expect(lateState.warnedAt15Min).toBe(true);
  });

  it('reassessment before any bronchodilator does not count; after treatment it does', () => {
    let s = createAsthmaScenario();
    s = applyAsthmaAction(s, 'reassessResponse');
    expect(s.reassessedAt).toBeNull();
    expect(s.feedback[s.feedback.length - 1].kind).toBe('warn');
    s = applyAsthmaAction(s, 'bronchodilatorPrescribed');
    s = applyAsthmaAction(s, 'reassessResponse');
    expect(s.reassessedAt).not.toBeNull();
    expect(s.reassessmentCount).toBe(1);
  });

  it('steroids before bronchodilator warn that the bronchodilator is still missing', () => {
    const s = applyAsthmaAction(createAsthmaScenario(), 'steroidsPrescribed');
    expect(s.steroidsAt).toBe(0);
    expect(s.feedback[s.feedback.length - 1].kind).toBe('warn');
    expect(s.feedback[s.feedback.length - 1].text.en).toMatch(/bronchodilator is still missing/i);
  });

  it('untreated patient deteriorates to silent-chest picture; treated patient improves', () => {
    const untreated = advance(createAsthmaScenario(), 3600);
    const uv = asthmaVitals(untreated);
    expect(uv.spo2).toBeLessThan(91);
    expect(uv.speech.en).toMatch(/silent chest/i);
    const treated = perfectRun();
    const tv = asthmaVitals(treated);
    expect(tv.spo2).toBeGreaterThan(uv.spo2);
    expect(tv.respiratoryRate).toBeLessThan(32);
    expect(tv.speech.en).toMatch(/full sentences/i);
  });

  it('warns at 60 minutes when reassessment/escalation/steroids are missing', () => {
    let s = createAsthmaScenario();
    s = applyAsthmaAction(s, 'bronchodilatorPrescribed');
    s = advance(s, 3600);
    expect(s.warnedAt60Min).toBe(true);
    expect(s.feedback.some((f) => /60 simulation-minutes/.test(f.text.en))).toBe(true);
  });

  it('scenario ends at the 120-minute window with a debrief outcome', () => {
    const s = advance(createAsthmaScenario(), 7200);
    expect(s.phase).toBe('ended');
    expect(scoreAsthmaScenario(s).outcome).toBe('asthma-not-stabilised');
  });
});

describe('Asthma engine — unsafe traps', () => {
  it('lie flat + sedate is a safety issue and worsens vitals', () => {
    const before = asthmaVitals(createAsthmaScenario());
    const s = applyAsthmaAction(createAsthmaScenario(), 'lieFlatSedate');
    expect(s.safetyIssues).toBe(1);
    expect(s.feedback[s.feedback.length - 1].kind).toBe('bad');
    expect(asthmaVitals(s).spo2).toBeLessThan(before.spo2);
    const safety = scoreAsthmaScenario(endAsthmaScenario(s)).decisions.find(
      (d) => d.id === 'safety',
    );
    expect(safety?.points).toBe(6);
  });

  it('delaying escalation despite poor response is a safety issue', () => {
    const s = applyAsthmaAction(createAsthmaScenario(), 'delayEscalation');
    expect(s.safetyIssues).toBe(1);
    expect(s.feedback[s.feedback.length - 1].text.en).toMatch(/silent/i);
  });

  it('discharge without an action plan blocks the stabilising phase', () => {
    let s = perfectRun();
    // Rebuild without the stabilising gate having fired, then discharge.
    s = createAsthmaScenario();
    s = advance(s, 60);
    for (const a of [
      'assessAbcdeSitUp',
      'spo2RespAssess',
      'peakFlow',
      'bronchodilatorPrescribed',
      'reassessResponse',
      'escalate',
      'steroidsPrescribed',
    ] as const) {
      s = applyAsthmaAction(s, a);
    }
    s = applyAsthmaAction(s, 'dischargeNoPlan');
    s = advance(s, 3600);
    expect(s.safetyIssues).toBe(1);
    expect(s.phase).not.toBe('stabilising');
    expect(scoreAsthmaScenario(endAsthmaScenario(s)).outcome).toBe(
      'asthma-not-stabilised',
    );
  });

  it('repeated trap actions do not double-count safety issues', () => {
    let s = createAsthmaScenario();
    s = applyAsthmaAction(s, 'lieFlatSedate');
    s = applyAsthmaAction(s, 'lieFlatSedate');
    expect(s.safetyIssues).toBe(1);
  });
});

describe('Asthma content & wiring', () => {
  it('has 13 bilingual actions and an honest disclaimer', () => {
    expect(ASTHMA_ACTIONS).toHaveLength(13);
    for (const a of ASTHMA_ACTIONS) {
      expect(a.label.en.length).toBeGreaterThan(0);
      expect(a.label.ar.length).toBeGreaterThan(0);
      expect(a.hint.en.length).toBeGreaterThan(0);
      expect(a.hint.ar.length).toBeGreaterThan(0);
    }
    expect(ASTHMA_DISCLAIMER.en).toMatch(/not VR/);
    expect(ASTHMA_DISCLAIMER.en).toMatch(/not a certification/);
    expect(ASTHMA_DISCLAIMER.en).toMatch(/not clinically approved/);
    expect(ASTHMA_DISCLAIMER.en).toMatch(/not a clinical protocol/);
  });

  it('related lesson ids all resolve to real catalog lessons', () => {
    for (const id of ASTHMA_RELATED_LESSON_IDS) {
      expect(lessonMeta(id)).toBeDefined();
    }
    expect(lessonMeta('NV-L08-013')?.title).toMatch(/Asthma/i);
  });

  it('progress sanitiser keeps asthma and analytics labels its outcomes', () => {
    const progress = applySimulationResult(
      {},
      {
        scenarioId: 'asthma',
        score: 90,
        maxScore: 100,
        outcome: 'asthma-stabilising',
        completedAtISO: '2026-12-08T00:00:00.000Z',
        durationSeconds: 2400,
      },
    );
    const sanitised = sanitizeSimulationProgress(
      JSON.parse(JSON.stringify(progress)),
    );
    expect(sanitised.asthma?.attempts).toBe(1);
    const analytics = buildSimulationAnalytics(sanitised);
    const row = analytics.rows.find((r) => r.scenarioId === 'asthma');
    expect(row?.attempted).toBe(true);
    expect(row?.label.en).toMatch(/Asthma/i);
    expect(simulationOutcomeLabel('asthma-stabilising').en).toMatch(/stabilising/i);
    expect(simulationOutcomeLabel('asthma-not-stabilised').en).toMatch(/not stabilised/i);
    expect(analytics.rows).toHaveLength(7);
  });
});
