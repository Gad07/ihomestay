'use client';

import { useEffect, useState } from 'react';
import ArchitecturalHero from '@/components/ArchitecturalHero';
import { useSiteConfig } from '@/components/SiteConfigProvider';
import SiteShell from '@/components/SiteShell';
import { DEFAULT_FORMS_CONFIG } from '@/data/defaultSiteConfig';
import { SITE_CONTACT } from '@/data/ihomestayData';

const JOTFORM_ORIGINS = new Set([
  'https://form.jotform.com',
  'https://pci.jotform.com',
  'https://submit.jotform.com',
]);

export default function PaymentPage() {
  const { config } = useSiteConfig();
  const payForm = config?.forms?.payment || DEFAULT_FORMS_CONFIG.payment;
  const embedUrl = payForm.embedUrl || DEFAULT_FORMS_CONFIG.payment.embedUrl;
  const baseHeight = Number(payForm.embedHeight) || 560;
  const [dynamicHeight, setDynamicHeight] = useState(null);

  useEffect(() => {
    const onMessage = (e) => {
      if (!JOTFORM_ORIGINS.has(e.origin)) return;
      if (typeof e.data !== 'string') return;
      const args = e.data.split(':');
      if (args[0] === 'setHeight' && args[1]) {
        const next = Number.parseInt(args[1], 10);
        if (!Number.isNaN(next) && next > 220) {
          setDynamicHeight(next + 32);
        }
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  const iframeHeight = dynamicHeight ?? baseHeight;

  return (
    <SiteShell>
      <ArchitecturalHero
        line1="Secure online"
        line2="payment in CAD."
        description="Complete your Homestay, Co-Living, Leasing Program, or Transport Service payment securely via our official Stripe-powered CAD payment form."
        image="/images/homestay/homestay-door-checkin.jpg"
        imageAlt="iHomestay Canada — Online Payment"
        watermark="PAYMENT"
        primaryCta={{ label: 'Go to Payment Form', href: '#payment-form' }}
        secondaryCta={{ label: 'View 2026–2027 Rates', href: '/services/homestay#rates' }}
      />

      <section id="payment-form" className="ts-dark ts-pay-section">
        <div className="ts-pay-center-wrap">
          <div className="ts-pay-center-head">
            <h2>Fast, verified payment settlement</h2>
            <p style={{ marginBottom: 0 }}>
              Select whether you are a student or agency below to reveal your payment details and pay securely in Canadian Dollars (CAD).
            </p>
          </div>

          <div className="ts-pay-card">
            <div className="ts-pay-frame-wrap">
              <iframe
                key={embedUrl}
                title="iHomestay Canada — Online Payment Form"
                src={embedUrl}
                width="100%"
                allow="payment *; geolocation; microphone; camera; fullscreen"
                className="ts-jotform-frame"
                style={{ width: '100%', minWidth: '100%', height: `${iframeHeight}px`, border: 'none', display: 'block' }}
              />
            </div>

            <div className="ts-jotform-fallback">
              <span>Having trouble viewing the form?</span>
              <a
                href={embedUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {payForm.fallbackLabel || 'Open secure form in a new tab ↗'}
              </a>
            </div>
          </div>

          <div className="ts-pay-support-bar">
            <div>
              <span>Eligible Services</span>
              <strong>Register · Accommodation · Airport</strong>
            </div>
            <div>
              <span>Email Support</span>
              <a href={`mailto:${SITE_CONTACT.email}`}>{SITE_CONTACT.email}</a>
            </div>
            <div>
              <span>Phone / WhatsApp</span>
              <a href={SITE_CONTACT.phoneHref} className="tabular">{SITE_CONTACT.phone}</a>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
