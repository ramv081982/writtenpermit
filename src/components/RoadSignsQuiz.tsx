import React, { useEffect, useMemo, useState } from 'react';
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

type SignFilterKey = 'all' | 'quick15' | 'regulatory' | 'warning' | 'school' | 'work-rail' | 'guide';

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function RoadSignsQuiz({ locale, signs, inOverlay = false, onCloseOverlay }: RoadSignsQuizProps) {
  const isEs = locale === 'es';
  const [filter, setFilter] = useState<SignFilterKey>('quick15');
  const [viewLocale, setViewLocale] = useState<Locale>(locale);
  const [pool, setPool] = useState<readonly RoadSignItem[]>(() => signs.slice(0, 15));
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  const isEsView = viewLocale === 'es';

  const filterMeta = useMemo(() => {
    const reg = signs.filter((s) => s.category === 'regulatory');
    const warn = signs.filter((s) => s.category === 'warning');
    const sch = signs.filter((s) => s.category === 'school');
    const wr = signs.filter((s) => s.category === 'work-zone' || s.category === 'railroad');
    const gd = signs.filter((s) => s.category === 'guide');
    return {
      quick15: { label: isEs ? 'Simulacro rápido (15)' : 'Quick drill (15)', list: signs },
      all: { label: isEs ? `Todas (${signs.length})` : `All (${signs.length})`, list: signs },
      regulatory: { label: isEs ? `Reglamentarias (${reg.length})` : `Regulatory (${reg.length})`, list: reg },
      warning: { label: isEs ? `Advertencia (${warn.length})` : `Warning (${warn.length})`, list: warn },
      school: { label: isEs ? `Escuelas y Bicis (${sch.length})` : `School & Bike (${sch.length})`, list: sch },
      'work-rail': { label: isEs ? `Obra y Tren (${wr.length})` : `Work & Rail (${wr.length})`, list: wr },
      guide: { label: isEs ? `Guía y Servicios (${gd.length})` : `Guide & Services (${gd.length})`, list: gd },
    };
  }, [signs, isEs]);

  const current = pool[index];
  const picked = current ? answers[current.id] : undefined;
  const correctCount = pool.filter((s) => answers[s.id] === s.correctIndex).length;
  const progressPct = Math.round(((index + 1) / Math.max(1, pool.length)) * 100);

  useEffect(() => {
    if (!inOverlay || !onCloseOverlay) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && onCloseOverlay) onCloseOverlay();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [inOverlay, onCloseOverlay]);

  function applyFilter(nextKey: SignFilterKey, doShuffle = true) {
    setFilter(nextKey);
    const source = filterMeta[nextKey].list;
    const ordered = doShuffle ? shuffleItems(source) : source;
    setPool(nextKey === 'quick15' ? ordered.slice(0, 15) : ordered);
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

  const pctScore = Math.round((correctCount / Math.max(1, pool.length)) * 100);
  const PromptHeading = inOverlay ? 'h3' : 'h2';

  return (
    <div>
      {inOverlay && (
        <div className="overlay-sim-head">
          <div>
            <span className="badge badge-emerald" style={{ marginBottom: '4px' }}>
              MUTCD · {signs.length} {isEs ? 'señales' : 'signs'}
            </span>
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

      {/* Filter & Drill Size Selector */}
      <div className="sign-filter-bar" role="tablist" aria-label={isEs ? 'Filtrar señales por categoría' : 'Filter signs by category'}>
        {(Object.keys(filterMeta) as SignFilterKey[]).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={filter === key}
            className={`lab-pill ${filter === key ? 'is-active' : ''}`}
            onClick={() => applyFilter(key, true)}
          >
            {filterMeta[key].label}
          </button>
        ))}
      </div>

      {finished ? (
        <div
          className="panel"
          style={{
            borderColor: pctScore >= 80 ? 'var(--correct-border)' : 'var(--warn-border)',
            background: pctScore >= 80 ? 'var(--correct-bg)' : 'var(--warn-bg)',
          }}
        >
          <h2 style={{ marginBottom: '6px' }}>
            {isEs ? 'Resultado del quiz de señales' : 'Road signs quiz score'}: {correctCount}/{pool.length} ({pctScore}%)
          </h2>
          <p style={{ color: 'var(--ink-primary)' }}>
            {pctScore >= 80
              ? isEs
                ? 'Excelente dominio de formas, colores y acciones obligatorias según el estándar federal MUTCD.'
                : 'Strong command of MUTCD sign shapes, colors, and mandatory actions.'
              : isEs
                ? 'Repasa las señales que fallaste: recuerda que la silueta y el color te adelantan la regla antes de leer el texto.'
                : 'Review the signs you missed. Shape and color signal the rule before you read a single word.'}
          </p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {pool.length - correctCount > 0 && (
              <button type="button" className="btn btn-coral btn-sm" onClick={reviewMissed}>
                {isEs
                  ? `Repasar ${pool.length - correctCount} señales falladas`
                  : `Review ${pool.length - correctCount} missed signs`}
              </button>
            )}
            <button type="button" className="btn btn-emerald btn-sm" onClick={() => applyFilter(filter, true)}>
              {isEs ? 'Mezclar y reintentar' : 'Shuffle & retry'}
            </button>
          </div>
        </div>
      ) : current ? (
        <div className="panel">
          <div className="progress-track" style={{ marginBottom: '16px' }}>
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '10px',
              marginBottom: '16px',
            }}
          >
            <span className="badge badge-emerald">
              {isEsView ? `Señal ${index + 1} de ${pool.length}` : `Sign ${index + 1} of ${pool.length}`}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <button
                type="button"
                className="inline-lang-toggle"
                onClick={() => setViewLocale((prev) => (prev === 'es' ? 'en' : 'es'))}
              >
                {locale === 'es'
                  ? viewLocale === 'es' ? 'Ver en inglés' : 'Ver en español'
                  : viewLocale === 'en' ? 'Ver en español' : 'See in English'}
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => applyFilter(filter, true)}>
                {isEs ? 'Mezclar' : 'Shuffle'}
              </button>
            </div>
          </div>

          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div className="sign-stage">
              <RoadSignSvg
                code={current.code}
                size={184}
                label={isEsView ? 'Señal de tránsito para identificar' : 'Traffic sign to identify'}
              />
            </div>

            <div>
              <PromptHeading style={{ fontSize: '1.18rem', marginBottom: '14px' }}>
                {isEsView ? '¿Qué significa esta señal y qué debes hacer?' : 'What does this sign mean and require?'}
              </PromptHeading>
              <div
                style={{ display: 'grid', gap: '8px' }}
                role="radiogroup"
                aria-label={isEsView ? 'Opciones de señal' : 'Sign choices'}
              >
                {current.options[viewLocale].map((opt, idx) => {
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
                {current.name[viewLocale]}
              </p>
              <p style={{ margin: '0 0 4px', fontSize: '0.92rem', color: 'var(--ink-primary)' }}>
                {current.actionRequired[viewLocale]}
              </p>
              <div className="citation-meta">
                <span>{current.colorMeaning[viewLocale]}</span>
                <a href={current.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600 }}>
                  {current.mutcdRef}
                </a>
              </div>
            </div>
          )}

          <div
            style={{
              marginTop: '18px',
              paddingTop: '14px',
              borderTop: '1px solid var(--border-light)',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '10px',
            }}
          >
            <button
              type="button"
              className="btn btn-outline btn-sm"
              disabled={index === 0}
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
            >
              {isEs ? 'Anterior' : 'Previous'}
            </button>

            {index < pool.length - 1 ? (
              <button type="button" className="btn btn-emerald btn-sm" onClick={() => setIndex((i) => i + 1)}>
                {isEs ? 'Siguiente señal →' : 'Next sign →'}
              </button>
            ) : (
              <button type="button" className="btn btn-coral btn-sm" onClick={() => setFinished(true)}>
                {isEs ? 'Ver resultado final' : 'See final score'}
              </button>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
