# WrittenPermit

Free, bilingual (EN / ES) U.S. driver permit practice tests across 20 states with direct `.gov` handbook citations, original MUTCD-style SVG road signs, an interactive Road Scenario Lab, and optional voluntary donations. Zero paywalls and zero registration.

## Live Site & Study Resources

- **Home (EN):** https://writtenpermit.com/
- **Study Dashboard (EN, 20 States):** https://writtenpermit.com/dashboard/
- **Panel de Estudio (ES, 20 Estados):** https://writtenpermit.com/es/panel/
- **Interactive Road Scenario Lab (8 Simulators):** https://writtenpermit.com/road-lab/
- **2026 DMV Permit Test: 15 Most Missed Official Handbook Questions (EN):** https://writtenpermit.com/guides/most-missed-dmv-permit-questions/
- **Examen de Manejo DMV 2026: Las 15 Preguntas Más Falladas (ES):** https://writtenpermit.com/es/guias/preguntas-mas-falladas-examen-dmv/

## Local Development

```bash
npm install
npm run dev
npm test
npm run build
```

## Connecting Your Domain & Optional Services

All deployment values are configurable via environment variables (see `.env.example`):

| Variable | Purpose | Default |
|---|---|---|
| `PUBLIC_SITE_URL` | Final purchased domain URL | `https://writtenpermit.com` |
| `PUBLIC_DONATION_URL` | Ko-fi / Buy Me a Coffee / Stripe Payment Link | Disabled until set |
| `PUBLIC_GA_MEASUREMENT_ID` | Optional consent-gated GA4 ID (respects GPC) | Disabled until set |
| `PUBLIC_CONTACT_EMAIL` | Destination email for rule reports & legal notices | `hello@writtenpermit.com` |

When switching domains, also update the sitemap domain in `public/robots.txt` and `public/.well-known/security.txt`.

## Verification Standards

Every question in `src/data/states/*.ts` must pass `npm test`, verifying:
- Unique ID, 4 distinct options in both English and Spanish
- Valid `correctIndex` (0-3), `explanation`, `manualSection`, `manualYear`, and `lastVerified`
- Official `https://*.gov` source URL in both languages

## Deployment (Cloudflare Pages)

- Build command: `npm run build`
- Build output directory: `dist`
- Security headers and CSP are automatically served from `public/_headers`.
