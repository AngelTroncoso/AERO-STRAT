import React, { useEffect, useState } from 'react';
import {
  Brain,
  Briefcase,
  Compass,
  GraduationCap,
  Layers,
  Minimize2,
  MonitorPlay,
  ShieldAlert,
  Sliders,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { VehicleAnalyzer } from './components/VehicleAnalyzer';
import { ArtumuLab } from './components/ArtumuLab';
import { EngineeringMatrix } from './components/EngineeringMatrix';
import { EducationalQuiz } from './components/EducationalQuiz';
import { MissionScrollytelling } from './components/MissionScrollytelling';
import { PhysicsLabs } from './components/PhysicsLabs';
import { CommercialShowcase } from './components/CommercialShowcase';
import { VEHICLES } from './data/vehicles';
import { soundFx } from './utils/soundFx';
import { parseRouteFromUrl, syncRouteToUrl, type AppTab } from './utils/urlState';

export const App: React.FC = () => {
  const initialRoute = parseRouteFromUrl(
    typeof window !== 'undefined' ? window.location.search : '',
    VEHICLES[0].id
  );

  const [activeTab, setActiveTab] = useState<AppTab>(initialRoute.tab);
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(
    initialRoute.vehicleId ?? VEHICLES[0].id
  );
  const [selectedPartId, setSelectedPartId] = useState<string | undefined>(initialRoute.partId);
  const [audioEnabled, setAudioEnabled] = useState<boolean>(false);
  const [presenterMode, setPresenterMode] = useState<boolean>(false);
  const [laserPos, setLaserPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    syncRouteToUrl({
      tab: activeTab,
      vehicleId: activeTab === 'analyzer' ? selectedVehicleId : undefined,
      partId: activeTab === 'analyzer' ? selectedPartId : undefined,
    });
  }, [activeTab, selectedVehicleId, selectedPartId]);

  const openVehicleInAnalyzer = (vehicleId: string, partId?: string) => {
    setSelectedVehicleId(vehicleId);
    setSelectedPartId(partId);
    setActiveTab('analyzer');
  };

  const handleToggleAudio = () => {
    const next = soundFx.setEnabled(!audioEnabled);
    setAudioEnabled(next);
  };

  return (
    <div
      style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}
      onMouseMove={(e) => {
        if (!presenterMode) return;
        setLaserPos({ x: e.clientX, y: e.clientY });
      }}
      onMouseLeave={() => setLaserPos(null)}
    >
      {/* Tactical Presenter Laser Pointer */}
      {presenterMode && laserPos && (
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            left: laserPos.x - 8,
            top: laserPos.y - 8,
            width: 16,
            height: 16,
            borderRadius: '50%',
            background: 'radial-gradient(circle, #f43f5e 0%, rgba(244,63,94,0.35) 55%, transparent 75%)',
            boxShadow: '0 0 14px rgba(244, 63, 94, 0.9)',
            pointerEvents: 'none',
            zIndex: 99,
          }}
        />
      )}

      {/* Presenter Floating Exit Controls */}
      {presenterMode && (
        <div
          style={{
            position: 'fixed',
            bottom: 18,
            right: 20,
            zIndex: 60,
            display: 'flex',
            gap: 8,
            background: 'rgba(7, 11, 18, 0.92)',
            border: '1px solid var(--border-blueprint)',
            borderRadius: 10,
            padding: '7px 11px',
          }}
        >
          <span className="mono" style={{ fontSize: 11, color: '#fda4af', alignSelf: 'center' }}>
            MODO PRESENTACIÓN + LÁSER ACTIVO
          </span>
          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              setPresenterMode(false);
              setLaserPos(null);
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '5px 10px',
              borderRadius: 7,
              border: '1px solid var(--accent-cyan)',
              background: 'var(--accent-cyan-soft)',
              color: 'var(--accent-cyan)',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Minimize2 size={13} /> Salir
          </button>
        </div>
      )}

      {/* Top Command Navigation Bar */}
      {!presenterMode && (
        <header
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 30,
            backdropFilter: 'blur(12px)',
            background: 'rgba(7, 11, 18, 0.92)',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <div
            style={{
              maxWidth: 1440,
              margin: '0 auto',
              padding: '11px 18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            {/* Brand Title */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background:
                    'linear-gradient(135deg, rgba(56,189,248,0.25), rgba(167,139,250,0.25))',
                  border: '1px solid var(--border-blueprint)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Compass size={19} color="var(--accent-cyan)" />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap' }}>
                  <h1
                    className="display-font"
                    style={{ margin: 0, fontSize: 16, fontWeight: 700, letterSpacing: '0.02em' }}
                  >
                    AERO-STRAT // ANATOMÍA MILITAR & ARTUμ
                  </h1>
                  <span
                    className="mono"
                    style={{
                      fontSize: 9.5,
                      padding: '2px 6px',
                      borderRadius: 5,
                      background: 'var(--accent-emerald-soft)',
                      color: 'var(--accent-emerald)',
                      fontWeight: 700,
                    }}
                  >
                    OSINT EDUCATIVO
                  </span>
                </div>
                <p style={{ margin: 0, fontSize: 11, color: 'var(--text-muted)' }}>
                  2D CAD + 3D WebGL · Laboratorios What-If · Simulador MCTS MuZero
                </p>
              </div>
            </div>

            {/* Primary Navigation Tabs */}
            <nav aria-label="Navegación principal" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {[
                { id: 'story' as const, label: 'Historia Misión', icon: <Sparkles size={14} /> },
                { id: 'analyzer' as const, label: 'Despiece 2D/3D', icon: <Compass size={14} /> },
                { id: 'artumu' as const, label: 'Lab ARTUμ', icon: <Brain size={14} />, highlight: true },
                { id: 'labs' as const, label: 'Labs What-If', icon: <Sliders size={14} /> },
                { id: 'matrix' as const, label: 'Comparador 1v1', icon: <Layers size={14} /> },
                { id: 'quiz' as const, label: 'Certificación', icon: <GraduationCap size={14} /> },
                { id: 'commercial' as const, label: 'Planes OSINT', icon: <Briefcase size={14} /> },
              ].map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      setActiveTab(tab.id);
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '7px 11px',
                      borderRadius: 8,
                      border: active
                        ? tab.highlight
                          ? '1px solid rgba(167, 139, 250, 0.8)'
                          : '1px solid var(--accent-cyan)'
                        : '1px solid var(--border-subtle)',
                      background: active
                        ? tab.highlight
                          ? 'rgba(167, 139, 250, 0.18)'
                          : 'var(--accent-cyan-soft)'
                        : 'var(--bg-panel)',
                      color: active
                        ? tab.highlight
                          ? '#e9d5ff'
                          : 'var(--accent-cyan)'
                        : 'var(--text-secondary)',
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Audio & Presenter Controls */}
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                onClick={handleToggleAudio}
                title="Activar o silenciar audio táctico sintetizado"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  padding: '6px 10px',
                  borderRadius: 8,
                  border: audioEnabled
                    ? '1px solid var(--accent-emerald)'
                    : '1px solid var(--border-subtle)',
                  background: audioEnabled ? 'var(--accent-emerald-soft)' : 'var(--bg-panel)',
                  color: audioEnabled ? 'var(--accent-emerald)' : 'var(--text-muted)',
                  fontSize: 11.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {audioEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                <span>{audioEnabled ? 'Audio ON' : 'Audio'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setPresenterMode(true);
                }}
                title="Modo Presentación / Divulgador con puntero láser"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  padding: '6px 10px',
                  borderRadius: 8,
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-panel)',
                  color: 'var(--text-secondary)',
                  fontSize: 11.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <MonitorPlay size={14} /> Presentar
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main
        style={{
          flex: 1,
          width: '100%',
          maxWidth: 1440,
          margin: '0 auto',
          padding: '20px 18px 36px',
        }}
      >
        {activeTab === 'story' && (
          <MissionScrollytelling
            onOpenU2Part={(partId) => openVehicleInAnalyzer('u2s-dragon-lady', partId)}
            onOpenArtumuLab={() => setActiveTab('artumu')}
            onOpenPhysicsLabs={() => setActiveTab('labs')}
          />
        )}
        {activeTab === 'analyzer' && (
          <VehicleAnalyzer
            selectedVehicleId={selectedVehicleId}
            selectedPartId={selectedPartId}
            onSelectVehicleId={(id) => {
              setSelectedVehicleId(id);
              setSelectedPartId(undefined);
            }}
            onSelectPartId={setSelectedPartId}
            onOpenArtumuLab={() => setActiveTab('artumu')}
          />
        )}
        {activeTab === 'artumu' && (
          <ArtumuLab
            onJumpToU2Blueprint={() => openVehicleInAnalyzer('u2s-dragon-lady', 'u2-artumu-core')}
          />
        )}
        {activeTab === 'labs' && <PhysicsLabs />}
        {activeTab === 'matrix' && (
          <EngineeringMatrix onInspectVehicle={(id) => openVehicleInAnalyzer(id)} />
        )}
        {activeTab === 'quiz' && (
          <EducationalQuiz
            onOpenVehicle={(id) => openVehicleInAnalyzer(id)}
            onOpenArtumuLab={() => setActiveTab('artumu')}
          />
        )}
        {activeTab === 'commercial' && (
          <CommercialShowcase
            onEnablePresenterMode={() => {
              setActiveTab('analyzer');
              setPresenterMode(true);
            }}
            onOpenStory={() => setActiveTab('story')}
          />
        )}
      </main>

      {/* Footer */}
      {!presenterMode && (
        <footer
          style={{
            borderTop: '1px solid var(--border-subtle)',
            background: 'rgba(7, 11, 18, 0.85)',
            padding: '14px 20px',
          }}
        >
          <div
            style={{
              maxWidth: 1440,
              margin: '0 auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
              fontSize: 12,
              color: 'var(--text-muted)',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <ShieldAlert size={14} color="var(--accent-amber)" />
              Plataforma educativa OSINT de ingeniería aeroespacial, blindada y naval (acceso público).
            </span>
            <span className="mono">
              {VEHICLES.length} plataformas ·{' '}
              {VEHICLES.reduce((sum, v) => sum + v.components.length, 0)} subsistemas · 2D/3D + Labs
              What-If + MCTS ARTUμ
            </span>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
