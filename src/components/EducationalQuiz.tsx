import React, { useMemo, useState } from 'react';
import {
  Award,
  Check,
  CheckCircle2,
  Copy,
  HelpCircle,
  Medal,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quiz';
import type { VehicleDomain } from '../types/engineering';
import { soundFx } from '../utils/soundFx';

interface EducationalQuizProps {
  onOpenVehicle: (vehicleId: string) => void;
  onOpenArtumuLab: () => void;
}

export const EducationalQuiz: React.FC<EducationalQuizProps> = ({
  onOpenVehicle,
  onOpenArtumuLab,
}) => {
  const [topicFilter, setTopicFilter] = useState<'all' | VehicleDomain | 'artumu'>('all');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [copiedCredential, setCopiedCredential] = useState(false);

  const visibleQuestions = useMemo(() => {
    if (topicFilter === 'all') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.domain === topicFilter);
  }, [topicFilter]);

  const totalCorrect = QUIZ_QUESTIONS.filter((q) => answers[q.id] === q.correctIndex).length;
  const totalXp = totalCorrect * 120;

  const answeredCount = visibleQuestions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = visibleQuestions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  const badges = useMemo(() => {
    const checkDomain = (dom: VehicleDomain | 'artumu', title: string) => {
      const qs = QUIZ_QUESTIONS.filter((q) => q.domain === dom);
      const hits = qs.filter((q) => answers[q.id] === q.correctIndex).length;
      return {
        id: dom,
        title,
        hits,
        total: qs.length,
        unlocked: qs.length > 0 && hits >= Math.ceil(qs.length * 0.65),
      };
    };
    return [
      checkDomain('artumu', 'Copiloto ARTUμ (MuZero)'),
      checkDomain('aircraft', 'Ingeniero Aeroespacial'),
      checkDomain('helicopter', 'Ingeniero Ala Rotatoria'),
      checkDomain('tank', 'Estratega de Blindados'),
      checkDomain('ship', 'Arquitecto Naval Aegis'),
      checkDomain('missile', 'Arquitecto Misiles y Guía'),
    ];
  }, [answers]);

  const handleSelectOption = (questionId: string, optionIdx: number, correctIdx: number) => {
    if (answers[questionId] !== undefined) return;
    if (optionIdx === correctIdx) {
      soundFx.playSuccess();
    } else {
      soundFx.playMechanicalSnap();
    }
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleReset = () => {
    soundFx.playClick();
    setAnswers({});
    setCopiedCredential(false);
  };

  const handleCopyCredential = async () => {
    const unlockedNames = badges.filter((b) => b.unlocked).map((b) => b.title);
    const summary = `AERO-STRAT // Certificación Ingeniería Militar & ARTUμ | Puntuación: ${totalCorrect}/${QUIZ_QUESTIONS.length} (${totalXp} XP) | Insignias: ${
      unlockedNames.length > 0 ? unlockedNames.join(', ') : 'En progreso'
    }`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedCredential(true);
      soundFx.playSuccess();
      window.setTimeout(() => setCopiedCredential(false), 2600);
    } catch {
      setCopiedCredential(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Header & XP Score */}
      <section
        style={{
          background: 'var(--bg-panel)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: 18,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <HelpCircle size={20} color="var(--accent-cyan)" />
          <div>
            <h2 className="display-font" style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>
              Rutas de Certificación, Diagnóstico de Fallas & XP
            </h2>
            <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
              Completa preguntas técnicas y retos de diagnóstico para desbloquear insignias de
              especialidad.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div
            className="mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              padding: '7px 12px',
              borderRadius: 8,
              background: 'var(--bg-canvas)',
              border: '1px solid var(--border-blueprint)',
              color: 'var(--accent-cyan)',
              fontSize: 12.5,
              fontWeight: 700,
            }}
          >
            <Trophy size={15} color="var(--accent-amber)" />
            {totalXp} XP · {correctCount}/{visibleQuestions.length} ({answeredCount} resp.)
          </div>
          <button
            type="button"
            onClick={handleReset}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '7px 12px',
              borderRadius: 8,
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-canvas)',
              color: 'var(--text-secondary)',
              fontSize: 12.5,
              cursor: 'pointer',
            }}
          >
            <RotateCcw size={13} /> Reiniciar
          </button>
        </div>
      </section>

      {/* Badges & Shareable Credential */}
      <section
        style={{
          background: 'var(--bg-panel)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12.5, fontWeight: 700 }}>
            <Medal size={15} color="var(--accent-amber)" />
            <span>INSIGNIAS DE ESPECIALIZACIÓN</span>
          </div>
          <button
            type="button"
            onClick={handleCopyCredential}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '6px 11px',
              borderRadius: 7,
              border: '1px solid var(--border-blueprint)',
              background: 'var(--accent-cyan-soft)',
              color: 'var(--accent-cyan)',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {copiedCredential ? <Check size={13} /> : <Copy size={13} />}
            {copiedCredential ? 'Credencial copiada' : 'Copiar credencial compartible'}
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 10,
          }}
        >
          {badges.map((b) => (
            <div
              key={b.id}
              style={{
                padding: '10px 12px',
                borderRadius: 9,
                border: b.unlocked
                  ? '1px solid rgba(16, 185, 129, 0.55)'
                  : '1px solid var(--border-subtle)',
                background: b.unlocked ? 'rgba(16, 185, 129, 0.1)' : 'var(--bg-canvas)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: b.unlocked ? '#6ee7b7' : 'var(--text-secondary)',
                  }}
                >
                  {b.title}
                </div>
                <div className="mono" style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>
                  {b.hits}/{b.total} aciertos
                </div>
              </div>
              <Award size={18} color={b.unlocked ? '#10b981' : '#475569'} />
            </div>
          ))}
        </div>
      </section>

      {/* Topic Filter */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {[
          { id: 'all', label: 'Todos los temas' },
          { id: 'artumu', label: 'Algoritmo ARTUμ' },
          { id: 'aircraft', label: 'Aviones' },
          { id: 'helicopter', label: 'Helicópteros' },
          { id: 'tank', label: 'Tanques' },
          { id: 'ship', label: 'Barcos' },
          { id: 'missile', label: 'Misiles' },
        ].map((tab) => {
          const active = topicFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                soundFx.playClick();
                setTopicFilter(tab.id as typeof topicFilter);
              }}
              style={{
                padding: '6px 12px',
                borderRadius: 8,
                border: active
                  ? '1px solid var(--accent-cyan)'
                  : '1px solid var(--border-subtle)',
                background: active ? 'var(--accent-cyan-soft)' : 'var(--bg-panel)',
                color: active ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                fontSize: 12.5,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Questions List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {visibleQuestions.map((q, qIdx) => {
          const chosen = answers[q.id];
          const isAnswered = chosen !== undefined;
          const isCorrect = chosen === q.correctIndex;

          return (
            <article
              key={q.id}
              style={{
                background: 'var(--bg-panel)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-lg)',
                padding: 18,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                <span className="mono" style={{ fontSize: 11, color: 'var(--accent-cyan)', fontWeight: 700 }}>
                  PREGUNTA {qIdx + 1} · {q.domain.toUpperCase()} · +120 XP
                </span>
                {isAnswered && (
                  <span
                    className="mono"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      fontSize: 11.5,
                      fontWeight: 700,
                      color: isCorrect ? 'var(--accent-emerald)' : 'var(--accent-rose)',
                    }}
                  >
                    {isCorrect ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                    {isCorrect ? 'Correcto (+120 XP)' : 'Revisa la explicación'}
                  </span>
                )}
              </div>

              <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>
                {q.question}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {q.options.map((opt, idx) => {
                  const selectedThis = chosen === idx;
                  const isCorrectOpt = idx === q.correctIndex;
                  let borderColor = 'var(--border-subtle)';
                  let bg = 'var(--bg-canvas)';
                  let color = 'var(--text-primary)';

                  if (isAnswered) {
                    if (isCorrectOpt) {
                      borderColor = 'rgba(16, 185, 129, 0.7)';
                      bg = 'rgba(16, 185, 129, 0.12)';
                      color = '#a7f3d0';
                    } else if (selectedThis) {
                      borderColor = 'rgba(244, 63, 94, 0.7)';
                      bg = 'rgba(244, 63, 94, 0.12)';
                      color = '#fecdd3';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(q.id, idx, q.correctIndex)}
                      style={{
                        textAlign: 'left',
                        padding: '10px 13px',
                        borderRadius: 8,
                        border: `1px solid ${borderColor}`,
                        background: bg,
                        color,
                        fontSize: 13,
                        cursor: isAnswered ? 'default' : 'pointer',
                      }}
                    >
                      <span className="mono" style={{ marginRight: 8, opacity: 0.75 }}>
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  style={{
                    background: 'rgba(56, 189, 248, 0.08)',
                    border: '1px solid rgba(56, 189, 248, 0.25)',
                    borderRadius: 8,
                    padding: 12,
                    fontSize: 12.5,
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 10,
                  }}
                >
                  <span style={{ flex: '1 1 360px', lineHeight: 1.55 }}>{q.explanation}</span>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {q.vehicleId && (
                      <button
                        type="button"
                        onClick={() => onOpenVehicle(q.vehicleId!)}
                        style={{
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
                        Ver en plano
                      </button>
                    )}
                    {q.domain === 'artumu' && (
                      <button
                        type="button"
                        onClick={onOpenArtumuLab}
                        style={{
                          padding: '5px 10px',
                          borderRadius: 6,
                          border: '1px solid rgba(167, 139, 250, 0.5)',
                          background: 'rgba(167, 139, 250, 0.16)',
                          color: '#e9d5ff',
                          fontSize: 11.5,
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        Abrir Lab ARTUμ
                      </button>
                    )}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
