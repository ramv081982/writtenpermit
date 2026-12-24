import React, { useState } from 'react';
import type { Locale } from '../config/site';

interface StateOption {
  readonly slug: string;
  readonly name: string;
  readonly meta: string;
  readonly href: string;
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
        {isEs ? '¿En qué estado presentas el examen?' : 'Which state are you testing in?'}
      </p>
      <div className="picker-grid" role="radiogroup" aria-label={isEs ? 'Seleccionar estado' : 'Select state'}>
        {states.map((st) => {
          const isSelected = st.slug === active.slug;
          return (
            <button
              key={st.slug}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`picker-card ${isSelected ? 'is-selected' : ''}`}
              onClick={() => setSelectedSlug(st.slug)}
            >
              <span className="picker-card-name">{st.name}</span>
              <span className="picker-card-meta">{st.meta}</span>
            </button>
          );
        })}
      </div>
      <a href={active.href} className="btn btn-dark picker-cta">
        {isEs
          ? `Empezar el examen de ${active.name}`
          : `Start the ${active.name} practice test`}
        <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}
