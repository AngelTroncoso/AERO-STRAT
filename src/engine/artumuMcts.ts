import type {
  MctsBranchStats,
  MctsStepResult,
  SimulationConfig,
  SimulationState,
  TacticalActionId,
  TacticalActionSpec,
  TacticalEntity,
} from '../types/artumu';

export const TACTICAL_ACTIONS: Record<TacticalActionId, TacticalActionSpec> = {
  SAR_WIDE: {
    id: 'SAR_WIDE',
    code: 'A1 // ASARS-SAR-W',
    name: 'Barrido SAR Amplio',
    description:
      'Emite pulso radar de apertura sintética de largo alcance sobre todo el sector. Maximiza detección de lanzadores, pero eleva la firma RF.',
    radarEmissionLevel: 0.92,
    detectionRadius: 42,
    detectionEfficiency: 0.88,
    survivalBonus: -0.36,
  },
  GMTI_FOCUSED: {
    id: 'GMTI_FOCUSED',
    code: 'A2 // GMTI-SECTOR',
    name: 'Rastreo GMTI Focalizado',
    description:
      'Haz estrecho sobre blancos móviles terrestres. Equilibra tasa de adquisición con baja probabilidad de intercepción (LPI).',
    radarEmissionLevel: 0.48,
    detectionRadius: 28,
    detectionEfficiency: 0.74,
    survivalBonus: -0.11,
  },
  PASSIVE_ESM: {
    id: 'PASSIVE_ESM',
    code: 'A3 // ESM-SIGINT',
    name: 'Escucha Pasiva ESM',
    description:
      'Receptores pasivos sin emisión activa. Detecta radares SAM o interferidores CetuMu activos sin delatar la posición del U-2S.',
    radarEmissionLevel: 0.04,
    detectionRadius: 34,
    detectionEfficiency: 0.52,
    survivalBonus: 0.14,
  },
  EVASIVE_EMCON: {
    id: 'EVASIVE_EMCON',
    code: 'A4 // EMCON-EVADE',
    name: 'Silencio EM + Evasión',
    description:
      'Control total de emisiones y cambio de vector táctico. Prioriza la supervivencia ante amenazas SAM inmediatas.',
    radarEmissionLevel: 0.0,
    detectionRadius: 12,
    detectionEfficiency: 0.12,
    survivalBonus: 0.38,
  },
};

const ACTION_ORDER: TacticalActionId[] = [
  'SAR_WIDE',
  'GMTI_FOCUSED',
  'PASSIVE_ESM',
  'EVASIVE_EMCON',
];

/** Deterministic Mulberry32 PRNG for reproducible educational simulations */
export function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function dist(a: { x: number; y: number }, b: { x: number; y: number }): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export function createInitialSimulationState(seed = 20201215): SimulationState {
  const entities: TacticalEntity[] = [
    {
      id: 'sam-alpha',
      kind: 'sam_launcher',
      label: 'TEL-SAM Alpha (Móvil)',
      x: 34,
      y: 36,
      threatRadius: 24,
      activeEmission: true,
      discovered: false,
      classificationConfidence: 0,
    },
    {
      id: 'sam-bravo',
      kind: 'sam_launcher',
      label: 'TEL-SAM Bravo (Camuflado)',
      x: 58,
      y: 62,
      threatRadius: 26,
      activeEmission: false,
      discovered: false,
      classificationConfidence: 0,
    },
    {
      id: 'sam-charlie',
      kind: 'sam_launcher',
      label: 'TEL-SAM Charlie (Sector Este)',
      x: 78,
      y: 34,
      threatRadius: 24,
      activeEmission: true,
      discovered: false,
      classificationConfidence: 0,
    },
    {
      id: 'jammer-cetumu',
      kind: 'jammer',
      label: 'Nodo Jamming Adversario (CetuMu)',
      x: 52,
      y: 28,
      threatRadius: 28,
      activeEmission: true,
      discovered: false,
      classificationConfidence: 0,
    },
    {
      id: 'decoy-1',
      kind: 'decoy',
      label: 'Señuelo Radar Térmico',
      x: 30,
      y: 68,
      threatRadius: 0,
      activeEmission: true,
      discovered: false,
      classificationConfidence: 0,
    },
  ];

  void seed;

  return {
    step: 0,
    maxSteps: 8,
    aircraftPos: { x: 12, y: 50 },
    trajectory: [{ x: 12, y: 50 }],
    entities,
    history: [],
    survivabilityScore: 100,
    status: 'ready',
  };
}

/**
 * MuZero Representation Network abstraction h_theta(o_t) -> s^0.
 * Converts partial radar/ESM observations into a 6-dimensional normalized latent state.
 */
export function encodeLatentObservation(
  aircraftPos: { x: number; y: number },
  entities: TacticalEntity[],
  survivabilityScore: number,
  config: SimulationConfig
): number[] {
  const undiscoveredSams = entities.filter((e) => e.kind === 'sam_launcher' && !e.discovered);
  const nearestThreatDist = entities
    .filter((e) => e.kind === 'sam_launcher')
    .reduce((minD, e) => Math.min(minD, dist(aircraftPos, e)), 100);
  const activeEmittersNearby = entities.filter(
    (e) => e.activeEmission && dist(aircraftPos, e) <= 38
  ).length;
  const jammerProximity = entities
    .filter((e) => e.kind === 'jammer')
    .reduce((maxJ, e) => Math.max(maxJ, clamp(1 - dist(aircraftPos, e) / 45, 0, 1)), 0);

  return [
    clamp(1 - nearestThreatDist / 70, 0, 1), // s0: amenaza inmediata
    clamp(undiscoveredSams.length / 3, 0, 1), // s1: objetivos restantes
    clamp(activeEmittersNearby / 4, 0, 1), // s2: densidad de emisores ESM
    clamp(jammerProximity * (0.4 + 0.6 * config.jammingIntensity), 0, 1), // s3: degradación EW
    clamp(survivabilityScore / 100, 0, 1), // s4: integridad táctica
    clamp(config.missionAggressionAlpha, 0, 1), // s5: peso recompensa misión
  ];
}

/**
 * Prediction prior p_theta(s^0) before MCTS expansion.
 * Mimics neural policy priors refined across >500k self-play simulated sorties.
 */
function computePolicyPriors(
  latent: number[],
  config: SimulationConfig
): Record<TacticalActionId, number> {
  const [threatLoad, remainingTargets, activeEmitters, ewDegradation] = latent;
  const alpha = config.missionAggressionAlpha;

  const logits: Record<TacticalActionId, number> = {
    SAR_WIDE: 1.4 * alpha + 1.1 * remainingTargets - 1.55 * threatLoad - 0.85 * ewDegradation,
    GMTI_FOCUSED: 1.15 * alpha + 0.9 * remainingTargets - 0.5 * threatLoad + 0.35,
    PASSIVE_ESM: 0.75 + 1.2 * activeEmitters + 0.5 * ewDegradation + 0.35 * (1 - alpha),
    EVASIVE_EMCON: 1.85 * threatLoad + 1.45 * (1 - alpha) - 0.6 * remainingTargets,
  };

  const maxLogit = Math.max(...Object.values(logits));
  const exps: Record<TacticalActionId, number> = {
    SAR_WIDE: Math.exp(logits.SAR_WIDE - maxLogit),
    GMTI_FOCUSED: Math.exp(logits.GMTI_FOCUSED - maxLogit),
    PASSIVE_ESM: Math.exp(logits.PASSIVE_ESM - maxLogit),
    EVASIVE_EMCON: Math.exp(logits.EVASIVE_EMCON - maxLogit),
  };

  const sumExp = Object.values(exps).reduce((acc, v) => acc + v, 0);
  return {
    SAR_WIDE: exps.SAR_WIDE / sumExp,
    GMTI_FOCUSED: exps.GMTI_FOCUSED / sumExp,
    PASSIVE_ESM: exps.PASSIVE_ESM / sumExp,
    EVASIVE_EMCON: exps.EVASIVE_EMCON / sumExp,
  };
}

function nextFlightPosition(
  pos: { x: number; y: number },
  action: TacticalActionId,
  step: number
): { x: number; y: number } {
  const forwardStep = 10.5;
  let dy = Math.sin((step + 1) * 0.85) * 6.5;
  if (action === 'EVASIVE_EMCON') {
    dy = pos.y > 50 ? -10.5 : 10.5;
  } else if (action === 'GMTI_FOCUSED') {
    dy *= 0.65;
  }
  return {
    x: clamp(pos.x + forwardStep, 8, 92),
    y: clamp(pos.y + dy, 16, 84),
  };
}

/**
 * MuZero Dynamics + Prediction simulation step g_theta(s^k, a^k) -> (r^k, s^{k+1})
 */
function simulateDynamicsRollout(
  aircraftPos: { x: number; y: number },
  entities: TacticalEntity[],
  action: TacticalActionId,
  step: number,
  config: SimulationConfig,
  rng: () => number
): { immediateReward: number; predictedTargets: number; latentRisk: number } {
  const spec = TACTICAL_ACTIONS[action];
  const nextPos = nextFlightPosition(aircraftPos, action, step);
  const alpha = config.missionAggressionAlpha;

  let expectedTargets = 0;
  let riskExposure = 0;

  for (const entity of entities) {
    const d = dist(nextPos, entity);
    if (!entity.discovered && entity.kind === 'sam_launcher' && d <= spec.detectionRadius) {
      const jamPenalty = 1 - config.jammingIntensity * 0.42 * (action === 'PASSIVE_ESM' ? 0.25 : 1);
      const passiveBonus = action === 'PASSIVE_ESM' && !entity.activeEmission ? 0.12 : 1;
      const detectProb = clamp(
        spec.detectionEfficiency * jamPenalty * passiveBonus * (1 - d / (spec.detectionRadius * 1.45)),
        0.04,
        0.95
      );
      expectedTargets += detectProb;
    }

    if (entity.kind === 'sam_launcher' && d <= entity.threatRadius + 10) {
      const proximity = clamp(1 - d / (entity.threatRadius + 12), 0.1, 1);
      riskExposure += proximity * (0.18 + 0.82 * spec.radarEmissionLevel);
    }

    if (entity.kind === 'jammer' && d <= entity.threatRadius) {
      riskExposure += 0.12 * config.jammingIntensity * spec.radarEmissionLevel;
    }
  }

  // Stochastic rollout noise modeling MuZero latent value uncertainty
  const noise = (rng() - 0.5) * 0.08;
  const targetTerm = alpha * expectedTargets * 0.95;
  const survivalTerm = (1 - alpha) * (spec.survivalBonus + 0.35 - riskExposure);
  const combinedReward = clamp(targetTerm + survivalTerm - riskExposure * 0.48 + noise, -1, 1);

  return {
    immediateReward: combinedReward,
    predictedTargets: expectedTargets,
    latentRisk: clamp(riskExposure, 0, 1),
  };
}

/**
 * Executes MuZero-style PUCT Monte Carlo Tree Search for one U-2S tactical cycle.
 */
export function runMctsDecisionStep(
  state: SimulationState,
  config: SimulationConfig
): { nextState: SimulationState; stepResult: MctsStepResult } {
  const rng = createSeededRng(config.seed + state.step * 7919);
  const latent = encodeLatentObservation(
    state.aircraftPos,
    state.entities,
    state.survivabilityScore,
    config
  );
  const priors = computePolicyPriors(latent, config);

  const visits: Record<TacticalActionId, number> = {
    SAR_WIDE: 0,
    GMTI_FOCUSED: 0,
    PASSIVE_ESM: 0,
    EVASIVE_EMCON: 0,
  };
  const valueSums: Record<TacticalActionId, number> = {
    SAR_WIDE: 0,
    GMTI_FOCUSED: 0,
    PASSIVE_ESM: 0,
    EVASIVE_EMCON: 0,
  };
  const riskSums: Record<TacticalActionId, number> = {
    SAR_WIDE: 0,
    GMTI_FOCUSED: 0,
    PASSIVE_ESM: 0,
    EVASIVE_EMCON: 0,
  };
  const targetSums: Record<TacticalActionId, number> = {
    SAR_WIDE: 0,
    GMTI_FOCUSED: 0,
    PASSIVE_ESM: 0,
    EVASIVE_EMCON: 0,
  };

  const c1 = 1.25;
  const c2 = 19652;
  const totalSims = Math.max(8, config.simulationsPerStep);

  const puctFor = (action: TacticalActionId, totalN: number): number => {
    const n = visits[action];
    const q = n === 0 ? 0 : valueSums[action] / n;
    const p = priors[action];
    const exploration =
      p * (Math.sqrt(Math.max(1, totalN)) / (1 + n)) * (c1 + Math.log((totalN + c2 + 1) / c2));
    return q + exploration;
  };

  for (let sim = 0; sim < totalSims; sim++) {
    let bestAction = ACTION_ORDER[0];
    let bestScore = -Infinity;
    for (const action of ACTION_ORDER) {
      const score = puctFor(action, sim);
      if (score > bestScore) {
        bestScore = score;
        bestAction = action;
      }
    }

    const rollout = simulateDynamicsRollout(
      state.aircraftPos,
      state.entities,
      bestAction,
      state.step,
      config,
      rng
    );

    visits[bestAction] += 1;
    valueSums[bestAction] += rollout.immediateReward;
    riskSums[bestAction] += rollout.latentRisk;
    targetSums[bestAction] += rollout.predictedTargets;
  }

  const branches: MctsBranchStats[] = ACTION_ORDER.map((actionId) => {
    const n = visits[actionId];
    const meanQ = n > 0 ? valueSums[actionId] / n : 0;
    return {
      actionId,
      visits: n,
      priorP: priors[actionId],
      meanValueQ: meanQ,
      puctScore: puctFor(actionId, totalSims),
      predictedReward: meanQ,
      latentRiskEstimate: n > 0 ? riskSums[actionId] / n : 0,
      predictedTargetsFound: n > 0 ? targetSums[actionId] / n : 0,
    };
  });

  // MuZero selects root action proportionally / argmax by visit count N(s,a)
  const chosenBranch = branches.reduce((best, curr) =>
    curr.visits > best.visits ? curr : best
  );
  const chosenAction = chosenBranch.actionId;
  const actionSpec = TACTICAL_ACTIONS[chosenAction];
  const rationale = `ARTUμ evaluó ${totalSims} trayectorias MCTS en espacio latente. Seleccionó ${actionSpec.code} con ${chosenBranch.visits} visitas (${Math.round(
    (chosenBranch.visits / totalSims) * 100
  )}% de consenso), estimando Q=${chosenBranch.meanValueQ.toFixed(2)} y riesgo RF ${(
    chosenBranch.latentRiskEstimate * 100
  ).toFixed(0)}%.`;

  return applyActionTransition(state, config, chosenAction, branches, totalSims, latent, rationale);
}

/**
 * Executes a manual human radar/tactical choice on the identical simulation physics for Human vs ARTUμ duels.
 */
export function runManualActionStep(
  state: SimulationState,
  config: SimulationConfig,
  chosenAction: TacticalActionId
): { nextState: SimulationState; stepResult: MctsStepResult } {
  const latent = encodeLatentObservation(
    state.aircraftPos,
    state.entities,
    state.survivabilityScore,
    config
  );
  const actionSpec = TACTICAL_ACTIONS[chosenAction];
  const rationale = `Decisión manual del operador humano: ${actionSpec.code} (${actionSpec.name}).`;
  return applyActionTransition(state, config, chosenAction, [], 0, latent, rationale);
}

function applyActionTransition(
  state: SimulationState,
  config: SimulationConfig,
  chosenAction: TacticalActionId,
  branches: MctsBranchStats[],
  totalSims: number,
  latent: number[],
  rationale: string
): { nextState: SimulationState; stepResult: MctsStepResult } {
  const actionSpec = TACTICAL_ACTIONS[chosenAction];
  const nextPos = nextFlightPosition(state.aircraftPos, chosenAction, state.step);

  // Apply environmental outcome to actual tactical entities
  const updatedEntities = state.entities.map((entity) => {
    const d = dist(nextPos, entity);
    if (d > actionSpec.detectionRadius) return entity;

    const jamMitigation =
      1 - config.jammingIntensity * (chosenAction === 'PASSIVE_ESM' ? 0.12 : 0.35);
    const baseGain =
      entity.kind === 'sam_launcher' && !entity.activeEmission && chosenAction === 'PASSIVE_ESM'
        ? 0.08
        : actionSpec.detectionEfficiency * jamMitigation * clamp(1.15 - d / actionSpec.detectionRadius, 0.25, 1);

    const nextConfidence = clamp(entity.classificationConfidence + baseGain, 0, 1);
    const newlyDiscovered = entity.discovered || nextConfidence >= 0.58;

    return {
      ...entity,
      classificationConfidence: nextConfidence,
      discovered: newlyDiscovered,
    };
  });

  // Update survivability based on threat envelope & chosen radar emission
  const penalty = updatedEntities.reduce((acc, entity) => {
    if (entity.kind !== 'sam_launcher') return acc;
    const d = dist(nextPos, entity);
    if (d <= entity.threatRadius + 4) {
      const hitFactor = clamp(1 - d / (entity.threatRadius + 6), 0.1, 1);
      return acc + hitFactor * (2.5 + 11.5 * actionSpec.radarEmissionLevel);
    }
    return acc;
  }, 0);

  const nextSurvivability = clamp(
    state.survivabilityScore - penalty + (chosenAction === 'EVASIVE_EMCON' ? 1.5 : 0),
    15,
    100
  );

  const discoveredSamsCount = updatedEntities.filter(
    (e) => e.kind === 'sam_launcher' && e.discovered
  ).length;

  const pilotNotes: Record<TacticalActionId, string> = {
    SAR_WIDE:
      'Piloto ("Vudu") mantiene rumbo estratosférico a 70,000 ft y vigila espacio aéreo mientras se energiza ASARS-2 en modo gran angular.',
    GMTI_FOCUSED:
      'Piloto coordina vector estable; haz estrecho GMTI rastrea vehículos TEL en movimiento.',
    PASSIVE_ESM:
      'Cabina en calma RF; escucha pasiva de emisiones hostiles e interferencia CetuMu sin revelar posición del U-2S.',
    EVASIVE_EMCON:
      'Piloto ejecuta viraje táctico de separación; transmisión radar cortada (EMCON) para romper enganche SAM.',
  };

  const nextStepNumber = state.step + 1;
  const stepResult: MctsStepResult = {
    step: nextStepNumber,
    aircraftPos: nextPos,
    chosenAction,
    branches,
    totalSimulations: totalSims,
    cumulativeTargetsFound: discoveredSamsCount,
    survivabilityScore: Number(nextSurvivability.toFixed(1)),
    radarSignature: Math.round(actionSpec.radarEmissionLevel * 100),
    humanPilotNote: pilotNotes[chosenAction],
    artumuDecisionRationale: rationale,
    latentStateVector: latent,
  };

  const nextStatus =
    nextStepNumber >= state.maxSteps || discoveredSamsCount === 3 ? 'completed' : 'running';

  return {
    nextState: {
      ...state,
      step: nextStepNumber,
      aircraftPos: nextPos,
      trajectory: [...state.trajectory, nextPos],
      entities: updatedEntities,
      history: [...state.history, stepResult],
      survivabilityScore: Number(nextSurvivability.toFixed(1)),
      status: nextStatus,
    },
    stepResult,
  };
}
