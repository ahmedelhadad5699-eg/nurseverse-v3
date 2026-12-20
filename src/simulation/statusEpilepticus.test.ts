/**
 * Status epilepticus simulation engine tests (Phase 24): protect
 * and time, airway/oxygen, glucose check, IV access, SBAR
 * escalation, prescribed emergency anti-seizure medicine,
 * reassessment, recovery position, cause review, handover,
 * unsafe traps, deterministic vitals, scoring, persisted
 * progress/analytics wiring and honest labelling. No doses modelled.
 */
import {
  applyStatusEpilepticusAction,
  createStatusEpilepticusScenario,
  endStatusEpilepticusScenario,
  nextStatusEpilepticusPrompt,
  scoreStatusEpilepticusScenario,
  statusEpilepticusCoreComplete,
  statusEpilepticusVitals,
  tickStatusEpilepticus,
  type StatusEpilepticusState,
} from './statusEpilepticusEngine';
import {
  STATUS_EPILEPTICUS_ACTIONS,
  STATUS_EPILEPTICUS_DISCLAIMER,
  STATUS_EPILEPTICUS_RELATED_LESSON_IDS,
} from './statusEpilepticusScenario';
import { lessonMeta } from '../data/catalog-index';
import { applySimulationResult, sanitizeSimulationProgress } from './progress';
import { buildSimulationAnalytics, simulationOutcomeLabel } from './analytics';

function advance(state: StatusEpilepticusState, seconds: number): StatusEpilepticusState {
  let s = state;
  let remaining = seconds;
  while (remaining > 0) {
    const step = Math.min(60, remaining);
    s = tickStatusEpilepticus(s, step);
    remaining -= step;
  }
  return s;
}

function perfectRun(): StatusEpilepticusState {
  let s = createStatusEpilepticusScenario();
  s = advance(s, 30);
  s = applyStatusEpilepticusAction(s, 'protectTimeCallHelp');
  s = applyStatusEpilepticusAction(s, 'airwayOxygen');
  s = applyStatusEpilepticusAction(s, 'glucoseCheck');
  s = applyStatusEpilepticusAction(s, 'ivAccessBloods');
  s = applyStatusEpilepticusAction(s, 'escalate');
  s = advance(s, 270);
  s = applyStatusEpilepticusAction(s, 'firstLinePrescribed');
  s = advance(s, 300);
  s = applyStatusEpilepticusAction(s, 'reassessSeizure');
  s = applyStatusEpilepticusAction(s, 'recoveryPositionMonitor');
  s = applyStatusEpilepticusAction(s, 'causeReview');
  s = applyStatusEpilepticusAction(s, 'handover');
  return s;
}

describe('Status epilepticus engine — recognition & safe sequencing', () => {
  it('starts active, prompts protect/time/call, convulsing picture', () => {
    const s = createStatusEpilepticusScenario();
    expect(s.phase).toBe('active');
    expect(nextStatusEpilepticusPrompt(s).en).toMatch(/Protect/i);
    const v = statusEpilepticusVitals(s);
    expect(v.convulsing).toBe(true);
    expect(v.heartRate).toBe(118);
    expect(v.picture.en).toMatch(/tonic-clonic/i);
  });

  it('perfect pathway reaches stabilising and scores 100/100', () => {
    const s = perfectRun();
    expect(statusEpilepticusCoreComplete(s)).toBe(true);
    expect(s.phase).toBe('stabilising');
    expect(statusEpilepticusVitals(s).convulsing).toBe(false);
    const score = scoreStatusEpilepticusScenario(endStatusEpilepticusScenario(s));
    expect(score.total).toBe(100);
    expect(score.maxTotal).toBe(100);
    expect(score.outcome).toBe('status-epilepticus-stabilising');
  });

  it('is deterministic', () => {
    const a = perfectRun();
    const b = perfectRun();
    expect(statusEpilepticusVitals(a)).toEqual(statusEpilepticusVitals(b));
    expect(scoreStatusEpilepticusScenario(a)).toEqual(scoreStatusEpilepticusScenario(b));
    expect(a.feedback).toEqual(b.feedback);
  });

  it('prescribed medicine without escalation warns to escalate too', () => {
    let s = createStatusEpilepticusScenario();
    s = applyStatusEpilepticusAction(s, 'firstLinePrescribed');
    expect(s.feedback[s.feedback.length - 1].kind).toBe('warn');
    expect(s.feedback[s.feedback.length - 1].text.en).toMatch(/escalate/i);
  });

  it('untreated convulsions deteriorate and the five-minute warning fires', () => {
    let s = createStatusEpilepticusScenario();
    s = advance(s, 900);
    const v = statusEpilepticusVitals(s);
    expect(v.convulsing).toBe(true);
    expect(v.spo2).toBeLessThan(93);
    expect(s.feedback.some((f) => /Five simulation-minutes/.test(f.text.en))).toBe(true);
    expect(s.feedback.some((f) => /status epilepticus/i.test(f.text.en))).toBe(true);
    expect(scoreStatusEpilepticusScenario(s).outcome).toBe('status-epilepticus-not-stabilised');
  });

  it('unsafe traps cost safety points once each and worsen the picture', () => {
    let s = createStatusEpilepticusScenario();
    s = advance(s, 30);
    s = applyStatusEpilepticusAction(s, 'objectInMouth');
    s = applyStatusEpilepticusAction(s, 'restrainLimbs');
    s = applyStatusEpilepticusAction(s, 'oralIntakeDuringSeizure');
    expect(s.safetyIssues).toBe(3);
    expect(scoreStatusEpilepticusScenario(s).decisions.find((d) => d.id === 'safety')?.points).toBe(
      0,
    );
    s = applyStatusEpilepticusAction(s, 'restrainLimbs');
    expect(s.safetyIssues).toBe(3);
  });

  it('ends at 30 minutes; actions after end are inert', () => {
    let s = createStatusEpilepticusScenario();
    s = advance(s, 1800);
    expect(s.phase).toBe('ended');
    expect(applyStatusEpilepticusAction(s, 'airwayOxygen').airwayAt).toBeNull();
  });

  it('content is dose-free and honestly labelled, EN first with Arabic', () => {
    expect(STATUS_EPILEPTICUS_DISCLAIMER.en).toMatch(/not VR/);
    expect(STATUS_EPILEPTICUS_DISCLAIMER.en).toMatch(/not a certification/);
    expect(STATUS_EPILEPTICUS_DISCLAIMER.en).toMatch(/not clinically approved/);
    const allText = STATUS_EPILEPTICUS_ACTIONS.map((a) => `${a.label.en} ${a.hint.en}`).join(' ');
    expect(allText).not.toMatch(/\b\d+\s?(g|grams|mg|mcg|ml|units?)\b/i);
    expect(allText).not.toMatch(/lorazepam|diazepam|midazolam|levetiracetam|phenytoin/i);
    for (const a of STATUS_EPILEPTICUS_ACTIONS) {
      expect(a.label.ar).toMatch(/[\u0600-\u06FF]/);
      expect(a.hint.ar).toMatch(/[\u0600-\u06FF]/);
    }
  });

  it('related lessons are real catalog entries', () => {
    for (const id of STATUS_EPILEPTICUS_RELATED_LESSON_IDS) {
      expect(lessonMeta(id)).toBeDefined();
    }
    expect(lessonMeta('NV-L14-035')?.title).toMatch(/Status Epilepticus/);
  });

  it('completed run persists into progress and analytics under status-epilepticus (11 scenarios)', () => {
    const progress = applySimulationResult(
      {},
      {
        scenarioId: 'status-epilepticus',
        score: 100,
        maxScore: 100,
        outcome: 'status-epilepticus-stabilising',
        completedAtISO: '2026-12-09T12:00:00.000Z',
        durationSeconds: 600,
      },
    );
    expect(progress['status-epilepticus']?.attempts).toBe(1);
    expect(sanitizeSimulationProgress(progress)['status-epilepticus']?.bestScore).toBe(100);
    const analytics = buildSimulationAnalytics(progress);
    expect(analytics.totalScenarios).toBe(11);
    expect(analytics.rows).toHaveLength(11);
    const row = analytics.rows.find((r) => r.scenarioId === 'status-epilepticus');
    expect(row?.attempted).toBe(true);
    expect(row?.bestPct).toBe(100);
    expect(simulationOutcomeLabel('status-epilepticus-stabilising').en).toMatch(/stabilising/i);
  });
});
