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
    en: 'Free, manual-cited U.S. driver permit practice tests in English & Spanish.',
    es: 'Simuladores gratuitos para el examen de manejo en EE. UU., citados al manual oficial.',
  },
} as const;

export type Locale = 'en' | 'es';
