import React, { useState } from 'react';
import type { Locale, PermitQuestion } from '../types/permit';
import RoadSignSvg from './RoadSignSvg';

interface QuickCheckItem {
  readonly code: 'CA' | 'TX' | 'FL';
  readonly href: string;
  readonly question: PermitQuestion;
}

interface QuickCheckWidgetProps {
  readonly locale: Locale;
  readonly items: readonly QuickCheckItem[];
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function QuickCheckWidget({ locale, items }: QuickCheckWidgetProps) {
  const isEs = locale === 'es';
  const [activeIdx, setActiveIdx] = useState(0);
  const [pickedById, setPickedById] = useState<Record<string, number>>({});

  const current = items[activeIdx];
  if (!current) return null;

  const q = current.question;
  const picked = pickedById[q.id];
  const answered = typeof picked === 'number';
  const isCorrect = picked === q.correctIndex;

  return (
    <aside className="sample-sheet" aria-label={isEs ? 'Pregunta de prueba' : 'Sample practice question'}>
      <div className="sample-sheet-head">
        <span className="mono" style={{ fontSize: '0.73rem', fontWeight: 600, color: 'var(--ink)' }}>
          {isEs ? 'Prueba rápida' : 'Quick check'} · {q.manualSection[locale]}
        </span>
        <div className="sample-tabs" role="tablist" aria-label={isEs ? 'Elegir estado de ejemplo' : 'Pick sample state'}>
          {items.map((item, idx) => (
            <button
              key={item.code}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              className={`sample-tab ${idx === activeIdx ? 'is-active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              {item.code}
            </button>
          ))}
        </div>
      </div>

      {q.signCode && (
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px', padding: '10px', background: 'var(--surface)', border: '1px solid var(--rule)' }}>
          <RoadSignSvg code={q.signCode} size={96} label={isEs ? 'Señal de tránsito de ejemplo' : 'Sample road sign'} />
        </div>
      )}

      <p style={{ fontSize: '0.96rem', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.38, marginBottom: '12px' }}>
        {q.prompt[locale]}
      </p>

      <div style={{ display: 'grid', gap: '7px' }} role="radiogroup">
        {q.options[locale].map((opt, idx) => {
          let cls = 'quiz-option';
          if (answered) {
            if (idx === q.correctIndex) cls += ' is-correct';
            else if (idx === picked) cls += ' is-wrong';
          }
          return (
            <button
              key={idx}
              type="button"
              role="radio"
              aria-checked={picked === idx}
              className={cls}
              style={{ minHeight: '40px', padding: '8px 11px', fontSize: '0.86rem' }}
              disabled={answered}
              onClick={() => setPickedById((prev) => ({ ...prev, [q.id]: idx }))}
            >
              <span className="quiz-letter" style={{ width: '22px', height: '22px', fontSize: '0.73rem' }}>
                {LETTERS[idx]}
              </span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {answered ? (
        <div
          style={{
            marginTop: '12px',
            padding: '10px 12px',
            background: isCorrect ? 'var(--correct-bg)' : 'var(--wrong-bg)',
            border: `1px solid ${isCorrect ? 'var(--correct-border)' : 'var(--wrong-border)'}`,
            fontSize: '0.84rem',
            color: 'var(--ink)',
          }}
        >
          <strong style={{ display: 'block', marginBottom: '3px', color: isCorrect ? 'var(--correct-text)' : 'var(--wrong-text)' }}>
            {isCorrect
              ? isEs ? 'Correcto.' : 'Correct.'
              : isEs ? `Respuesta: ${LETTERS[q.correctIndex]}.` : `Answer: ${LETTERS[q.correctIndex]}.`}
          </strong>
          <span>{q.explanation[locale]}</span>
          <div style={{ marginTop: '7px', fontSize: '0.76rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px' }}>
            <a href={q.sourceUrl[locale]} target="_blank" rel="noopener noreferrer" className="mono">
              {q.manualSection[locale]} ({q.manualYear})
            </a>
            <a href={current.href} style={{ fontWeight: 700 }}>
              {isEs ? 'Abrir simulador completo →' : 'Full state test →'}
            </a>
          </div>
        </div>
      ) : (
        <div style={{ marginTop: '11px', fontSize: '0.78rem', color: 'var(--ink-muted)', display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
          <span>{isEs ? 'Haz clic para ver la explicación y cita.' : 'Pick an answer to see the handbook citation.'}</span>
          <a href={current.href} style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
            {isEs ? 'Ver test →' : 'Open test →'}
          </a>
        </div>
      )}
    </aside>
  );
}
