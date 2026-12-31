'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import LottieBackground from './LottieBackground';
import { useSiteConfig } from './SiteConfigProvider';

const STORAGE_KEY = 'ihs_promo_popup_seen';

function matchesPage(pages, pathname) {
  if (!pathname || pathname.startsWith('/admin')) return false;
  if (pages === 'all') return true;
  if (pages === 'home') return pathname === '/';
  if (pages === 'services') return pathname.startsWith('/services');
  if (pages === 'join-us') return pathname.startsWith('/join-us');
  return true;
}

function alreadySeen(frequency) {
  if (frequency === 'always') return false;
  try {
    if (frequency === 'once_session') {
      return sessionStorage.getItem(STORAGE_KEY) === '1';
    }
    if (frequency === 'once_day') {
      const ts = Number(localStorage.getItem(STORAGE_KEY) || '0');
      return Date.now() - ts < 24 * 60 * 60 * 1000;
    }
  } catch {
    return false;
  }
  return false;
}

function markSeen(frequency) {
  try {
    if (frequency === 'once_session') sessionStorage.setItem(STORAGE_KEY, '1');
    if (frequency === 'once_day') localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {
    // Ignore storage restrictions
  }
}

export function PromoPopupCard({ popup, onClose }) {
  const isExternalCta = popup.ctaHref?.startsWith('http');
  const isExternalSec = popup.secondaryHref?.startsWith('http');

  return (
    <div className="ts-promo-modal">
      <button
        type="button"
        className="ts-promo-close"
        aria-label="Close announcement"
        onClick={onClose}
      >
        ✕
      </button>

      {(popup.lottieUrl || popup.imageUrl) && (
        <div className="ts-promo-media">
          {popup.lottieUrl ? (
            <LottieBackground
              src={popup.lottieUrl}
              opacity={1}
              speed={1}
              fit="contain"
              className="ts-promo-lottie"
            />
          ) : (
            <img src={popup.imageUrl} alt={popup.title} />
          )}
        </div>
      )}

      <div className="ts-promo-body">
        {popup.badge && <span className="ts-promo-badge">{popup.badge}</span>}
        <h3>{popup.title}</h3>
        {popup.description && <p>{popup.description}</p>}

        <div className="ts-promo-actions">
          {popup.ctaLabel && popup.ctaHref && (
            isExternalCta ? (
              <a
                href={popup.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="ts-promo-btn-primary"
                onClick={onClose}
              >
                {popup.ctaLabel} →
              </a>
            ) : (
              <Link href={popup.ctaHref} className="ts-promo-btn-primary" onClick={onClose}>
                {popup.ctaLabel} →
              </Link>
            )
          )}

          {popup.secondaryLabel && popup.secondaryHref && (
            isExternalSec ? (
              <a
                href={popup.secondaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="ts-promo-btn-sec"
                onClick={onClose}
              >
                {popup.secondaryLabel}
              </a>
            ) : (
              <Link href={popup.secondaryHref} className="ts-promo-btn-sec" onClick={onClose}>
                {popup.secondaryLabel}
              </Link>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default function ConfigurablePopup() {
  const { config, loaded } = useSiteConfig();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const popup = config.popup;

  useEffect(() => {
    if (!loaded || !popup?.enabled) {
      return undefined;
    }
    if (!matchesPage(popup.pages, pathname)) return undefined;
    if (alreadySeen(popup.frequency)) return undefined;

    const timer = setTimeout(() => {
      setOpen(true);
      markSeen(popup.frequency);
    }, (Number(popup.delaySeconds) || 0) * 1000);

    return () => clearTimeout(timer);
  }, [loaded, popup?.enabled, popup?.pages, popup?.frequency, popup?.delaySeconds, pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (!open || !popup?.enabled) return null;

  return (
    <dialog open className="ts-promo-overlay" aria-label={popup.title || 'Announcement'}>
      <button
        type="button"
        className="ts-promo-backdrop"
        aria-label="Close announcement"
        onClick={() => setOpen(false)}
      />
      <PromoPopupCard popup={popup} onClose={() => setOpen(false)} />
    </dialog>
  );
}
