'use client';

import { useState } from 'react';
import ArchitecturalHero from '@/components/ArchitecturalHero';
import SiteShell, { RollButton } from '@/components/SiteShell';
import { SITE_CONTACT } from '@/data/ihomestayData';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <SiteShell>
      <ArchitecturalHero
        line1="Ready to plan a stay"
        line2="in Canada?"
        description="Tell us who you are and our Toronto team will reply within one business day with options, availability, and CAD rates."
        image="/images/ihomestay/real/toronto-4.jpg"
        imageAlt="Contact iHomestay Canada — Toronto Office"
        watermark="CONTACT"
        primaryCta={{ label: 'Send a Message', href: '#contact-form' }}
        secondaryCta={{ label: 'WhatsApp Support', href: SITE_CONTACT.whatsappHref, external: true }}
      />

      <section id="contact-form" className="ts-dark">
        <div className="ts-dark-inner" style={{ alignItems: 'start' }}>
          <div>
            <h2>Toronto Head Office</h2>
            <p>
              Questions about Homestay, Co-Living, Leasing, group programs, or hosting? Reach our team directly by form, email, phone, or WhatsApp.
            </p>
            <div className="ts-list">
              <div className="ts-list-row">
                <span>Office</span>
                <span>{SITE_CONTACT.address}</span>
              </div>
              <div className="ts-list-row">
                <span>Phone / WhatsApp</span>
                <a href={SITE_CONTACT.phoneHref} className="tabular" style={{ color: '#4D0A96', fontWeight: 600 }}>
                  {SITE_CONTACT.phone}
                </a>
              </div>
              <div className="ts-list-row">
                <span>Email</span>
                <a href={`mailto:${SITE_CONTACT.email}`} style={{ color: '#4D0A96', fontWeight: 600 }}>
                  {SITE_CONTACT.email}
                </a>
              </div>
              <div className="ts-list-row">
                <span>Cities</span>
                <span>Toronto · Montreal · Vancouver · Calgary · Ottawa</span>
              </div>
            </div>
          </div>

          <div className="ts-est">
            <div className="ts-est-head">
              <span>Contact Request</span>
              <span>Reply &lt; 24h</span>
            </div>

            {submitted ? (
              <div className="ts-form-success">
                <h3>Message sent</h3>
                <p>
                  Thank you for contacting iHomestay Canada. Our team in Toronto will reply within one business day.
                </p>
                <RollButton label="Send another message" onClick={() => setSubmitted(false)} />
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="ts-est-grid">
                  <div className="ts-est-field">
                    <label htmlFor="cName">Full Name *</label>
                    <input id="cName" type="text" required placeholder="Your name" />
                  </div>
                  <div className="ts-est-field">
                    <label htmlFor="cEmail">Email *</label>
                    <input id="cEmail" type="email" required placeholder="you@email.com" />
                  </div>
                  <div className="ts-est-field">
                    <label htmlFor="cRole">I am a…</label>
                    <select id="cRole">
                      <option>Student</option>
                      <option>Parent (Student under 18)</option>
                      <option>Educational Agency</option>
                      <option>School / College</option>
                      <option>Prospective Host Family</option>
                    </select>
                  </div>
                  <div className="ts-est-field">
                    <label htmlFor="cCity">City</label>
                    <select id="cCity">
                      <option>Toronto</option>
                      <option>Montreal</option>
                      <option>Vancouver</option>
                      <option>Calgary (2027)</option>
                      <option>Ottawa (2027)</option>
                    </select>
                  </div>
                  <div className="ts-est-field" style={{ gridColumn: '1 / -1' }}>
                    <label htmlFor="cMsg">Message *</label>
                    <textarea
                      id="cMsg"
                      rows={3}
                      required
                      placeholder="Dates, school, number of students, or questions..."
                      className="ts-textarea"
                    />
                  </div>
                </div>
                <RollButton label="Send Request" type="submit" />
              </form>
            )}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
