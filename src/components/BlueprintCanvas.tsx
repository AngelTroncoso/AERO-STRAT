import React, { useMemo, useState } from 'react';
import { Maximize, ZoomIn, ZoomOut } from 'lucide-react';
import { CATEGORY_META } from '../data/vehicles';
import type { SubsystemCategory, VehicleComponent, VehicleModel } from '../types/engineering';

interface BlueprintCanvasProps {
  vehicle: VehicleModel;
  selectedId: string;
  hoveredId: string | null;
  explodePct: number;
  xrayMode: boolean;
  showLabels: boolean;
  showFlows?: boolean;
  categoryFilter: SubsystemCategory | 'all';
  onSelectComponent: (id: string) => void;
  onHoverComponent: (id: string | null) => void;
}

export const BlueprintCanvas: React.FC<BlueprintCanvasProps> = ({
  vehicle,
  selectedId,
  hoveredId,
  explodePct,
  xrayMode,
  showLabels,
  showFlows = true,
  categoryFilter,
  onSelectComponent,
  onHoverComponent,
}) => {
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);

  const explodeFactor = explodePct / 100;

  const selectedComponent = useMemo(
    () => vehicle.components.find((c) => c.id === selectedId) ?? vehicle.components[0],
    [vehicle, selectedId]
  );

  const hoveredComponent = useMemo(
    () => (hoveredId ? vehicle.components.find((c) => c.id === hoveredId) ?? null : null),
    [vehicle.components, hoveredId]
  );

  const orderedComponents = useMemo(
    () => [...vehicle.components].sort((a, b) => a.layer - b.layer),
    [vehicle.components]
  );

  const relatedIds = useMemo(() => {
    const active = vehicle.components.find((c) => c.id === (hoveredId ?? selectedId));
    return new Set(active?.dependencies ?? []);
  }, [vehicle.components, hoveredId, selectedId]);

  const getOffset = (comp: VehicleComponent) => ({
    dx: comp.explodeOffset.x * explodeFactor,
    dy: comp.explodeOffset.y * explodeFactor,
  });

  const handleZoomIn = () => setZoom((z) => Math.min(2.4, Number((z + 0.35).toFixed(2))));
  const handleZoomOut = () => {
    setZoom((z) => {
      const next = Math.max(1, Number((z - 0.35).toFixed(2)));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };
  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  // Compute dynamic viewBox for crisp vector zoom without blur
  const baseParts = vehicle.viewBox.split(' ').map(Number);
  const baseW = baseParts[2] || 920;
  const baseH = baseParts[3] || 460;
  const viewW = baseW / zoom;
  const viewH = baseH / zoom;
  const centerX = baseW / 2 - pan.x;
  const centerY = baseH / 2 - pan.y;
  const minX = Math.max(-140, Math.min(baseW - viewW + 140, centerX - viewW / 2));
  const minY = Math.max(-100, Math.min(baseH - viewH + 100, centerY - viewH / 2));
  const activeViewBox = `${minX.toFixed(1)} ${minY.toFixed(1)} ${viewW.toFixed(1)} ${viewH.toFixed(1)}`;

  const activeBanner = hoveredComponent ?? selectedComponent;
  const activeBannerMeta = CATEGORY_META[activeBanner.category];

  return (
    <div
      className="blueprint-grid-bg"
      style={{
        position: 'relative',
        border: '1px solid var(--border-blueprint)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
      }}
    >
      {/* Top-left CAD Corner Telemetry */}
      <div
        style={{
          position: 'absolute',
          top: 10,
          left: 12,
          zIndex: 4,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 6,
          pointerEvents: 'none',
        }}
      >
        <span
          className="mono"
          style={{
            fontSize: 10.5,
            letterSpacing: '0.06em',
            padding: '4px 8px',
            borderRadius: 6,
            background: 'rgba(7, 11, 18, 0.88)',
            border: '1px solid var(--border-blueprint)',
            color: 'var(--accent-cyan)',
          }}
        >
          CAD // {vehicle.id.toUpperCase()} ({vehicle.components.length} PIEZAS)
        </span>
        <span
          className="mono"
          style={{
            fontSize: 10.5,
            padding: '4px 8px',
            borderRadius: 6,
            background: 'rgba(7, 11, 18, 0.88)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-secondary)',
          }}
        >
          DESPIECE: {explodePct}% {xrayMode ? '· RAYOS X' : ''} · {zoom.toFixed(1)}×
        </span>
      </div>

      {/* Top-right Live Hover/Selected HUD + Zoom Buttons */}
      <div
        style={{
          position: 'absolute',
          top: 10,
          right: 12,
          zIndex: 5,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <div
          className="mono"
          style={{
            fontSize: 10.5,
            padding: '4px 9px',
            borderRadius: 6,
            background: 'rgba(7, 11, 18, 0.9)',
            border: `1px solid ${activeBannerMeta.borderColor}`,
            color: activeBannerMeta.color,
            maxWidth: 260,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
          }}
        >
          {hoveredComponent ? 'FOCO: ' : 'ACTIVO: '}
          {activeBanner.code} · {activeBanner.name}
        </div>

        <div
          style={{
            display: 'inline-flex',
            background: 'rgba(7, 11, 18, 0.9)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 6,
            overflow: 'hidden',
          }}
        >
          <button
            type="button"
            onClick={handleZoomOut}
            title="Alejar zoom"
            aria-label="Alejar zoom del plano"
            style={{
              padding: '4px 7px',
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <ZoomOut size={13} />
          </button>
          <button
            type="button"
            onClick={handleResetView}
            title="Restablecer encuadre"
            aria-label="Restablecer zoom y encuadre"
            style={{
              padding: '4px 7px',
              background: 'transparent',
              borderLeft: '1px solid var(--border-subtle)',
              borderRight: '1px solid var(--border-subtle)',
              borderTop: 'none',
              borderBottom: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Maximize size={12} />
          </button>
          <button
            type="button"
            onClick={handleZoomIn}
            title="Acercar zoom para detalle"
            aria-label="Acercar zoom del plano"
            style={{
              padding: '4px 7px',
              background: 'transparent',
              border: 'none',
              color: 'var(--accent-cyan)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <ZoomIn size={13} />
          </button>
        </div>
      </div>

      {/* Bottom-left Legend */}
      <div
        style={{
          position: 'absolute',
          bottom: 10,
          left: 12,
          zIndex: 4,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 10,
          pointerEvents: 'none',
          background: 'rgba(7, 11, 18, 0.84)',
          padding: '4px 10px',
          borderRadius: 6,
          border: '1px solid var(--border-subtle)',
        }}
      >
        <span className="mono" style={{ fontSize: 10.5, color: 'var(--accent-cyan)' }}>
          ● Seleccionado
        </span>
        <span className="mono" style={{ fontSize: 10.5, color: 'var(--accent-emerald)' }}>
          ◌ Dependencia Sistémica
        </span>
        <span className="mono" style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>
          {zoom > 1 ? 'Arrastra para desplazar · ' : ''}Haz clic en cada pieza para analizar
        </span>
      </div>

      <svg
        viewBox={activeViewBox}
        role="img"
        aria-label={`Diagrama técnico interactivo de ${vehicle.name}`}
        onMouseDown={(e) => {
          if (zoom <= 1) return;
          setDragStart({ x: e.clientX, y: e.clientY });
        }}
        onMouseMove={(e) => {
          if (!dragStart || zoom <= 1) return;
          const dx = (e.clientX - dragStart.x) / zoom;
          const dy = (e.clientY - dragStart.y) / zoom;
          setPan((p) => ({ x: p.x + dx, y: p.y + dy }));
          setDragStart({ x: e.clientX, y: e.clientY });
        }}
        onMouseUp={() => setDragStart(null)}
        onMouseLeave={() => setDragStart(null)}
        style={{
          width: '100%',
          height: 'auto',
          minHeight: 400,
          maxHeight: 540,
          display: 'block',
          userSelect: 'none',
          cursor: zoom > 1 ? (dragStart ? 'grabbing' : 'grab') : 'default',
        }}
      >
        <defs>
          <filter id="glow-selected" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <pattern id="cad-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(56,189,248,0.12)" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Datum Horizontal Centerline & Coordinate Rulers */}
        <line
          x1={25}
          y1={vehicle.datumAxisY}
          x2={895}
          y2={vehicle.datumAxisY}
          stroke="rgba(56, 189, 248, 0.16)"
          strokeDasharray="6 6"
          strokeWidth={1}
        />
        <line
          x1={460}
          y1={24}
          x2={460}
          y2={436}
          stroke="rgba(56, 189, 248, 0.12)"
          strokeDasharray="4 6"
          strokeWidth={1}
        />

        {/* Ambient Technical Blueprint Markings (waterline, scale bar, rivets/ribs) */}
        {vehicle.ambientDetails && (
          <g aria-hidden="true" opacity={explodePct > 35 ? 0.25 : 0.45}>
            {vehicle.ambientDetails.map((shape, idx) => (
              <path
                key={`amb-${idx}`}
                d={shape.d}
                fill={shape.noFill || shape.dashed ? 'none' : 'rgba(148, 163, 184, 0.12)'}
                stroke={shape.accent ? 'rgba(56, 189, 248, 0.35)' : 'rgba(148, 163, 184, 0.28)'}
                strokeWidth={shape.strokeWidth ?? 0.9}
                strokeDasharray={shape.dashed ? '5 4' : undefined}
              />
            ))}
          </g>
        )}

        {/* Ghost Reference Silhouette in X-Ray or Exploded views */}
        {(xrayMode || explodePct > 0) && (
          <g aria-hidden="true" opacity={xrayMode ? 0.38 : 0.22}>
            {vehicle.silhouettePaths.map((d, idx) => (
              <path
                key={idx}
                d={d}
                fill="none"
                stroke="#38bdf8"
                strokeWidth={1}
                strokeDasharray="4 4"
              />
            ))}
          </g>
        )}

        {/* Exploded Alignment Leader Lines */}
        {explodePct > 3 &&
          orderedComponents.map((comp) => {
            const { dx, dy } = getOffset(comp);
            if (Math.abs(dx) < 2 && Math.abs(dy) < 2) return null;
            const meta = CATEGORY_META[comp.category];
            const isActive = comp.id === selectedId || comp.id === hoveredId;
            return (
              <g key={`guide-${comp.id}`} aria-hidden="true">
                <circle
                  cx={comp.labelAnchor.x}
                  cy={comp.labelAnchor.y}
                  r={2.2}
                  fill={meta.color}
                  opacity={0.45}
                />
                <line
                  x1={comp.labelAnchor.x}
                  y1={comp.labelAnchor.y}
                  x2={comp.labelAnchor.x + dx}
                  y2={comp.labelAnchor.y + dy}
                  stroke={isActive ? '#38bdf8' : meta.color}
                  strokeWidth={isActive ? 1.4 : 0.9}
                  strokeDasharray="3 3"
                  opacity={isActive ? 0.9 : 0.42}
                />
              </g>
            );
          })}

        {/* Dependency Connection Arcs & Animated Energy/Data Flows */}
        {selectedComponent &&
          selectedComponent.dependencies.map((depId) => {
            const target = vehicle.components.find((c) => c.id === depId);
            if (!target) return null;
            const srcOff = getOffset(selectedComponent);
            const dstOff = getOffset(target);
            const x1 = selectedComponent.labelAnchor.x + srcOff.dx;
            const y1 = selectedComponent.labelAnchor.y + srcOff.dy;
            const x2 = target.labelAnchor.x + dstOff.dx;
            const y2 = target.labelAnchor.y + dstOff.dy;
            const midX = (x1 + x2) / 2;
            const midY = Math.min(y1, y2) - 22;
            const pathD = `M ${x1} ${y1} Q ${midX} ${midY} ${x2} ${y2}`;
            return (
              <g key={`dep-${selectedComponent.id}-${depId}`} pointerEvents="none">
                <path
                  d={pathD}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth={1.3}
                  opacity={0.35}
                />
                {showFlows && (
                  <path
                    d={pathD}
                    fill="none"
                    stroke="#34d399"
                    strokeWidth={2}
                    className="systemic-flow-line"
                    opacity={0.92}
                  />
                )}
              </g>
            );
          })}

        {/* Vehicle Components */}
        {orderedComponents.map((comp, idx) => {
          const { dx, dy } = getOffset(comp);
          const meta = CATEGORY_META[comp.category];
          const isSelected = comp.id === selectedId;
          const isHovered = comp.id === hoveredId;
          const isRelated = relatedIds.has(comp.id);
          const matchesFilter = categoryFilter === 'all' || comp.category === categoryFilter;

          let opacity = matchesFilter ? 1 : 0.14;
          if (xrayMode && !isSelected && !isHovered && !isRelated && comp.layer === 0) {
            opacity = Math.min(opacity, 0.32);
          }

          const strokeColor = isSelected
            ? '#38bdf8'
            : isHovered
              ? '#7dd3fc'
              : isRelated
                ? '#10b981'
                : meta.color;

          return (
            <g
              key={comp.id}
              transform={`translate(${dx}, ${dy})`}
              style={{
                cursor: 'pointer',
                transition: 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease',
              }}
              opacity={opacity}
              role="button"
              tabIndex={0}
              aria-label={`${comp.name} (${comp.code})`}
              aria-pressed={isSelected}
              onClick={() => onSelectComponent(comp.id)}
              onMouseEnter={() => onHoverComponent(comp.id)}
              onMouseLeave={() => onHoverComponent(null)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectComponent(comp.id);
                }
              }}
            >
              {comp.svgPaths.map((shape, shapeIdx) => {
                const isStrokeOnly = Boolean(shape.dashed || shape.noFill);
                const fillOpacity = xrayMode
                  ? isSelected
                    ? 0.28
                    : 0.06
                  : isSelected
                    ? Math.min(0.52, (shape.fillOpacity ?? 0.22) + 0.18)
                    : (shape.fillOpacity ?? 0.2);

                return (
                  <path
                    key={shapeIdx}
                    d={shape.d}
                    fill={isStrokeOnly ? 'none' : strokeColor}
                    fillOpacity={isStrokeOnly ? 0 : fillOpacity}
                    stroke={strokeColor}
                    strokeWidth={
                      isSelected
                        ? (shape.strokeWidth ?? 1.4) + 0.8
                        : isHovered
                          ? (shape.strokeWidth ?? 1.4) + 0.45
                          : (shape.strokeWidth ?? 1.4)
                    }
                    strokeDasharray={shape.dashed ? '4 3' : undefined}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    filter={isSelected ? 'url(#glow-selected)' : undefined}
                  />
                );
              })}

              {/* Compact Precision CAD Pin Badge */}
              {showLabels && (
                <g transform={`translate(${comp.labelAnchor.x}, ${comp.labelAnchor.y})`}>
                  {isSelected && (
                    <circle
                      r={13.5}
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth={1.1}
                      className="radar-pulse-ring"
                    />
                  )}
                  <circle
                    r={9}
                    fill={isSelected ? '#38bdf8' : 'rgba(11, 18, 30, 0.92)'}
                    stroke={strokeColor}
                    strokeWidth={1.4}
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={isSelected ? '#070b12' : '#eef4fc'}
                    fontSize={8.5}
                    fontWeight={700}
                    fontFamily="var(--font-mono)"
                  >
                    {idx + 1}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
