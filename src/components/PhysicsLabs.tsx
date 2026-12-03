import React, { useMemo, useState } from 'react';
import { Crosshair, Radar, ShieldAlert, Sliders } from 'lucide-react';
import { computeBallisticSimulation, computeRcsSimulation } from '../engine/physicsLabs';
import { soundFx } from '../utils/soundFx';

export const PhysicsLabs: React.FC = () => {
  // Lab 1: Radar RCS & Stealth
  const [azimuthDeg, setAzimuthDeg] = useState(15);
  const [parallelEdges, setParallelEdges] = useState(true);
  const [sDuctHiddenFan, setSDuctHiddenFan] = useState(true);
  const [ramCoating, setRamCoating] = useState(true);

  // Lab 2: Ballistics vs Sloped Armor
  const [gun, setGun] = useState<'m256_l44' | 'rh120_l55a1'>('rh120_l55a1');
  const [rangeMeters, setRangeMeters] = useState(2000);
  const [slopeDeg, setSlopeDeg] = useState(60);
  const [baseArmorMm, setBaseArmorMm] = useState(280);
  const [neraFactor, setNeraFactor] = useState(1.55);

  const rcsResult = useMemo(
    () =>
      computeRcsSimulation({
        azimuthDeg,
        parallelEdges,
        sDuctHiddenFan,
        ramCoating,
      }),
    [azimuthDeg, parallelEdges, sDuctHiddenFan, ramCoating]
  );

  const ballisticResult = useMemo(
    () =>
      computeBallisticSimulation({
        gun,
        rangeMeters,
        slopeDeg,
        baseArmorMm,
        neraFactor,
      }),
    [gun, rangeMeters, slopeDeg, baseArmorMm, neraFactor]
  );

  const buildPolarPath = (key: 'stealthNorm' | 'conventionalNorm') => {
    const cx = 135;
    const cy = 135;
    const maxR = 108;
    return (
      rcsResult.polarSamples
        .map((pt, idx) => {
          const rad = ((pt.deg - 90) * Math.PI) / 180;
          const r = pt[key] * maxR;
          const x = (cx + Math.cos(rad) * r).toFixed(1);
          const y = (cy + Math.sin(rad) * r).toFixed(1);
          return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
        })
        .join(' ') + ' Z'
    );
  };

  const azRad = ((azimuthDeg - 90) * Math.PI) / 180;
  const azX = 135 + Math.cos(azRad) * 112;
  const azY = 135 + Math.sin(azRad) * 112;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <section
        style={{
          background: 'var(--bg-panel)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: '16px 20px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Sliders size={18} color="var(--accent-cyan)" />
          <h2 className="display-font" style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>
            Laboratorios Físicos Interactivos ("What-If" Ingeniería)
          </h2>
        </div>
        <p style={{ margin: '5px 0 0', fontSize: 13, color: 'var(--text-secondary)' }}>
          Experimenta con las ecuaciones reales detrás del sigilo radar del F-22A y la balística
          terminal de los carros M1A2 Abrams y Leopard 2A7V.
        </p>
      </section>

      <div
        className="workbench-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
          gap: 18,
          alignItems: 'start',
        }}
      >
        {/* LAB 1: RADAR RCS & STEALTH */}
        <section
          aria-label="Laboratorio de sección radar RCS y sigilo"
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Radar size={16} color="var(--accent-cyan)" />
              <h3 className="display-font" style={{ margin: 0, fontSize: 16.5, fontWeight: 700 }}>
                Lab 1: Sección Radar (RCS) & Sigilo F-22A
              </h3>
            </div>
            <span className="mono" style={{ fontSize: 11, color: 'var(--accent-emerald)' }}>
              R ∝ σ^(1/4)
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '270px minmax(0, 1fr)',
              gap: 14,
              alignItems: 'center',
            }}
            className="vehicle-summary-grid"
          >
            {/* Polar Plot SVG */}
            <div
              className="blueprint-grid-bg"
              style={{
                borderRadius: 10,
                border: '1px solid var(--border-blueprint)',
                padding: 8,
              }}
            >
              <svg viewBox="0 0 270 270" style={{ width: '100%', height: 'auto', display: 'block' }}>
                {[36, 72, 108].map((r) => (
                  <circle
                    key={r}
                    cx={135}
                    cy={135}
                    r={r}
                    fill="none"
                    stroke="rgba(56,189,248,0.16)"
                    strokeDasharray="3 3"
                  />
                ))}
                <line x1={135} y1={16} x2={135} y2={254} stroke="rgba(148,163,184,0.2)" />
                <line x1={16} y1={135} x2={254} y2={135} stroke="rgba(148,163,184,0.2)" />

                {/* Conventional 4th Gen Lobe */}
                <path
                  d={buildPolarPath('conventionalNorm')}
                  fill="rgba(244, 63, 94, 0.12)"
                  stroke="#f43f5e"
                  strokeWidth={1.3}
                  strokeDasharray="4 3"
                />
                {/* Stealth Configured Lobe */}
                <path
                  d={buildPolarPath('stealthNorm')}
                  fill="rgba(56, 189, 248, 0.24)"
                  stroke="#38bdf8"
                  strokeWidth={1.8}
                />
                {/* Azimuth Beam */}
                <line x1={135} y1={135} x2={azX} y2={azY} stroke="#f59e0b" strokeWidth={1.6} />
                <circle cx={azX} cy={azY} r={3.5} fill="#f59e0b" />
                <text x={135} y={13} textAnchor="middle" fontSize={9} fontFamily="var(--font-mono)" fill="#9fb2cc">
                  PROA 0°
                </text>
              </svg>
            </div>

            {/* Controls & Live Readouts */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                  <label htmlFor="rcs-az">Ángulo de incidencia radar</label>
                  <span className="mono" style={{ color: 'var(--accent-amber)', fontWeight: 700 }}>
                    {azimuthDeg}°
                  </span>
                </div>
                <input
                  id="rcs-az"
                  type="range"
                  min={0}
                  max={350}
                  step={5}
                  value={azimuthDeg}
                  onChange={(e) => setAzimuthDeg(Number(e.target.value))}
                  style={{ width: '100%' }}
                />
              </div>

              {[
                {
                  label: 'Tomas S-Duct (oculta álabes fan)',
                  checked: sDuctHiddenFan,
                  toggle: () => setSDuctHiddenFan((v) => !v),
                },
                {
                  label: 'Bordes paralelos ±42° + derivas 28°',
                  checked: parallelEdges,
                  toggle: () => setParallelEdges((v) => !v),
                },
                {
                  label: 'Recubrimiento absorbente RAM',
                  checked: ramCoating,
                  toggle: () => setRamCoating((v) => !v),
                },
              ].map((item) => (
                <label
                  key={item.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: 12.5,
                    cursor: 'pointer',
                    background: 'var(--bg-canvas)',
                    padding: '7px 10px',
                    borderRadius: 7,
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => {
                      soundFx.playClick();
                      item.toggle();
                    }}
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: 8,
            }}
          >
            <div style={{ background: 'var(--bg-canvas)', padding: 10, borderRadius: 8, border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>RCS en ángulo</div>
              <div className="mono" style={{ fontSize: 14, fontWeight: 700, color: 'var(--accent-cyan)' }}>
                {rcsResult.rcsDbsm.toFixed(1)} dBsm
              </div>
              <div className="mono" style={{ fontSize: 10.5, color: 'var(--text-secondary)' }}>
                ({rcsResult.rcsSqMeters.toFixed(4)} m²)
              </div>
            </div>
            <div style={{ background: 'var(--bg-canvas)', padding: 10, borderRadius: 8, border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Alcance detección</div>
              <div className="mono" style={{ fontSize: 14, fontWeight: 700, color: 'var(--accent-emerald)' }}>
                {Math.round(rcsResult.detectionRangeKm)} km
              </div>
              <div className="mono" style={{ fontSize: 10.5, color: 'var(--text-secondary)' }}>
                vs {Math.round(rcsResult.baselineRangeKm)} km 4.ª Gen
              </div>
            </div>
            <div style={{ background: 'var(--bg-canvas)', padding: 10, borderRadius: 8, border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Reducción alcance</div>
              <div className="mono" style={{ fontSize: 14, fontWeight: 700, color: 'var(--accent-amber)' }}>
                -{rcsResult.reductionPct.toFixed(0)}%
              </div>
              <div className="mono" style={{ fontSize: 10.5, color: 'var(--text-secondary)' }}>
                ventaja First-Shot
              </div>
            </div>
          </div>
        </section>

        {/* LAB 2: TERMINAL BALLISTICS VS SLOPED ARMOR */}
        <section
          aria-label="Laboratorio de balística terminal frente a blindaje inclinado"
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Crosshair size={16} color="var(--accent-amber)" />
              <h3 className="display-font" style={{ margin: 0, fontSize: 16.5, fontWeight: 700 }}>
                Lab 2: Balística APFSDS vs Blindaje Inclinado
              </h3>
            </div>
            <span className="mono" style={{ fontSize: 11, color: 'var(--accent-amber)' }}>
              t_eff = t₀ / cos(θ)
            </span>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            {[
              { id: 'm256_l44' as const, label: 'M256 L/44 (Abrams · 1,680 m/s)' },
              { id: 'rh120_l55a1' as const, label: 'Rh-120 L/55A1 (Leopard · 1,750 m/s)' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setGun(opt.id);
                }}
                style={{
                  flex: 1,
                  padding: '8px 10px',
                  borderRadius: 8,
                  border:
                    gun === opt.id
                      ? '1px solid var(--accent-amber)'
                      : '1px solid var(--border-subtle)',
                  background: gun === opt.id ? 'var(--accent-amber-soft)' : 'var(--bg-canvas)',
                  color: gun === opt.id ? 'var(--accent-amber)' : 'var(--text-secondary)',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Sliders */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
            <div style={{ background: 'var(--bg-canvas)', padding: 10, borderRadius: 8, border: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
                <label htmlFor="bal-range">Distancia combate</label>
                <span className="mono" style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>
                  {rangeMeters} m
                </span>
              </div>
              <input
                id="bal-range"
                type="range"
                min={500}
                max={4500}
                step={250}
                value={rangeMeters}
                onChange={(e) => setRangeMeters(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </div>

            <div style={{ background: 'var(--bg-canvas)', padding: 10, borderRadius: 8, border: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
                <label htmlFor="bal-slope">Inclinación coraza θ</label>
                <span className="mono" style={{ color: 'var(--accent-amber)', fontWeight: 700 }}>
                  {slopeDeg}°
                </span>
              </div>
              <input
                id="bal-slope"
                type="range"
                min={0}
                max={74}
                step={2}
                value={slopeDeg}
                onChange={(e) => setSlopeDeg(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </div>

            <div style={{ background: 'var(--bg-canvas)', padding: 10, borderRadius: 8, border: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
                <label htmlFor="bal-armor">Espesor nominal t₀</label>
                <span className="mono">{baseArmorMm} mm</span>
              </div>
              <input
                id="bal-armor"
                type="range"
                min={120}
                max={420}
                step={20}
                value={baseArmorMm}
                onChange={(e) => setBaseArmorMm(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </div>

            <div style={{ background: 'var(--bg-canvas)', padding: 10, borderRadius: 8, border: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
                <label htmlFor="bal-nera">Factor compuesto NERA/DU</label>
                <span className="mono">{neraFactor.toFixed(2)}×</span>
              </div>
              <input
                id="bal-nera"
                type="range"
                min={1}
                max={1.9}
                step={0.05}
                value={neraFactor}
                onChange={(e) => setNeraFactor(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </div>
          </div>

          {/* Visual Angle & Penetration Output */}
          <div
            style={{
              background: ballisticResult.penetrated
                ? 'rgba(244, 63, 94, 0.1)'
                : 'rgba(16, 185, 129, 0.1)',
              border: ballisticResult.penetrated
                ? '1px solid rgba(244, 63, 94, 0.45)'
                : '1px solid rgba(16, 185, 129, 0.45)',
              borderRadius: 10,
              padding: 12,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 10,
            }}
          >
            <div>
              <div
                className="mono"
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: ballisticResult.penetrated ? '#fda4af' : '#6ee7b7',
                }}
              >
                {ballisticResult.penetrated
                  ? 'IMPACTO PERFORANTE ESTIMADO'
                  : 'BLINDAJE CONTIENE EL PENETRADOR'}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                Velocidad impacto: <strong>{ballisticResult.impactVelocityMs} m/s</strong> · Energía:{' '}
                <strong>{ballisticResult.kineticEnergyMj} MJ</strong>
              </div>
            </div>

            <div className="mono" style={{ textAlign: 'right', fontSize: 12 }}>
              <div>
                Perforación: <strong>{ballisticResult.estimatedPenetrationMm} mm</strong>
              </div>
              <div>
                Resistencia efect.: <strong>{ballisticResult.effectiveArmorMm} mm RHAe</strong>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: 'var(--text-muted)' }}>
            <ShieldAlert size={13} /> Modelo físico educativo aproximado basado en geometría balística pública.
          </div>
        </section>
      </div>
    </div>
  );
};
