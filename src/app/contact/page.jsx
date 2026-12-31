'use client';

import ApiRegistrationForm from '@/components/ApiRegistrationForm';
import ArchitecturalHero from '@/components/ArchitecturalHero';
import SiteShell from '@/components/SiteShell';
import { SITE_CONTACT } from '@/data/ihomestayData';

export default function ContactPage() {
  return (
    <SiteShell>
      <ArchitecturalHero
        line1="Ready to plan a stay"
        line2="in Canada?"
        description="Tell us who you are and our Toronto team will reply within one business day with options, availability, and CAD rates."
        image="/images/homestay/host-family-frontyard.jpg"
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
            <ApiRegistrationForm formType="contact" />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
