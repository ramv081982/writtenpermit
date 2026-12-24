export const SITE = {
  name: 'PermitCommons',
  domain: 'permitcommons.org',
  url: (import.meta.env.PUBLIC_SITE_URL || 'https://permitcommons.org').replace(/\/$/, ''),
  contactEmail: import.meta.env.PUBLIC_CONTACT_EMAIL || 'hello@permitcommons.org',
  donationUrl: import.meta.env.PUBLIC_DONATION_URL || '',
  gaMeasurementId: import.meta.env.PUBLIC_GA_MEASUREMENT_ID || '',
  year: 2026,
  lastVerified: '2026-12-23',
  tagline: {
    en: 'Written driving test practice tied directly to official U.S. state handbooks.',
    es: 'Práctica para el examen escrito de manejo basada en manuales oficiales de EE. UU.',
  },
} as const;

export type Locale = 'en' | 'es';
