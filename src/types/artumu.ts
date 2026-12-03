export type TacticalActionId =
  | 'SAR_WIDE'
  | 'GMTI_FOCUSED'
  | 'PASSIVE_ESM'
  | 'EVASIVE_EMCON';

export interface TacticalActionSpec {
  id: TacticalActionId;
  code: string;
  name: string;
  description: string;
  radarEmissionLevel: number; // 0..1
  detectionRadius: number; // grid units
  detectionEfficiency: number; // 0..1
  survivalBonus: number; // 0..1
}

export interface TacticalEntity {
  id: string;
  kind: 'sam_launcher' | 'decoy' | 'jammer';
  label: string;
  x: number; // 0..100
  y: number; // 0..100
  threatRadius: number;
  activeEmission: boolean;
  discovered: boolean;
  classificationConfidence: number; // 0..1
}

export interface MctsBranchStats {
  actionId: TacticalActionId;
  visits: number;
  priorP: number;
  meanValueQ: number;
  puctScore: number;
  predictedReward: number;
  latentRiskEstimate: number;
  predictedTargetsFound: number;
}

export interface MctsStepResult {
  step: number;
  aircraftPos: { x: number; y: number };
  chosenAction: TacticalActionId;
  branches: MctsBranchStats[];
  totalSimulations: number;
  cumulativeTargetsFound: number;
  survivabilityScore: number;
  radarSignature: number;
  humanPilotNote: string;
  artumuDecisionRationale: string;
  latentStateVector: number[]; // 6 normalized latent features representing s^k
}

export interface SimulationConfig {
  /** 0 = pure survival / stealth, 1 = pure aggressive target hunting */
  missionAggressionAlpha: number;
  /** Number of MCTS rollouts per decision step */
  simulationsPerStep: number;
  /** Adversarial electronic jamming intensity (0..1, inspired by CetuMu) */
  jammingIntensity: number;
  /** Deterministic seed */
  seed: number;
}

export interface SimulationState {
  step: number;
  maxSteps: number;
  aircraftPos: { x: number; y: number };
  trajectory: Array<{ x: number; y: number }>;
  entities: TacticalEntity[];
  history: MctsStepResult[];
  survivabilityScore: number;
  status: 'ready' | 'running' | 'completed';
}
