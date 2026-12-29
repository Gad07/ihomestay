'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Icon } from './Icons';

const DEFAULT_STEP_ICONS = [
  { icon: 'laptop', tone: 'ts-ico-purple' },
  { icon: 'shield', tone: 'ts-ico-pink' },
  { icon: 'globe', tone: 'ts-ico-navy' },
  { icon: 'check', tone: 'ts-ico-sky' },
];

export default function JoinUsProcessSection({
  heading,
  subheading,
  steps = [],
  paymentNote,
  faqs = [],
  ctaHref,
  ctaLabel,
}) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      {/* Step-by-Step Process Section — Light Purple Surface + Elevated Icon Cards */}
      <section className="ts-section ts-process-lilac">
        <div className="ts-vet-wrap">
          <div className="ts-vet-head">
            <div>
              <h2 className="ts-logi-heading">{heading}</h2>
              <p className="ts-logi-lead" style={{ marginBottom: 0 }}>
                {subheading}
              </p>
            </div>
            {ctaHref && ctaLabel && (
              <Link href={ctaHref} className="ts-process-head-cta">
                {ctaLabel} →
              </Link>
            )}
          </div>

          <div className="ts-step-cards-grid">
            {steps.map((step, idx) => {
              const fallback = DEFAULT_STEP_ICONS[idx % DEFAULT_STEP_ICONS.length];
              const iconName = step.icon || fallback.icon;
              return (
                <article key={step.num} className="ts-step-card">
                  <div className="ts-step-card-bg-ico" aria-hidden="true">
                    <Icon name={iconName} size={108} />
                  </div>
                  <div className="ts-step-card-top">
                    <span className="ts-step-card-num tabular">{step.num}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </article>
              );
            })}
          </div>

          {paymentNote && (
            <div className="ts-cad-callout">
              <div className="ts-cad-bg-ico" aria-hidden="true">
                <Icon name="shield" size={120} />
              </div>
              <div className="ts-cad-copy">
                <strong>{paymentNote.title}</strong>
                <p>{paymentNote.desc}</p>
              </div>
              {paymentNote.href && (
                <Link href={paymentNote.href} className="ts-cad-cta">
                  {paymentNote.linkLabel || 'Learn more →'}
                </Link>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Role-Specific FAQ Accordion */}
      {faqs.length > 0 && (
        <section className="ts-section ts-bg-white ts-faq-section">
          <div className="ts-faq-grid">
            <div className="ts-faq-left">
              <h2 className="ts-logi-heading">Common questions &amp; payment details</h2>
              <p className="ts-logi-lead">
                Clear answers about registration, timelines, payments in CAD, and ongoing support.
              </p>
              <Link href="/contact" className="ts-logi-cta">
                Still have questions? Contact us →
              </Link>
            </div>

            <div className="ts-faq-list">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className={`ts-faq-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="ts-faq-q"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <span className="ts-faq-plus" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && <p className="ts-faq-a">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
