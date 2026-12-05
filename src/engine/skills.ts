// Skills lab engine — V4 Phase 5.
//
// A checklist run is scored on two things a supervisor actually watches: did you
// do the critical steps, and did you do them in an order that keeps the patient
// safe. Practice mode shows the reason behind each step; exam mode hides those
// notes and scores the sequence.
//
// A missed critical step fails the run regardless of the percentage, because a
// checklist that scores 90% while skipping patient identification is worse than
// no checklist at all.

import type { Skill } from '../data/skills';
import { COMPETENCY_IDS, type CompetencyId } from './competency';

export type SkillMode = 'practice' | 'exam';

export interface SkillRun {
  skillId: string;
  mode: SkillMode;
  /** Step ids in the order the learner checked them. */
  checked: string[];
}

export interface SkillResult {
  total: number;
  checked: number;
  /** Weighted percentage: critical steps count double. */
  pct: number;
  passed: boolean;
  criticalMissed: string[];
  missed: string[];
  outOfOrder: string[];
  orderPct: number;
}

export function createSkillRun(skill: Skill, mode: SkillMode): SkillRun {
  return { skillId: skill.id, mode, checked: [] };
}

export function toggleStep(run: SkillRun, stepId: string): SkillRun {
  const checked = run.checked.includes(stepId)
    ? run.checked.filter((id) => id !== stepId)
    : [...run.checked, stepId];
  return { ...run, checked };
}

export function isChecked(run: SkillRun, stepId: string): boolean {
  return run.checked.includes(stepId);
}

/** Steps checked before an earlier step in the checklist. */
export function stepsOutOfOrder(skill: Skill, checked: string[]): string[] {
  const order = new Map(skill.steps.map((step, index) => [step.id, index]));
  const out: string[] = [];
  let highest = -1;
  for (const id of checked) {
    const index = order.get(id);
    if (index === undefined) continue;
    if (index < highest) out.push(id);
    highest = Math.max(highest, index);
  }
  return out;
}

export function evaluateSkill(skill: Skill, run: SkillRun): SkillResult {
  const totalWeight = skill.steps.reduce((sum, step) => sum + (step.critical ? 2 : 1), 0);
  const doneWeight = skill.steps
    .filter((step) => run.checked.includes(step.id))
    .reduce((sum, step) => sum + (step.critical ? 2 : 1), 0);
  const pct = totalWeight === 0 ? 0 : Math.round((doneWeight / totalWeight) * 100);

  const criticalMissed = skill.steps
    .filter((step) => step.critical && !run.checked.includes(step.id))
    .map((step) => step.label);
  const missed = skill.steps
    .filter((step) => !step.critical && !run.checked.includes(step.id))
    .map((step) => step.label);
  const outOfOrder = stepsOutOfOrder(skill, run.checked);

  const sequenceWeight = skill.steps.length;
  const orderPct =
    sequenceWeight === 0
      ? 0
      : Math.round(((sequenceWeight - outOfOrder.length) / sequenceWeight) * 100);

  return {
    total: skill.steps.length,
    checked: run.checked.length,
    pct,
    passed: criticalMissed.length === 0 && pct >= 80,
    criticalMissed,
    missed,
    outOfOrder,
    orderPct,
  };
}

export interface SkillEvidence {
  competencyIds: CompetencyId[];
  /** 0-100. A failed run is capped: a missed critical step is unsafe, not 90%. */
  score: number;
  note: string;
}

/** Turn a skill result into competency evidence. Failed runs can never look strong. */
export function skillEvidence(skill: Skill, result: SkillResult): SkillEvidence {
  const competencyIds = skill.competencyIds.filter((id): id is CompetencyId =>
    (COMPETENCY_IDS as string[]).includes(id),
  );
  const score = result.passed ? result.pct : Math.min(result.pct, 40);
  const note = result.passed
    ? `skill ${skill.id}: ${result.pct}%`
    : `skill ${skill.id}: failed — ${result.criticalMissed.length} critical step(s) missed`;
  return { competencyIds, score, note };
}
