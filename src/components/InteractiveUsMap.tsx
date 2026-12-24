import React, { useEffect, useState } from 'react';
import { US_MAP_SHAPES } from '../data/usMapPaths';
import type { Locale, StateExamSpec } from '../types/permit';
import { getStateProgress } from '../lib/progressStore';

export interface MapStateSummary {
  readonly slug: string;
  readonly stateCode: string;
  readonly name: string;
  readonly agencyAcronym: string;
  readonly officialQuestionCount: number;
  readonly bankCount: number;
  readonly passingLabel: string;
  readonly highlightRule: string;
  readonly dashHref: string;
  readonly simHref: string;
}

interface InteractiveUsMapProps {
  readonly locale: Locale;
  readonly states: readonly MapStateSummary[];
  readonly selectedSlug?: string;
  readonly onSelectState?: (slug: string) => void;
  readonly onLaunchOfficial?: (slug: string) => void;
  readonly variant?: 'home' | 'dashboard';
}

const LABEL_OFFSETS: Record<string, { dx: number; dy: number; leader?: boolean }> = {
  NJ: { dx: 28, dy: 8, leader: true },
  FL: { dx: 14, dy: 4 },
};

export function buildMapSummaries(specs: readonly StateExamSpec[], locale: Locale): MapStateSummary[] {
  const isEs = locale === 'es';
  const dashBase = isEs ? '/es/panel/' : '/dashboard/';
  const stateBase = isEs ? '/es/estados' : '/states';
  return specs.map((s) => ({
    slug: s.slug,
    stateCode: s.stateCode,
    name: s.stateName[locale],
    agencyAcronym: s.agencyAcronym,
    officialQuestionCount: s.officialQuestionCount,
    bankCount: s.questions.length,
    passingLabel: s.passingScoreLabel[locale],
    highlightRule: s.keyRules[0]?.rule[locale] ?? s.summary[locale],
    dashHref: `${dashBase}?state=${s.slug}`,
    simHref: `${stateBase}/${s.slug}/`,
  }));
}

export default function InteractiveUsMap({
  locale,
  states,
  selectedSlug,
  onSelectState,
  onLaunchOfficial,
  variant = 'home',
}: InteractiveUsMapProps) {
  const isEs = locale === 'es';
  const [internalSlug, setInternalSlug] = useState<string>(selectedSlug ?? states[0]?.slug ?? 'california');
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [masteryBySlug, setMasteryBySlug] = useState<Record<string, number>>({});

  const activeSlug = selectedSlug ?? internalSlug;
  const displaySlug = hoveredSlug ?? activeSlug;
  const activeState = states.find((s) => s.slug === displaySlug) ?? states[0];

  useEffect(() => {
    function syncMastery() {
      const next: Record<string, number> = {};
      for (const st of states) {
        const snap = getStateProgress(st.slug);
        next[st.slug] = Math.min(100, Math.round((snap.masteredIds.length / Math.max(1, st.bankCount)) * 100));
      }
      setMasteryBySlug(next);
    }
    syncMastery();
    window.addEventListener('permitcommons:progress-updated', syncMastery);
    return () => window.removeEventListener('permitcommons:progress-updated', syncMastery);
  }, [states]);

  function handlePick(slug: string) {
    setInternalSlug(slug);
    if (onSelectState) onSelectState(slug);
  }

  const activeShape = US_MAP_SHAPES.find((sh) => sh.slug === displaySlug);
  const masteryPct = activeState ? (masteryBySlug[activeState.slug] ?? 0) : 0;
  const gradActiveId = `activeStateGrad-${variant}`;
  const gradSelId = `selectedStateGrad-${variant}`;

  return (
    <div className={`us-map-shell ${variant === 'dashboard' ? 'is-dash' : 'is-home'}`}>
      <div className="us-map-stage">
        {variant === 'dashboard' && activeState && (
          <div className="dash-map-caption">
            <span>
              <i className="legend-dot is-selected" />{' '}
              <strong>{activeState.name}</strong> ({activeState.agencyAcronym})
            </span>
            <span className="dash-map-hint">
              {isEs ? 'Haz clic en otro estado en el mapa' : 'Click any highlighted state'}
            </span>
          </div>
        )}

        <svg
          viewBox="0 0 975 610"
          className="us-map-svg"
          role="img"
          aria-label={
            isEs
              ? 'Mapa interactivo de los 10 estados disponibles en EE. UU.'
              : 'Interactive U.S. map of the 10 available states'
          }
        >
          <defs>
            <linearGradient id={gradActiveId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={variant === 'dashboard' ? '#3B82F6' : '#2563EB'} />
              <stop offset="100%" stopColor={variant === 'dashboard' ? '#1D4ED8' : '#1D4ED8'} />
            </linearGradient>
            <linearGradient id={gradSelId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>

          <g>
            {US_MAP_SHAPES.map((shape) => {
              const isAvailable = Boolean(shape.slug);
              const isSelected = shape.slug === activeSlug;
              const isHovered = shape.slug === hoveredSlug;

              if (!isAvailable || !shape.slug) {
                return (
                  <path
                    key={shape.code}
                    d={shape.d}
                    className="us-state-muted"
                    aria-hidden="true"
                  />
                );
              }

              const slug = shape.slug;
              return (
                <path
                  key={shape.code}
                  d={shape.d}
                  tabIndex={0}
                  role="button"
                  aria-label={`${shape.name} (${shape.code})`}
                  aria-pressed={isSelected}
                  style={{
                    fill: isSelected ? `url(#${gradSelId})` : `url(#${gradActiveId})`,
                  }}
                  className={`us-state-active ${isSelected ? 'is-selected' : ''} ${isHovered ? 'is-hovered' : ''}`}
                  onMouseEnter={() => setHoveredSlug(slug)}
                  onMouseLeave={() => setHoveredSlug(null)}
                  onFocus={() => setHoveredSlug(slug)}
                  onBlur={() => setHoveredSlug(null)}
                  onClick={() => handlePick(slug)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handlePick(slug);
                    }
                  }}
                />
              );
            })}
          </g>

          {/* Animated pulse beacon on currently active/hovered state */}
          {activeShape && (
            <g className="us-map-beacon" pointerEvents="none" style={{ pointerEvents: 'none' }}>
              <circle cx={activeShape.cx} cy={activeShape.cy} r="15" className="beacon-ring" pointerEvents="none" />
              <circle cx={activeShape.cx} cy={activeShape.cy} r="4.5" className="beacon-dot" pointerEvents="none" />
            </g>
          )}

          {/* Crisp state code badges (non-blocking pointer-events) */}
          <g pointerEvents="none" style={{ pointerEvents: 'none' }}>
            {US_MAP_SHAPES.filter((s) => Boolean(s.slug)).map((s) => {
              const isSel = s.slug === displaySlug;
              const off = LABEL_OFFSETS[s.code] ?? { dx: 0, dy: 0 };
              const lx = s.cx + off.dx;
              const ly = s.cy + off.dy;
              return (
                <g key={`lbl-${s.code}`} pointerEvents="none">
                  {off.leader && (
                    <line
                      x1={s.cx}
                      y1={s.cy}
                      x2={lx - 13}
                      y2={ly}
                      stroke={variant === 'dashboard' ? 'rgba(255,255,255,0.65)' : '#1D56B8'}
                      strokeWidth="1.4"
                      pointerEvents="none"
                    />
                  )}
                  <g transform={`translate(${lx}, ${ly})`} pointerEvents="none">
                    <rect
                      x="-14"
                      y="-10"
                      width="28"
                      height="19"
                      rx="5"
                      fill={isSel ? '#141413' : 'rgba(255,255,255,0.95)'}
                      stroke={isSel ? '#FBBF24' : '#1D56B8'}
                      strokeWidth={isSel ? '1.6' : '1.2'}
                      pointerEvents="none"
                    />
                    <text
                      x="0"
                      y="3.5"
                      textAnchor="middle"
                      fill={isSel ? '#FFFFFF' : '#141413'}
                      fontSize="10.5"
                      fontWeight="800"
                      fontFamily="Inter, system-ui, sans-serif"
                      pointerEvents="none"
                    >
                      {s.code}
                    </text>
                  </g>
                </g>
              );
            })}
          </g>
        </svg>

        {variant === 'home' && (
          <div className="us-map-legend">
            <span>
              <i className="legend-dot is-active" />{' '}
              {isEs ? '10 estados verificados (pasa el cursor o haz clic)' : '10 verified states (hover or click)'}
            </span>
            <span>
              <i className="legend-dot is-selected" />{' '}
              {isEs ? 'Estado activo en vista previa' : 'Active state preview'}
            </span>
          </div>
        )}
      </div>

      {/* Overlapping Floating State Telemetry Card */}
      {activeState && variant === 'home' && (
        <aside className="map-floating-card" aria-live="polite">
          <div className="map-card-head">
            <div>
              <span className="map-card-code">
                {activeState.stateCode} · {activeState.agencyAcronym}
              </span>
              <h3 style={{ margin: '3px 0 0', fontSize: '1.38rem' }}>{activeState.name}</h3>
            </div>
            <div className="mini-ring" title={`${masteryPct}%`}>
              <svg viewBox="0 0 44 44" width="48" height="48" aria-hidden="true">
                <circle cx="22" cy="22" r="18" fill="none" stroke="#E5E2DB" strokeWidth="4" />
                <circle
                  cx="22"
                  cy="22"
                  r="18"
                  fill="none"
                  stroke="#1D56B8"
                  strokeWidth="4"
                  strokeDasharray={`${Math.round((masteryPct / 100) * 113.1)} 113.1`}
                  strokeLinecap="round"
                  transform="rotate(-90 22 22)"
                />
              </svg>
              <span>{masteryPct}%</span>
            </div>
          </div>

          <div className="map-card-stats">
            <div>
              <span>{isEs ? 'Examen oficial' : 'Official test'}</span>
              <strong>
                {activeState.officialQuestionCount} {isEs ? 'preg.' : 'Qs'}
              </strong>
            </div>
            <div>
              <span>{isEs ? 'Para aprobar' : 'Pass rule'}</span>
              <strong>{activeState.passingLabel}</strong>
            </div>
          </div>

          <p className="map-card-rule">
            <strong>{isEs ? 'Regla verificada:' : 'Verified rule:'}</strong> {activeState.highlightRule}
          </p>

          <div style={{ display: 'grid', gap: '8px' }}>
            {onLaunchOfficial ? (
              <button
                type="button"
                className="btn btn-dark"
                style={{ width: '100%' }}
                onClick={() => onLaunchOfficial(activeState.slug)}
              >
                {isEs ? `Abrir examen de ${activeState.name} →` : `Start ${activeState.name} exam →`}
              </button>
            ) : (
              <a href={activeState.dashHref} className="btn btn-dark" style={{ width: '100%' }}>
                {isEs ? `Entrar al panel de ${activeState.name} →` : `Open ${activeState.name} dashboard →`}
              </a>
            )}
            <a href={activeState.simHref} className="btn btn-outline btn-sm" style={{ width: '100%' }}>
              {isEs
                ? `Ir directo al simulador (${activeState.bankCount} preg.)`
                : `Direct simulator (${activeState.bankCount} Qs)`}
            </a>
          </div>
        </aside>
      )}
    </div>
  );
}
