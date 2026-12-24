import React, { useState } from 'react';
import type { Locale, PermitQuestion } from '../types/permit';
import RoadSignSvg from './RoadSignSvg';

interface QuickCheckItem {
  readonly code: 'CA' | 'TX' | 'FL';
  readonly stateName: string;
  readonly href: string;
  readonly question: PermitQuestion;
}

interface QuickCheckWidgetProps {
  readonly locale: Locale;
  readonly items: readonly QuickCheckItem[];
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function QuickCheckWidget({ locale, items }: QuickCheckWidgetProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewLocale, setViewLocale] = useState<Locale>(locale);
  const [pickedById, setPickedById] = useState<Record<string, number>>({});

  const current = items[activeIdx];
  if (!current) return null;

  const q = current.question;
  const isEsView = viewLocale === 'es';
  const picked = pickedById[q.id];
  const answered = typeof picked === 'number';
  const isCorrect = picked === q.correctIndex;

  return (
    <aside className="sample-card" aria-label={isEsView ? 'Pregunta de muestra' : 'Sample question'}>
      <div className="sample-card-top">
        <span className="sample-card-kicker">
          {isEsView ? 'Pregunta de muestra' : 'Sample question'} · {current.stateName}
        </span>
        <button
          type="button"
          className="inline-lang-toggle"
          onClick={() => setViewLocale((prev) => (prev === 'es' ? 'en' : 'es'))}
        >
          {locale === 'es'
            ? viewLocale === 'es' ? 'Ver en inglés' : 'Ver en español'
            : viewLocale === 'en' ? 'Ver en español' : 'See in English'}
        </button>
      </div>

      <div className={`sample-question-row ${q.signCode ? 'has-sign' : ''}`}>
        {q.signCode && (
          <div className="sample-sign-wrap">
            <RoadSignSvg
              code={q.signCode}
              size={84}
              label={isEsView ? 'Señal de tránsito de ejemplo' : 'Sample road sign'}
            />
          </div>
        )}
        <p className="sample-question-text">{q.prompt[viewLocale]}</p>
      </div>

      <div className="sample-options" role="radiogroup">
        {q.options[viewLocale].map((opt, idx) => {
          let cls = 'sample-opt';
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
              disabled={answered}
              onClick={() => setPickedById((prev) => ({ ...prev, [q.id]: idx }))}
            >
              <span className="sample-letter">{LETTERS[idx]}</span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {answered && (
        <div className={`sample-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
          <strong>
            {isCorrect
              ? isEsView ? 'Correcto.' : 'Correct.'
              : isEsView ? `Correcta: ${LETTERS[q.correctIndex]}.` : `Correct answer: ${LETTERS[q.correctIndex]}.`}
          </strong>{' '}
          {q.explanation[viewLocale]}{' '}
          <a href={q.sourceUrl[viewLocale]} target="_blank" rel="noopener noreferrer">
            {q.manualSection[viewLocale]} ({q.manualYear})
          </a>
        </div>
      )}

      <div className="sample-card-foot">
        <div className="sample-switch" role="tablist" aria-label={locale === 'es' ? 'Cambiar estado' : 'Switch state'}>
          {items.map((item, idx) => (
            <button
              key={item.code}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              className={`sample-switch-btn ${idx === activeIdx ? 'is-active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              {item.stateName}
            </button>
          ))}
        </div>
        <a href={current.href} className="sample-more-link">
          {locale === 'es' ? 'Ver test' : 'Full test'} →
        </a>
      </div>
    </aside>
  );
}
