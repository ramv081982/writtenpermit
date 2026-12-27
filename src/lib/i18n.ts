import type { Locale, QuestionCategory } from '../types/permit';

export const ROUTE_PAIRS: readonly { readonly en: string; readonly es: string }[] = [
  { en: '/', es: '/es/' },
  { en: '/dashboard/', es: '/es/panel/' },
  { en: '/road-lab/', es: '/es/laboratorio/' },
  { en: '/states/california/', es: '/es/estados/california/' },
  { en: '/states/texas/', es: '/es/estados/texas/' },
  { en: '/states/florida/', es: '/es/estados/florida/' },
  { en: '/states/new-york/', es: '/es/estados/new-york/' },
  { en: '/states/pennsylvania/', es: '/es/estados/pennsylvania/' },
  { en: '/states/illinois/', es: '/es/estados/illinois/' },
  { en: '/states/ohio/', es: '/es/estados/ohio/' },
  { en: '/states/georgia/', es: '/es/estados/georgia/' },
  { en: '/states/north-carolina/', es: '/es/estados/north-carolina/' },
  { en: '/states/new-jersey/', es: '/es/estados/new-jersey/' },
  { en: '/states/michigan/', es: '/es/estados/michigan/' },
  { en: '/states/virginia/', es: '/es/estados/virginia/' },
  { en: '/states/washington/', es: '/es/estados/washington/' },
  { en: '/states/arizona/', es: '/es/estados/arizona/' },
  { en: '/states/tennessee/', es: '/es/estados/tennessee/' },
  { en: '/states/massachusetts/', es: '/es/estados/massachusetts/' },
  { en: '/states/indiana/', es: '/es/estados/indiana/' },
  { en: '/states/missouri/', es: '/es/estados/missouri/' },
  { en: '/states/maryland/', es: '/es/estados/maryland/' },
  { en: '/states/colorado/', es: '/es/estados/colorado/' },
  { en: '/road-signs/', es: '/es/senales/' },
  { en: '/guides/most-missed-dmv-permit-questions/', es: '/es/guias/preguntas-mas-falladas-examen-dmv/' },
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
    navDashboard: 'Dashboard',
    navStates: '20 States',
    navSigns: 'Road Signs',
    navMethodology: 'Sources',
    navDonate: 'Support Us',
    navMenu: 'Menu',
    footerStudy: '20 State Permit Tests',
    footerResources: 'Study Tools',
    footerProject: 'Project & Legal',
    footerAbout: 'About WrittenPermit',
    footerMethodology: 'Verification Methodology',
    footerContact: 'Report an Error',
    footerPrivacy: 'Privacy Policy',
    footerTerms: 'Terms & Disclaimer',
    footerChoices: 'Your Privacy Choices',
    footerDisclaimer:
      'Independent educational site. Not affiliated with any DMV, DPS, FLHSMV, PennDOT, MVC, or government agency. Optional donations are not tax-deductible.',
  },
  es: {
    skipToContent: 'Ir al contenido principal',
    navDashboard: 'Panel de estudio',
    navStates: '20 Estados',
    navSigns: 'Señales',
    navMethodology: 'Fuentes',
    navDonate: 'Apoyar',
    navMenu: 'Menú',
    footerStudy: 'Exámenes (20 estados)',
    footerResources: 'Herramientas',
    footerProject: 'Proyecto',
    footerAbout: 'Acerca de',
    footerMethodology: 'Fuentes y metodología',
    footerContact: 'Reportar un error',
    footerPrivacy: 'Privacidad',
    footerTerms: 'Términos y aviso',
    footerChoices: 'Preferencias de privacidad',
    footerDisclaimer:
      'Sitio educativo independiente. No pertenece a ningún DMV, DPS, FLHSMV, PennDOT, MVC ni agencia estatal. Las donaciones opcionales no son deducibles de impuestos.',
  },
} as const;

export function getHomeUrl(locale: Locale): string {
  return locale === 'es' ? '/es/' : '/';
}
