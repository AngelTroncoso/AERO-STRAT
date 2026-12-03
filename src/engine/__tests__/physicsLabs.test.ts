import { describe, expect, it } from 'vitest';
import { computeBallisticSimulation, computeRcsSimulation } from '../physicsLabs';

describe('Interactive What-If physics labs', () => {
  it('reduces radar detection range dramatically when stealth features are enabled', () => {
    const stealth = computeRcsSimulation({
      azimuthDeg: 0,
      parallelEdges: true,
      sDuctHiddenFan: true,
      ramCoating: true,
    });
    const conventional = computeRcsSimulation({
      azimuthDeg: 0,
      parallelEdges: false,
      sDuctHiddenFan: false,
      ramCoating: false,
    });

    expect(stealth.rcsSqMeters).toBeLessThan(conventional.rcsSqMeters);
    expect(stealth.detectionRangeKm).toBeLessThan(conventional.detectionRangeKm);
    expect(stealth.polarSamples).toHaveLength(36);
  });

  it('increases effective armor thickness with higher slope angle and favors L/55A1 velocity', () => {
    const flatArmor = computeBallisticSimulation({
      gun: 'm256_l44',
      rangeMeters: 2000,
      slopeDeg: 0,
      baseArmorMm: 300,
      neraFactor: 1.5,
    });
    const slopedArmor = computeBallisticSimulation({
      gun: 'm256_l44',
      rangeMeters: 2000,
      slopeDeg: 60,
      baseArmorMm: 300,
      neraFactor: 1.5,
    });
    const l55Shot = computeBallisticSimulation({
      gun: 'rh120_l55a1',
      rangeMeters: 2000,
      slopeDeg: 60,
      baseArmorMm: 300,
      neraFactor: 1.5,
    });

    expect(slopedArmor.effectiveArmorMm).toBeCloseTo(flatArmor.effectiveArmorMm * 2, -1);
    expect(l55Shot.estimatedPenetrationMm).toBeGreaterThan(slopedArmor.estimatedPenetrationMm);
  });
});
