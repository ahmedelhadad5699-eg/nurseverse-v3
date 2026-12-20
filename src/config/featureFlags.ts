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
  /**
   * B2B sponsorship placements (goal 9, Phase 5 foundation). OFF: no
   * sponsor agreement exists, so no sponsored placement may render
   * (src/partners/). Sponsors would pay NurseVerse; learners never pay
   * and sponsors never control clinical content.
   */
  b2bSponsorship: false,
  /**
   * Professional insurance / legal support (goal 11, Phase 5
   * foundation). OFF: needs a licensed insurer/law firm verified per
   * jurisdiction (src/partners/). NurseVerse sells no insurance and
   * gives no legal advice.
   */
  insuranceLegal: false,
  /** Premium subscription checkout (goal 12) — needs real payment. */
  premiumCheckout: false,
  /**
   * Supplies checkout (goal 3, Phase 8 readiness). OFF: order drafts
   * can be prepared locally, but no payment, stock reservation or
   * shipping exists. Turning this on needs real inventory,
   * fulfilment, payment, legal/tax setup and Ahmed's approval.
   */
  suppliesCheckout: false,
  /**
   * Paid course checkout (goal 4, Phase 8 readiness). OFF for the
   * same reason: the curriculum stays free and no course can be
   * bought until a real payment path exists and Ahmed approves it.
   */
  courseCheckout: false,
  /** VR/AR simulation labs (goal 10) — no VR/AR exists yet. */
  vrSimulation: false,
  /**
   * Code Blue 2D simulation (goal 10 foundation, Phase 5). ON: a
   * fully playable timed adult-arrest scenario (src/simulation/ +
   * CodeBlueSimScreen) with live vitals, scoring and debrief links
   * to real lessons. Honestly labelled educational only — not VR,
   * not a certification, not clinically approved.
   */
  codeBlueSimulation: true,
  /**
   * Sepsis recognition 2D simulation (goal 10 foundation). ON: a
   * fully playable first-hour bundle scenario (src/simulation/
   * sepsisEngine.ts + SepsisSimScreen panel inside the existing
   * CodeBlueSim route — no navigation change) with simulated
   * vitals, scoring, debrief links to real lessons, and results
   * recorded into learner progress. Honestly labelled educational
   * only — not VR, not a certification, not clinically approved,
   * no drug doses modelled.
   */
  sepsisSimulation: true,
  /**
   * Anaphylaxis 2D simulation (goal 10 foundation, Phase 7). ON: a
   * fully playable adrenaline-first scenario (src/simulation/
   * anaphylaxisEngine.ts + AnaphylaxisSimScreen panel inside the
   * existing CodeBlueSim route — no navigation change) with
   * simulated vitals, protocol-sequenced scoring, debrief links to
   * real lessons, and results recorded into learner progress and
   * surfaced in learner analytics. Honestly labelled educational
   * only — not VR, not a certification, not clinically approved,
   * no drug doses modelled.
   */
  anaphylaxisSimulation: true,
  /**
   * Acute Stroke 2D simulation (Phase 14). ON: BE-FAST recognition,
   * last-known-well, glucose mimic check, NPO caution, urgent imaging
   * escalation; results in learner progress. Educational only.
   */
  strokeSimulation: true,
  /**
   * Acute Chest Pain / suspected MI 2D simulation (Phase 15). ON:
   * rest + ABCDE/pain history, 12-lead ECG within the 10-minute
   * teaching window, SBAR escalation, cardiac monitoring, IV/bloods,
   * allergy/bleeding medicine check, reperfusion-pathway activation;
   * results in learner progress and analytics. Educational only —
   * no drug doses modelled.
   */
  miSimulation: true,
  /**
   * Diabetic ketoacidosis (DKA) 2D simulation (Phase 16). ON:
   * ABCDE, capillary glucose AND ketones, VBG/bloods, SBAR
   * escalation, fluids as prescribed, potassium reviewed before
   * insulin, insulin infusion only as prescribed, trigger search,
   * hourly monitoring; results in learner progress and analytics.
   * Educational only — no doses modelled.
   */
  dkaSimulation: true,
  /**
   * Acute asthma exacerbation 2D simulation (Phase 17). ON:
   * ABCDE + sit upright, SpO2/respiratory assessment, peak flow
   * if able, prescribed bronchodilator via spacer/nebuliser as
   * prescribed, reassessment, SBAR escalation, prescribed
   * steroids, trigger/allergy review, inhaler technique +
   * action-plan education; results in learner progress and
   * analytics. Educational only — no doses modelled.
   */
  asthmaSimulation: true,
  /**
   * Hypoglycaemia 2D simulation (Phase 19). ON: ABCDE + stay with
   * the patient, capillary glucose, fast-acting carbohydrate per
   * local protocol only while awake/swallowing safely, recheck,
   * SBAR escalation, longer-acting carbohydrate once recovered,
   * cause review and safety education; results in learner
   * progress and analytics. Educational only — no doses modelled.
   */
  hypoglycemiaSimulation: true,
  /**
   * Opioid overdose 2D simulation (Phase 20). ON: ABCDE + call for
   * help, airway, bag-valve ventilation with oxygen, naloxone per
   * local protocol titrated to adequate breathing, reassessment,
   * SBAR escalation, continued observation for recurrence, cause
   * review/referral; results in learner progress and analytics.
   * Educational only — no doses modelled.
   */
  opioidSimulation: true,
  /**
   * Upper GI bleed 2D simulation (Phase 23). ON: ABCDE + call for
   * help, two large-bore cannulae and bloods incl.
   * group-and-crossmatch, early SBAR escalation to the endoscopy
   * pathway, fluids/blood only as prescribed with transfusion
   * checks, nil by mouth with airway watch, oxygen to the
   * prescribed target with monitoring, medicines review,
   * reassessment, endoscopy preparation; results in learner
   * progress and analytics. Educational only — no doses modelled.
   */
  giBleedSimulation: true,
  /**
   * Status epilepticus 2D simulation (Phase 24). ON: protect and
   * time the seizure, airway care with oxygen to the prescribed
   * target, capillary glucose, IV access, SBAR escalation,
   * prescribed emergency anti-seizure medicine exactly as
   * prescribed, reassessment, recovery position with post-ictal
   * monitoring, cause review; results in learner progress and
   * analytics. Educational only — no doses modelled.
   */
  statusEpilepticusSimulation: true,
  /**
   * Live workshops / practical training for hospitals (goal 13,
   * foundation). OFF: no verified hospital/training partner, venue,
   * instructor or date exists, so no workshop may render or be
   * booked (src/partners/). Opens only behind the partner gate.
   */
  liveWorkshops: false,
  /**
   * Local study-plan reminders (Phase 22). ON: the daily reminder the
   * learner sets in Settings fires as a real system notification
   * through the Web Notifications API — permission-gated, on-device
   * only, no push server (src/reminders/). It shows while NurseVerse
   * is open; the UI states that limit plainly.
   */
  studyReminders: true,
  /**
   * First-run onboarding checklist on Home (Phase 22). ON: four real
   * first steps (diagnostic, first lesson, study plan, reminders)
   * derived from actual progress, dismissible, self-hiding when done
   * (src/onboarding/).
   */
  onboardingChecklist: true,
} as const;

export type FeatureFlag = keyof typeof FEATURE_FLAGS;

export function isFeatureEnabled(flag: FeatureFlag): boolean {
  return FEATURE_FLAGS[flag];
}
