'use client';

import { useEffect, useState } from 'react';
import OrbitalPageHero from '@/components/OrbitalPageHero';
import ProposalOneShell from '@/components/ProposalOneShell';
import { HOST_FAMILIES_DATA } from '@/data/ihomestayData';

const HOST_EMBED_URL = 'https://app.ihomestay.ca/family-registration?provider=6&embed=true';
const HOST_DIRECT_URL = 'https://app.ihomestay.ca/family-registration?provider=6';

const HOST_ORBS = [
  { src: '/images/ihomestay/brand/brand-host-family.jpg', alt: 'Canadian host family' },
  { src: '/images/ihomestay/brand/brand-firepit.jpg', alt: 'Evening firepit with students' },
  { src: '/images/ihomestay/brand/brand-porch-family.jpg', alt: 'Host mom and students' },
  { src: '/images/ihomestay/brand/brand-living-room.jpg', alt: 'Welcoming living room' },
  { src: '/images/ihomestay/brand/brand-brick-home.jpg', alt: 'Canadian brick home' },
  { src: '/images/ihomestay/social/linkedin-01.jpg', alt: 'Family dinner together' },
];

export default function ProposalOneBecomeAHostPage() {
  const [activeStep, setActiveStep] = useState(0);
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
    <ProposalOneShell>
      <OrbitalPageHero
        line1="Become a Host Family"
        line2="in Canada."
        description={HOST_FAMILIES_DATA.subtitle}
        orbs={HOST_ORBS}
        primaryCta={{ label: 'Register as a Host', href: '#register-host' }}
        secondaryCta={{ label: 'How does it work? →', href: '#how-it-works' }}
      />

      {/* Arch + Capsule Diptych + Why Host */}
      <section className="ts-section ts-bg-stone">
        <div className="ts-testi-grid ts-testi-grid-flipped">
          <div className="ts-testi-diptych">
            <div className="ts-testi-frame ts-testi-frame-main">
              <img src="/images/ihomestay/brand/brand-firepit.jpg" alt="Canadian host family with students" className="active" />
            </div>
            <div className="ts-testi-frame ts-testi-frame-sub">
              <img src="/images/ihomestay/brand/brand-porch-family.jpg" alt="Host mom welcoming international students" className="active" />
            </div>
          </div>

          <div className="ts-ed-split-copy">
            <h2 className="ts-logi-heading">Why become a host family?</h2>
            <p className="ts-logi-lead">
              Open your doors to international students across Toronto, Montreal, and Vancouver with full operational support from our team.
            </p>
            <div className="ts-ed-hairline-list">
              {HOST_FAMILIES_DATA.reasons.map((r) => (
                <div key={r.title} className="ts-ed-hairline-item">
                  <span className="ts-ed-city-num tabular">{r.num}</span>
                  <div>
                    <strong>{r.title}</strong>
                    <p>{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 4-Step Onboarding */}
      <section id="how-it-works" className="ts-section ts-bg-white ts-logi-section">
        <div className="ts-logi-grid">
          <div className="ts-logi-left">
            <h2 className="ts-logi-heading">How does it work?</h2>
            <p className="ts-logi-lead">
              Four clear steps from submitting your home details to welcoming an international student into your household.
            </p>

            <div className="ts-logi-tabs" role="tablist" aria-label="Host onboarding steps">
              {HOST_FAMILIES_DATA.steps.map((s, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={s.title}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`ts-logi-tab ts-logi-tab-compact ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveStep(idx)}
                    onClick={() => setActiveStep(idx)}
                  >
                    <span className="ts-logi-tab-num tabular">{s.num}</span>
                    <div className="ts-logi-tab-text">
                      <strong>{s.title}</strong>
                      <p>{s.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ts-logi-right">
            <div className="ts-logi-frame">
              {HOST_FAMILIES_DATA.gallery.map((g, idx) => (
                <img
                  key={g.src}
                  src={g.src}
                  alt={g.caption}
                  className={activeStep === idx ? 'active' : ''}
                  loading="lazy"
                />
              ))}
            </div>
            <div className="ts-logi-caption">
              <p>{HOST_FAMILIES_DATA.steps[activeStep]?.desc}</p>
              <a href="#register-host" className="ts-logi-cta">
                Register as a Host →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Live Official Host Family Registration Form */}
      <section id="register-host" className="ts-dark ts-pay-section">
        <div className="ts-pay-center-wrap">
          <div className="ts-pay-center-head">
            <h2>Host Family Registration</h2>
            <p style={{ marginBottom: 0 }}>
              Submit your household application directly to iHomestay Canada. Our team will contact you to schedule a home visit.
            </p>
          </div>

          <div className="ts-pay-card">
            <div className="ts-pay-frame-wrap">
              <iframe
                title="iHomestay Canada — Host Family Registration"
                src={HOST_EMBED_URL}
                className="ts-jotform-frame"
                style={{ height: `${iframeHeight}px` }}
                allow="geolocation; microphone; camera; fullscreen"
              />
            </div>
            <div className="ts-jotform-fallback">
              <span>Having trouble viewing the registration form?</span>
              <a href={HOST_DIRECT_URL} target="_blank" rel="noopener noreferrer">
                Open host registration in new window ↗
              </a>
            </div>
          </div>
        </div>
      </section>
    </ProposalOneShell>
  );
}
