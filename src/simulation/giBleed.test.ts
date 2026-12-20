/**
 * Upper GI bleed simulation engine tests (Phase 23): ABCDE + call
 * for help, large-bore access and bloods, early SBAR escalation,
 * fluids/blood only as prescribed, nil by mouth, oxygen/monitoring,
 * medicines review, reassessment, endoscopy preparation, handover,
 * unsafe traps, deterministic vitals, scoring, persisted
 * progress/analytics wiring and honest labelling. No doses modelled.
 */
import {
  applyGiBleedAction,
  createGiBleedScenario,
  endGiBleedScenario,
  giBleedCoreComplete,
  giBleedVitals,
  nextGiBleedPrompt,
  scoreGiBleedScenario,
  tickGiBleed,
  type GiBleedState,
} from './giBleedEngine';
import {
  GI_BLEED_ACTIONS,
  GI_BLEED_DISCLAIMER,
  GI_BLEED_RELATED_LESSON_IDS,
} from './giBleedScenario';
import { lessonMeta } from '../data/catalog-index';
import { applySimulationResult, sanitizeSimulationProgress } from './progress';
import { buildSimulationAnalytics, simulationOutcomeLabel } from './analytics';

function advance(state: GiBleedState, seconds: number): GiBleedState {
  let s = state;
  let remaining = seconds;
  while (remaining > 0) {
    const step = Math.min(60, remaining);
    s = tickGiBleed(s, step);
    remaining -= step;
  }
  return s;
}

function perfectRun(): GiBleedState {
  let s = createGiBleedScenario();
  s = advance(s, 60);
  s = applyGiBleedAction(s, 'assessCallHelp');
  s = applyGiBleedAction(s, 'largeBoreAccessBloods');
  s = applyGiBleedAction(s, 'escalate');
  s = applyGiBleedAction(s, 'fluidsBloodPrescribed');
  s = applyGiBleedAction(s, 'npoAirwayWatch');
  s = applyGiBleedAction(s, 'oxygenMonitor');
  s = applyGiBleedAction(s, 'medsReviewPrescribed');
  s = advance(s, 540);
  s = applyGiBleedAction(s, 'reassessBleeding');
  s = applyGiBleedAction(s, 'prepareEndoscopy');
  s = applyGiBleedAction(s, 'handover');
  return s;
}

describe('Upper GI bleed engine — recognition & safe sequencing', () => {
  it('starts active, prompts ABCDE/call for help, shocked bleeding picture', () => {
    const s = createGiBleedScenario();
    expect(s.phase).toBe('active');
    expect(nextGiBleedPrompt(s).en).toMatch(/ABCDE/i);
    const v = giBleedVitals(s);
    expect(v.heartRate).toBe(112);
    expect(v.systolicBp).toBe(98);
    expect(v.picture.en).toMatch(/haematemesis/i);
  });

  it('perfect pathway reaches stabilising and scores 100/100', () => {
    const s = perfectRun();
    expect(giBleedCoreComplete(s)).toBe(true);
    expect(s.phase).toBe('stabilising');
    const score = scoreGiBleedScenario(endGiBleedScenario(s));
    expect(score.total).toBe(100);
    expect(score.maxTotal).toBe(100);
    expect(score.outcome).toBe('gi-bleed-stabilising');
  });

  it('is deterministic', () => {
    const a = perfectRun();
    const b = perfectRun();
    expect(giBleedVitals(a)).toEqual(giBleedVitals(b));
    expect(scoreGiBleedScenario(a)).toEqual(scoreGiBleedScenario(b));
    expect(a.feedback).toEqual(b.feedback);
  });

  it('fluids/blood without access warns access comes first', () => {
    let s = createGiBleedScenario();
    s = applyGiBleedAction(s, 'fluidsBloodPrescribed');
    expect(s.feedback[s.feedback.length - 1].kind).toBe('warn');
    expect(s.feedback[s.feedback.length - 1].text.en).toMatch(/access/i);
  });

  it('untreated patient deteriorates and the 5-minute warning fires', () => {
    let s = createGiBleedScenario();
    s = advance(s, 1500);
    const v = giBleedVitals(s);
    expect(v.heartRate).toBeGreaterThan(112);
    expect(v.systolicBp).toBeLessThan(98);
    expect(s.feedback.some((f) => /Five simulation-minutes/.test(f.text.en))).toBe(true);
    expect(scoreGiBleedScenario(s).outcome).toBe('gi-bleed-not-stabilised');
  });

  it('unsafe traps cost safety points once each and worsen the picture', () => {
    let s = createGiBleedScenario();
    s = advance(s, 60);
    s = applyGiBleedAction(s, 'giveOralIntake');
    s = applyGiBleedAction(s, 'giveNsaid');
    s = applyGiBleedAction(s, 'dischargeHome');
    expect(s.safetyIssues).toBe(3);
    expect(scoreGiBleedScenario(s).decisions.find((d) => d.id === 'safety')?.points).toBe(0);
    s = applyGiBleedAction(s, 'giveNsaid');
    expect(s.safetyIssues).toBe(3);
  });

  it('discharge trap blocks the stabilising gate even with the core done', () => {
    let s = createGiBleedScenario();
    s = advance(s, 60);
    s = applyGiBleedAction(s, 'assessCallHelp');
    s = applyGiBleedAction(s, 'largeBoreAccessBloods');
    s = applyGiBleedAction(s, 'escalate');
    s = applyGiBleedAction(s, 'fluidsBloodPrescribed');
    s = applyGiBleedAction(s, 'npoAirwayWatch');
    s = applyGiBleedAction(s, 'dischargeHome');
    s = advance(s, 540);
    s = applyGiBleedAction(s, 'reassessBleeding');
    expect(s.phase).toBe('active');
    expect(scoreGiBleedScenario(s).outcome).toBe('gi-bleed-not-stabilised');
  });

  it('ends at 60 minutes; actions after end are inert', () => {
    let s = createGiBleedScenario();
    s = advance(s, 3600);
    expect(s.phase).toBe('ended');
    expect(applyGiBleedAction(s, 'largeBoreAccessBloods').accessAt).toBeNull();
  });

  it('content is dose-free and honestly labelled, EN first with Arabic', () => {
    expect(GI_BLEED_DISCLAIMER.en).toMatch(/not VR/);
    expect(GI_BLEED_DISCLAIMER.en).toMatch(/not a certification/);
    expect(GI_BLEED_DISCLAIMER.en).toMatch(/not clinically approved/);
    const allText = GI_BLEED_ACTIONS.map((a) => `${a.label.en} ${a.hint.en}`).join(' ');
    expect(allText).not.toMatch(/\b\d+\s?(g|grams|mg|mcg|ml|units?)\b/i);
    for (const a of GI_BLEED_ACTIONS) {
      expect(a.label.ar).toMatch(/[\u0600-\u06FF]/);
      expect(a.hint.ar).toMatch(/[\u0600-\u06FF]/);
    }
  });

  it('related lessons are real catalog entries', () => {
    for (const id of GI_BLEED_RELATED_LESSON_IDS) {
      expect(lessonMeta(id)).toBeDefined();
    }
    expect(lessonMeta('NV-L09-002')?.title).toMatch(/Upper Gastrointestinal Bleeding/);
  });

  it('completed run persists into progress and analytics under gi-bleed (11 scenarios)', () => {
    const progress = applySimulationResult(
      {},
      {
        scenarioId: 'gi-bleed',
        score: 100,
        maxScore: 100,
        outcome: 'gi-bleed-stabilising',
        completedAtISO: '2026-12-09T12:00:00.000Z',
        durationSeconds: 1200,
      },
    );
    expect(progress['gi-bleed']?.attempts).toBe(1);
    expect(sanitizeSimulationProgress(progress)['gi-bleed']?.bestScore).toBe(100);
    const analytics = buildSimulationAnalytics(progress);
    expect(analytics.totalScenarios).toBe(11);
    expect(analytics.rows).toHaveLength(11);
    const row = analytics.rows.find((r) => r.scenarioId === 'gi-bleed');
    expect(row?.attempted).toBe(true);
    expect(row?.bestPct).toBe(100);
    expect(simulationOutcomeLabel('gi-bleed-stabilising').en).toMatch(/stabilising/i);
  });
});
