import { createSkillRun, evaluateSkill, stepsOutOfOrder, toggleStep } from './skills';
import { SKILLS, skillById } from '../data/skills';

const skill = SKILLS[0];

describe('skills lab — checklist run', () => {
  it('ships real skills with critical steps and a source note', () => {
    expect(SKILLS.length).toBeGreaterThanOrEqual(4);
    for (const entry of SKILLS) {
      expect(entry.steps.length).toBeGreaterThan(4);
      expect(entry.steps.some((step) => step.critical)).toBe(true);
      expect(entry.draft).toBe(true);
      expect(entry.sourceNote.length).toBeGreaterThan(10);
    }
    expect(skillById('skill-oxygen')?.title).toMatch(/Oxygen/);
  });

  it('toggles a step on and off', () => {
    let run = createSkillRun(skill, 'practice');
    run = toggleStep(run, skill.steps[0].id);
    expect(run.checked).toHaveLength(1);
    run = toggleStep(run, skill.steps[0].id);
    expect(run.checked).toHaveLength(0);
  });

  it('passes a complete, ordered run', () => {
    let run = createSkillRun(skill, 'exam');
    for (const step of skill.steps) run = toggleStep(run, step.id);
    const result = evaluateSkill(skill, run);
    expect(result.pct).toBe(100);
    expect(result.passed).toBe(true);
    expect(result.outOfOrder).toEqual([]);
    expect(result.orderPct).toBe(100);
  });

  it('fails a run that skips a critical step even at a high percentage', () => {
    const critical = skill.steps.find((step) => step.critical)!;
    let run = createSkillRun(skill, 'exam');
    for (const step of skill.steps) if (step.id !== critical.id) run = toggleStep(run, step.id);
    const result = evaluateSkill(skill, run);
    expect(result.criticalMissed).toContain(critical.label);
    expect(result.passed).toBe(false);
  });

  it('reports steps done out of order', () => {
    const [first, second] = skill.steps;
    const checked = [second.id, first.id];
    expect(stepsOutOfOrder(skill, checked)).toEqual([first.id]);
    let run = createSkillRun(skill, 'exam');
    run = toggleStep(run, second.id);
    run = toggleStep(run, first.id);
    expect(evaluateSkill(skill, run).orderPct).toBeLessThan(100);
  });

  it('fails an empty run', () => {
    const result = evaluateSkill(skill, createSkillRun(skill, 'practice'));
    expect(result.pct).toBe(0);
    expect(result.passed).toBe(false);
    expect(result.criticalMissed.length).toBeGreaterThan(0);
  });
});
