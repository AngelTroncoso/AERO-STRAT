import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Brain,
  Cpu,
  FastForward,
  GitBranch,
  Lock,
  Plane,
  Play,
  Radar,
  RotateCcw,
  ShieldCheck,
  Swords,
} from 'lucide-react';
import {
  createInitialSimulationState,
  encodeLatentObservation,
  runManualActionStep,
  runMctsDecisionStep,
  TACTICAL_ACTIONS,
} from '../engine/artumuMcts';
import type { SimulationConfig, SimulationState, TacticalActionId } from '../types/artumu';
import { soundFx } from '../utils/soundFx';

interface ArtumuLabProps {
  onJumpToU2Blueprint: () => void;
}

type NetworkStageId = 'rep' | 'dyn' | 'pred' | 'mcts';

const NETWORK_STAGES: Array<{
  id: NetworkStageId;
  symbol: string;
  title: string;
  formula: string;
  role: string;
  detail: string;
}> = [
  {
    id: 'rep',
    symbol: 'hθ',
    title: 'Red de Representación',
    formula: 'hθ(o₁, ..., oₜ) → s⁰',
    role: 'Comprime observaciones parciales del radar ASARS-2 y receptores ESM en un estado latente.',
    detail:
      'A diferencia de un juego de ajedrez con visibilidad perfecta, en combate aéreo la niebla de guerra oculta lanzadores móviles SAM. hθ transforma ecos radar fragmentados, nivel de interferencia CetuMu e integridad de plataforma en un vector interno s⁰.',
  },
  {
    id: 'dyn',
    symbol: 'gθ',
    title: 'Red de Dinámica',
    formula: 'gθ(sᵏ⁻¹, aᵏ) → (rᵏ, sᵏ)',
    role: 'Simula mentalmente qué ocurre al tomar una acción radar sin necesitar las reglas físicas exactas.',
    detail:
      'Aquí reside la revolución de MuZero/ARTUμ: en vez de programar ecuaciones imposibles para modelar cada radar enemigo en el mundo real, ARTUμ aprendió una función de transición latente tras más de 500,000 sesiones de entrenamiento simulado.',
  },
  {
    id: 'pred',
    symbol: 'fθ',
    title: 'Red de Predicción',
    formula: 'fθ(sᵏ) → (pᵏ, vᵏ)',
    role: 'Estima probabilidades previas pᵏ sobre acciones y valor esperado vᵏ (objetivos vs riesgo).',
    detail:
      'Equilibra el "lado luminoso" (localizar lanzadores TEL enemigos) frente al "lado oscuro" (exponer el U-2S a un enganche SAM por emitir demasiado tiempo con el radar).',
  },
  {
    id: 'mcts',
    symbol: 'PUCT',
    title: 'Búsqueda en Árbol MCTS',
    formula: 'argmaxₐ [Q(s,a) + P(s,a)·U(s,a)]',
    role: 'Expande decenas de futuros tácticos posibles en milisegundos y elige la acción con mayor consenso.',
    detail:
      'Usa el criterio PUCT (Predictor + Upper Confidence Bound applied to Trees) para balancear acciones prometedoras conocidas (Q) con ramas poco exploradas de alta probabilidad previa (P).',
  },
];

export const ArtumuLab: React.FC<ArtumuLabProps> = ({ onJumpToU2Blueprint }) => {
  const [config, setConfig] = useState<SimulationConfig>({
    missionAggressionAlpha: 0.62,
    simulationsPerStep: 64,
    jammingIntensity: 0.35,
    seed: 20201215,
  });

  const [simState, setSimState] = useState<SimulationState>(() =>
    createInitialSimulationState(20201215)
  );
  const [humanDuelMode, setHumanDuelMode] = useState<boolean>(false);
  const [aiShadowState, setAiShadowState] = useState<SimulationState>(() =>
    createInitialSimulationState(20201215)
  );
  const [selectedStage, setSelectedStage] = useState<NetworkStageId>('mcts');

  const currentLatent = useMemo(
    () =>
      encodeLatentObservation(
        simState.aircraftPos,
        simState.entities,
        simState.survivabilityScore,
        config
      ),
    [simState.aircraftPos, simState.entities, simState.survivabilityScore, config]
  );

  const lastStep = simState.history[simState.history.length - 1] ?? null;

  const handleStep = () => {
    if (simState.status === 'completed') return;
    soundFx.playRadarPing();
    const { nextState } = runMctsDecisionStep(simState, config);
    setSimState(nextState);
  };

  const handleManualDuelStep = (action: TacticalActionId) => {
    if (simState.status === 'completed') return;
    soundFx.playRadarPing();
    const { nextState: nextHuman } = runManualActionStep(simState, config, action);
    setSimState(nextHuman);
    if (aiShadowState.status !== 'completed') {
      const { nextState: nextAi } = runMctsDecisionStep(aiShadowState, config);
      setAiShadowState(nextAi);
    }
  };

  const handleRunFullSortie = () => {
    soundFx.playRadarPing();
    let curr = simState;
    let safety = 0;
    while (curr.status !== 'completed' && safety < 10) {
      curr = runMctsDecisionStep(curr, config).nextState;
      safety += 1;
    }
    setSimState(curr);
  };

  const handleReset = () => {
    soundFx.playClick();
    setSimState(createInitialSimulationState(config.seed));
    setAiShadowState(createInitialSimulationState(config.seed));
  };

  const discoveredSams = simState.entities.filter(
    (e) => e.kind === 'sam_launcher' && e.discovered
  ).length;
  const aiShadowSams = aiShadowState.entities.filter(
    (e) => e.kind === 'sam_launcher' && e.discovered
  ).length;
  const totalSams = simState.entities.filter((e) => e.kind === 'sam_launcher').length;

  const activeStageInfo =
    NETWORK_STAGES.find((s) => s.id === selectedStage) ?? NETWORK_STAGES[3];

  const activeActionSpec = lastStep ? TACTICAL_ACTIONS[lastStep.chosenAction] : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Historic Milestone Banner */}
      <section
        style={{
          background:
            'linear-gradient(135deg, rgba(167, 139, 250, 0.14) 0%, rgba(16, 25, 41, 0.96) 55%, rgba(56, 189, 248, 0.1) 100%)',
          border: '1px solid rgba(167, 139, 250, 0.42)',
          borderRadius: 'var(--radius-lg)',
          padding: '18px 20px',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr)',
          gap: 18,
          alignItems: 'center',
        }}
        className="vehicle-summary-grid"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: 11,
                fontWeight: 700,
                padding: '3px 9px',
                borderRadius: 6,
                background: 'rgba(167, 139, 250, 0.2)',
                color: '#e9d5ff',
              }}
            >
              HITO USAF · 15 DIC 2020 · BEALE AFB
            </span>
            <span className="mono" style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
              U-2 Federal Laboratory · 9th Reconnaissance Wing
            </span>
          </div>
          <h2 className="display-font" style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>
            Análisis del Algoritmo ARTUμ (MuZero Táctico en Vuelo)
          </h2>
          <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Bautizado en homenaje a <em>R2-D2</em> y a la letra griega{' '}
            <strong style={{ color: '#e9d5ff' }}>μ</strong> de <strong>MuZero</strong> (Google
            DeepMind), ARTUμ fue el primer sistema de inteligencia artificial en volar como miembro
            operativo de una tripulación militar estadounidense a bordo de un{' '}
            <strong>Lockheed U-2S Dragon Lady</strong>, asumiendo el control autónomo del radar
            ASARS-2 frente a defensas simuladas.
          </p>
        </div>

        <div
          style={{
            background: 'rgba(7, 11, 18, 0.65)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: 14,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
            <span style={{ color: 'var(--text-muted)' }}>Rol del Piloto ("Vudu")</span>
            <strong style={{ color: 'var(--accent-cyan)' }}>Vuelo + Amenazas Aire-Aire</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
            <span style={{ color: 'var(--text-muted)' }}>Rol de ARTUμ</span>
            <strong style={{ color: '#c4b5fd' }}>Radar ASARS-2 + Caza SAM</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
            <span style={{ color: 'var(--text-muted)' }}>Entorno de ejecución</span>
            <strong className="mono" style={{ color: 'var(--accent-emerald)' }}>
              Contenedores Kubernetes
            </strong>
          </div>
          <button
            type="button"
            onClick={onJumpToU2Blueprint}
            style={{
              marginTop: 4,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 7,
              padding: '7px 12px',
              borderRadius: 7,
              border: '1px solid var(--border-blueprint)',
              background: 'var(--accent-cyan-soft)',
              color: 'var(--accent-cyan)',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Plane size={14} /> Inspeccionar hardware en el plano del U-2S
          </button>
        </div>
      </section>

      {/* MuZero / ARTUμ 4-Stage Architecture Inspector */}
      <section
        aria-label="Arquitectura matemática de ARTUμ"
        style={{
          background: 'var(--bg-panel)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: 18,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Brain size={17} color="#a78bfa" />
            <h3 className="display-font" style={{ margin: 0, fontSize: 17, fontWeight: 700 }}>
              Arquitectura Interna de ARTUμ: Las 3 Redes de MuZero + Árbol MCTS
            </h3>
          </div>
          <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
            Entrenado con &gt;500,000 simulaciones self-play
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 10,
          }}
        >
          {NETWORK_STAGES.map((stage) => {
            const active = stage.id === selectedStage;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setSelectedStage(stage.id)}
                style={{
                  textAlign: 'left',
                  padding: 13,
                  borderRadius: 10,
                  border: active
                    ? '1px solid rgba(167, 139, 250, 0.8)'
                    : '1px solid var(--border-subtle)',
                  background: active ? 'rgba(167, 139, 250, 0.13)' : 'var(--bg-canvas)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span
                    className="mono"
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      padding: '2px 7px',
                      borderRadius: 5,
                      background: active ? '#a78bfa' : 'rgba(167, 139, 250, 0.16)',
                      color: active ? '#070b12' : '#c4b5fd',
                    }}
                  >
                    {stage.symbol}
                  </span>
                  <span className="mono" style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>
                    {stage.id.toUpperCase()}
                  </span>
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)' }}>
                  {stage.title}
                </div>
                <div className="mono" style={{ fontSize: 11.5, color: 'var(--accent-cyan)' }}>
                  {stage.formula}
                </div>
              </button>
            );
          })}
        </div>

        <div
          style={{
            background: 'var(--bg-canvas)',
            border: '1px solid rgba(167, 139, 250, 0.28)',
            borderRadius: 'var(--radius-md)',
            padding: 14,
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr)',
            gap: 16,
          }}
          className="vehicle-summary-grid"
        >
          <div>
            <div className="mono" style={{ fontSize: 11, color: '#c4b5fd', marginBottom: 4 }}>
              DESCOMPOSICIÓN: {activeStageInfo.title.toUpperCase()} ({activeStageInfo.formula})
            </div>
            <p style={{ margin: '0 0 6px', fontSize: 13.5, fontWeight: 600 }}>
              {activeStageInfo.role}
            </p>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {activeStageInfo.detail}
            </p>
          </div>

          {/* Live Latent State Vector s^0 */}
          <div
            style={{
              background: 'var(--bg-panel)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 8,
              padding: 11,
            }}
          >
            <div className="mono" style={{ fontSize: 11, color: 'var(--accent-cyan)', marginBottom: 8 }}>
              VECTOR LATENTE EN VIVO s⁰ = hθ(oₜ)
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {[
                { label: 's₀ Amenaza SAM cercana', val: currentLatent[0], color: '#f43f5e' },
                { label: 's₁ Objetivos por hallar', val: currentLatent[1], color: '#f59e0b' },
                { label: 's₂ Emisores ESM activos', val: currentLatent[2], color: '#38bdf8' },
                { label: 's₃ Jamming CetuMu', val: currentLatent[3], color: '#a78bfa' },
                { label: 's₄ Integridad U-2S', val: currentLatent[4], color: '#10b981' },
                { label: 's₅ Peso misión α', val: currentLatent[5], color: '#94a3b8' },
              ].map((item) => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 11, color: 'var(--text-secondary)', width: 152 }}>
                    {item.label}
                  </span>
                  <div
                    style={{
                      flex: 1,
                      height: 6,
                      borderRadius: 999,
                      background: 'rgba(148, 163, 184, 0.15)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${Math.round(item.val * 100)}%`,
                        height: '100%',
                        background: item.color,
                        transition: 'width 200ms ease',
                      }}
                    />
                  </div>
                  <span className="mono" style={{ fontSize: 11, width: 34, textAlign: 'right' }}>
                    {item.val.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tactical Sortie + Live MCTS Engine */}
      <section
        aria-label="Simulador interactivo MCTS de ARTUμ"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.25fr) minmax(320px, 1fr)',
          gap: 18,
          alignItems: 'start',
        }}
        className="workbench-grid"
      >
        {/* Left: Tactical Radar Grid & Controls */}
        <div
          style={{
            background: 'var(--bg-panel)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-lg)',
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Radar size={16} color="var(--accent-cyan)" />
              <h3 className="display-font" style={{ margin: 0, fontSize: 16.5, fontWeight: 700 }}>
                Simulador Táctico en Vivo (Salida U-2S + ASARS-2)
              </h3>
            </div>
            <span className="mono" style={{ fontSize: 11.5, color: 'var(--accent-emerald)' }}>
              Ciclo {simState.step}/{simState.maxSteps} · SAMs hallados: {discoveredSams}/{totalSams}
            </span>
          </div>

          {/* Simulation Parameter Sliders */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))',
              gap: 10,
              background: 'var(--bg-canvas)',
              padding: 12,
              borderRadius: 10,
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
                <label htmlFor="alpha-slider">Peso Recompensa α (Caza vs Sigilo)</label>
                <span className="mono" style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>
                  {config.missionAggressionAlpha.toFixed(2)}
                </span>
              </div>
              <input
                id="alpha-slider"
                type="range"
                min={0.1}
                max={0.95}
                step={0.05}
                value={config.missionAggressionAlpha}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    missionAggressionAlpha: Number(e.target.value),
                  }))
                }
                style={{ width: '100%', marginTop: 4 }}
              />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
                <label htmlFor="sims-slider">Rollouts MCTS por ciclo</label>
                <span className="mono" style={{ color: '#c4b5fd', fontWeight: 700 }}>
                  {config.simulationsPerStep}
                </span>
              </div>
              <input
                id="sims-slider"
                type="range"
                min={16}
                max={128}
                step={16}
                value={config.simulationsPerStep}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    simulationsPerStep: Number(e.target.value),
                  }))
                }
                style={{ width: '100%', marginTop: 4 }}
              />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
                <label htmlFor="jam-slider">Jamming CetuMu (Guerra Electrónica)</label>
                <span className="mono" style={{ color: 'var(--accent-amber)', fontWeight: 700 }}>
                  {Math.round(config.jammingIntensity * 100)}%
                </span>
              </div>
              <input
                id="jam-slider"
                type="range"
                min={0}
                max={0.9}
                step={0.1}
                value={config.jammingIntensity}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    jammingIntensity: Number(e.target.value),
                  }))
                }
                style={{ width: '100%', marginTop: 4 }}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            {!humanDuelMode && (
              <>
                <button
                  type="button"
                  onClick={handleStep}
                  disabled={simState.status === 'completed'}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '8px 14px',
                    borderRadius: 8,
                    border: '1px solid var(--accent-cyan)',
                    background:
                      simState.status === 'completed'
                        ? 'rgba(148, 163, 184, 0.12)'
                        : 'var(--accent-cyan)',
                    color: simState.status === 'completed' ? 'var(--text-muted)' : '#070b12',
                    fontSize: 12.5,
                    fontWeight: 700,
                    cursor: simState.status === 'completed' ? 'not-allowed' : 'pointer',
                  }}
                >
                  <Play size={14} /> Ejecutar Paso MCTS
                </button>

                <button
                  type="button"
                  onClick={handleRunFullSortie}
                  disabled={simState.status === 'completed'}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '8px 13px',
                    borderRadius: 8,
                    border: '1px solid rgba(167, 139, 250, 0.5)',
                    background: 'rgba(167, 139, 250, 0.16)',
                    color: '#e9d5ff',
                    fontSize: 12.5,
                    fontWeight: 600,
                    cursor: simState.status === 'completed' ? 'not-allowed' : 'pointer',
                  }}
                >
                  <FastForward size={14} /> Completar Salida
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setHumanDuelMode((prev) => !prev);
                setSimState(createInitialSimulationState(config.seed));
                setAiShadowState(createInitialSimulationState(config.seed));
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 12px',
                borderRadius: 8,
                border: humanDuelMode
                  ? '1px solid var(--accent-amber)'
                  : '1px solid var(--border-subtle)',
                background: humanDuelMode ? 'var(--accent-amber-soft)' : 'var(--bg-canvas)',
                color: humanDuelMode ? 'var(--accent-amber)' : 'var(--text-secondary)',
                fontSize: 12.5,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <Swords size={14} /> {humanDuelMode ? 'Salir de Duelo' : 'Desafío: Tú vs ARTUμ'}
            </button>

            <button
              type="button"
              onClick={handleReset}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 12px',
                borderRadius: 8,
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-canvas)',
                color: 'var(--text-secondary)',
                fontSize: 12.5,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <RotateCcw size={14} /> Reiniciar
            </button>

            <div
              className="mono"
              style={{
                marginLeft: 'auto',
                fontSize: 12,
                padding: '5px 10px',
                borderRadius: 7,
                background: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
                color:
                  simState.survivabilityScore > 75
                    ? 'var(--accent-emerald)'
                    : simState.survivabilityScore > 50
                      ? 'var(--accent-amber)'
                      : 'var(--accent-rose)',
              }}
            >
              Supervivencia: {simState.survivabilityScore.toFixed(1)}%
            </div>
          </div>

          {humanDuelMode && (
            <div
              style={{
                background: 'rgba(245, 158, 11, 0.08)',
                border: '1px solid rgba(245, 158, 11, 0.35)',
                borderRadius: 10,
                padding: 12,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 8,
                  fontSize: 12,
                }}
              >
                <strong style={{ color: 'var(--accent-amber)' }}>
                  DUELO EN CURSO: Elige tu modo radar para este ciclo
                </strong>
                <span className="mono" style={{ color: 'var(--text-primary)' }}>
                  Tú: {discoveredSams}/{totalSams} SAMs ({simState.survivabilityScore.toFixed(0)}%)
                  {'  '}vs{'  '}
                  ARTUμ: {aiShadowSams}/{totalSams} SAMs ({aiShadowState.survivabilityScore.toFixed(0)}%)
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))', gap: 7 }}>
                {(Object.keys(TACTICAL_ACTIONS) as TacticalActionId[]).map((actId) => {
                  const spec = TACTICAL_ACTIONS[actId];
                  return (
                    <button
                      key={actId}
                      type="button"
                      disabled={simState.status === 'completed'}
                      onClick={() => handleManualDuelStep(actId)}
                      style={{
                        textAlign: 'left',
                        padding: '7px 9px',
                        borderRadius: 7,
                        border: '1px solid var(--border-subtle)',
                        background: 'var(--bg-canvas)',
                        color: 'var(--text-primary)',
                        fontSize: 11.5,
                        cursor: simState.status === 'completed' ? 'not-allowed' : 'pointer',
                      }}
                    >
                      <div className="mono" style={{ fontSize: 10, color: 'var(--accent-cyan)' }}>
                        {spec.code}
                      </div>
                      <div style={{ fontWeight: 600 }}>{spec.name}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tactical Map SVG */}
          <div
            className="blueprint-grid-bg"
            style={{
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-blueprint)',
              overflow: 'hidden',
            }}
          >
            <svg
              viewBox="0 0 100 72"
              role="img"
              aria-label="Mapa táctico de reconocimiento de ARTUμ"
              style={{ width: '100%', height: 'auto', minHeight: 270, display: 'block' }}
            >
              {/* Sensor Range Cone / Ring around U-2S */}
              {activeActionSpec && (
                <circle
                  cx={simState.aircraftPos.x}
                  cy={simState.aircraftPos.y * 0.72}
                  r={activeActionSpec.detectionRadius * 0.65}
                  fill={
                    lastStep?.chosenAction === 'PASSIVE_ESM'
                      ? 'rgba(16, 185, 129, 0.08)'
                      : lastStep?.chosenAction === 'EVASIVE_EMCON'
                        ? 'rgba(148, 163, 184, 0.05)'
                        : 'rgba(56, 189, 248, 0.1)'
                  }
                  stroke={
                    lastStep?.chosenAction === 'PASSIVE_ESM'
                      ? '#10b981'
                      : lastStep?.chosenAction === 'EVASIVE_EMCON'
                        ? '#94a3b8'
                        : '#38bdf8'
                  }
                  strokeWidth={0.4}
                  strokeDasharray="1.5 1.2"
                />
              )}

              {/* Threat Rings & Entities */}
              {simState.entities.map((ent) => {
                const ey = ent.y * 0.72;
                const isSam = ent.kind === 'sam_launcher';
                const isJammer = ent.kind === 'jammer';
                const color = isSam ? '#f43f5e' : isJammer ? '#a78bfa' : '#f59e0b';
                return (
                  <g key={ent.id}>
                    {ent.threatRadius > 0 && (
                      <circle
                        cx={ent.x}
                        cy={ey}
                        r={ent.threatRadius * 0.55}
                        fill={color}
                        fillOpacity={ent.discovered ? 0.1 : 0.04}
                        stroke={color}
                        strokeWidth={0.25}
                        strokeDasharray="1 1.2"
                        opacity={ent.discovered ? 0.75 : 0.35}
                      />
                    )}
                    <circle
                      cx={ent.x}
                      cy={ey}
                      r={ent.discovered ? 2.1 : 1.4}
                      fill={ent.discovered ? color : '#1e293b'}
                      stroke={color}
                      strokeWidth={0.5}
                    />
                    <text
                      x={ent.x}
                      y={ey - 3}
                      textAnchor="middle"
                      fontSize={2.3}
                      fontFamily="var(--font-mono)"
                      fill={ent.discovered ? color : '#64748b'}
                    >
                      {ent.discovered ? ent.label.split(' ')[0] : '???'}
                    </text>
                  </g>
                );
              })}

              {/* Trajectory Path */}
              <polyline
                fill="none"
                stroke="#38bdf8"
                strokeWidth={0.65}
                strokeDasharray="1.4 0.8"
                points={simState.trajectory
                  .map((p) => `${p.x},${(p.y * 0.72).toFixed(2)}`)
                  .join(' ')}
              />

              {/* U-2S Dragon Lady Icon */}
              <g
                transform={`translate(${simState.aircraftPos.x}, ${(
                  simState.aircraftPos.y * 0.72
                ).toFixed(2)})`}
              >
                <polygon
                  points="3.2,0 -2.2,-2.2 -1.2,0 -2.2,2.2"
                  fill="#38bdf8"
                  stroke="#eef4fc"
                  strokeWidth={0.35}
                />
                <text
                  x={0}
                  y={5.2}
                  textAnchor="middle"
                  fontSize={2.5}
                  fontWeight={700}
                  fontFamily="var(--font-mono)"
                  fill="#38bdf8"
                >
                  U-2S + ARTUμ
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* Right: MCTS Decision Tree Breakdown */}
        <div
          style={{
            background: 'var(--bg-panel)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-lg)',
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <GitBranch size={16} color="#a78bfa" />
            <h3 className="display-font" style={{ margin: 0, fontSize: 16.5, fontWeight: 700 }}>
              Árbol de Decisión PUCT / MCTS
            </h3>
          </div>

          {!lastStep ? (
            <div
              style={{
                background: 'var(--bg-canvas)',
                border: '1px dashed var(--border-blueprint)',
                borderRadius: 10,
                padding: 16,
                fontSize: 13,
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
              }}
            >
              Pulsa <strong>"Ejecutar Paso MCTS"</strong> para observar cómo ARTUμ expande las 4
              acciones tácticas posibles, evalúa el riesgo de emisión RF frente al hallazgo de
              lanzadores SAM y coordina con el piloto humano.
            </div>
          ) : (
            <>
              {/* Decision Rationale Box */}
              <div
                style={{
                  background: 'rgba(56, 189, 248, 0.08)',
                  border: '1px solid rgba(56, 189, 248, 0.32)',
                  borderRadius: 10,
                  padding: 12,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div className="mono" style={{ fontSize: 11, color: 'var(--accent-cyan)', fontWeight: 700 }}>
                  ACCIÓN SELECCIONADA (PASO {lastStep.step}): {TACTICAL_ACTIONS[lastStep.chosenAction].name}
                </div>
                <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-primary)', lineHeight: 1.5 }}>
                  {lastStep.artumuDecisionRationale}
                </p>
                <p style={{ margin: 0, fontSize: 12, color: 'var(--text-secondary)' }}>
                  <strong>Bitácora Piloto:</strong> {lastStep.humanPilotNote}
                </p>
              </div>

              {/* 4 MCTS Branches */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {lastStep.branches.map((branch) => {
                  const spec = TACTICAL_ACTIONS[branch.actionId];
                  const isChosen = branch.actionId === lastStep.chosenAction;
                  const visitPct = Math.round((branch.visits / lastStep.totalSimulations) * 100);
                  return (
                    <div
                      key={branch.actionId}
                      style={{
                        background: isChosen ? 'var(--bg-panel-elevated)' : 'var(--bg-canvas)',
                        border: isChosen
                          ? '1px solid var(--accent-cyan)'
                          : '1px solid var(--border-subtle)',
                        borderRadius: 9,
                        padding: '10px 12px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 6,
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 8,
                        }}
                      >
                        <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-primary)' }}>
                          {spec.code} — {spec.name}
                        </span>
                        <span
                          className="mono"
                          style={{
                            fontSize: 11,
                            fontWeight: 700,
                            color: isChosen ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                          }}
                        >
                          {branch.visits} visitas ({visitPct}%)
                        </span>
                      </div>

                      <div
                        style={{
                          height: 6,
                          borderRadius: 999,
                          background: 'rgba(148, 163, 184, 0.14)',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            width: `${visitPct}%`,
                            height: '100%',
                            background: isChosen ? 'var(--accent-cyan)' : '#64748b',
                          }}
                        />
                      </div>

                      <div
                        className="mono"
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                          gap: 6,
                          fontSize: 10.5,
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <span>P={branch.priorP.toFixed(2)}</span>
                        <span>Q={branch.meanValueQ.toFixed(2)}</span>
                        <span>PUCT={branch.puctScore.toFixed(2)}</span>
                        <span>Riesgo={(branch.latentRiskEstimate * 100).toFixed(0)}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* Safety Guardrails Box */}
          <div
            style={{
              background: 'rgba(16, 185, 129, 0.08)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: 10,
              padding: 12,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, fontWeight: 700, color: 'var(--accent-emerald)' }}>
              <Lock size={14} />
              <span>ARQUITECTURA DE SEGURIDAD Y AISLAMIENTO</span>
            </div>
            <p style={{ margin: 0, fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
              El modelo neuronal es estocástico y corre dentro de contenedores <strong>Kubernetes</strong> aislados lógicamente del computador crítico de vuelo: no posee autoridad sobre superficies aerodinámicas, motor F118 ni armamento.
            </p>
          </div>
        </div>
      </section>

      {/* Comparative Algorithm Table: Rules vs AlphaZero vs ARTUμ */}
      <section
        aria-label="Comparativa técnica entre paradigmas de IA"
        style={{
          background: 'var(--bg-panel)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: 18,
          overflowX: 'auto',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Cpu size={16} color="var(--accent-cyan)" />
          <h3 className="display-font" style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>
            Comparativa Técnica: Reglas Clásicas vs AlphaZero vs ARTUμ (MuZero)
          </h3>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5, minWidth: 660 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}>
              <th style={{ textAlign: 'left', padding: '8px 10px' }}>Dimensión</th>
              <th style={{ textAlign: 'left', padding: '8px 10px' }}>Sistema Experto (If/Else)</th>
              <th style={{ textAlign: 'left', padding: '8px 10px' }}>AlphaZero (DeepMind)</th>
              <th style={{ textAlign: 'left', padding: '8px 10px', color: '#c4b5fd' }}>
                ARTUμ (MuZero USAF)
              </th>
            </tr>
          </thead>
          <tbody>
            {[
              [
                'Modelo del entorno',
                'Reglas manuales rígidas codificadas por ingenieros.',
                'Requiere simulador exacto de reglas conocidas (ajedrez, Go).',
                'Aprende modelo latente propio (hθ, gθ, fθ) sin conocer reglas explícitas.',
              ],
              [
                'Observabilidad',
                'Supone lecturas limpias; frágil ante ruido o señuelos.',
                'Información perfecta del tablero completo.',
                'Información parcial bajo niebla de guerra y jamming (CetuMu).',
              ],
              [
                'Velocidad de adaptación',
                'Requiere reprogramación humana manual ante tácticas nuevas.',
                'Reentrenamiento rápido si cambia el reglamento explícito.',
                'Planifica con MCTS en espacio latente ajustado por >500k partidas simuladas.',
              ],
              [
                'Autoridad operativa',
                'Automatización determinista simple (ej. alertas RWR).',
                'Agente autónomo completo en entorno cerrado.',
                'Human-Machine Teaming: comparte sensor ASARS-2 bajo supervisión humana.',
              ],
            ].map(([dim, rules, az, art]) => (
              <tr key={dim} style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.08)' }}>
                <td style={{ padding: '9px 10px', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {dim}
                </td>
                <td style={{ padding: '9px 10px', color: 'var(--text-secondary)' }}>{rules}</td>
                <td style={{ padding: '9px 10px', color: 'var(--text-secondary)' }}>{az}</td>
                <td style={{ padding: '9px 10px', color: '#ede9fe', fontWeight: 500 }}>{art}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div
          style={{
            marginTop: 12,
            display: 'flex',
            gap: 12,
            flexWrap: 'wrap',
            fontSize: 12,
            color: 'var(--text-secondary)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Activity size={13} color="var(--accent-cyan)" /> Propósito puramente educativo y analítico de ingeniería de sistemas.
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <ShieldCheck size={13} color="var(--accent-emerald)" /> Datos basados en publicaciones abiertas USAF / U-2 Federal Lab / DeepMind MuZero.
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <AlertTriangle size={13} color="var(--accent-amber)" /> El simulador MCTS representa una abstracción matemática didáctica del algoritmo.
          </span>
        </div>
      </section>
    </div>
  );
};
