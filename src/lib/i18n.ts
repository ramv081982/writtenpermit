import type { Locale, QuestionCategory } from '../types/permit';

export const ROUTE_PAIRS: readonly { readonly en: string; readonly es: string }[] = [
  { en: '/', es: '/es/' },
  { en: '/states/california/', es: '/es/estados/california/' },
  { en: '/states/texas/', es: '/es/estados/texas/' },
  { en: '/states/florida/', es: '/es/estados/florida/' },
  { en: '/road-signs/', es: '/es/senales/' },
  { en: '/methodology/', es: '/es/metodologia/' },
  { en: '/donate/', es: '/es/apoyar/' },
  { en: '/about/', es: '/es/acerca/' },
  { en: '/contact/', es: '/es/contacto/' },
  { en: '/privacy-policy/', es: '/es/privacidad/' },
  { en: '/terms/', es: '/es/terminos/' },
];

export function normalizePath(p: string): string {
  if (!p || p === '/') return '/';
  return p.endsWith('/') ? p : `${p}/`;
}

export function getAlternatePaths(pathname: string): { en: string; es: string } {
  const norm = normalizePath(pathname);
  const pair = ROUTE_PAIRS.find((r) => r.en === norm || r.es === norm);
  if (pair) return pair;
  return { en: '/', es: '/es/' };
}

export const CATEGORY_LABELS: Record<QuestionCategory, { readonly en: string; readonly es: string }> = {
  'speed-limits': { en: 'Speed Limits', es: 'Límites de velocidad' },
  'right-of-way': { en: 'Right of Way', es: 'Derecho de paso' },
  parking: { en: 'Parking & Hills', es: 'Estacionamiento y pendientes' },
  'alcohol-dui': { en: 'Alcohol & DUI', es: 'Alcohol y DUI' },
  'safety-sharing': { en: 'Sharing the Road', es: 'Compartir la vía' },
  'lights-weather': { en: 'Lights & Weather', es: 'Luces y clima' },
  signs: { en: 'Signs & Signals', es: 'Señales y semáforos' },
  'teen-rules': { en: 'Permits & Teen Rules', es: 'Permisos y jóvenes' },
};

export const UI_COPY = {
  en: {
    skipToContent: 'Skip to main content',
    navStates: 'Practice Tests',
    navSigns: 'Road Signs',
    navMethodology: 'Sources',
    navDonate: 'Support Us',
    navMenu: 'Menu',
    footerStudy: 'State Permit Tests',
    footerResources: 'Study Tools',
    footerProject: 'Project & Legal',
    footerAbout: 'About PermitCommons',
    footerMethodology: 'Verification Methodology',
    footerContact: 'Report an Error',
    footerPrivacy: 'Privacy Policy',
    footerTerms: 'Terms & Disclaimer',
    footerChoices: 'Your Privacy Choices',
    footerDisclaimer:
      'Independent educational site. Not affiliated with any DMV, DPS, FLHSMV, or government agency. Optional donations are not tax-deductible.',
  },
  es: {
    skipToContent: 'Ir al contenido principal',
    navStates: 'Exámenes por estado',
    navSigns: 'Señales',
    navMethodology: 'Fuentes',
    navDonate: 'Apoyar',
    navMenu: 'Menú',
    footerStudy: 'Exámenes por estado',
    footerResources: 'Herramientas',
    footerProject: 'Proyecto',
    footerAbout: 'Acerca de',
    footerMethodology: 'Fuentes y metodología',
    footerContact: 'Reportar un error',
    footerPrivacy: 'Privacidad',
    footerTerms: 'Términos y aviso',
    footerChoices: 'Preferencias de privacidad',
    footerDisclaimer:
      'Sitio educativo independiente. No pertenece a ningún DMV, DPS, FLHSMV ni agencia estatal. Las donaciones opcionales no son deducibles de impuestos.',
  },
} as const;

export function getHomeUrl(locale: Locale): string {
  return locale === 'es' ? '/es/' : '/';
}
