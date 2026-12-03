import { describe, expect, it } from 'vitest';
import {
  createInitialSimulationState,
  encodeLatentObservation,
  runManualActionStep,
  runMctsDecisionStep,
} from '../artumuMcts';
import type { SimulationConfig } from '../../types/artumu';

describe('ARTUμ MuZero/MCTS tactical simulation engine', () => {
  const baseConfig: SimulationConfig = {
    missionAggressionAlpha: 0.65,
    simulationsPerStep: 64,
    jammingIntensity: 0.35,
    seed: 20201215,
  };

  it('produces normalized 6D latent observation state vectors', () => {
    const state = createInitialSimulationState(baseConfig.seed);
    const latent = encodeLatentObservation(
      state.aircraftPos,
      state.entities,
      state.survivabilityScore,
      baseConfig
    );
    expect(latent).toHaveLength(6);
    for (const v of latent) {
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThanOrEqual(1);
    }
  });

  it('conserves total rollout visits and normalized prior probabilities across MCTS branches', () => {
    const state = createInitialSimulationState(baseConfig.seed);
    const { nextState, stepResult } = runMctsDecisionStep(state, baseConfig);

    const visitSum = stepResult.branches.reduce((acc, b) => acc + b.visits, 0);
    const priorSum = stepResult.branches.reduce((acc, b) => acc + b.priorP, 0);

    expect(visitSum).toBe(baseConfig.simulationsPerStep);
    expect(priorSum).toBeCloseTo(1, 5);
    expect(nextState.step).toBe(1);
    expect(nextState.trajectory).toHaveLength(2);
    expect(nextState.history).toHaveLength(1);
  });

  it('shifts policy toward defensive EMCON/ESM when aggression alpha is low under threat', () => {
    let aggressiveState = createInitialSimulationState(baseConfig.seed);
    let stealthState = createInitialSimulationState(baseConfig.seed);

    const aggressiveConfig: SimulationConfig = { ...baseConfig, missionAggressionAlpha: 0.95 };
    const stealthConfig: SimulationConfig = { ...baseConfig, missionAggressionAlpha: 0.1 };

    // Advance 3 steps into SAM threat envelopes
    for (let i = 0; i < 3; i++) {
      aggressiveState = runMctsDecisionStep(aggressiveState, aggressiveConfig).nextState;
      stealthState = runMctsDecisionStep(stealthState, stealthConfig).nextState;
    }

    const avgSignatureAggressive =
      aggressiveState.history.reduce((s, h) => s + h.radarSignature, 0) /
      aggressiveState.history.length;
    const avgSignatureStealth =
      stealthState.history.reduce((s, h) => s + h.radarSignature, 0) / stealthState.history.length;

    expect(avgSignatureAggressive).toBeGreaterThan(avgSignatureStealth);
  });

  it('supports manual human operator radar actions on the same simulation engine', () => {
    const initial = createInitialSimulationState(baseConfig.seed);
    const { nextState, stepResult } = runManualActionStep(initial, baseConfig, 'PASSIVE_ESM');
    expect(stepResult.chosenAction).toBe('PASSIVE_ESM');
    expect(stepResult.radarSignature).toBe(4);
    expect(nextState.step).toBe(1);
    expect(initial.step).toBe(0);
  });
});
