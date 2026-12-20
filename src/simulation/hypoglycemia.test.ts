/**
 * Hypoglycaemia simulation engine tests (Phase 19): ABCDE + stay,
 * capillary glucose, protocol fast-acting carbohydrate inside the
 * 10-minute teaching window, recheck, SBAR escalation,
 * longer-acting carbohydrate, cause review, safety education,
 * handover, unsafe trap actions, deterministic vitals, scoring,
 * persisted progress/analytics wiring and honest labelling. Same
 * actions at the same simulation times always produce the same
 * outcome. No doses are modelled anywhere in the content.
 */
import {
  applyHypoglycemiaAction,
  createHypoglycemiaScenario,
  endHypoglycemiaScenario,
  hypoglycemiaCoreComplete,
  hypoglycemiaVitals,
  nextHypoglycemiaPrompt,
  scoreHypoglycemiaScenario,
  tickHypoglycemia,
  type HypoglycemiaState,
} from './hypoglycemiaEngine';
import {
  HYPOGLYCEMIA_ACTIONS,
  HYPOGLYCEMIA_DISCLAIMER,
  HYPOGLYCEMIA_RELATED_LESSON_IDS,
} from './hypoglycemiaScenario';
import { lessonMeta } from '../data/catalog-index';
import { applySimulationResult, sanitizeSimulationProgress } from './progress';
import { buildSimulationAnalytics, simulationOutcomeLabel } from './analytics';

function advance(state: HypoglycemiaState, seconds: number): HypoglycemiaState {
  let s = state;
  let remaining = seconds;
  while (remaining > 0) {
    const step = Math.min(60, remaining);
    s = tickHypoglycemia(s, step);
    remaining -= step;
  }
  return s;
}

/** Textbook pathway: assess/stay -> glucose -> fast carb -> recheck -> escalate -> long carb -> cause -> education -> handover. */
function perfectRun(): HypoglycemiaState {
  let s = createHypoglycemiaScenario();
  s = advance(s, 60);
  s = applyHypoglycemiaAction(s, 'assessAbcdeStay');
  s = applyHypoglycemiaAction(s, 'glucoseCheck');
  s = applyHypoglycemiaAction(s, 'fastCarbProtocol');
  s = advance(s, 540); // t=600
  s = applyHypoglycemiaAction(s, 'recheckGlucose');
  s = applyHypoglycemiaAction(s, 'escalate');
  s = applyHypoglycemiaAction(s, 'longCarbMeal');
  s = advance(s, 600); // core + 10 min treatment -> stabilising phase
  s = applyHypoglycemiaAction(s, 'causeReview');
  s = applyHypoglycemiaAction(s, 'safetyEducation');
  s = applyHypoglycemiaAction(s, 'handover');
  return s;
}

describe('Hypoglycaemia engine — recognition & safe sequencing', () => {
  it('starts active, prompts ABCDE/stay, and hides glucose until measured', () => {
    const s = createHypoglycemiaScenario();
    expect(s.phase).toBe('active');
    expect(nextHypoglycemiaPrompt(s).en).toMatch(/ABCDE/i);
    expect(nextHypoglycemiaPrompt(s).en).toMatch(/stay/i);
    const v = hypoglycemiaVitals(s);
    expect(v.heartRate).toBe(108);
    expect(v.glucoseMmol).toBeNull();
    expect(v.glucoseMgDl).toBeNull();
    expect(v.picture.en).toMatch(/Sweaty, shaky/i);
  });

  it('perfect pathway reaches stabilising phase and scores 100/100', () => {
    const s = perfectRun();
    expect(hypoglycemiaCoreComplete(s)).toBe(true);
    expect(s.phase).toBe('stabilising');
    const score = scoreHypoglycemiaScenario(endHypoglycemiaScenario(s));
    expect(score.total).toBe(100);
    expect(score.maxTotal).toBe(100);
    expect(score.outcome).toBe('hypoglycemia-stabilising');
  });

  it('is deterministic: same actions at same times, same vitals and score', () => {
    const a = perfectRun();
    const b = perfectRun();
    expect(hypoglycemiaVitals(a)).toEqual(hypoglycemiaVitals(b));
    expect(scoreHypoglycemiaScenario(a)).toEqual(scoreHypoglycemiaScenario(b));
    expect(a.feedback).toEqual(b.feedback);
  });

  it('glucose reading appears once measured, in mmol/L with mg/dL conversion', () => {
    let s = createHypoglycemiaScenario();
    s = applyHypoglycemiaAction(s, 'glucoseCheck');
    const v = hypoglycemiaVitals(s);
    expect(v.glucoseMmol).toBe(2.8);
    expect(v.glucoseMgDl).toBe(50);
    expect(s.feedback[s.feedback.length - 1].text.en).toMatch(/2\.8 mmol\/L \(50 mg\/dL\)/);
  });

  it('recheck before treatment warns instead of counting a response', () => {
    let s = createHypoglycemiaScenario();
    s = applyHypoglycemiaAction(s, 'recheckGlucose');
    expect(s.recheckedAt).toBeNull();
    expect(s.recheckCount).toBe(0);
    expect(s.feedback[s.feedback.length - 1].kind).toBe('warn');
  });

  it('untreated patient deteriorates and the 10-minute warning fires', () => {
    let s = createHypoglycemiaScenario();
    s = advance(s, 1500);
    const v = hypoglycemiaVitals(s);
    expect(v.heartRate).toBeGreaterThan(108);
    expect(v.picture.en).toMatch(/Drowsy/i);
    expect(s.feedback.some((f) => /10 simulation-minutes/.test(f.text.en))).toBe(true);
    expect(scoreHypoglycemiaScenario(s).outcome).toBe('hypoglycemia-not-stabilised');
  });

  it('unsafe traps cost safety points and worsen the picture', () => {
    let s = createHypoglycemiaScenario();
    s = advance(s, 60);
    s = applyHypoglycemiaAction(s, 'giveInsulin');
    s = applyHypoglycemiaAction(s, 'leaveToSleep');
    s = applyHypoglycemiaAction(s, 'dischargeNoReview');
    expect(s.safetyIssues).toBe(3);
    const score = scoreHypoglycemiaScenario(s);
    const safety = score.decisions.find((d) => d.id === 'safety');
    expect(safety?.points).toBe(0);
    // Repeat trap does not double-count.
    s = applyHypoglycemiaAction(s, 'giveInsulin');
    expect(s.safetyIssues).toBe(3);
  });

  it('discharge trap blocks the stabilising gate even with the core done', () => {
    let s = createHypoglycemiaScenario();
    s = advance(s, 60);
    s = applyHypoglycemiaAction(s, 'assessAbcdeStay');
    s = applyHypoglycemiaAction(s, 'glucoseCheck');
    s = applyHypoglycemiaAction(s, 'fastCarbProtocol');
    s = applyHypoglycemiaAction(s, 'dischargeNoReview');
    s = advance(s, 540);
    s = applyHypoglycemiaAction(s, 'recheckGlucose');
    s = applyHypoglycemiaAction(s, 'escalate');
    s = applyHypoglycemiaAction(s, 'longCarbMeal');
    s = advance(s, 1200);
    expect(s.phase).toBe('active');
    expect(scoreHypoglycemiaScenario(s).outcome).toBe('hypoglycemia-not-stabilised');
  });

  it('scenario ends at the 60-minute window and actions after end are inert', () => {
    let s = createHypoglycemiaScenario();
    s = advance(s, 3600);
    expect(s.phase).toBe('ended');
    const after = applyHypoglycemiaAction(s, 'glucoseCheck');
    expect(after.glucoseCheckAt).toBeNull();
  });

  it('content is dose-free and honestly labelled, EN first with Arabic', () => {
    expect(HYPOGLYCEMIA_DISCLAIMER.en).toMatch(/not VR/);
    expect(HYPOGLYCEMIA_DISCLAIMER.en).toMatch(/not a certification/);
    expect(HYPOGLYCEMIA_DISCLAIMER.en).toMatch(/not clinically approved/);
    const allText = HYPOGLYCEMIA_ACTIONS.map((a) => `${a.label.en} ${a.hint.en}`).join(' ');
    expect(allText).not.toMatch(/\b\d+\s?(g|grams|mg|ml|units?)\b/i);
    for (const a of HYPOGLYCEMIA_ACTIONS) {
      expect(a.label.ar).toMatch(/[\u0600-\u06FF]/);
      expect(a.hint.ar).toMatch(/[\u0600-\u06FF]/);
    }
  });

  it('related lessons are real catalog entries', () => {
    for (const id of HYPOGLYCEMIA_RELATED_LESSON_IDS) {
      expect(lessonMeta(id)).toBeDefined();
    }
    expect(lessonMeta('NV-L06-016')?.title).toMatch(/Insulin/);
  });

  it('completed run persists into progress and analytics under hypoglycemia', () => {
    const progress = applySimulationResult(
      {},
      {
        scenarioId: 'hypoglycemia',
        score: 100,
        maxScore: 100,
        outcome: 'hypoglycemia-stabilising',
        completedAtISO: '2026-12-08T12:00:00.000Z',
        durationSeconds: 1200,
      },
    );
    expect(progress.hypoglycemia?.attempts).toBe(1);
    expect(sanitizeSimulationProgress(progress).hypoglycemia?.bestScore).toBe(100);
    const analytics = buildSimulationAnalytics(progress);
    expect(analytics.totalScenarios).toBe(11);
    const row = analytics.rows.find((r) => r.scenarioId === 'hypoglycemia');
    expect(row?.attempted).toBe(true);
    expect(row?.bestPct).toBe(100);
    expect(simulationOutcomeLabel('hypoglycemia-stabilising').en).toMatch(/stabilising/i);
  });
});
