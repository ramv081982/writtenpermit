export const SITE = {
  name: 'WrittenPermit',
  domain: 'writtenpermit.com',
  url: (import.meta.env.PUBLIC_SITE_URL || 'https://writtenpermit.com').replace(/\/$/, ''),
  contactEmail: import.meta.env.PUBLIC_CONTACT_EMAIL || 'hello@writtenpermit.com',
  donationUrl: import.meta.env.PUBLIC_DONATION_URL || 'https://5220071477767.gumroad.com/coffee',
  binanceId: import.meta.env.PUBLIC_BINANCE_PAY_ID || '39991160',
  gaMeasurementId: import.meta.env.PUBLIC_GA_MEASUREMENT_ID || '',
  year: 2026,
  lastVerified: '2026-12-25',
  tagline: {
    en: 'Free written driving permit test practice tied directly to official U.S. state handbooks.',
    es: 'Práctica gratuita para el examen escrito de manejo basada en manuales oficiales de EE. UU.',
  },
} as const;

export type Locale = 'en' | 'es';
