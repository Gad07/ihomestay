'use client';

import { useEffect, useState } from 'react';
import OrbitalPageHero from '@/components/OrbitalPageHero';
import ProposalOneShell from '@/components/ProposalOneShell';
import { SITE_CONTACT } from '@/data/ihomestayData';

const STUDENT_EMBED_URL = 'https://app.ihomestay.ca/student-registration?provider=6&embed=true';
const STUDENT_DIRECT_URL = 'https://app.ihomestay.ca/student-registration?provider=6';

const APPLY_ORBS = [
  { src: '/images/ihomestay/brand/brand-student-hoodie.jpg', alt: 'International student in Canada' },
  { src: '/images/ihomestay/brand/brand-toronto-sign.jpg', alt: 'Toronto student experience' },
  { src: '/images/ihomestay/brand/brand-airport-wave.jpg', alt: 'Arrival welcome' },
  { src: '/images/ihomestay/brand/brand-firepit.jpg', alt: 'Canadian host family' },
  { src: '/images/ihomestay/brand/brand-coliving-students.jpg', alt: 'Student accommodation' },
  { src: '/images/ihomestay/brand/brand-welcome-group.jpg', alt: 'iHomestay students' },
];

export default function ProposalOneApplyPage() {
  const [iframeHeight, setIframeHeight] = useState(820);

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
    <ProposalOneShell>
      <OrbitalPageHero
        line1="Register as a Student"
        line2="in Canada."
        description="Complete your official iHomestay Canada student application for Homestay, Co-Living, or Leasing across Toronto, Montreal, and Vancouver."
        orbs={APPLY_ORBS}
        primaryCta={{ label: 'Start Application', href: '#student-register' }}
        secondaryCta={{ label: 'View Homestay Rates →', href: '/propuesta-1/services/homestay#rates' }}
      />

      <section id="student-register" className="ts-dark ts-pay-section">
        <div className="ts-pay-center-wrap">
          <div className="ts-pay-center-head">
            <h2>Official Student Registration</h2>
            <p style={{ marginBottom: 0 }}>
              Submit your accommodation preferences directly into iHomeHub. Our placement team will match you with a vetted host family.
            </p>
          </div>

          <div className="ts-pay-card">
            <div className="ts-pay-frame-wrap">
              <iframe
                title="iHomestay Canada — Student Registration"
                src={STUDENT_EMBED_URL}
                className="ts-jotform-frame"
                style={{ height: `${iframeHeight}px` }}
                allow="geolocation; microphone; camera; fullscreen"
              />
            </div>
            <div className="ts-jotform-fallback">
              <span>Having trouble viewing the application form?</span>
              <a href={STUDENT_DIRECT_URL} target="_blank" rel="noopener noreferrer">
                Open student registration in new window ↗
              </a>
            </div>
          </div>

          <div className="ts-pay-support-bar">
            <div>
              <span>Toronto Head Office</span>
              <strong>{SITE_CONTACT.address}</strong>
            </div>
            <div>
              <span>Admissions Support</span>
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
