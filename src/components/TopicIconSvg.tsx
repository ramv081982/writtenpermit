import React from 'react';
import type { Locale, QuestionCategory } from '../types/permit';

export interface TopicVisualMeta {
  readonly bg: string;
  readonly fg: string;
  readonly accent: string;
  readonly tier: { readonly en: string; readonly es: string };
  readonly tierTone: 'base' | 'core' | 'critical';
  readonly subtitle: { readonly en: string; readonly es: string };
}

export const TOPIC_VISUAL_META: Record<QuestionCategory, TopicVisualMeta> = {
  signs: {
    bg: '#ECFDF5',
    fg: '#0F6D5E',
    accent: '#F59E0B',
    tier: { en: 'Level 1 · Core', es: 'Nivel 1 · Base' },
    tierTone: 'base',
    subtitle: {
      en: 'Regulatory, warning, school, and work-zone shapes & colors.',
      es: 'Señales reglamentarias, preventivas, escolares y de obra.',
    },
  },
  'right-of-way': {
    bg: '#EFF6FF',
    fg: '#1D4ED8',
    accent: '#38BDF8',
    tier: { en: 'Level 2 · Key', es: 'Nivel 2 · Clave' },
    tierTone: 'core',
    subtitle: {
      en: '4-way stops, roundabouts, pedestrians, and emergency vehicles.',
      es: 'Cruces de 4 altos, glorietas, peatones y vehículos de emergencia.',
    },
  },
  'speed-limits': {
    bg: '#FFF7ED',
    fg: '#C2410C',
    accent: '#FB923C',
    tier: { en: 'Level 1 · Core', es: 'Nivel 1 · Base' },
    tierTone: 'base',
    subtitle: {
      en: 'School zones, residential streets, highways, and work zones.',
      es: 'Zonas escolares, calles residenciales, autopistas y obras.',
    },
  },
  parking: {
    bg: '#F0F9FF',
    fg: '#0369A1',
    accent: '#0EA5E9',
    tier: { en: 'Level 2 · Key', es: 'Nivel 2 · Clave' },
    tierTone: 'core',
    subtitle: {
      en: 'Fire-hydrant distances, hill wheel angles, and curb colors.',
      es: 'Distancias a hidrantes, giro de llantas en cuesta y banquetas.',
    },
  },
  'safety-sharing': {
    bg: '#F0FDF4',
    fg: '#15803D',
    accent: '#4ADE80',
    tier: { en: 'Level 2 · Key', es: 'Nivel 2 · Clave' },
    tierTone: 'core',
    subtitle: {
      en: 'School buses, cyclists, blind spots, and safe following gaps.',
      es: 'Autobuses escolares, ciclistas, puntos ciegos y distancia segura.',
    },
  },
  'lights-weather': {
    bg: '#EEF2FF',
    fg: '#4338CA',
    accent: '#818CF8',
    tier: { en: 'Level 2 · Key', es: 'Nivel 2 · Clave' },
    tierTone: 'core',
    subtitle: {
      en: 'Headlight rules, wipers-on laws, hydroplaning, and dense fog.',
      es: 'Uso obligatorio de luces bajas, lluvia intensa, hidroplaneo y niebla.',
    },
  },
  'alcohol-dui': {
    bg: '#FEF2F2',
    fg: '#B91C1C',
    accent: '#F87171',
    tier: { en: 'Level 3 · Critical', es: 'Nivel 3 · Crítico' },
    tierTone: 'critical',
    subtitle: {
      en: 'BAC limits (0.08% / 0.02%), implied consent, and suspensions.',
      es: 'Límites BAC (0.08% / 0.02%), consentimiento implícito y multas.',
    },
  },
  'teen-rules': {
    bg: '#FEFCE8',
    fg: '#A16207',
    accent: '#FACC15',
    tier: { en: 'Level 1 · Rules', es: 'Nivel 1 · Reglas' },
    tierTone: 'base',
    subtitle: {
      en: 'Learner permits, supervised hours, curfews, and point limits.',
      es: 'Permisos juveniles, horas supervisadas, horarios y puntos.',
    },
  },
};

export function getTopicTierLabel(category: QuestionCategory, locale: Locale): string {
  return TOPIC_VISUAL_META[category].tier[locale];
}

export default function TopicIconSvg({ category }: { readonly category: QuestionCategory }) {
  const m = TOPIC_VISUAL_META[category];

  return (
    <span
      className="topic-icon-badge"
      style={{ background: m.bg, color: m.fg }}
      aria-hidden="true"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        {category === 'signs' && (
          <>
            <polygon
              points="12,2.5 21.5,12 12,21.5 2.5,12"
              fill={m.accent}
              fillOpacity="0.28"
              stroke={m.fg}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path d="M12 8v5" stroke={m.fg} strokeWidth="2.1" strokeLinecap="round" />
            <circle cx="12" cy="16" r="1.2" fill={m.fg} />
          </>
        )}
        {category === 'right-of-way' && (
          <>
            <rect x="3" y="9" width="18" height="6" rx="1.5" fill={m.accent} fillOpacity="0.22" />
            <rect x="9" y="3" width="6" height="18" rx="1.5" fill={m.accent} fillOpacity="0.22" />
            <path d="M12 18V7m0 0-3 3m3-3 3 3" stroke={m.fg} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M5 12h4" stroke={m.fg} strokeWidth="1.8" strokeLinecap="round" />
          </>
        )}
        {category === 'speed-limits' && (
          <>
            <path d="M4.5 17.5a8.5 8.5 0 1 1 15 0" stroke={m.fg} strokeWidth="2" strokeLinecap="round" />
            <path d="M7.5 15.5a5.5 5.5 0 0 1 9 0" stroke={m.accent} strokeWidth="2" strokeLinecap="round" />
            <path d="M12 15l4-4.5" stroke={m.fg} strokeWidth="2.1" strokeLinecap="round" />
            <circle cx="12" cy="15.5" r="1.8" fill={m.fg} />
          </>
        )}
        {category === 'parking' && (
          <>
            <rect x="4" y="3.5" width="16" height="17" rx="4" fill={m.accent} fillOpacity="0.2" stroke={m.fg} strokeWidth="1.9" />
            <path d="M9.5 16V8h3.3a2.5 2.5 0 0 1 0 5H9.5" stroke={m.fg} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
        {category === 'safety-sharing' && (
          <>
            <circle cx="8" cy="7.5" r="2.2" fill={m.accent} fillOpacity="0.35" stroke={m.fg} strokeWidth="1.8" />
            <path d="M4.5 17.5c.6-2.7 2.2-4 3.5-4s2.9 1.3 3.5 4" stroke={m.fg} strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="16.5" cy="15.5" r="3" stroke={m.fg} strokeWidth="1.8" />
            <path d="M13 11.5h5.5l1.5 4" stroke={m.fg} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}
        {category === 'lights-weather' && (
          <>
            <path
              d="M7 15.5h9.5a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 7.2 7.2 3.8 3.8 0 0 0 7 15.5Z"
              fill={m.accent}
              fillOpacity="0.25"
              stroke={m.fg}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path d="M8.5 18.5l-1 2M12.5 18.5l-1 2M16.5 18.5l-1 2" stroke={m.fg} strokeWidth="1.9" strokeLinecap="round" />
          </>
        )}
        {category === 'alcohol-dui' && (
          <>
            <path
              d="M12 3 4.5 6.3v5.4c0 4.6 3.2 8.2 7.5 9.3 4.3-1.1 7.5-4.7 7.5-9.3V6.3L12 3Z"
              fill={m.accent}
              fillOpacity="0.24"
              stroke={m.fg}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path d="M12 8.2v4.3" stroke={m.fg} strokeWidth="2.1" strokeLinecap="round" />
            <circle cx="12" cy="15.4" r="1.15" fill={m.fg} />
          </>
        )}
        {category === 'teen-rules' && (
          <>
            <rect x="3" y="5.5" width="18" height="13" rx="3" fill={m.accent} fillOpacity="0.28" stroke={m.fg} strokeWidth="1.8" />
            <circle cx="8.2" cy="10.8" r="1.8" stroke={m.fg} strokeWidth="1.7" />
            <path d="M5.8 15.3c.6-1.2 1.5-1.8 2.4-1.8s1.8.6 2.4 1.8" stroke={m.fg} strokeWidth="1.6" strokeLinecap="round" />
            <path d="M13 10h5M13 13.5h3.5" stroke={m.fg} strokeWidth="1.8" strokeLinecap="round" />
          </>
        )}
      </svg>
    </span>
  );
}
