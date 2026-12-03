import React, { useMemo, useState } from 'react';
import { ArrowLeftRight, ArrowUpRight, Layers, Search } from 'lucide-react';
import { CATEGORY_META, DOMAIN_LABELS, VEHICLES, getVehicleById } from '../data/vehicles';
import type { SubsystemCategory, VehicleDomain, VehicleModel } from '../types/engineering';
import { soundFx } from '../utils/soundFx';

interface EngineeringMatrixProps {
  onInspectVehicle: (vehicleId: string) => void;
}

function summarizeCategoryShare(vehicle: VehicleModel, cat: SubsystemCategory): number {
  return vehicle.components
    .filter((c) => c.category === cat)
    .reduce((sum, c) => sum + c.massSharePct, 0);
}

export const EngineeringMatrix: React.FC<EngineeringMatrixProps> = ({ onInspectVehicle }) => {
  const [domainFilter, setDomainFilter] = useState<VehicleDomain | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<SubsystemCategory | 'all'>('all');
  const [query, setQuery] = useState('');

  // 1v1 Side-by-Side Vehicle Comparator
  const [leftId, setLeftId] = useState<string>('m1a2-sepv3-abrams');
  const [rightId, setRightId] = useState<string>('leopard-2a7v');

  const leftVehicle = useMemo(() => getVehicleById(leftId), [leftId]);
  const rightVehicle = useMemo(() => getVehicleById(rightId), [rightId]);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VEHICLES.flatMap((v) =>
      v.components.map((c) => ({
        vehicle: v,
        component: c,
      }))
    ).filter(({ vehicle, component }) => {
      if (domainFilter !== 'all' && vehicle.domain !== domainFilter) return false;
      if (categoryFilter !== 'all' && component.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        vehicle.name.toLowerCase().includes(q) ||
        component.name.toLowerCase().includes(q) ||
        component.code.toLowerCase().includes(q) ||
        component.materials.some((m) => m.toLowerCase().includes(q)) ||
        component.engineeringPrinciple.toLowerCase().includes(q)
      );
    });
  }, [domainFilter, categoryFilter, query]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* 1v1 Side-by-Side Platform Comparator */}
      <section
        aria-label="Comparador lado a lado 1v1"
        style={{
          background: 'var(--bg-panel)',
          border: '1px solid var(--border-blueprint)',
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
            <ArrowLeftRight size={17} color="var(--accent-cyan)" />
            <h2 className="display-font" style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>
              Comparador Lado a Lado (1v1)
            </h2>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {[
              { label: 'U-2S vs F-22A', a: 'u2s-dragon-lady', b: 'f22a-raptor' },
              { label: 'Apache vs Black Hawk', a: 'ah64e-apache-guardian', b: 'uh60m-black-hawk' },
              { label: 'Abrams vs Leopard', a: 'm1a2-sepv3-abrams', b: 'leopard-2a7v' },
              { label: 'Burke vs Ford CVN', a: 'arleigh-burke-flight-iii', b: 'ford-cvn78' },
              { label: 'Tomahawk vs Meteor', a: 'tomahawk-block-v', b: 'mbda-meteor-bvraam' },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setLeftId(preset.a);
                  setRightId(preset.b);
                }}
                className="mono"
                style={{
                  padding: '4px 9px',
                  borderRadius: 6,
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-canvas)',
                  color: 'var(--accent-cyan)',
                  fontSize: 11,
                  cursor: 'pointer',
                }}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 14,
          }}
        >
          {[
            { vehicle: leftVehicle, setId: setLeftId, side: 'PLATAFORMA A' },
            { vehicle: rightVehicle, setId: setRightId, side: 'PLATAFORMA B' },
          ].map(({ vehicle, setId, side }) => (
            <div
              key={side}
              style={{
                background: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 10,
                padding: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="mono" style={{ fontSize: 10.5, color: 'var(--accent-cyan)', fontWeight: 700 }}>
                  {side}
                </span>
                <select
                  aria-label={`Seleccionar ${side}`}
                  value={vehicle.id}
                  onChange={(e) => {
                    soundFx.playClick();
                    setId(e.target.value);
                  }}
                  style={{
                    background: 'var(--bg-panel)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 6,
                    padding: '4px 8px',
                    fontSize: 12,
                  }}
                >
                  {VEHICLES.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                <div>
                  <strong>Planta motriz:</strong> {vehicle.powerplantSummary}
                </div>
                <div style={{ marginTop: 4 }}>
                  <strong>Dimensiones:</strong> {vehicle.dimensions.length} ×{' '}
                  {vehicle.dimensions.widthOrSpan} · <strong>Peso:</strong>{' '}
                  {vehicle.dimensions.weightOrDisplacement}
                </div>
                <div style={{ marginTop: 4 }}>
                  <strong>Tripulación:</strong> {vehicle.crew}
                </div>
              </div>

              {/* Mass / Subsystem Architecture Distribution Bars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                {(['structure', 'propulsion', 'sensors', 'armament'] as SubsystemCategory[]).map(
                  (cat) => {
                    const pct = summarizeCategoryShare(vehicle, cat);
                    const meta = CATEGORY_META[cat];
                    return (
                      <div key={cat} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 11, color: 'var(--text-muted)', width: 132 }}>
                          {meta.label}
                        </span>
                        <div
                          style={{
                            flex: 1,
                            height: 6,
                            borderRadius: 999,
                            background: 'rgba(148,163,184,0.14)',
                            overflow: 'hidden',
                          }}
                        >
                          <div style={{ width: `${Math.min(100, pct * 1.6)}%`, height: '100%', background: meta.color }} />
                        </div>
                        <span className="mono" style={{ fontSize: 11, width: 34, textAlign: 'right' }}>
                          {pct}%
                        </span>
                      </div>
                    );
                  }
                )}
              </div>

              <button
                type="button"
                onClick={() => onInspectVehicle(vehicle.id)}
                style={{
                  alignSelf: 'flex-start',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  padding: '5px 10px',
                  borderRadius: 6,
                  border: '1px solid var(--border-blueprint)',
                  background: 'var(--accent-cyan-soft)',
                  color: 'var(--accent-cyan)',
                  fontSize: 11.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Abrir plano CAD ({vehicle.components.length} piezas) <ArrowUpRight size={12} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Searchable Subsystem Explorer */}
      <section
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
            <Layers size={17} color="var(--accent-cyan)" />
            <div>
              <h2 className="display-font" style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>
                Buscador Transversal de Piezas ({rows.length} subsistemas)
              </h2>
              <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
                Filtra materiales, radares, propulsión o blindaje a través de las 6 plataformas.
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 8,
              padding: '6px 11px',
              minWidth: 250,
            }}
          >
            <Search size={14} color="var(--text-muted)" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar GaN, turbina, titanio, SAR, VLS..."
              aria-label="Buscar componentes o materiales"
              style={{
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: 'var(--text-primary)',
                fontSize: 12.5,
                width: '100%',
              }}
            />
          </div>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {(['all', 'aircraft', 'helicopter', 'tank', 'ship', 'missile'] as const).map((dom) => {
            const active = domainFilter === dom;
            return (
              <button
                key={dom}
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setDomainFilter(dom);
                }}
                style={{
                  padding: '5px 11px',
                  borderRadius: 7,
                  border: active
                    ? '1px solid var(--accent-cyan)'
                    : '1px solid var(--border-subtle)',
                  background: active ? 'var(--accent-cyan-soft)' : 'var(--bg-canvas)',
                  color: active ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {dom === 'all' ? 'Todos los dominios' : DOMAIN_LABELS[dom].label}
              </button>
            );
          })}

          <span style={{ width: 1, background: 'var(--border-subtle)', margin: '0 4px' }} />

          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              setCategoryFilter('all');
            }}
            style={{
              padding: '5px 11px',
              borderRadius: 7,
              border:
                categoryFilter === 'all'
                  ? '1px solid var(--accent-emerald)'
                  : '1px solid var(--border-subtle)',
              background:
                categoryFilter === 'all' ? 'var(--accent-emerald-soft)' : 'var(--bg-canvas)',
              color:
                categoryFilter === 'all' ? 'var(--accent-emerald)' : 'var(--text-secondary)',
              fontSize: 12,
              cursor: 'pointer',
            }}
          >
            Todas las categorías
          </button>

          {(Object.keys(CATEGORY_META) as SubsystemCategory[]).map((cat) => {
            const meta = CATEGORY_META[cat];
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setCategoryFilter(cat);
                }}
                style={{
                  padding: '5px 10px',
                  borderRadius: 7,
                  border: active ? `1px solid ${meta.color}` : '1px solid var(--border-subtle)',
                  background: active ? meta.softBg : 'var(--bg-canvas)',
                  color: active ? meta.color : 'var(--text-secondary)',
                  fontSize: 11.5,
                  cursor: 'pointer',
                }}
              >
                {meta.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Cards Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))',
          gap: 12,
        }}
      >
        {rows.map(({ vehicle, component }) => {
          const cat = CATEGORY_META[component.category];
          const dom = DOMAIN_LABELS[vehicle.domain];
          return (
            <article
              key={`${vehicle.id}-${component.id}`}
              style={{
                background: 'var(--bg-panel)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: 15,
                display: 'flex',
                flexDirection: 'column',
                gap: 9,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                <span className="mono" style={{ fontSize: 10.5, color: cat.color, fontWeight: 700 }}>
                  {component.code} · {dom.badge}
                </span>
                <span className="mono" style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>
                  {component.massSharePct}% masa
                </span>
              </div>

              <div>
                <h3 style={{ margin: 0, fontSize: 14.5, fontWeight: 700, color: 'var(--text-primary)' }}>
                  {component.name}
                </h3>
                <div style={{ fontSize: 11.5, color: 'var(--accent-cyan)', marginTop: 2 }}>
                  {vehicle.name}
                </div>
              </div>

              <p style={{ margin: 0, fontSize: 12.2, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                {component.engineeringPrinciple}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 'auto' }}>
                {component.materials.slice(0, 2).map((m) => (
                  <span
                    key={m}
                    style={{
                      fontSize: 10.5,
                      padding: '2px 7px',
                      borderRadius: 999,
                      background: 'var(--bg-canvas)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {m}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onInspectVehicle(vehicle.id)}
                style={{
                  marginTop: 4,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  padding: '6px 10px',
                  borderRadius: 7,
                  border: '1px solid var(--border-blueprint)',
                  background: 'var(--accent-cyan-soft)',
                  color: 'var(--accent-cyan)',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Abrir en plano CAD <ArrowUpRight size={13} />
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
};
