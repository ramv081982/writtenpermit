import React, { useEffect, useState } from 'react';
import type { Locale } from '../types/permit';

const CONSENT_KEY = 'writtenpermit_privacy_v1';

interface ConsentBannerProps {
  readonly locale: Locale;
  readonly gaMeasurementId?: string;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA_ID_PATTERN = /^G-[A-Z0-9]{6,16}$/;

function loadAnalytics(measurementId: string) {
  if (!GA_ID_PATTERN.test(measurementId) || typeof document === 'undefined') return;
  if (document.querySelector('script[data-writtenpermit-ga="true"]')) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, { anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.referrerPolicy = 'strict-origin-when-cross-origin';
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  script.dataset.writtenpermitGa = 'true';
  document.head.appendChild(script);
}

export default function ConsentBanner({ locale, gaMeasurementId }: ConsentBannerProps) {
  const [visible, setVisible] = useState(false);
  const [hasGpc, setHasGpc] = useState(false);
  const [choice, setChoice] = useState<'accepted' | 'essential' | null>(null);

  useEffect(() => {
    if (!gaMeasurementId) {
      const handleOpen = () => setVisible(true);
      window.addEventListener('writtenpermit:open-privacy', handleOpen);
      return () => window.removeEventListener('writtenpermit:open-privacy', handleOpen);
    }

    const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
    const gpc = Boolean(nav.globalPrivacyControl);
    setHasGpc(gpc);

    try {
      const saved = window.localStorage.getItem(CONSENT_KEY) as 'accepted' | 'essential' | null;
      if (gpc) {
        window.localStorage.setItem(CONSENT_KEY, 'essential');
        setChoice('essential');
        setVisible(false);
      } else if (saved === 'accepted') {
        setChoice('accepted');
        loadAnalytics(gaMeasurementId);
      } else if (saved === 'essential') {
        setChoice('essential');
      } else {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }

    const handleOpen = () => setVisible(true);
    window.addEventListener('writtenpermit:open-privacy', handleOpen);
    return () => window.removeEventListener('writtenpermit:open-privacy', handleOpen);
  }, [gaMeasurementId]);

  function save(next: 'accepted' | 'essential') {
    try {
      window.localStorage.setItem(CONSENT_KEY, next);
    } catch {
      // Ignore storage access errors
    }
    setChoice(next);
    setVisible(false);
    if (next === 'accepted' && gaMeasurementId) {
      loadAnalytics(gaMeasurementId);
    }
  }

  if (!visible) return null;

  const isEs = locale === 'es';
  const policyHref = isEs ? '/es/privacidad/' : '/privacy-policy/';

  if (!gaMeasurementId) {
    return (
      <div className="consent-bar" role="dialog" aria-label={isEs ? 'Preferencias de privacidad' : 'Privacy Choices'}>
        <p>
          <strong>{isEs ? 'Privacidad simple:' : 'Simple privacy:'}</strong>{' '}
          {isEs
            ? 'WrittenPermit no usa cookies de anuncios ni rastreadores. Tu progreso de estudio se guarda solo en tu navegador.'
            : 'WrittenPermit uses zero ad cookies and zero third-party ad trackers. Your study progress stays locally in your browser.'}{' '}
          <a href={policyHref}>{isEs ? 'Política de privacidad' : 'Privacy Policy'}</a>.
        </p>
        <button type="button" className="btn btn-amber btn-sm" onClick={() => setVisible(false)}>
          {isEs ? 'Entendido' : 'Got it'}
        </button>
      </div>
    );
  }

  return (
    <div className="consent-bar" role="dialog" aria-label={isEs ? 'Preferencias de privacidad' : 'Your Privacy Choices'}>
      <p>
        <strong>{isEs ? 'Tus preferencias de privacidad:' : 'Your Privacy Choices:'}</strong>{' '}
        {isEs
          ? 'Guardamos tu progreso en tu navegador. Solo cargamos analítica opcional si nos das tu permiso.'
          : 'We store study progress locally in your browser. Optional analytics loads only with your permission.'}
        {hasGpc && (
          <span>
            {' '}
            {isEs
              ? 'Tu señal Global Privacy Control (GPC) está activa y se respeta automáticamente.'
              : 'Your browser Global Privacy Control (GPC) signal is active and honored automatically.'}
          </span>
        )}
        {choice && (
          <span>
            {' '}
            {isEs ? 'Estado actual:' : 'Current choice:'}{' '}
            <strong>
              {choice === 'accepted'
                ? isEs ? 'Analítica permitida' : 'Analytics allowed'
                : isEs ? 'Solo esencial' : 'Essential only'}
            </strong>
            .
          </span>
        )}{' '}
        <a href={policyHref}>{isEs ? 'Política de privacidad' : 'Privacy Policy'}</a>.
      </p>
      <div className="consent-actions">
        <button type="button" className="btn btn-ghost-light btn-sm" onClick={() => save('essential')}>
          {isEs ? 'Solo esencial' : 'Essential only'}
        </button>
        <button type="button" className="btn btn-amber btn-sm" onClick={() => save('accepted')}>
          {isEs ? 'Aceptar' : 'Accept'}
        </button>
      </div>
    </div>
  );
}
