'use client';

import { useEffect, useState } from 'react';
import OrbitalPageHero from '@/components/OrbitalPageHero';
import ProposalOneShell from '@/components/ProposalOneShell';
import { PARTNER_LOGOS, PARTNERS_DATA, SITE_CONTACT } from '@/data/ihomestayData';

const PARTNER_JOTFORM_ID = '221145196325048';
const PARTNER_JOTFORM_URL = `https://form.jotform.com/${PARTNER_JOTFORM_ID}`;

const PARTNER_ORBS = [
  { src: '/images/ihomestay/brand/brand-campus-group.jpg', alt: 'University group cohort' },
  { src: '/images/ihomestay/brand/brand-welcome-group.jpg', alt: 'Arriving student group' },
  { src: '/images/ihomestay/brand/brand-airport-wave.jpg', alt: 'Group airport transfers' },
  { src: '/images/ihomestay/brand/brand-toronto-sign.jpg', alt: 'Toronto student excursion' },
  { src: '/images/ihomestay/real/montreal-1.jpg', alt: 'Montreal campus network' },
  { src: '/images/ihomestay/real/vancouver-1.jpg', alt: 'Vancouver student housing' },
];

export default function ProposalOneAgenciesSchoolsPage() {
  const [activeCap, setActiveCap] = useState(0);
  const [iframeHeight, setIframeHeight] = useState(640);

  useEffect(() => {
    const onMessage = (e) => {
      if (typeof e.data !== 'string') return;
      const args = e.data.split(':');
      if (args[0] === 'setHeight' && args[1]) {
        const next = parseInt(args[1], 10);
        if (!Number.isNaN(next) && next > 260) setIframeHeight(next + 24);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <ProposalOneShell>
      <OrbitalPageHero
        line1="Homestay Solutions"
        line2="for Agencies & Schools."
        description={PARTNERS_DATA.subtitle}
        orbs={PARTNER_ORBS}
        primaryCta={{ label: 'Partner Registration Form', href: '#partner-form' }}
        secondaryCta={{ label: 'iHomeHub Portal ↗', href: SITE_CONTACT.hubUrl, external: true }}
      />

      {/* Official Purple Partner Logos Marquee */}
      <section className="ts-partners-band" aria-label="Trusted Partners">
        <div className="ts-partners-inner">
          <div className="ts-partners-marquee">
            <div className="ts-partners-track">
              {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, idx) => (
                <div
                  key={`${logo.name}-${idx}`}
                  className="ts-partner-logo-item"
                  aria-hidden={idx >= PARTNER_LOGOS.length}
                >
                  <img src={logo.src} alt={logo.name} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 4-Capability Split */}
      <section className="ts-section ts-bg-white ts-logi-section">
        <div className="ts-logi-grid">
          <div className="ts-logi-left">
            <h2 className="ts-logi-heading">Built for educational agencies, schools &amp; summer camps</h2>
            <p className="ts-logi-lead">{PARTNERS_DATA.body}</p>

            <div className="ts-logi-tabs" role="tablist" aria-label="Partner capabilities">
              {PARTNERS_DATA.capabilities.map((c, idx) => {
                const isActive = activeCap === idx;
                return (
                  <button
                    key={c.title}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`ts-logi-tab ts-logi-tab-compact ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveCap(idx)}
                    onClick={() => setActiveCap(idx)}
                  >
                    <span className="ts-logi-tab-num tabular">{c.num}</span>
                    <div className="ts-logi-tab-text">
                      <strong>{c.title}</strong>
                      <p>{c.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ts-logi-right">
            <div className="ts-logi-frame">
              {PARTNERS_DATA.gallery.map((g, idx) => (
                <img
                  key={g.src}
                  src={g.src}
                  alt={g.caption}
                  className={activeCap === idx ? 'active' : ''}
                  loading="lazy"
                />
              ))}
            </div>
            <div className="ts-logi-caption">
              <p>{PARTNERS_DATA.capabilities[activeCap]?.desc}</p>
              <a href="#partner-form" className="ts-logi-cta">
                Become a Strategic Partner →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Live Official Strategic Partner JotForm */}
      <section id="partner-form" className="ts-dark ts-pay-section">
        <div className="ts-pay-center-wrap">
          <div className="ts-pay-center-head">
            <h2>Become a Strategic Partner</h2>
            <p style={{ marginBottom: 0 }}>{PARTNERS_DATA.closing}</p>
          </div>

          <div className="ts-pay-card">
            <div className="ts-pay-frame-wrap">
              <iframe
                id={`JotFormIFrame-${PARTNER_JOTFORM_ID}`}
                title="iHomestay Canada — Strategic Partner Registration"
                src={PARTNER_JOTFORM_URL}
                className="ts-jotform-frame"
                style={{ height: `${iframeHeight}px` }}
                allow="geolocation; microphone; camera; fullscreen"
              />
            </div>
            <div className="ts-jotform-fallback">
              <span>Having trouble viewing the form?</span>
              <a href={PARTNER_JOTFORM_URL} target="_blank" rel="noopener noreferrer">
                Open Strategic Partner form in new window ↗
              </a>
            </div>
          </div>
        </div>
      </section>
    </ProposalOneShell>
  );
}
