'use client';

import Link from 'next/link';
import ApiRegistrationForm from './ApiRegistrationForm';
import ArchitecturalHero from './ArchitecturalHero';
import { Icon } from './Icons';
import JoinUsProcessSection from './JoinUsProcessSection';
import SiteShell from './SiteShell';
import { SITE_CONTACT } from '@/data/ihomestayData';
import { JOIN_US_NAV } from '@/data/navigationData';

export default function JoinUsPageView({ config, extraSection = null }) {
  const {
    roleKey,
    heroLine1,
    heroLine2,
    heroDesc,
    heroImg,
    heroAlt,
    watermark,
    primaryCta,
    secondaryCta,
    diptychMain,
    diptychSub,
    highlightsTitle,
    highlightsLead,
    highlights,
    processHeading,
    processSubheading,
    steps,
    paymentNote,
    faqs,
    ctaLabel,
    formTitle,
    formLead,
    formType,
    fallbackUrl,
    fallbackLabel,
    supportStatLabel,
    supportStatValue,
  } = config;

  return (
    <SiteShell>
      {/* 1. Full-Bleed Architectural Hero */}
      <ArchitecturalHero
        line1={heroLine1}
        line2={heroLine2}
        description={heroDesc}
        image={heroImg}
        imageAlt={heroAlt}
        watermark={watermark}
        primaryCta={primaryCta}
        secondaryCta={secondaryCta}
      />

      {/* 2. Unified Join Us Role Switcher Strip */}
      <section className="ts-join-role-bar" aria-label="Join Us profiles">
        <div className="ts-join-role-grid">
          {JOIN_US_NAV.map((role) => {
            const isCurrent = role.key === roleKey;
            return (
              <Link
                key={role.key}
                href={role.href}
                className={`ts-join-role-pill ${isCurrent ? 'is-current' : ''}`}
                aria-current={isCurrent ? 'page' : undefined}
              >
                <span className={`ts-join-ico ${role.tone}`}>
                  <Icon name={role.icon} size={18} />
                </span>
                <div>
                  <strong>{role.label}</strong>
                  <span>{role.shortSub}</span>
                </div>
                <span className="ts-join-role-arrow" aria-hidden="true">→</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Visual Diptych + 4 Numbered Role Highlights */}
      <section className="ts-section ts-bg-stone">
        <div className="ts-testi-grid ts-testi-grid-flipped">
          <div className="ts-testi-diptych">
            <div className="ts-testi-frame ts-testi-frame-main">
              <img src={diptychMain.src} alt={diptychMain.alt} className="active" loading="lazy" />
            </div>
            <div className="ts-testi-frame ts-testi-frame-sub">
              <img src={diptychSub.src} alt={diptychSub.alt} className="active" loading="lazy" />
            </div>
          </div>

          <div className="ts-ed-split-copy">
            <h2 className="ts-logi-heading">{highlightsTitle}</h2>
            <p className="ts-logi-lead">{highlightsLead}</p>
            <div className="ts-ed-hairline-list">
              {highlights.map((item) => (
                <div key={item.num} className="ts-ed-hairline-item">
                  <span className="ts-ed-city-num tabular">{item.num}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Optional Interactive Module (e.g. Host Family Income Simulator) */}
      {extraSection}

      {/* 5. Step-by-Step Process + CAD Payment/Payout Banner + FAQ */}
      <JoinUsProcessSection
        heading={processHeading}
        subheading={processSubheading}
        steps={steps}
        paymentNote={paymentNote}
        faqs={faqs}
        ctaHref="#join-form"
        ctaLabel={ctaLabel}
      />

      {/* 6. Unified API Registration Form + Toronto Office Support Bar */}
      <section id="join-form" className="ts-dark ts-pay-section">
        <div className="ts-pay-center-wrap" style={{ maxWidth: 820 }}>
          <div className="ts-pay-center-head">
            <h2>{formTitle}</h2>
            <p style={{ marginBottom: 0 }}>{formLead}</p>
          </div>

          <div className="ts-pay-card" style={{ padding: '28px 28px 24px' }}>
            <ApiRegistrationForm
              formType={formType}
              fallbackUrl={fallbackUrl}
              fallbackLabel={fallbackLabel}
            />
          </div>

          <div className="ts-pay-support-bar">
            <div>
              <span>{supportStatLabel}</span>
              <strong>{supportStatValue}</strong>
            </div>
            <div>
              <span>Direct Support</span>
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
