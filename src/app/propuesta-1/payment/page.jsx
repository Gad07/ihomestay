'use client';

import { useEffect, useState } from 'react';
import OrbitalPageHero from '@/components/OrbitalPageHero';
import ProposalOneShell from '@/components/ProposalOneShell';
import { SITE_CONTACT } from '@/data/ihomestayData';

const JOTFORM_ID = '220667144424857';
const JOTFORM_URL = `https://form.jotform.com/${JOTFORM_ID}`;

const PAYMENT_ORBS = [
  { src: '/images/ihomestay/real/toronto-1.jpg', alt: 'Toronto, Ontario' },
  { src: '/images/ihomestay/brand/brand-student-hoodie.jpg', alt: 'International student' },
  { src: '/images/ihomestay/real/montreal-1.jpg', alt: 'Montreal, Quebec' },
  { src: '/images/ihomestay/brand/brand-checkin-door.jpg', alt: 'Student arrival' },
  { src: '/images/ihomestay/real/vancouver-1.jpg', alt: 'Vancouver, BC' },
  { src: '/images/ihomestay/brand/brand-host-family.jpg', alt: 'Canadian host family' },
];

export default function ProposalOnePaymentPage() {
  const [iframeHeight, setIframeHeight] = useState(520);

  useEffect(() => {
    const onMessage = (e) => {
      if (typeof e.data !== 'string') return;
      const args = e.data.split(':');
      if (args[0] === 'setHeight' && args[1]) {
        const next = parseInt(args[1], 10);
        if (!Number.isNaN(next) && next > 220) setIframeHeight(next + 32);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <ProposalOneShell>
      <OrbitalPageHero
        line1="Make a Payment"
        line2="in CAD."
        description="Complete your registration fee, accommodation search, or airport transfer payment securely in Canadian Dollars."
        orbs={PAYMENT_ORBS}
        primaryCta={{ label: 'Go to Payment Form', href: '#payment-portal' }}
        secondaryCta={{ label: 'Contact Support →', href: '/propuesta-1/contact' }}
      />

      {/* Centered Clean Live JotForm + Stripe Payment Portal */}
      <section id="payment-portal" className="ts-dark ts-pay-section">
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
                id={`JotFormIFrame-${JOTFORM_ID}`}
                title="iHomestay Canada — Online Payment Form"
                src={JOTFORM_URL}
                width="100%"
                className="ts-jotform-frame"
                style={{ width: '100%', minWidth: '100%', height: `${iframeHeight}px`, border: 'none', display: 'block' }}
                allow="payment *; geolocation; microphone; camera; fullscreen"
              />
            </div>
            <div className="ts-jotform-fallback">
              <span>Having trouble viewing the payment form?</span>
              <a
                href={JOTFORM_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open secure form in new window ↗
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
              <a href={SITE_CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="tabular">
                {SITE_CONTACT.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </ProposalOneShell>
  );
}
