/**
 * NurseVerse V3 — tests for the Simulation Lab data and scoring
 * (src/data/simulations.ts). The correct answers must be the real
 * calculator results, not typed-in numbers.
 */
import {
  SIMULATIONS,
  SIMULATION_CATEGORIES,
  getSimulationById,
  scoreSimulation,
  simulationSetId,
  simulationsByCategory,
} from './simulations';
import { gcs, ivDripRate, ivDripRateMlPerHr, maintenanceFluids } from '../utils/calculators';

describe('SIMULATIONS — shape', () => {
  it('has exactly 3 simulations, one per required kind', () => {
    expect(SIMULATIONS).toHaveLength(3);
    expect(SIMULATIONS.map((s) => s.kind).sort()).toEqual(
      ['dka-order', 'gcs', 'iv-drip'],
    );
  });

  it('every simulation has a unique id, category, scenario and 3–4 steps', () => {
    const ids = new Set<string>();
    for (const sim of SIMULATIONS) {
      expect(sim.id.trim()).not.toBe('');
      expect(ids.has(sim.id)).toBe(false);
      ids.add(sim.id);
      expect(sim.category.trim()).not.toBe('');
      expect(sim.scenario.trim()).not.toBe('');
      expect(sim.steps.length).toBeGreaterThanOrEqual(3);
      expect(sim.steps.length).toBeLessThanOrEqual(4);
    }
  });

  it('every step has options, a valid correctIndex and EN+AR explanations', () => {
    for (const sim of SIMULATIONS) {
      for (const step of sim.steps) {
        expect(step.options.length).toBeGreaterThanOrEqual(2);
        expect(step.correctIndex).toBeGreaterThanOrEqual(0);
        expect(step.correctIndex).toBeLessThan(step.options.length);
        expect(step.explanation.trim()).not.toBe('');
        expect(step.explanationAr.trim()).not.toBe('');
      }
    }
  });

  it('lists the 5 reference categories', () => {
    expect(SIMULATION_CATEGORIES.map((c) => c.name)).toEqual([
      'Critical Care',
      'Respiratory',
      'Cardiovascular',
      'Pediatrics',
      'Neurology',
    ]);
  });
});

describe('IV drip simulation — answers are the calculator results', () => {
  const sim = getSimulationById('iv-drip');

  it('exists', () => {
    expect(sim).toBeDefined();
  });

  it('drip-rate step answer equals ivDripRate(1000, 480, 20)', () => {
    const step = sim?.steps[0];
    expect(ivDripRate(1000, 480, 20)).toBe(41.7);
    expect(step?.options[step.correctIndex]).toContain('41.7');
  });

  it('mL/hr step answer equals ivDripRateMlPerHr(1000, 8)', () => {
    const step = sim?.steps[1];
    expect(ivDripRateMlPerHr(1000, 8)).toBe(125);
    expect(step?.options[step.correctIndex]).toContain('125');
  });

  it('maintenance-fluids step answer equals maintenanceFluids(70)', () => {
    const step = sim?.steps[2];
    expect(maintenanceFluids(70)).toBe(2640);
    expect(step?.options[step.correctIndex]).toContain('2640');
  });
});

describe('GCS simulation — answers are the calculator results', () => {
  const sim = getSimulationById('gcs-assessment');

  it('Eye 3 + Verbal 4 + Motor 6 grades as 13, Mild (13–15)', () => {
    expect(gcs(3, 4, 6)).toEqual({ total: 13, severity: 'Mild (13–15)' });
    const last = sim?.steps[sim.steps.length - 1];
    expect(last?.options[last.correctIndex]).toContain('13 / 15');
  });

  it('component steps score Eye 3, Verbal 4, Motor 6', () => {
    expect(sim?.steps[0].correctIndex).toBe(2); // opens to speech = 3
    expect(sim?.steps[1].correctIndex).toBe(2); // confused conversation = 4
    expect(sim?.steps[2].correctIndex).toBe(2); // obeys commands = 6
  });
});

describe('DKA fluids simulation — order comes from the DKA plan', () => {
  const sim = getSimulationById('dka-fluids');

  it('fluids first, potassium before insulin, hourly glucose', () => {
    expect(sim?.steps[0].options[sim.steps[0].correctIndex]).toContain('IV fluids');
    expect(sim?.steps[1].options[sim.steps[1].correctIndex]).toContain('potassium');
    expect(sim?.steps[2].options[sim.steps[2].correctIndex]).toContain('Every hour');
  });
});

describe('scoreSimulation', () => {
  const sim = getSimulationById('iv-drip');
  if (!sim) throw new Error('iv-drip simulation missing');

  it('scores all-correct as 100%', () => {
    const answers = sim.steps.map((s) => s.correctIndex);
    expect(scoreSimulation(sim, answers)).toEqual({
      correct: sim.steps.length,
      total: sim.steps.length,
      pct: 100,
    });
  });

  it('scores all-wrong as 0%', () => {
    const answers = sim.steps.map((s) => (s.correctIndex + 1) % s.options.length);
    expect(scoreSimulation(sim, answers).pct).toBe(0);
  });

  it('scores a partial run proportionally', () => {
    const answers = sim.steps.map((s, i) => (i === 0 ? s.correctIndex : (s.correctIndex + 1) % s.options.length));
    const result = scoreSimulation(sim, answers);
    expect(result.correct).toBe(1);
    expect(result.pct).toBe(Math.round((1 / sim.steps.length) * 100));
  });
});

describe('simulation helpers', () => {
  it('simulationSetId prefixes the simulation id', () => {
    expect(simulationSetId('iv-drip')).toBe('sim-iv-drip');
  });

  it('simulationsByCategory returns only that category', () => {
    expect(simulationsByCategory('Critical Care')).toHaveLength(2);
    expect(simulationsByCategory('Neurology')).toHaveLength(1);
    expect(simulationsByCategory('Respiratory')).toHaveLength(0);
    expect(simulationsByCategory('No Such Category')).toHaveLength(0);
  });

  it('getSimulationById returns undefined for an unknown id', () => {
    expect(getSimulationById('no-such-sim')).toBeUndefined();
  });
});
