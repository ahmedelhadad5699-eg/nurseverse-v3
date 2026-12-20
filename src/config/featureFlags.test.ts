import { FEATURE_FLAGS, isFeatureEnabled } from './featureFlags';

describe('feature flags', () => {
  it('enables only verified Phase 1/2 features by default', () => {
    expect(isFeatureEnabled('nclexDiagnostic')).toBe(true);
    expect(isFeatureEnabled('skillGalaxy')).toBe(true);
    expect(isFeatureEnabled('bodyMapExplorer')).toBe(true);
    // Phase 3: competitions are real end-to-end locally (team codes,
    // timed rounds, recorded-score leaderboard).
    expect(isFeatureEnabled('competitions')).toBe(true);
    // Phase 4: CPD self-tracking log is real on-device (not accredited).
    expect(isFeatureEnabled('cpdSelfTracking')).toBe(true);
  });

  it('keeps unbuilt/regulated modules off until they are real', () => {
    expect(isFeatureEnabled('cpdCme')).toBe(false);
    expect(isFeatureEnabled('jobsBoard')).toBe(false);
    // Phase 5: partner programs (goals 9/11) stay off until a licensed
    // partner is verified — no fake sponsors, jobs or products.
    expect(isFeatureEnabled('b2bSponsorship')).toBe(false);
    expect(isFeatureEnabled('insuranceLegal')).toBe(false);
    expect(isFeatureEnabled('premiumCheckout')).toBe(false);
    expect(isFeatureEnabled('suppliesCheckout')).toBe(false);
    expect(isFeatureEnabled('courseCheckout')).toBe(false);
    expect(isFeatureEnabled('vrSimulation')).toBe(false);
    // Goal 13: live workshops stay off until a verified hospital /
    // training partner with a real session exists.
    expect(isFeatureEnabled('liveWorkshops')).toBe(false);
  });

  it('enables the playable educational simulations (not VR)', () => {
    expect(isFeatureEnabled('codeBlueSimulation')).toBe(true);
    expect(isFeatureEnabled('sepsisSimulation')).toBe(true);
    expect(isFeatureEnabled('anaphylaxisSimulation')).toBe(true);
    expect(isFeatureEnabled('strokeSimulation')).toBe(true);
    expect(isFeatureEnabled('miSimulation')).toBe(true);
    expect(isFeatureEnabled('dkaSimulation')).toBe(true);
    expect(isFeatureEnabled('asthmaSimulation')).toBe(true);
    expect(isFeatureEnabled('hypoglycemiaSimulation')).toBe(true);
    expect(isFeatureEnabled('opioidSimulation')).toBe(true);
    expect(isFeatureEnabled('giBleedSimulation')).toBe(true);
    expect(isFeatureEnabled('statusEpilepticusSimulation')).toBe(true);
    expect(isFeatureEnabled('vrSimulation')).toBe(false);
  });

  it('every flag is a boolean (fail-closed shape)', () => {
    for (const value of Object.values(FEATURE_FLAGS)) {
      expect(typeof value).toBe('boolean');
    }
  });
});
