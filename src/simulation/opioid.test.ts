/**
 * Opioid overdose simulation engine tests (Phase 20): ABCDE + call
 * for help, airway, bag-valve ventilation with oxygen, naloxone per
 * protocol titrated to breathing, reassessment, SBAR escalation,
 * continued observation for recurrence, cause review/referral,
 * handover, unsafe traps, deterministic vitals, scoring, persisted
 * progress/analytics wiring and honest labelling. No doses modelled.
 */
import {
  applyOpioidAction,
  createOpioidScenario,
  endOpioidScenario,
  opioidCoreComplete,
  opioidVitals,
  nextOpioidPrompt,
  scoreOpioidScenario,
  tickOpioid,
  type OpioidState,
} from './opioidEngine';
import { OPIOID_ACTIONS, OPIOID_DISCLAIMER, OPIOID_RELATED_LESSON_IDS } from './opioidScenario';
import { lessonMeta } from '../data/catalog-index';
import { applySimulationResult, sanitizeSimulationProgress } from './progress';
import { buildSimulationAnalytics, simulationOutcomeLabel } from './analytics';

function advance(state: OpioidState, seconds: number): OpioidState {
  let s = state;
  let remaining = seconds;
  while (remaining > 0) {
    const step = Math.min(60, remaining);
    s = tickOpioid(s, step);
    remaining -= step;
  }
  return s;
}

function perfectRun(): OpioidState {
  let s = createOpioidScenario();
  s = advance(s, 60);
  s = applyOpioidAction(s, 'assessCallHelp');
  s = applyOpioidAction(s, 'airwayPositionSuction');
  s = applyOpioidAction(s, 'ventilateOxygen');
  s = applyOpioidAction(s, 'naloxoneProtocol');
  s = advance(s, 540);
  s = applyOpioidAction(s, 'reassessBreathing');
  s = applyOpioidAction(s, 'escalate');
  s = applyOpioidAction(s, 'observeMonitor');
  s = applyOpioidAction(s, 'causeReferral');
  s = applyOpioidAction(s, 'handover');
  return s;
}

describe('Opioid overdose engine — recognition & safe sequencing', () => {
  it('starts active, prompts ABCDE/call for help, slow breathing picture', () => {
    const s = createOpioidScenario();
    expect(s.phase).toBe('active');
    expect(nextOpioidPrompt(s).en).toMatch(/ABCDE/i);
    const v = opioidVitals(s);
    expect(v.respiratoryRate).toBe(6);
    expect(v.picture.en).toMatch(/pinpoint pupils/i);
  });

  it('perfect pathway reaches stabilising and scores 100/100', () => {
    const s = perfectRun();
    expect(opioidCoreComplete(s)).toBe(true);
    expect(s.phase).toBe('stabilising');
    const score = scoreOpioidScenario(endOpioidScenario(s));
    expect(score.total).toBe(100);
    expect(score.maxTotal).toBe(100);
    expect(score.outcome).toBe('opioid-stabilising');
  });

  it('is deterministic', () => {
    const a = perfectRun();
    const b = perfectRun();
    expect(opioidVitals(a)).toEqual(opioidVitals(b));
    expect(scoreOpioidScenario(a)).toEqual(scoreOpioidScenario(b));
    expect(a.feedback).toEqual(b.feedback);
  });

  it('naloxone without ventilation warns oxygenation comes first', () => {
    let s = createOpioidScenario();
    s = applyOpioidAction(s, 'naloxoneProtocol');
    expect(s.feedback[s.feedback.length - 1].kind).toBe('warn');
    expect(s.feedback[s.feedback.length - 1].text.en).toMatch(/ventilate/i);
  });

  it('untreated patient deteriorates and the 5-minute warning fires', () => {
    let s = createOpioidScenario();
    s = advance(s, 1500);
    const v = opioidVitals(s);
    expect(v.respiratoryRate).toBeLessThan(6);
    expect(v.spo2).toBeLessThan(88);
    expect(s.feedback.some((f) => /Five simulation-minutes/.test(f.text.en))).toBe(true);
    expect(scoreOpioidScenario(s).outcome).toBe('opioid-not-stabilised');
  });

  it('unsafe traps cost safety points once each and worsen the picture', () => {
    let s = createOpioidScenario();
    s = advance(s, 60);
    s = applyOpioidAction(s, 'giveSedative');
    s = applyOpioidAction(s, 'leaveToSleep');
    s = applyOpioidAction(s, 'dischargeImmediately');
    expect(s.safetyIssues).toBe(3);
    expect(scoreOpioidScenario(s).decisions.find((d) => d.id === 'safety')?.points).toBe(0);
    s = applyOpioidAction(s, 'giveSedative');
    expect(s.safetyIssues).toBe(3);
  });

  it('discharge trap blocks the stabilising gate even with the core done', () => {
    let s = createOpioidScenario();
    s = advance(s, 60);
    s = applyOpioidAction(s, 'assessCallHelp');
    s = applyOpioidAction(s, 'airwayPositionSuction');
    s = applyOpioidAction(s, 'ventilateOxygen');
    s = applyOpioidAction(s, 'naloxoneProtocol');
    s = applyOpioidAction(s, 'dischargeImmediately');
    s = advance(s, 540);
    s = applyOpioidAction(s, 'reassessBreathing');
    s = applyOpioidAction(s, 'observeMonitor');
    expect(s.phase).toBe('active');
    expect(scoreOpioidScenario(s).outcome).toBe('opioid-not-stabilised');
  });

  it('ends at 60 minutes; actions after end are inert', () => {
    let s = createOpioidScenario();
    s = advance(s, 3600);
    expect(s.phase).toBe('ended');
    expect(applyOpioidAction(s, 'ventilateOxygen').ventilatedAt).toBeNull();
  });

  it('content is dose-free and honestly labelled, EN first with Arabic', () => {
    expect(OPIOID_DISCLAIMER.en).toMatch(/not VR/);
    expect(OPIOID_DISCLAIMER.en).toMatch(/not a certification/);
    expect(OPIOID_DISCLAIMER.en).toMatch(/not clinically approved/);
    const allText = OPIOID_ACTIONS.map((a) => `${a.label.en} ${a.hint.en}`).join(' ');
    expect(allText).not.toMatch(/\b\d+\s?(g|grams|mg|mcg|ml|units?)\b/i);
    for (const a of OPIOID_ACTIONS) {
      expect(a.label.ar).toMatch(/[\u0600-\u06FF]/);
      expect(a.hint.ar).toMatch(/[\u0600-\u06FF]/);
    }
  });

  it('related lessons are real catalog entries', () => {
    for (const id of OPIOID_RELATED_LESSON_IDS) {
      expect(lessonMeta(id)).toBeDefined();
    }
    expect(lessonMeta('NV-L14-025')?.title).toMatch(/Opioid Overdose/);
  });

  it('completed run persists into progress and analytics under opioid (9 scenarios)', () => {
    const progress = applySimulationResult(
      {},
      {
        scenarioId: 'opioid',
        score: 100,
        maxScore: 100,
        outcome: 'opioid-stabilising',
        completedAtISO: '2026-12-08T12:00:00.000Z',
        durationSeconds: 1200,
      },
    );
    expect(progress.opioid?.attempts).toBe(1);
    expect(sanitizeSimulationProgress(progress).opioid?.bestScore).toBe(100);
    const analytics = buildSimulationAnalytics(progress);
    expect(analytics.totalScenarios).toBe(11);
    expect(analytics.rows).toHaveLength(11);
    const row = analytics.rows.find((r) => r.scenarioId === 'opioid');
    expect(row?.attempted).toBe(true);
    expect(row?.bestPct).toBe(100);
    expect(simulationOutcomeLabel('opioid-stabilising').en).toMatch(/stabilising/i);
  });
});
