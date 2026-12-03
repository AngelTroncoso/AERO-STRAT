import React, { useMemo, useState } from 'react';
import {
  Activity,
  Anchor,
  Box,
  Compass,
  Eye,
  Fan,
  Layers,
  Maximize2,
  Plane,
  Rocket,
  ScanLine,
  Shield,
  SlidersHorizontal,
  Tag,
} from 'lucide-react';
import { CATEGORY_META, DOMAIN_LABELS, VEHICLES } from '../data/vehicles';
import type { SubsystemCategory, VehicleDomain } from '../types/engineering';
import { BlueprintCanvas } from './BlueprintCanvas';
import { ComponentInspector } from './ComponentInspector';
import { Vehicle3DViewport } from './Vehicle3DViewport';
import { soundFx } from '../utils/soundFx';

interface VehicleAnalyzerProps {
  selectedVehicleId: string;
  selectedPartId?: string;
  onSelectVehicleId: (id: string) => void;
  onSelectPartId?: (partId: string) => void;
  onOpenArtumuLab: () => void;
}

const DOMAIN_ICONS: Record<VehicleDomain, React.ReactNode> = {
  aircraft: <Plane size={15} />,
  helicopter: <Fan size={15} />,
  tank: <Shield size={15} />,
  ship: <Anchor size={15} />,
  missile: <Rocket size={15} />,
};

export const VehicleAnalyzer: React.FC<VehicleAnalyzerProps> = ({
  selectedVehicleId,
  selectedPartId,
  onSelectVehicleId,
  onSelectPartId,
  onOpenArtumuLab,
}) => {
  const [domainFilter, setDomainFilter] = useState<VehicleDomain | 'all'>('all');
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');
  const [explodePct, setExplodePct] = useState<number>(0);
  const [xrayMode, setXrayMode] = useState<boolean>(false);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [showFlows, setShowFlows] = useState<boolean>(true);
  const [categoryFilter, setCategoryFilter] = useState<SubsystemCategory | 'all'>('all');
  const [selectedCompByVehicle, setSelectedCompByVehicle] = useState<Record<string, string>>({});
  const [hoveredCompId, setHoveredCompId] = useState<string | null>(null);

  const visibleVehicles = useMemo(() => {
    if (domainFilter === 'all') return VEHICLES;
    return VEHICLES.filter((v) => v.domain === domainFilter);
  }, [domainFilter]);

  const activeVehicle = useMemo(
    () => VEHICLES.find((v) => v.id === selectedVehicleId) ?? VEHICLES[0],
    [selectedVehicleId]
  );

  const activeComponentId =
    (selectedPartId && activeVehicle.components.some((c) => c.id === selectedPartId)
      ? selectedPartId
      : selectedCompByVehicle[activeVehicle.id]) ?? activeVehicle.components[0].id;

  const activeComponent = useMemo(
    () =>
      activeVehicle.components.find((c) => c.id === activeComponentId) ??
      activeVehicle.components[0],
    [activeVehicle, activeComponentId]
  );

  const handleDomainSelect = (domain: VehicleDomain | 'all') => {
    soundFx.playClick();
    setDomainFilter(domain);
    if (domain !== 'all' && activeVehicle.domain !== domain) {
      const firstMatch = VEHICLES.find((v) => v.domain === domain);
      if (firstMatch) onSelectVehicleId(firstMatch.id);
    }
  };

  const handleSelectComponent = (compId: string) => {
    soundFx.playClick(600, 0.035);
    setSelectedCompByVehicle((prev) => ({
      ...prev,
      [activeVehicle.id]: compId,
    }));
    onSelectPartId?.(compId);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Domain Filter & Vehicle Selector Strip */}
      <section
        aria-label="Selector de categoría y modelo militar"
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
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => handleDomainSelect('all')}
              style={{
                padding: '7px 13px',
                borderRadius: 8,
                border:
                  domainFilter === 'all'
                    ? '1px solid var(--accent-cyan)'
                    : '1px solid var(--border-subtle)',
                background: domainFilter === 'all' ? 'var(--accent-cyan-soft)' : 'var(--bg-canvas)',
                color: domainFilter === 'all' ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Todos ({VEHICLES.length})
            </button>
            {(['aircraft', 'helicopter', 'tank', 'ship', 'missile'] as VehicleDomain[]).map((domain) => {
              const active = domainFilter === domain;
              const info = DOMAIN_LABELS[domain];
              return (
                <button
                  key={domain}
                  type="button"
                  onClick={() => handleDomainSelect(domain)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 7,
                    padding: '7px 13px',
                    borderRadius: 8,
                    border: active
                      ? '1px solid var(--accent-cyan)'
                      : '1px solid var(--border-subtle)',
                    background: active ? 'var(--accent-cyan-soft)' : 'var(--bg-canvas)',
                    color: active ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {DOMAIN_ICONS[domain]}
                  <span>{info.label}</span>
                </button>
              );
            })}
          </div>

          <span className="mono" style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
            {activeVehicle.components.length} subsistemas documentados en {activeVehicle.name}
          </span>
        </div>

        {/* Vehicle Model Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: 10,
          }}
        >
          {visibleVehicles.map((v) => {
            const isSelected = v.id === activeVehicle.id;
            const domainMeta = DOMAIN_LABELS[v.domain];
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => onSelectVehicleId(v.id)}
                style={{
                  textAlign: 'left',
                  padding: '11px 13px',
                  borderRadius: 10,
                  border: isSelected
                    ? '1px solid var(--border-active)'
                    : '1px solid var(--border-subtle)',
                  background: isSelected ? 'var(--bg-panel-elevated)' : 'var(--bg-canvas)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                  }}
                >
                  <span
                    className="mono"
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      color: isSelected ? 'var(--accent-cyan)' : 'var(--text-muted)',
                    }}
                  >
                    {domainMeta.badge}
                  </span>
                  {v.artumuConnection && (
                    <span
                      className="mono"
                      style={{
                        fontSize: 10,
                        padding: '1px 6px',
                        borderRadius: 4,
                        background: 'var(--accent-violet-soft)',
                        color: '#c4b5fd',
                      }}
                    >
                      ARTUμ HOST
                    </span>
                  )}
                </div>
                <div
                  className="display-font"
                  style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}
                >
                  {v.name}
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
                  {v.era} · {v.components.length} piezas
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Vehicle Engineering Summary Header */}
      <section
        style={{
          background: 'var(--bg-panel)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: '16px 20px',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr)',
          gap: 18,
        }}
        className="vehicle-summary-grid"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span
              className="mono"
              style={{
                fontSize: 11,
                padding: '3px 8px',
                borderRadius: 6,
                background: 'var(--accent-cyan-soft)',
                color: 'var(--accent-cyan)',
              }}
            >
              {activeVehicle.designation}
            </span>
            <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
              {activeVehicle.origin}
            </span>
          </div>
          <h2
            className="display-font"
            style={{ margin: 0, fontSize: 24, fontWeight: 700, color: 'var(--text-primary)' }}
          >
            {activeVehicle.name}
          </h2>
          <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            {activeVehicle.summary}
          </p>
          {activeVehicle.artumuConnection && (
            <div
              style={{
                marginTop: 4,
                padding: '9px 12px',
                borderRadius: 8,
                background: 'rgba(167, 139, 250, 0.1)',
                border: '1px solid rgba(167, 139, 250, 0.38)',
                fontSize: 12.5,
                color: '#ddd6fe',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                flexWrap: 'wrap',
              }}
            >
              <span>{activeVehicle.artumuConnection}</span>
              <button
                type="button"
                onClick={onOpenArtumuLab}
                style={{
                  padding: '5px 10px',
                  borderRadius: 6,
                  border: '1px solid rgba(167, 139, 250, 0.55)',
                  background: 'rgba(167, 139, 250, 0.2)',
                  color: '#fff',
                  fontSize: 11.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Abrir Lab ARTUμ
              </button>
            </div>
          )}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 8,
            alignContent: 'start',
          }}
        >
          <div
            style={{
              background: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 8,
              padding: '9px 11px',
            }}
          >
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Longitud / Eslora</div>
            <div className="mono" style={{ fontSize: 13, fontWeight: 700 }}>
              {activeVehicle.dimensions.length}
            </div>
          </div>
          <div
            style={{
              background: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 8,
              padding: '9px 11px',
            }}
          >
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Envergadura / Manga</div>
            <div className="mono" style={{ fontSize: 13, fontWeight: 700 }}>
              {activeVehicle.dimensions.widthOrSpan}
            </div>
          </div>
          <div
            style={{
              background: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 8,
              padding: '9px 11px',
            }}
          >
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Masa / Desplazamiento</div>
            <div className="mono" style={{ fontSize: 13, fontWeight: 700 }}>
              {activeVehicle.dimensions.weightOrDisplacement}
            </div>
          </div>
          <div
            style={{
              background: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 8,
              padding: '9px 11px',
            }}
          >
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Tripulación</div>
            <div style={{ fontSize: 12.5, fontWeight: 600 }}>{activeVehicle.crew}</div>
          </div>
          <div
            style={{
              gridColumn: '1 / -1',
              background: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 8,
              padding: '9px 11px',
            }}
          >
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Planta Motriz & Doctrina</div>
            <div style={{ fontSize: 12, color: 'var(--text-primary)', marginTop: 2 }}>
              <strong>{activeVehicle.powerplantSummary}</strong> — {activeVehicle.keyDoctrine}
            </div>
          </div>
        </div>
      </section>

      {/* Main CAD Workbench: Exploded Controls + Blueprint + Inspector */}
      <div
        className="workbench-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.35fr) minmax(320px, 0.95fr)',
          gap: 18,
          alignItems: 'start',
        }}
      >
        {/* Left Column: CAD Controls + SVG Blueprint + Component Inventory */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Interactive CAD Control Bar */}
          <div
            style={{
              background: 'var(--bg-panel)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '12px 15px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: '1 1 260px' }}>
                <Maximize2 size={15} color="var(--accent-cyan)" />
                <label
                  htmlFor="explode-slider"
                  style={{ fontSize: 12.5, fontWeight: 600, whiteSpace: 'nowrap' }}
                >
                  Despiece Explosivo
                </label>
                <input
                  id="explode-slider"
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={explodePct}
                  onChange={(e) => setExplodePct(Number(e.target.value))}
                  style={{ flex: 1, minWidth: 110 }}
                />
                <span
                  className="mono"
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: 'var(--accent-cyan)',
                    minWidth: 38,
                    textAlign: 'right',
                  }}
                >
                  {explodePct}%
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <div
                  style={{
                    display: 'inline-flex',
                    borderRadius: 7,
                    overflow: 'hidden',
                    border: '1px solid var(--border-blueprint)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      setViewMode('2d');
                    }}
                    className="mono"
                    style={{
                      padding: '4px 9px',
                      border: 'none',
                      background: viewMode === '2d' ? 'var(--accent-cyan)' : 'var(--bg-canvas)',
                      color: viewMode === '2d' ? '#070b12' : 'var(--text-secondary)',
                      fontSize: 11,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    2D CAD
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      setViewMode('3d');
                    }}
                    className="mono"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      padding: '4px 9px',
                      border: 'none',
                      background: viewMode === '3d' ? 'var(--accent-cyan)' : 'var(--bg-canvas)',
                      color: viewMode === '3d' ? '#070b12' : 'var(--text-secondary)',
                      fontSize: 11,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    <Box size={11} /> 3D WebGL
                  </button>
                </div>

                {[0, 50, 100].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      soundFx.playMechanicalSnap();
                      setExplodePct(preset);
                    }}
                    className="mono"
                    style={{
                      padding: '4px 9px',
                      borderRadius: 6,
                      border:
                        explodePct === preset
                          ? '1px solid var(--accent-cyan)'
                          : '1px solid var(--border-subtle)',
                      background:
                        explodePct === preset ? 'var(--accent-cyan-soft)' : 'var(--bg-canvas)',
                      color: explodePct === preset ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                      fontSize: 11,
                      cursor: 'pointer',
                    }}
                  >
                    {preset === 0 ? 'Armado' : preset === 50 ? '50%' : 'Explosión'}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    setXrayMode((v) => !v);
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    padding: '5px 10px',
                    borderRadius: 6,
                    border: xrayMode
                      ? '1px solid var(--accent-emerald)'
                      : '1px solid var(--border-subtle)',
                    background: xrayMode ? 'var(--accent-emerald-soft)' : 'var(--bg-canvas)',
                    color: xrayMode ? 'var(--accent-emerald)' : 'var(--text-secondary)',
                    fontSize: 11.5,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <ScanLine size={13} /> Rayos X
                </button>

                {viewMode === '2d' && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        soundFx.playClick();
                        setShowFlows((v) => !v);
                      }}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        padding: '5px 10px',
                        borderRadius: 6,
                        border: showFlows
                          ? '1px solid var(--accent-emerald)'
                          : '1px solid var(--border-subtle)',
                        background: showFlows ? 'var(--accent-emerald-soft)' : 'var(--bg-canvas)',
                        color: showFlows ? 'var(--accent-emerald)' : 'var(--text-secondary)',
                        fontSize: 11.5,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      <Activity size={13} /> Flujos
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        soundFx.playClick();
                        setShowLabels((v) => !v);
                      }}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        padding: '5px 10px',
                        borderRadius: 6,
                        border: showLabels
                          ? '1px solid var(--accent-cyan)'
                          : '1px solid var(--border-subtle)',
                        background: showLabels ? 'var(--accent-cyan-soft)' : 'var(--bg-canvas)',
                        color: showLabels ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                        fontSize: 11.5,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      <Tag size={13} /> Pines
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Subsystem Category Filter */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  fontSize: 11.5,
                  color: 'var(--text-muted)',
                  marginRight: 4,
                }}
              >
                <SlidersHorizontal size={12} /> Subsistemas:
              </span>
              <button
                type="button"
                onClick={() => setCategoryFilter('all')}
                style={{
                  padding: '3px 9px',
                  borderRadius: 999,
                  border:
                    categoryFilter === 'all'
                      ? '1px solid var(--accent-cyan)'
                      : '1px solid var(--border-subtle)',
                  background: categoryFilter === 'all' ? 'var(--accent-cyan-soft)' : 'transparent',
                  color:
                    categoryFilter === 'all' ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                  fontSize: 11,
                  cursor: 'pointer',
                }}
              >
                Todos
              </button>
              {(Object.keys(CATEGORY_META) as SubsystemCategory[]).map((cat) => {
                const meta = CATEGORY_META[cat];
                const hasAny = activeVehicle.components.some((c) => c.category === cat);
                if (!hasAny) return null;
                const active = categoryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    style={{
                      padding: '3px 9px',
                      borderRadius: 999,
                      border: active
                        ? `1px solid ${meta.color}`
                        : '1px solid var(--border-subtle)',
                      background: active ? meta.softBg : 'transparent',
                      color: active ? meta.color : 'var(--text-secondary)',
                      fontSize: 11,
                      cursor: 'pointer',
                    }}
                  >
                    {meta.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive 2D CAD or 3D WebGL Viewport */}
          {viewMode === '2d' ? (
            <BlueprintCanvas
              vehicle={activeVehicle}
              selectedId={activeComponent.id}
              hoveredId={hoveredCompId}
              explodePct={explodePct}
              xrayMode={xrayMode}
              showLabels={showLabels}
              showFlows={showFlows}
              categoryFilter={categoryFilter}
              onSelectComponent={handleSelectComponent}
              onHoverComponent={setHoveredCompId}
            />
          ) : (
            <Vehicle3DViewport
              vehicle={activeVehicle}
              selectedId={activeComponent.id}
              explodePct={explodePct}
              xrayMode={xrayMode}
              categoryFilter={categoryFilter}
              onSelectComponent={handleSelectComponent}
            />
          )}

          {/* Component Breakdown Tree / List */}
          <div
            style={{
              background: 'var(--bg-panel)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              padding: 15,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 10,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12.5, fontWeight: 700 }}>
                <Layers size={14} color="var(--accent-cyan)" />
                <span>DESGLOSE DE PIEZAS Y SUBSISTEMAS ({activeVehicle.components.length})</span>
              </div>
              <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                Click para inspeccionar
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                gap: 8,
              }}
            >
              {[...activeVehicle.components]
                .sort((a, b) => a.layer - b.layer)
                .map((comp, idx) => {
                  const isSelected = comp.id === activeComponent.id;
                  const meta = CATEGORY_META[comp.category];
                  return (
                    <button
                      key={comp.id}
                      type="button"
                      onClick={() => handleSelectComponent(comp.id)}
                      onMouseEnter={() => setHoveredCompId(comp.id)}
                      onMouseLeave={() => setHoveredCompId(null)}
                      style={{
                        textAlign: 'left',
                        padding: '9px 11px',
                        borderRadius: 8,
                        border: isSelected
                          ? '1px solid var(--border-active)'
                          : '1px solid var(--border-subtle)',
                        background: isSelected ? 'var(--bg-panel-elevated)' : 'var(--bg-canvas)',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 5,
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 6,
                        }}
                      >
                        <span className="mono" style={{ fontSize: 10.5, color: meta.color, fontWeight: 700 }}>
                          #{idx + 1} · {comp.code}
                        </span>
                        <span className="mono" style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>
                          {comp.massSharePct}% masa
                        </span>
                      </div>
                      <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-primary)' }}>
                        {comp.name}
                      </div>
                      <div
                        style={{
                          height: 4,
                          borderRadius: 999,
                          background: 'rgba(148, 163, 184, 0.14)',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            width: `${Math.min(100, comp.massSharePct * 2)}%`,
                            height: '100%',
                            background: meta.color,
                          }}
                        />
                      </div>
                    </button>
                  );
                })}
            </div>
          </div>
        </div>

        {/* Right Column: Component Deep-Dive Inspector */}
        <ComponentInspector
          vehicle={activeVehicle}
          component={activeComponent}
          onSelectComponent={handleSelectComponent}
          onOpenArtumuLab={onOpenArtumuLab}
        />
      </div>

      {/* Comparative Subsystem Breakdown Matrix for Active Vehicle */}
      <section
        aria-label="Tabla técnica de descomposición de componentes"
        style={{
          background: 'var(--bg-panel)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: 16,
          overflowX: 'auto',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Compass size={15} color="var(--accent-cyan)" />
          <h3 className="display-font" style={{ margin: 0, fontSize: 15.5, fontWeight: 700 }}>
            Matriz Completa de Subsistemas — {activeVehicle.name}
          </h3>
        </div>
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: 12.5,
            minWidth: 680,
          }}
        >
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}>
              <th style={{ textAlign: 'left', padding: '8px 10px' }}>Código</th>
              <th style={{ textAlign: 'left', padding: '8px 10px' }}>Subsistema / Pieza</th>
              <th style={{ textAlign: 'left', padding: '8px 10px' }}>Categoría</th>
              <th style={{ textAlign: 'right', padding: '8px 10px' }}>Capa CAD</th>
              <th style={{ textAlign: 'right', padding: '8px 10px' }}>Peso Est.</th>
              <th style={{ textAlign: 'left', padding: '8px 10px' }}>Materiales Clave</th>
              <th style={{ textAlign: 'center', padding: '8px 10px' }}>Inspeccionar</th>
            </tr>
          </thead>
          <tbody>
            {activeVehicle.components.map((comp) => {
              const meta = CATEGORY_META[comp.category];
              const isSelected = comp.id === activeComponent.id;
              return (
                <tr
                  key={comp.id}
                  style={{
                    borderBottom: '1px solid rgba(148, 163, 184, 0.08)',
                    background: isSelected ? 'rgba(56, 189, 248, 0.08)' : 'transparent',
                  }}
                >
                  <td className="mono" style={{ padding: '9px 10px', color: meta.color, fontWeight: 600 }}>
                    {comp.code}
                  </td>
                  <td style={{ padding: '9px 10px', fontWeight: 600, color: 'var(--text-primary)' }}>
                    {comp.name}
                  </td>
                  <td style={{ padding: '9px 10px', color: 'var(--text-secondary)' }}>{meta.label}</td>
                  <td className="mono" style={{ padding: '9px 10px', textAlign: 'right' }}>
                    L{comp.layer}
                  </td>
                  <td className="mono" style={{ padding: '9px 10px', textAlign: 'right' }}>
                    {comp.massSharePct}%
                  </td>
                  <td style={{ padding: '9px 10px', color: 'var(--text-secondary)' }}>
                    {comp.materials.slice(0, 2).join(', ')}
                  </td>
                  <td style={{ padding: '9px 10px', textAlign: 'center' }}>
                    <button
                      type="button"
                      onClick={() => handleSelectComponent(comp.id)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        padding: '4px 9px',
                        borderRadius: 6,
                        border: '1px solid var(--border-subtle)',
                        background: isSelected ? 'var(--accent-cyan-soft)' : 'var(--bg-canvas)',
                        color: isSelected ? 'var(--accent-cyan)' : 'var(--text-primary)',
                        fontSize: 11.5,
                        cursor: 'pointer',
                      }}
                    >
                      <Eye size={12} /> Ver
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </div>
  );
};
