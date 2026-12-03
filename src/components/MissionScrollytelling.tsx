import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Brain,
  Compass,
  Pause,
  Play,
  Radar,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { soundFx } from '../utils/soundFx';

interface MissionScrollytellingProps {
  onOpenU2Part: (partId: string) => void;
  onOpenArtumuLab: () => void;
  onOpenPhysicsLabs: () => void;
}

interface StoryChapter {
  id: string;
  stepLabel: string;
  title: string;
  altitude: string;
  speed: string;
  authority: string;
  narrative: string;
  engineeringTakeaway: string;
  targetPartId: string;
  targetPartLabel: string;
  highlightZone: 'altitude' | 'kubernetes' | 'radar' | 'teaming';
}

const CHAPTERS: StoryChapter[] = [
  {
    id: 'ch1-stratosphere',
    stepLabel: 'CAPÍTULO 01 // 09:12 UTC',
    title: 'Ascenso a la Estratosfera ("Coffin Corner")',
    altitude: '70,200 ft',
    speed: 'Mach 0.72',
    authority: 'Piloto ("Vudu")',
    narrative:
      'Despegando desde la Base Aérea Beale (California), el Lockheed U-2S "Dragon Lady" asciende por encima de los 21 kilómetros de altitud. Con apenas un 7% de densidad atmosférica, el margen entre entrar en pérdida y exceder el Mach crítico es de ~10 nudos.',
    engineeringTakeaway:
      'Las alas de 31.4 metros y el turbofán GE F118-GE-101 sostienen vuelo estable durante horas por encima del techo de defensas antiaéreas convencionales.',
    targetPartId: 'u2-wings',
    targetPartLabel: 'Inspeccionar Alas y Célula del U-2S',
    highlightZone: 'altitude',
  },
  {
    id: 'ch2-kubernetes',
    stepLabel: 'CAPÍTULO 02 // ARQUITECTURA A BORDO',
    title: 'Contenedores Kubernetes y Aislamiento DO-178',
    altitude: '70,500 ft',
    speed: 'Mach 0.72',
    authority: 'Air-Gap Lógico Activo',
    narrative:
      'Detrás de la cabina presurizada, un clúster rugerizado ejecuta contenedores Kubernetes portables con los pesos entrenados de ARTUμ. El software de IA está lógicamente aislado de los buses críticos de vuelo: nunca puede tocar alerones, timón ni potencia del motor.',
    engineeringTakeaway:
      'Demostró por primera vez en el Departamento de Defensa de EE. UU. que algoritmos modernos de IA pueden desplegarse como microservicios sin recertificar la computadora de vuelo.',
    targetPartId: 'u2-artumu-core',
    targetPartLabel: 'Ver Módulo Kubernetes ARTUμ en el plano',
    highlightZone: 'kubernetes',
  },
  {
    id: 'ch3-asars-hunt',
    stepLabel: 'CAPÍTULO 03 // DETECCIÓN TÁCTICA',
    title: 'Control Autónomo del Radar ASARS-2A',
    altitude: '71,000 ft',
    speed: 'Mach 0.71',
    authority: 'ARTUμ (Sensores)',
    narrative:
      'El piloto entrega el control del radar de apertura sintética ASARS-2A a ARTUμ. El algoritmo observa ecos parciales y ruido electrónico (inspirado en entrenamientos adversarios CetuMu) mediante su red de Representación hθ(oₜ) → s⁰.',
    engineeringTakeaway:
      'ARTUμ elige dinámicamente entre barrido SAR amplio, rastreo focalizado GMTI o escucha pasiva ESM según la amenaza SAM detectada.',
    targetPartId: 'u2-nose-asars',
    targetPartLabel: 'Analizar Radar SAR ASARS-2A',
    highlightZone: 'radar',
  },
  {
    id: 'ch4-puct-teaming',
    stepLabel: 'CAPÍTULO 04 // 15 DIC 2020',
    title: 'Consenso MCTS PUCT y Human-Machine Teaming',
    altitude: '70,800 ft',
    speed: 'Mach 0.72',
    authority: 'Piloto + ARTUμ en Equipo',
    narrative:
      'En milisegundos, ARTUμ proyecta decenas de futuros en espacio latente con su red de Dinámica gθ y árbol MCTS: descubre los lanzadores móviles simulados mientras corta emisiones a tiempo para evitar enganches SAM, permitiendo que "Vudu" se concentre en amenazas aire-aire.',
    engineeringTakeaway:
      'Marca el salto de la automatización rígida por reglas (If/Else) hacia copilotos de aprendizaje por refuerzo basados en MuZero.',
    targetPartId: 'u2-cockpit',
    targetPartLabel: 'Abrir Cabina Human-Machine Teaming',
    highlightZone: 'teaming',
  },
];

export const MissionScrollytelling: React.FC<MissionScrollytellingProps> = ({
  onOpenU2Part,
  onOpenArtumuLab,
  onOpenPhysicsLabs,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CHAPTERS.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const chapter = CHAPTERS[activeIdx];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Hero Banner */}
      <section
        style={{
          background:
            'radial-gradient(circle at top right, rgba(56,189,248,0.16), transparent 48%), linear-gradient(135deg, rgba(16,25,41,0.98) 0%, rgba(11,18,30,0.98) 100%)',
          border: '1px solid var(--border-blueprint)',
          borderRadius: 'var(--radius-lg)',
          padding: '22px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div style={{ maxWidth: 740 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <Sparkles size={16} color="var(--accent-cyan)" />
            <span
              className="mono"
              style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent-cyan)' }}
            >
              EXPERIENCIA GUIADA // SCROLLYTELLING DE INGENIERÍA
            </span>
          </div>
          <h2 className="display-font" style={{ margin: 0, fontSize: 26, fontWeight: 700 }}>
            Anatomía de la Misión Histórica: U-2S Dragon Lady × ARTUμ
          </h2>
          <p style={{ margin: '8px 0 0', fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Recorre paso a paso cómo la estructura física estratosférica, la contenerización
            Kubernetes y la búsqueda en árbol de MuZero cooperaron en vuelo real por primera vez
            en la historia militar.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              setAutoPlay((p) => !p);
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              padding: '9px 15px',
              borderRadius: 9,
              border: '1px solid var(--accent-cyan)',
              background: autoPlay ? 'var(--accent-cyan-soft)' : 'var(--accent-cyan)',
              color: autoPlay ? 'var(--accent-cyan)' : '#070b12',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {autoPlay ? <Pause size={15} /> : <Play size={15} />}
            {autoPlay ? 'Pausar Tour' : 'Reproducir Tour Automático'}
          </button>

          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              onOpenArtumuLab();
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              padding: '9px 15px',
              borderRadius: 9,
              border: '1px solid rgba(167, 139, 250, 0.55)',
              background: 'rgba(167, 139, 250, 0.16)',
              color: '#e9d5ff',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Brain size={15} /> Ir al Simulador MCTS
          </button>
        </div>
      </section>

      {/* Main Split: Chapter Timeline + Animated Visual Stage */}
      <div
        className="workbench-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(290px, 0.95fr) minmax(0, 1.35fr)',
          gap: 18,
          alignItems: 'start',
        }}
      >
        {/* Left: Chapters Stepper */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {CHAPTERS.map((ch, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  soundFx.playMechanicalSnap();
                  setAutoPlay(false);
                  setActiveIdx(idx);
                }}
                style={{
                  textAlign: 'left',
                  padding: 15,
                  borderRadius: 'var(--radius-md)',
                  border: active
                    ? '1px solid var(--accent-cyan)'
                    : '1px solid var(--border-subtle)',
                  background: active ? 'var(--bg-panel-elevated)' : 'var(--bg-panel)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    className="mono"
                    style={{
                      fontSize: 10.5,
                      fontWeight: 700,
                      color: active ? 'var(--accent-cyan)' : 'var(--text-muted)',
                    }}
                  >
                    {ch.stepLabel}
                  </span>
                  <span className="mono" style={{ fontSize: 10.5, color: 'var(--accent-emerald)' }}>
                    {ch.altitude}
                  </span>
                </div>
                <div
                  className="display-font"
                  style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}
                >
                  {ch.title}
                </div>
                {active && (
                  <p style={{ margin: '2px 0 0', fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    {ch.narrative}
                  </p>
                )}
              </button>
            );
          })}
        </div>

        {/* Right: Animated Telemetry & Visual Cutaway Stage */}
        <div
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
          {/* Live Telemetry HUD Strip */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: 10,
            }}
          >
            <div
              style={{
                background: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 8,
                padding: '9px 12px',
              }}
            >
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Altitud Barométrica</div>
              <div className="mono" style={{ fontSize: 15, fontWeight: 700, color: 'var(--accent-cyan)' }}>
                {chapter.altitude}
              </div>
            </div>
            <div
              style={{
                background: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 8,
                padding: '9px 12px',
              }}
            >
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Régimen de Vuelo</div>
              <div className="mono" style={{ fontSize: 15, fontWeight: 700, color: 'var(--accent-amber)' }}>
                {chapter.speed}
              </div>
            </div>
            <div
              style={{
                background: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 8,
                padding: '9px 12px',
              }}
            >
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Autoridad Activa</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#c4b5fd', marginTop: 2 }}>
                {chapter.authority}
              </div>
            </div>
          </div>

          {/* Interactive SVG Story Visual */}
          <div
            className="blueprint-grid-bg"
            style={{
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-blueprint)',
              overflow: 'hidden',
            }}
          >
            <svg viewBox="0 0 700 280" style={{ width: '100%', height: 'auto', display: 'block' }}>
              {/* Atmospheric Strata Bands */}
              <line x1={20} y1={55} x2={680} y2={55} stroke="rgba(56,189,248,0.2)" strokeDasharray="4 4" />
              <text x={28} y={48} fontSize={10} fontFamily="var(--font-mono)" fill="#38bdf8">
                ESTRATOSFERA · 70,000+ FT (DENSIDAD AIRE 7%)
              </text>

              {/* Radar Cone when chapter highlights radar or teaming */}
              {(chapter.highlightZone === 'radar' || chapter.highlightZone === 'teaming') && (
                <g>
                  <path
                    d="M 135 126 L 20 250 L 250 250 Z"
                    fill="rgba(56, 189, 248, 0.14)"
                    stroke="#38bdf8"
                    strokeWidth={1}
                    strokeDasharray="4 3"
                  />
                  <circle cx={92} cy={235} r={6} fill="#f43f5e" />
                  <text x={104} y={239} fontSize={10} fontFamily="var(--font-mono)" fill="#fda4af">
                    TEL-SAM SIMULADO
                  </text>
                </g>
              )}

              {/* U-2S Stylized Schematic */}
              <g transform="translate(80, 72)">
                {/* Wings */}
                <path
                  d="M 190 48 L 320 6 L 342 10 L 245 52 Z"
                  fill={chapter.highlightZone === 'altitude' ? 'rgba(56,189,248,0.35)' : 'rgba(148,163,184,0.2)'}
                  stroke={chapter.highlightZone === 'altitude' ? '#38bdf8' : '#94a3b8'}
                  strokeWidth={1.5}
                />
                <path
                  d="M 196 64 L 352 114 L 326 118 L 244 68 Z"
                  fill={chapter.highlightZone === 'altitude' ? 'rgba(56,189,248,0.35)' : 'rgba(148,163,184,0.2)'}
                  stroke={chapter.highlightZone === 'altitude' ? '#38bdf8' : '#94a3b8'}
                  strokeWidth={1.5}
                />
                {/* Fuselage */}
                <path
                  d="M 35 56 C 48 45, 76 44, 102 46 L 445 46 L 478 10 L 502 10 L 486 46 L 516 52 L 516 62 L 476 66 L 102 68 C 72 68, 48 64, 35 56 Z"
                  fill="rgba(148, 163, 184, 0.16)"
                  stroke="#94a3b8"
                  strokeWidth={1.5}
                />
                {/* Nose ASARS-2 */}
                <path
                  d="M 35 56 C 48 45, 76 44, 96 46 L 96 67 C 74 68, 48 64, 35 56 Z"
                  fill={chapter.highlightZone === 'radar' ? 'rgba(56,189,248,0.48)' : 'rgba(56,189,248,0.2)'}
                  stroke="#38bdf8"
                  strokeWidth={1.7}
                />
                {/* Cockpit Pilot */}
                <path
                  d="M 108 46 C 122 28, 152 28, 168 46 Z"
                  fill={chapter.highlightZone === 'teaming' ? 'rgba(16,185,129,0.42)' : 'rgba(148,163,184,0.25)'}
                  stroke={chapter.highlightZone === 'teaming' ? '#10b981' : '#94a3b8'}
                  strokeWidth={1.5}
                />
                {/* ARTUμ Kubernetes Bay */}
                <rect
                  x={176}
                  y={48}
                  width={44}
                  height={16}
                  fill={
                    chapter.highlightZone === 'kubernetes' || chapter.highlightZone === 'teaming'
                      ? 'rgba(167,139,250,0.45)'
                      : 'rgba(167,139,250,0.2)'
                  }
                  stroke="#a78bfa"
                  strokeWidth={1.7}
                />
                {/* Data Bus Flow Line between ARTUμ and ASARS-2 */}
                <line
                  x1={96}
                  y1={56}
                  x2={176}
                  y2={56}
                  stroke="#a78bfa"
                  strokeWidth={2}
                  strokeDasharray="4 3"
                />
                <text x={176} y={84} fontSize={10} fontFamily="var(--font-mono)" fill="#c4b5fd">
                  K8s + ARTUμ (MuZero)
                </text>
              </g>

              {/* Human-Machine Split Badge */}
              <g transform="translate(360, 194)">
                <rect
                  x={0}
                  y={0}
                  width={310}
                  height={62}
                  rx={8}
                  fill="rgba(7, 11, 18, 0.88)"
                  stroke="rgba(167, 139, 250, 0.5)"
                />
                <text x={14} y={22} fontSize={10.5} fontWeight={700} fontFamily="var(--font-mono)" fill="#38bdf8">
                  PILOTO ("VUDU"): VUELO + AIRE-AIRE
                </text>
                <text x={14} y={44} fontSize={10.5} fontWeight={700} fontFamily="var(--font-mono)" fill="#c4b5fd">
                  ARTUμ (IA): RADAR ASARS-2 + MCTS PUCT
                </text>
              </g>
            </svg>
          </div>

          {/* Engineering Takeaway & Action Links */}
          <div
            style={{
              background: 'rgba(16, 185, 129, 0.08)',
              border: '1px solid rgba(16, 185, 129, 0.28)',
              borderRadius: 10,
              padding: 13,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, fontWeight: 700, color: 'var(--accent-emerald)' }}>
              <ShieldCheck size={14} />
              <span>CLAVE DE INGENIERÍA DEL CAPÍTULO</span>
            </div>
            <p style={{ margin: 0, fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.55 }}>
              {chapter.engineeringTakeaway}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onOpenU2Part(chapter.targetPartId);
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 12px',
                  borderRadius: 7,
                  border: '1px solid var(--border-blueprint)',
                  background: 'var(--accent-cyan-soft)',
                  color: 'var(--accent-cyan)',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <Compass size={13} /> {chapter.targetPartLabel} <ArrowRight size={13} />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onOpenPhysicsLabs();
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 12px',
                  borderRadius: 7,
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-canvas)',
                  color: 'var(--text-secondary)',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <Radar size={13} /> Probar Labs Físicos "What-If"
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
