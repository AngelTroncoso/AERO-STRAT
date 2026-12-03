export interface RcsSimulationInput {
  azimuthDeg: number;
  parallelEdges: boolean;
  sDuctHiddenFan: boolean;
  ramCoating: boolean;
}

export interface RcsSimulationResult {
  rcsSqMeters: number;
  rcsDbsm: number;
  detectionRangeKm: number;
  baselineRangeKm: number;
  reductionPct: number;
  polarSamples: Array<{ deg: number; stealthNorm: number; conventionalNorm: number }>;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function computeInstantRcs(deg: number, input: RcsSimulationInput): number {
  const rad = (deg * Math.PI) / 180;
  const frontAspect = Math.pow(Math.max(0, Math.cos(rad)), 4);
  const sideBeam = Math.pow(Math.abs(Math.sin(rad)), 8);
  const rearAspect = Math.pow(Math.max(0, -Math.cos(rad)), 4);

  // Baseline conventional 4th-gen RCS (~3.5 m² frontal, ~18 m² beam)
  let rcs = 1.2 + 3.5 * frontAspect + 16 * sideBeam + 4.5 * rearAspect;

  if (input.sDuctHiddenFan) {
    // Eliminates massive front turbine compressor cavity return
    rcs -= 2.8 * frontAspect;
  }

  if (input.parallelEdges) {
    // Channels specular reflections into narrow ±42° spikes instead of broad lobes
    const edgeSpike = Math.exp(-Math.pow((Math.abs(((deg % 180) + 180) % 180 - 42)) / 5, 2));
    rcs = rcs * 0.08 + edgeSpike * 0.45 + 0.015;
  }

  if (input.ramCoating) {
    // RAM absorbs induced surface currents (~ -10 dB to -13 dB)
    rcs *= 0.07;
  }

  return Math.max(0.0002, rcs);
}

/**
 * Educational Radar Cross-Section & Detection Range simulation based on the radar range equation:
 * R_detect proportional to sigma^(1/4).
 */
export function computeRcsSimulation(input: RcsSimulationInput): RcsSimulationResult {
  const baselineRefRcs = 5.0; // m² conventional reference
  const baselineRangeKm = 210; // baseline radar detection range on 5 m² target

  const rcsSqMeters = computeInstantRcs(input.azimuthDeg, input);
  const rcsDbsm = 10 * Math.log10(rcsSqMeters);

  // R proportional to (RCS)^(1/4)
  const detectionRangeKm = clamp(
    baselineRangeKm * Math.pow(rcsSqMeters / baselineRefRcs, 0.25),
    12,
    290
  );

  const conventionalAtAngle = computeInstantRcs(input.azimuthDeg, {
    azimuthDeg: input.azimuthDeg,
    parallelEdges: false,
    sDuctHiddenFan: false,
    ramCoating: false,
  });
  const conventionalRange = baselineRangeKm * Math.pow(conventionalAtAngle / baselineRefRcs, 0.25);
  const reductionPct = clamp(((conventionalRange - detectionRangeKm) / conventionalRange) * 100, 0, 95);

  const polarSamples: Array<{ deg: number; stealthNorm: number; conventionalNorm: number }> = [];
  for (let d = 0; d < 360; d += 10) {
    const s = computeInstantRcs(d, input);
    const c = computeInstantRcs(d, {
      azimuthDeg: d,
      parallelEdges: false,
      sDuctHiddenFan: false,
      ramCoating: false,
    });
    // Map log scale (-40 dBsm to +15 dBsm) into 0.1..1 radius
    const toNorm = (val: number) => clamp((10 * Math.log10(val) + 40) / 55, 0.08, 1);
    polarSamples.push({
      deg: d,
      stealthNorm: toNorm(s),
      conventionalNorm: toNorm(c),
    });
  }

  return {
    rcsSqMeters,
    rcsDbsm,
    detectionRangeKm,
    baselineRangeKm: conventionalRange,
    reductionPct,
    polarSamples,
  };
}

export interface BallisticInput {
  gun: 'm256_l44' | 'rh120_l55a1';
  rangeMeters: number;
  slopeDeg: number;
  baseArmorMm: number;
  neraFactor: number; // 1.0 (RHA) .. 1.9 (NERA/Arrowhead composite)
}

export interface BallisticResult {
  muzzleVelocityMs: number;
  impactVelocityMs: number;
  kineticEnergyMj: number;
  effectiveArmorMm: number;
  estimatedPenetrationMm: number;
  penetrated: boolean;
  marginMm: number;
}

/**
 * Educational terminal ballistics calculator comparing L/44 vs L/55A1 against sloped composite armor.
 */
export function computeBallisticSimulation(input: BallisticInput): BallisticResult {
  const isL55 = input.gun === 'rh120_l55a1';
  const muzzleVelocityMs = isL55 ? 1750 : 1680;
  const penetratorMassKg = isL55 ? 4.85 : 4.65;

  // Aerodynamic drag loss (~55 m/s per 1000 m for APFSDS)
  const impactVelocityMs = Math.max(950, muzzleVelocityMs - (input.rangeMeters / 1000) * 56);
  const kineticEnergyMj = (0.5 * penetratorMassKg * impactVelocityMs * impactVelocityMs) / 1e6;

  // Line-of-sight thickness t_eff = t_0 / cos(theta), capped at reasonable obliquity
  const clampedAngle = clamp(input.slopeDeg, 0, 76);
  const cosTheta = Math.cos((clampedAngle * Math.PI) / 180);
  const effectiveArmorMm = (input.baseArmorMm / cosTheta) * input.neraFactor;

  // Simplified Lanz-Odermatt-inspired educational penetration scaling
  const estimatedPenetrationMm = (isL55 ? 810 : 755) * Math.pow(impactVelocityMs / muzzleVelocityMs, 1.35);
  const marginMm = estimatedPenetrationMm - effectiveArmorMm;

  return {
    muzzleVelocityMs,
    impactVelocityMs: Math.round(impactVelocityMs),
    kineticEnergyMj: Number(kineticEnergyMj.toFixed(2)),
    effectiveArmorMm: Math.round(effectiveArmorMm),
    estimatedPenetrationMm: Math.round(estimatedPenetrationMm),
    penetrated: marginMm > 0,
    marginMm: Math.round(marginMm),
  };
}
