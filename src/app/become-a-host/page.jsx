'use client';

import { useEffect, useState } from 'react';
import ArchitecturalHero from '@/components/ArchitecturalHero';
import SiteShell from '@/components/SiteShell';
import { HOST_FAMILIES_DATA, SITE_CONTACT } from '@/data/ihomestayData';

const HOST_EMBED_URL = 'https://app.ihomestay.ca/family-registration?provider=6&embed=true';
const HOST_DIRECT_URL = 'https://app.ihomestay.ca/family-registration?provider=6';

export default function BecomeAHostPage() {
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
    <SiteShell>
      <ArchitecturalHero
        line1="Become a Host Family"
        line2="in Canada."
        description={HOST_FAMILIES_DATA.subtitle}
        image={HOST_FAMILIES_DATA.heroImg}
        imageAlt="Become a Host Family in Canada — iHomestay"
        watermark="HOSTING"
        primaryCta={{ label: 'Register as a Host', href: '#register-host' }}
        secondaryCta={{ label: 'How does it work?', href: '#how-it-works' }}
      />

      {/* Arch + Vertical Pill Diptych + Why Host Hairline List */}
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

      {/* Interactive 4-Step Process Showcase on Pure White */}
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
                    </div>
                    <span className="ts-ed-city-arrow">→</span>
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
                Register as a host →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Official Host Family Registration Embed (Soft Lavender Band) */}
      <section id="register-host" className="ts-dark ts-pay-section">
        <div className="ts-pay-center-wrap" style={{ maxWidth: 920 }}>
          <div className="ts-pay-center-head">
            <h2>Register as a Host</h2>
            <p style={{ marginBottom: 0 }}>
              Welcome an international student into your home. Tell us about your city and the rooms you can offer.
            </p>
          </div>

          <div className="ts-pay-card">
            <div className="ts-pay-frame-wrap">
              <iframe
                title="iHomestay Canada — Register as a Host Family"
                src={HOST_EMBED_URL}
                className="ts-jotform-frame"
                style={{ height: `${iframeHeight}px`, minHeight: 680 }}
              />
            </div>

            <div className="ts-jotform-fallback">
              <span>The form does not load?</span>
              <a href={HOST_DIRECT_URL} target="_blank" rel="noopener noreferrer">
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
              <span>02 · Home Visit</span>
              <strong>We contact you by email or phone</strong>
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
