/**
 * NurseVerse V3 — feature flags for staged rollout.
 *
 * The platform is built to evolve (owner directive, 2026-12-06): new
 * modules (store, competitions, CPD, jobs board, simulation) land
 * behind a flag, default OFF, and are switched on only when they are
 * real end-to-end — never as a dead button or fake surface.
 *
 * Rules:
 * - A flag defaults to `false` unless the feature is verified working.
 * - Turning a flag on requires the review gates in DEVELOPERS.md
 *   (identity, clinical, code, UX, security) and Ahmed's approval for
 *   anything learner-facing that changes identity or commerce.
 * - Flags are compile-time constants today (no remote config, no
 *   tracking). If remote config is added later, it must not collect
 *   personal data and must fail closed (flag off) on any error.
 */

export const FEATURE_FLAGS = {
  /** 30-question NCLEX readiness diagnostic (goal 7 front door). */
  nclexDiagnostic: true,
  /** Skill Galaxy competency map (goal 1). */
  skillGalaxy: true,
  /** Body-map explorer (goal 1). */
  bodyMapExplorer: true,
  /**
   * University-team competitions (goal 6). ON since Phase 3: create/join
   * a team by code, timed rounds from the real diagnostic bank, scoring
   * and a leaderboard of recorded on-device results all work end-to-end
   * locally (src/competitions/). Cross-device scores still need the
   * backend migration db/schema-v5.4-community-competitions.sql, and
   * the UI says so — no rival teams or scores are invented.
   */
  competitions: true,
  /**
   * CPD self-tracking log (goal 8 foundation, Phase 4). ON: hours are
   * computed on-device from real completed lessons/quiz attempts and
   * labelled self-tracked, NOT accredited (src/commerce/cpd.ts).
   */
  cpdSelfTracking: true,
  /** Accredited CPD/CME hours (goal 8) — needs licensed partner. */
  cpdCme: false,
  /** International jobs board (goal 14) — needs licensed partners. */
  jobsBoard: false,
  /** Premium subscription checkout (goal 12) — needs real payment. */
  premiumCheckout: false,
  /** VR/AR simulation labs (goal 10). */
  vrSimulation: false,
} as const;

export type FeatureFlag = keyof typeof FEATURE_FLAGS;

export function isFeatureEnabled(flag: FeatureFlag): boolean {
  return FEATURE_FLAGS[flag];
}
