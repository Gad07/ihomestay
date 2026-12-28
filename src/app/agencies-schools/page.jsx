'use client';

import { useEffect, useState } from 'react';
import ArchitecturalHero from '@/components/ArchitecturalHero';
import { Icon } from '@/components/Icons';
import SiteShell from '@/components/SiteShell';
import { PARTNER_LOGOS, PARTNERS_DATA, SITE_CONTACT } from '@/data/ihomestayData';

const PARTNER_JOTFORM_ID = '221145196325048';
const PARTNER_JOTFORM_URL = `https://form.jotform.com/${PARTNER_JOTFORM_ID}`;

const CAP_META = [
  { icon: 'home', meta: 'In-person inspections & vetted homes', img: '/images/ihomestay/real/toronto-5.jpg' },
  { icon: 'users', meta: 'Summer camps, high schools & universities', img: '/images/ihomestay/tourist-activities.webp' },
  { icon: 'plane', meta: 'YYZ · YUL · YVR & cultural excursions', img: '/images/ihomestay/real/montreal-5.jpg' },
  { icon: 'laptop', meta: 'Real-time tracking & net CAD invoicing', img: '/images/ihomestay/real/vancouver-5.jpg' },
];

export default function AgenciesSchoolsPage() {
  const [activeCap, setActiveCap] = useState(0);
  const [iframeHeight, setIframeHeight] = useState(560);

  useEffect(() => {
    const onMessage = (e) => {
      if (typeof e.data !== 'string') return;
      const args = e.data.split(':');
      if (args[0] === 'setHeight' && args[1]) {
        const next = parseInt(args[1], 10);
        if (!Number.isNaN(next) && next > 200) {
          setIframeHeight(next + 24);
        }
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <SiteShell>
      <ArchitecturalHero
        line1="Homestay solutions for"
        line2="agencies & schools."
        description={PARTNERS_DATA.subtitle}
        image="/images/ihomestay/real/toronto-2.jpg"
        imageAlt="iHomestay Strategic Partners — Agencies & Schools"
        watermark="PARTNERS"
        primaryCta={{ label: 'Become a Strategic Partner', href: '#partner-form' }}
        secondaryCta={{ label: 'Partner Login (iHomeHub)', href: SITE_CONTACT.hubUrl, external: true }}
      />

      {/* Trusted Partner Logos Infinite Carousel */}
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

      {/* Interactive Split Operations Showcase */}
      <section className="ts-section ts-bg-stone ts-logi-section">
        <div className="ts-logi-grid">
          <div className="ts-logi-left">
            <h2 className="ts-logi-heading">
              Built for educational agencies &amp; schools
            </h2>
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
                    className={`ts-logi-tab ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveCap(idx)}
                    onClick={() => setActiveCap(idx)}
                  >
                    <span className="ts-logi-tab-icon">
                      <Icon name={CAP_META[idx].icon} size={17} />
                    </span>
                    <div className="ts-logi-tab-text">
                      <strong>{c.title}</strong>
                      <span>{CAP_META[idx].meta}</span>
                    </div>
                    <span className="ts-logi-tab-num tabular">{c.num}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ts-logi-right">
            <div className="ts-logi-frame">
              {CAP_META.map((m, idx) => (
                <img
                  key={m.img}
                  src={m.img}
                  alt={PARTNERS_DATA.capabilities[idx]?.title}
                  className={activeCap === idx ? 'active' : ''}
                  loading="lazy"
                />
              ))}
            </div>
            <div className="ts-logi-caption">
              <p>{PARTNERS_DATA.capabilities[activeCap]?.desc}</p>
              <a href="#partner-form" className="ts-logi-cta">
                Request partner rates →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Official Strategic Partner JotForm Embed (Soft Lavender Band) */}
      <section id="partner-form" className="ts-dark ts-pay-section">
        <div className="ts-pay-center-wrap" style={{ maxWidth: 820 }}>
          <div className="ts-pay-center-head">
            <h2>Want to learn more? We’re here to help</h2>
            <p style={{ marginBottom: 0 }}>{PARTNERS_DATA.closing}</p>
          </div>

          <div className="ts-pay-card">
            <div className="ts-pay-frame-wrap">
              <iframe
                id={`JotFormIFrame-${PARTNER_JOTFORM_ID}`}
                title="iHomestay Canada — Strategic Partner Inquiry"
                src={PARTNER_JOTFORM_URL}
                className="ts-jotform-frame"
                style={{ height: `${iframeHeight}px`, minHeight: 480 }}
              />
            </div>

            <div className="ts-jotform-fallback">
              <span>The form does not load?</span>
              <a href={PARTNER_JOTFORM_URL} target="_blank" rel="noopener noreferrer">
                Open it in a new tab ↗
              </a>
            </div>
          </div>

          <div className="ts-pay-support-bar">
            <div>
              <span>Group Capacity</span>
              <strong>10 to 500+ students</strong>
            </div>
            <div>
              <span>Direct Email</span>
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
