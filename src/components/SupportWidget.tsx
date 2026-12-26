import React, { useState } from 'react';
import type { Locale } from '../types/permit';

interface SupportWidgetProps {
  readonly locale: Locale;
  readonly donationUrl: string;
  readonly binanceId: string;
  readonly siteName: string;
  readonly siteUrl: string;
  readonly contactHref: string;
}

const TIERS = [
  {
    amount: 3,
    label: { en: 'Quick boost', es: 'Impulso rápido' },
    impact: {
      en: 'Helps keep fast global hosting and zero-ad delivery running smoothly.',
      es: 'Ayuda a cubrir ancho de banda rápido y entrega sin anuncios molestos.',
    },
    popular: false,
  },
  {
    amount: 7,
    label: { en: 'Most helpful', es: 'Más recomendado' },
    impact: {
      en: 'Helps cover annual domain renewal and checking .gov manual updates.',
      es: 'Ayuda a sostener el dominio anual y revisar cambios en manuales .gov.',
    },
    popular: true,
  },
  {
    amount: 15,
    label: { en: 'Expand states', es: 'Ampliar estados' },
    impact: {
      en: 'Supports writing new bilingual questions and interactive road scenarios.',
      es: 'Impulsa nuevas preguntas bilingües y más escenarios en el Laboratorio Vial.',
    },
    popular: false,
  },
] as const;

export default function SupportWidget({
  locale,
  donationUrl,
  binanceId,
  siteName,
  siteUrl,
  contactHref,
}: SupportWidgetProps) {
  const isEs = locale === 'es';
  const [selectedAmount, setSelectedAmount] = useState<number>(7);
  const [customRaw, setCustomRaw] = useState<string>('');
  const [isCustom, setIsCustom] = useState<boolean>(false);
  const [shareFeedback, setShareFeedback] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const effectiveAmount = isCustom ? Math.max(1, Math.min(500, Number(customRaw) || 7)) : selectedAmount;
  const activeTier = TIERS.find((t) => !isCustom && t.amount === selectedAmount);

  async function handleCopyBinanceId() {
    const clean = binanceId.trim();
    if (!clean) return;
    try {
      await navigator.clipboard.writeText(clean);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setShareFeedback(clean);
    }
  }

  async function handleShare() {
    const shareText = isEs
      ? `Estoy practicando para el examen de manejo gratis y en español/inglés en ${siteName} (20 estados, sin muros de pago): ${siteUrl}`
      : `Practicing for the written driving test completely free on ${siteName} (20 states, zero paywalls): ${siteUrl}`;

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: siteName,
          text: shareText,
          url: siteUrl,
        });
        setShareFeedback(isEs ? '¡Gracias por compartirlo!' : 'Thank you for sharing!');
        return;
      } catch {
        // User cancelled native share or unavailable; fall through to clipboard copy
      }
    }

    try {
      await navigator.clipboard.writeText(siteUrl);
      setShareFeedback(
        isEs
          ? '¡Enlace copiado! Compártelo en WhatsApp, Facebook o con alguien que vaya al DMV.'
          : 'Link copied! Share it with a friend, family member, or study group.'
      );
    } catch {
      setShareFeedback(siteUrl);
    }
  }

  return (
    <div className="support-widget-card">
      <div className="support-widget-head">
        <div>
          <span className="badge badge-emerald" style={{ marginBottom: '6px' }}>
            {isEs ? '100% voluntario · Sin suscripciones ocultas' : '100% voluntary · No hidden paywalls'}
          </span>
          <h2 style={{ margin: '2px 0 4px', fontSize: '1.35rem' }}>
            {isEs ? 'Elige cómo quieres impulsar este proyecto' : 'Choose how you want to support this project'}
          </h2>
          <p style={{ margin: 0, fontSize: '0.9rem' }}>
            {isEs
              ? 'No desbloquea funciones porque todo ya es gratis. Tu aporte mantiene la puerta abierta para quien viene detrás de ti.'
              : 'Nothing is locked behind a donation. Your gift simply keeps the doors open for the next learner.'}
          </p>
        </div>
      </div>

      {/* Tactile Amount Selector */}
      <div className="support-tier-grid" role="radiogroup" aria-label={isEs ? 'Elegir monto de apoyo' : 'Choose support amount'}>
        {TIERS.map((tier) => {
          const active = !isCustom && selectedAmount === tier.amount;
          return (
            <button
              key={tier.amount}
              type="button"
              role="radio"
              aria-checked={active}
              className={`support-tier-btn ${active ? 'is-selected' : ''} ${tier.popular ? 'is-popular' : ''}`}
              onClick={() => {
                setIsCustom(false);
                setSelectedAmount(tier.amount);
              }}
            >
              {tier.popular && (
                <span className="tier-popular-tag">{tier.label[locale]}</span>
              )}
              <strong className="tier-price">${tier.amount} USD</strong>
              {!tier.popular && <span className="tier-sublabel">{tier.label[locale]}</span>}
              <span className="tier-impact">{tier.impact[locale]}</span>
            </button>
          );
        })}

        <div
          className={`support-tier-btn support-custom-box ${isCustom ? 'is-selected' : ''}`}
          onClick={() => setIsCustom(true)}
        >
          <span className="tier-sublabel" style={{ marginBottom: '4px' }}>
            {isEs ? 'Otro monto' : 'Custom amount'}
          </span>
          <div className="custom-amount-row">
            <span className="custom-currency">$</span>
            <input
              type="number"
              min={1}
              max={500}
              step={1}
              inputMode="numeric"
              aria-label={isEs ? 'Monto personalizado en dólares' : 'Custom USD amount'}
              placeholder="10"
              value={customRaw}
              onFocus={() => setIsCustom(true)}
              onChange={(e) => {
                setIsCustom(true);
                setCustomRaw(e.target.value);
              }}
              className="custom-amount-input"
            />
            <span className="custom-usd">USD</span>
          </div>
          <span className="tier-impact">
            {isEs ? 'Cualquier aporte, pequeño o grande, suma directo al proyecto.' : 'Every amount directly helps keep the site ad-free and updated.'}
          </span>
        </div>
      </div>

      {/* Selected Impact Summary Bar */}
      <div className="support-impact-callout">
        <span className="support-impact-dot" aria-hidden="true" />
        <p style={{ margin: 0, fontSize: '0.88rem' }}>
          <strong>
            {isEs ? `Tu aporte de $${effectiveAmount} USD:` : `Your $${effectiveAmount} USD gift:`}
          </strong>{' '}
          {activeTier
            ? activeTier.impact[locale]
            : isEs
              ? 'Ayuda directamente a cubrir dominio, alojamiento sin anuncios y la revisión anual de los 20 manuales estatales.'
              : 'Directly helps fund domain costs, ad-free static hosting, and annual verification across all 20 state handbooks.'}
        </p>
      </div>

      {/* Binance Pay (Binance ID / UID) */}
      {binanceId.trim() && (
        <div className="binance-pay-box">
          <div className="binance-pay-head">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span className="binance-badge">BINANCE PAY</span>
              <strong>
                {isEs
                  ? `Enviar $${effectiveAmount} USDT / USDC (0% comisión dentro de Binance)`
                  : `Send $${effectiveAmount} USDT / USDC (0% fees inside Binance)`}
              </strong>
            </div>
            <span className="binance-amount-pill">${effectiveAmount}.00 USD</span>
          </div>

          <div className="binance-row">
            <div>
              <span className="binance-label">Binance ID (UID)</span>
              <code className="binance-code">{binanceId.trim()}</code>
            </div>
            <button type="button" className="btn btn-binance" onClick={handleCopyBinanceId}>
              {copied
                ? isEs
                  ? 'Copiado ✓'
                  : 'Copied ✓'
                : isEs
                  ? 'Copiar Binance ID'
                  : 'Copy Binance ID'}
            </button>
          </div>

          <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
            {isEs ? (
              <>
                En la app de Binance: toca <strong>Pay → Enviar → Binance ID</strong>, pega{' '}
                <strong>{binanceId.trim()}</strong> e ingresa <strong>${effectiveAmount} USDT</strong> (o USDC).
                Instantáneo y sin comisiones internas.
              </>
            ) : (
              <>
                In the Binance app: tap <strong>Pay → Send → Binance ID</strong>, paste{' '}
                <strong>{binanceId.trim()}</strong>, and enter <strong>${effectiveAmount} USDT</strong> (or USDC).
                Instant with 0% internal fees.
              </>
            )}
          </p>
        </div>
      )}

      {/* Primary Action: Active Checkout OR Share Actions */}
      {donationUrl ? (
        <div className="support-cta-stack">
          <a
            href={donationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-coral support-main-cta"
          >
            {isEs ? `Hacer aporte voluntario de $${effectiveAmount} USD →` : `Contribute $${effectiveAmount} USD now →`}
          </a>
          <button type="button" className="btn btn-outline" onClick={handleShare}>
            {isEs ? 'Compartir con alguien que va al examen' : 'Share with a friend studying'}
          </button>
        </div>
      ) : (
        <div className="support-cta-stack">
          <button type="button" className="btn btn-coral support-main-cta" onClick={handleShare}>
            {isEs ? 'Compartir WrittenPermit ahora →' : 'Share WrittenPermit now →'}
          </button>
          <a href={contactHref} className="btn btn-emerald-soft">
            {isEs ? 'Reportar regla o sugerir estado' : 'Report a rule or suggest a state'}
          </a>
        </div>
      )}

      {shareFeedback && (
        <div className="legal-clear-msg" role="status" aria-live="polite" style={{ marginTop: '12px' }}>
          {shareFeedback}
        </div>
      )}
    </div>
  );
}
