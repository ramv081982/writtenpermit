import React, { useState } from 'react';
import type { Locale } from '../config/site';

interface StateOption {
  readonly slug: string;
  readonly code: string;
  readonly name: string;
  readonly meta: string;
  readonly dashHref: string;
  readonly simHref: string;
}

interface HomeStatePickerProps {
  readonly locale: Locale;
  readonly states: readonly StateOption[];
}

export default function HomeStatePicker({ locale, states }: HomeStatePickerProps) {
  const isEs = locale === 'es';
  const [selectedSlug, setSelectedSlug] = useState(states[0]?.slug ?? 'california');
  const active = states.find((s) => s.slug === selectedSlug) ?? states[0];

  if (!active) return null;

  return (
    <div className="picker-block">
      <p className="picker-label">
        {isEs ? 'Elige tu estado (10 principales de EE. UU.):' : 'Choose your state (Top 10 U.S. states):'}
      </p>
      <div className="picker-grid-10" role="radiogroup" aria-label={isEs ? 'Seleccionar estado' : 'Select state'}>
        {states.map((st) => {
          const isSelected = st.slug === active.slug;
          return (
            <button
              key={st.slug}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`picker-card-compact ${isSelected ? 'is-selected' : ''}`}
              onClick={() => setSelectedSlug(st.slug)}
            >
              <span>
                <strong style={{ display: 'block', fontSize: '0.9rem' }}>{st.name}</strong>
                <span style={{ display: 'block', fontSize: '0.75rem', color: isSelected ? 'var(--highway-dark)' : 'var(--ink-muted)' }}>
                  {st.meta}
                </span>
              </span>
              <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 600, color: isSelected ? 'var(--highway-dark)' : 'var(--ink-muted)' }}>
                {st.code}
              </span>
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <a href={active.dashHref} className="btn btn-dark picker-cta">
          {isEs
            ? `Abrir panel y quizzes de ${active.name}`
            : `Open ${active.name} study dashboard`}
          <span aria-hidden="true">→</span>
        </a>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
          <span>{isEs ? 'Con simulador en superposición' : 'Includes focus-overlay simulator'}</span>
          <a href={active.simHref} style={{ fontWeight: 600 }}>
            {isEs ? `Simulador directo (${active.code}) →` : `Direct ${active.code} simulator →`}
          </a>
        </div>
      </div>
    </div>
  );
}
