import React from 'react';
import { ArrowRight, Cpu, Layers, Link2, ShieldCheck, Sparkles, Wrench } from 'lucide-react';
import { CATEGORY_META } from '../data/vehicles';
import type { VehicleComponent, VehicleModel } from '../types/engineering';

interface ComponentInspectorProps {
  vehicle: VehicleModel;
  component: VehicleComponent;
  onSelectComponent: (id: string) => void;
  onOpenArtumuLab: () => void;
}

export const ComponentInspector: React.FC<ComponentInspectorProps> = ({
  vehicle,
  component,
  onSelectComponent,
  onOpenArtumuLab,
}) => {
  const catMeta = CATEGORY_META[component.category];
  const dependencyComponents = component.dependencies
    .map((depId) => vehicle.components.find((c) => c.id === depId))
    .filter((c): c is VehicleComponent => Boolean(c));

  return (
    <aside
      aria-label="Inspector técnico de componente"
      style={{
        background: 'var(--bg-panel)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        padding: 20,
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
      }}
    >
      {/* Header */}
      <div style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: 14 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            flexWrap: 'wrap',
            marginBottom: 8,
          }}
        >
          <span
            className="mono"
            style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.06em',
              padding: '3px 8px',
              borderRadius: 6,
              background: catMeta.softBg,
              color: catMeta.color,
              border: `1px solid ${catMeta.borderColor}`,
            }}
          >
            {component.code} · {catMeta.label.toUpperCase()}
          </span>
          <span className="mono" style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
            Capa CAD {component.layer} · Masa ~{component.massSharePct}%
          </span>
        </div>

        <h3
          className="display-font"
          style={{ margin: 0, fontSize: 20, fontWeight: 700, color: 'var(--text-primary)' }}
        >
          {component.name}
        </h3>
        <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--text-secondary)' }}>
          {component.subtitle}
        </p>
      </div>

      {/* ARTUμ Connection Highlight if relevant */}
      {component.artumuRelevance && (
        <div
          style={{
            background: 'rgba(167, 139, 250, 0.1)',
            border: '1px solid rgba(167, 139, 250, 0.45)',
            borderRadius: 'var(--radius-md)',
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={15} color="#a78bfa" />
            <span
              className="mono"
              style={{ fontSize: 11, fontWeight: 700, color: '#c4b5fd', letterSpacing: '0.05em' }}
            >
              CONEXIÓN DIRECTA CON ARTUμ
            </span>
          </div>
          <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-primary)', lineHeight: 1.55 }}>
            {component.artumuRelevance}
          </p>
          <button
            type="button"
            onClick={onOpenArtumuLab}
            style={{
              alignSelf: 'flex-start',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '6px 11px',
              borderRadius: 6,
              border: '1px solid rgba(167, 139, 250, 0.5)',
              background: 'rgba(167, 139, 250, 0.16)',
              color: '#e9d5ff',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Analizar algoritmo ARTUμ <ArrowRight size={13} />
          </button>
        </div>
      )}

      {/* Key Specs Grid */}
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 7,
            marginBottom: 8,
            color: 'var(--text-secondary)',
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          <Cpu size={14} color="var(--accent-cyan)" />
          <span>ESPECIFICACIONES DE INGENIERÍA</span>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 8,
          }}
        >
          {component.specs.map((spec) => (
            <div
              key={spec.label}
              style={{
                background: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 8,
                padding: '9px 11px',
              }}
            >
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{spec.label}</div>
              <div
                className="mono"
                style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-primary)', marginTop: 2 }}
              >
                {spec.value}{' '}
                {spec.unit && (
                  <span style={{ fontSize: 11, fontWeight: 400, color: 'var(--text-secondary)' }}>
                    {spec.unit}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Physical / Engineering Principle */}
      <div
        style={{
          background: 'rgba(56, 189, 248, 0.06)',
          border: '1px solid rgba(56, 189, 248, 0.22)',
          borderRadius: 'var(--radius-md)',
          padding: 13,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 7,
            marginBottom: 6,
            fontSize: 12,
            fontWeight: 700,
            color: 'var(--accent-cyan)',
          }}
        >
          <Wrench size={14} />
          <span>PRINCIPIO FÍSICO Y FUNCIONAMIENTO</span>
        </div>
        <p style={{ margin: 0, fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.6 }}>
          {component.engineeringPrinciple}
        </p>
      </div>

      {/* Tactical Role */}
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 7,
            marginBottom: 5,
            fontSize: 12,
            fontWeight: 600,
            color: 'var(--accent-amber)',
          }}
        >
          <ShieldCheck size={14} />
          <span>FUNCIÓN TÁCTICA EN COMBATE</span>
        </div>
        <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
          {component.tacticalRole}
        </p>
      </div>

      {/* Materials */}
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 7,
            marginBottom: 7,
            fontSize: 12,
            fontWeight: 600,
            color: 'var(--text-secondary)',
          }}
        >
          <Layers size={14} />
          <span>MATERIALES Y METALURGIA</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {component.materials.map((mat) => (
            <span
              key={mat}
              style={{
                fontSize: 11.5,
                padding: '4px 9px',
                borderRadius: 999,
                background: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              {mat}
            </span>
          ))}
        </div>
      </div>

      {/* Systemic Dependencies */}
      {dependencyComponents.length > 0 && (
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 7,
              marginBottom: 7,
              fontSize: 12,
              fontWeight: 600,
              color: 'var(--accent-emerald)',
            }}
          >
            <Link2 size={14} />
            <span>INTERDEPENDENCIAS EN EL VEHÍCULO (click para saltar)</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {dependencyComponents.map((dep) => (
              <button
                key={dep.id}
                type="button"
                onClick={() => onSelectComponent(dep.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '5px 10px',
                  borderRadius: 7,
                  border: '1px solid rgba(16, 185, 129, 0.38)',
                  background: 'rgba(16, 185, 129, 0.1)',
                  color: '#a7f3d0',
                  fontSize: 11.5,
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <span className="mono" style={{ fontWeight: 700 }}>
                  {dep.code}
                </span>
                <span>{dep.name.split('&')[0].trim()}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
};
