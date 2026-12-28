'use client';

import { useEffect, useState } from 'react';
import ArchitecturalHero from '@/components/ArchitecturalHero';
import SiteShell from '@/components/SiteShell';
import { SITE_CONTACT } from '@/data/ihomestayData';

const STUDENT_EMBED_URL = 'https://app.ihomestay.ca/student-registration?provider=6&embed=true';
const STUDENT_DIRECT_URL = 'https://app.ihomestay.ca/student-registration?provider=6';

export default function ApplyPage() {
  const [iframeHeight, setIframeHeight] = useState(760);

  useEffect(() => {
    const onMessage = (e) => {
      if (typeof e.data === 'string') {
        const args = e.data.split(':');
        if (args[0] === 'setHeight' && args[1]) {
          const next = parseInt(args[1], 10);
          if (!Number.isNaN(next) && next > 300) setIframeHeight(next + 24);
        }
      } else if (e.data && typeof e.data === 'object' && typeof e.data.height === 'number') {
        if (e.data.height > 300) setIframeHeight(e.data.height + 24);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <SiteShell>
      <ArchitecturalHero
        line1="Register as a Student."
        line2="We’ll make it happen."
        description="Pick your destination and tell us who you are — Homestay, Co-Living, or Leasing Program across Toronto, Montreal, and Vancouver."
        image="/images/ihomestay/real/vancouver-4.jpg"
        imageAlt="Register as a Student — iHomestay Canada"
        watermark="APPLY NOW"
        primaryCta={{ label: 'Start Application', href: '#student-form' }}
        secondaryCta={{ label: 'Make a Payment', href: '/payment' }}
      />

      <section id="student-form" className="ts-dark ts-pay-section">
        <div className="ts-pay-center-wrap" style={{ maxWidth: 920 }}>
          <div className="ts-pay-center-head">
            <h2>Three simple steps to your Canadian home</h2>
            <p style={{ marginBottom: 0 }}>
              Every registration is reviewed directly by our placement team in Toronto so we can match you with the right host family or residence.
            </p>
          </div>

          <div className="ts-pay-card">
            <div className="ts-pay-frame-wrap">
              <iframe
                title="iHomestay Canada — Register as a Student"
                src={STUDENT_EMBED_URL}
                className="ts-jotform-frame"
                style={{ height: `${iframeHeight}px`, minHeight: 680 }}
              />
            </div>

            <div className="ts-jotform-fallback">
              <span>The form does not load?</span>
              <a href={STUDENT_DIRECT_URL} target="_blank" rel="noopener noreferrer">
                Open it in a new tab ↗
              </a>
            </div>
          </div>

          <div className="ts-pay-support-bar">
            <div>
              <span>01 · Review</span>
              <strong>Read directly by our team</strong>
            </div>
            <div>
              <span>02 · Contact</span>
              <strong>We reach you by email or phone</strong>
            </div>
            <div>
              <span>Questions?</span>
              <a href={SITE_CONTACT.phoneHref} className="tabular">{SITE_CONTACT.phone}</a>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
