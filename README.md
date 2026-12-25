# WrittenPermit

Free, bilingual (EN / ES) U.S. driver permit practice tests with direct `.gov` handbook citations, original MUTCD-style SVG road signs, and optional voluntary donations. Zero paywalls, zero registration, zero ad trackers.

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
- Valid `correctIndex` (0–3), `explanation`, `manualSection`, `manualYear`, and `lastVerified`
- Official `https://*.gov` source URL in both languages

## Deployment (Cloudflare Pages)

- Build command: `npm run build`
- Build output directory: `dist`
- Security headers and CSP are automatically served from `public/_headers`.
