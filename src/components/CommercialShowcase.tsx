import React, { useState } from 'react';
import {
  Building2,
  Check,
  GraduationCap,
  Landmark,
  MonitorPlay,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { soundFx } from '../utils/soundFx';

interface CommercialShowcaseProps {
  onEnablePresenterMode: () => void;
  onOpenStory: () => void;
}

export const CommercialShowcase: React.FC<CommercialShowcaseProps> = ({
  onEnablePresenterMode,
  onOpenStory,
}) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');

  const proPrice = billingCycle === 'annual' ? '$9 / mes' : '$14 / mes';
  const b2bPrice = billingCycle === 'annual' ? '$149 / mes' : '$199 / mes';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Header */}
      <section
        style={{
          background:
            'linear-gradient(135deg, rgba(56,189,248,0.12) 0%, rgba(16,25,41,0.96) 60%, rgba(16,185,129,0.1) 100%)',
          border: '1px solid var(--border-blueprint)',
          borderRadius: 'var(--radius-lg)',
          padding: '20px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div style={{ maxWidth: 740 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <Sparkles size={15} color="var(--accent-cyan)" />
            <span className="mono" style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent-cyan)' }}>
              MODELO COMERCIAL EDTECH & LICENCIAMIENTO B2B
            </span>
          </div>
          <h2 className="display-font" style={{ margin: 0, fontSize: 23, fontWeight: 700 }}>
            Arquitectura de Monetización, Modo Kiosco y Cumplimiento OSINT
          </h2>
          <p style={{ margin: '6px 0 0', fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Estructura propuesta para escalar la plataforma hacia estudiantes STEM, divulgadores de
            ingeniería, universidades y museos aeronáuticos/navales con total transparencia de
            fuentes abiertas.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              setBillingCycle('monthly');
            }}
            style={{
              padding: '6px 12px',
              borderRadius: 7,
              border:
                billingCycle === 'monthly'
                  ? '1px solid var(--accent-cyan)'
                  : '1px solid var(--border-subtle)',
              background: billingCycle === 'monthly' ? 'var(--accent-cyan-soft)' : 'var(--bg-canvas)',
              color: billingCycle === 'monthly' ? 'var(--accent-cyan)' : 'var(--text-secondary)',
              fontSize: 12.5,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Mensual
          </button>
          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              setBillingCycle('annual');
            }}
            style={{
              padding: '6px 12px',
              borderRadius: 7,
              border:
                billingCycle === 'annual'
                  ? '1px solid var(--accent-emerald)'
                  : '1px solid var(--border-subtle)',
              background:
                billingCycle === 'annual' ? 'var(--accent-emerald-soft)' : 'var(--bg-canvas)',
              color:
                billingCycle === 'annual' ? 'var(--accent-emerald)' : 'var(--text-secondary)',
              fontSize: 12.5,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Anual (-35%)
          </button>
        </div>
      </section>

      {/* 3 Tiers Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 16,
        }}
      >
        {[
          {
            name: 'Explorador OSINT',
            badge: 'GRATUITO · LEAD MAGNET',
            price: '$0',
            icon: <GraduationCap size={18} color="var(--text-secondary)" />,
            accent: 'var(--border-subtle)',
            bg: 'var(--bg-panel)',
            features: [
              'Despiece 2D CAD de plataformas base (U-2S + Abrams)',
              'Tour Scrollytelling de la misión ARTUμ',
              'Simulador básico MCTS (hasta 64 rollouts)',
              'Evaluación inicial con retroalimentación',
            ],
            cta: 'Probar Tour Interactivo',
            action: onOpenStory,
          },
          {
            name: 'Pro Ingeniería & STEM',
            badge: 'RECOMENDADO B2C',
            price: proPrice,
            icon: <Sparkles size={18} color="var(--accent-cyan)" />,
            accent: 'var(--accent-cyan)',
            bg: 'linear-gradient(180deg, rgba(56,189,248,0.1) 0%, var(--bg-panel) 45%)',
            features: [
              'Visor 3D WebGL PBR completo + Plano de Corte Transversal',
              'Todos los vehículos (Aviones, Tanques, Buques + futuros DLC)',
              'Laboratorios What-If (RCS Stealth + Balística APFSDS)',
              'Comparador 1v1 Lado a Lado y Duelo Tú vs ARTUμ',
              'Rutas de Certificación XP y credencial imprimible',
            ],
            cta: 'Activar Modo Presentador',
            action: onEnablePresenterMode,
          },
          {
            name: 'Institucional B2B & Museos',
            badge: 'UNIVERSIDADES / MEDIOS',
            price: b2bPrice,
            icon: <Building2 size={18} color="#c4b5fd" />,
            accent: 'rgba(167, 139, 250, 0.7)',
            bg: 'var(--bg-panel)',
            features: [
              'Licencia multi-asiento para facultades y academias técnicas',
              'Modo Kiosco táctil sin distracciones y Puntero Láser',
              'Embeds interactivos para reportajes de periodismo de datos',
              'Evaluaciones personalizadas y exportación de calificaciones',
              'Soporte de catálogo a medida bajo fuentes abiertas OSINT',
            ],
            cta: 'Abrir Modo Kiosco / Presentación',
            action: onEnablePresenterMode,
          },
        ].map((tier) => (
          <article
            key={tier.name}
            style={{
              background: tier.bg,
              border: `1px solid ${tier.accent}`,
              borderRadius: 'var(--radius-lg)',
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="mono" style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--accent-cyan)' }}>
                {tier.badge}
              </span>
              {tier.icon}
            </div>
            <div>
              <h3 className="display-font" style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>
                {tier.name}
              </h3>
              <div className="mono" style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>
                {tier.price}
              </div>
            </div>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {tier.features.map((f) => (
                <li key={f} style={{ display: 'flex', gap: 8, fontSize: 12.5, color: 'var(--text-secondary)' }}>
                  <Check size={14} color="var(--accent-emerald)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                tier.action();
              }}
              style={{
                marginTop: 'auto',
                padding: '9px 14px',
                borderRadius: 8,
                border: `1px solid ${tier.accent}`,
                background: 'var(--bg-canvas)',
                color: 'var(--text-primary)',
                fontSize: 12.5,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {tier.cta}
            </button>
          </article>
        ))}
      </div>

      {/* OSINT Transparency & Creator Program */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 16,
        }}
      >
        <div
          style={{
            background: 'var(--bg-panel)',
            border: '1px solid rgba(16, 185, 129, 0.35)',
            borderRadius: 'var(--radius-md)',
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent-emerald)', fontWeight: 700, fontSize: 13 }}>
            <ShieldCheck size={16} /> Cumplimiento OSINT & Apto para Pasarelas / Educación
          </div>
          <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Toda la plataforma se limita exclusivamente a principios físicos, arquitectura de
            sistemas y documentación académica de acceso público (OSINT: comunicados USAF,
            DeepMind MuZero, especificaciones públicas de ingeniería). No incluye planos
            clasificados ni instrucción operativa táctica real, garantizando elegibilidad para
            Stripe, patrocinadores STEM y licitaciones universitarias.
          </p>
        </div>

        <div
          style={{
            background: 'var(--bg-panel)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent-cyan)', fontWeight: 700, fontSize: 13 }}>
            <MonitorPlay size={16} /> Modo Divulgador & Alianzas con Creadores STEM
          </div>
          <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Activa el <strong>Modo Presentación</strong> en la barra superior para ocultar menús de
            navegación y habilitar el <strong>Puntero Láser Táctico</strong> durante clases en vivo,
            ponencias o vídeos de YouTube/Twitch sobre ingeniería aeroespacial, naval o IA.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11.5, color: 'var(--text-muted)' }}>
            <Landmark size={13} /> URLs compartibles por pieza activas automáticamente en la barra del navegador.
          </div>
        </div>
      </div>
    </div>
  );
};
