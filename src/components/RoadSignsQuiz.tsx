import React, { useEffect, useState } from 'react';
import type { Locale, RoadSignItem } from '../types/permit';
import { shuffleItems } from '../lib/simulatorEngine';
import { recordSignOutcome } from '../lib/progressStore';
import RoadSignSvg from './RoadSignSvg';

interface RoadSignsQuizProps {
  readonly locale: Locale;
  readonly signs: readonly RoadSignItem[];
  readonly inOverlay?: boolean;
  readonly onCloseOverlay?: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function RoadSignsQuiz({ locale, signs, inOverlay = false, onCloseOverlay }: RoadSignsQuizProps) {
  const isEs = locale === 'es';
  const [pool, setPool] = useState<readonly RoadSignItem[]>(signs);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  const current = pool[index];
  const picked = current ? answers[current.id] : undefined;
  const correctCount = pool.filter((s) => answers[s.id] === s.correctIndex).length;

  useEffect(() => {
    if (!inOverlay || !onCloseOverlay) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && onCloseOverlay) onCloseOverlay();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [inOverlay, onCloseOverlay]);

  function restart(shuffle = true) {
    setPool(shuffle ? shuffleItems(signs) : signs);
    setIndex(0);
    setAnswers({});
    setFinished(false);
  }

  function reviewMissed() {
    const missed = pool.filter((s) => answers[s.id] !== s.correctIndex);
    if (missed.length === 0) return;
    setPool(missed);
    setIndex(0);
    setAnswers({});
    setFinished(false);
  }

  function chooseSignOption(optIdx: number) {
    if (!current || typeof picked === 'number') return;
    setAnswers((prev) => ({ ...prev, [current.id]: optIdx }));
    recordSignOutcome(current.id, optIdx === current.correctIndex);
  }

  return (
    <div>
      {inOverlay && (
        <div className="overlay-sim-head">
          <div>
            <span className="badge badge-forest" style={{ marginBottom: '4px' }}>MUTCD</span>
            <h2 style={{ margin: 0, fontSize: '1.18rem' }}>
              {isEs ? 'Simulador Visual de Señales de Tránsito' : 'Visual Road Signs Simulator'}
            </h2>
          </div>
          {onCloseOverlay && (
            <button type="button" className="btn btn-outline btn-sm" onClick={onCloseOverlay}>
              ✕ {isEs ? 'Volver al panel' : 'Back to dashboard'}
            </button>
          )}
        </div>
      )}

      {finished ? (
        <div className="panel" style={{ borderColor: Math.round((correctCount / Math.max(1, pool.length)) * 100) >= 80 ? 'var(--correct-border)' : 'var(--warn-border)', background: Math.round((correctCount / Math.max(1, pool.length)) * 100) >= 80 ? 'var(--correct-bg)' : 'var(--warn-bg)' }}>
          <h2 style={{ marginBottom: '6px' }}>
            {isEs ? 'Resultado del quiz de señales' : 'Road signs quiz score'}: {correctCount}/{pool.length} ({Math.round((correctCount / Math.max(1, pool.length)) * 100)}%)
          </h2>
          <p style={{ color: 'var(--ink-primary)' }}>
            {Math.round((correctCount / Math.max(1, pool.length)) * 100) >= 80
              ? isEs
                ? 'Buen dominio de formas, colores y acciones según el estándar MUTCD.'
                : 'Solid command of MUTCD sign shapes, colors, and required actions.'
              : isEs
                ? 'Repasa las señales que fallaste: recuerda que la forma y el color te adelantan el mensaje.'
                : 'Review the signs you missed. Shape and color identify sign intent before you read the text.'}
          </p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {pool.length - correctCount > 0 && (
              <button type="button" className="btn btn-primary btn-sm" onClick={reviewMissed}>
                {isEs ? `Repasar ${pool.length - correctCount} señales falladas` : `Review ${pool.length - correctCount} missed signs`}
              </button>
            )}
            <button type="button" className="btn btn-outline btn-sm" onClick={() => restart(true)}>
              {isEs ? 'Mezclar todas y reintentar' : 'Shuffle all & retry'}
            </button>
          </div>
        </div>
      ) : current ? (
        <div className="panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' }}>
            <span className="badge badge-forest">
              {isEs ? `Señal ${index + 1} de ${pool.length}` : `Sign ${index + 1} of ${pool.length}`}
            </span>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => restart(true)}>
              {isEs ? 'Mezclar' : 'Shuffle'}
            </button>
          </div>

          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div className="sign-stage">
              <RoadSignSvg
                code={current.code}
                size={180}
                label={isEs ? 'Señal de tránsito para identificar' : 'Traffic sign to identify'}
              />
            </div>

            <div>
              <h3 style={{ fontSize: '1.18rem', marginBottom: '14px' }}>
                {isEs ? '¿Qué significa esta señal y qué debes hacer?' : 'What does this sign mean and require?'}
              </h3>
              <div style={{ display: 'grid', gap: '8px' }} role="radiogroup" aria-label={isEs ? 'Opciones de señal' : 'Sign choices'}>
                {current.options[locale].map((opt, idx) => {
                  const isSelected = picked === idx;
                  const isRight = idx === current.correctIndex;
                  let cls = 'quiz-option';
                  if (typeof picked === 'number') {
                    if (isRight) cls += ' is-correct';
                    else if (isSelected) cls += ' is-wrong';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      className={cls}
                      disabled={typeof picked === 'number'}
                      onClick={() => chooseSignOption(idx)}
                    >
                      <span className="quiz-letter">{LETTERS[idx]}</span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {typeof picked === 'number' && (
            <div className={`citation-box ${picked === current.correctIndex ? 'is-correct' : ''}`} role="status">
              <p style={{ margin: '0 0 4px', fontWeight: 700, color: 'var(--ink-primary)' }}>
                {current.name[locale]}
              </p>
              <p style={{ margin: '0 0 4px', fontSize: '0.92rem', color: 'var(--ink-primary)' }}>
                {current.actionRequired[locale]}
              </p>
              <div className="citation-meta">
                <span>{current.colorMeaning[locale]}</span>
                <a href={current.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600 }}>
                  {current.mutcdRef}
                </a>
              </div>
            </div>
          )}

          <div style={{ marginTop: '18px', paddingTop: '14px', borderTop: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              disabled={index === 0}
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
            >
              {isEs ? 'Anterior' : 'Previous'}
            </button>

            {index < pool.length - 1 ? (
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setIndex((i) => i + 1)}>
                {isEs ? 'Siguiente señal' : 'Next sign'}
              </button>
            ) : (
              <button type="button" className="btn btn-dark btn-sm" onClick={() => setFinished(true)}>
                {isEs ? 'Ver resultado final' : 'See final score'}
              </button>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
