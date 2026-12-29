'use client';

import { useState } from 'react';
import OrbitalPageHero from '@/components/OrbitalPageHero';
import ProposalOneShell from '@/components/ProposalOneShell';
import { SITE_CONTACT } from '@/data/ihomestayData';

const CONTACT_ORBS = [
  { src: '/images/ihomestay/real/toronto-1.jpg', alt: 'Toronto Head Office' },
  { src: '/images/ihomestay/real/montreal-1.jpg', alt: 'Montreal network' },
  { src: '/images/ihomestay/real/vancouver-1.jpg', alt: 'Vancouver network' },
  { src: '/images/ihomestay/brand/brand-airport-wave.jpg', alt: 'Arrival reception' },
  { src: '/images/ihomestay/brand/brand-host-family.jpg', alt: 'Host family support' },
  { src: '/images/ihomestay/brand/brand-student-hoodie.jpg', alt: 'Student admissions' },
];

export default function ProposalOneContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'Student',
    city: 'Toronto',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <ProposalOneShell>
      <OrbitalPageHero
        line1="Contact iHomestay"
        line2="Canada."
        description="Questions about Homestay, Co-Living, Leasing, Strategic Partnerships, or hosting? Our Toronto team responds promptly."
        orbs={CONTACT_ORBS}
        primaryCta={{ label: 'Send a Message', href: '#contact-form' }}
        secondaryCta={{ label: 'WhatsApp 24/7 ↗', href: SITE_CONTACT.whatsappHref, external: true }}
      />

      <section id="contact-form" className="ts-dark ts-pay-section">
        <div className="ts-pay-center-wrap">
          <div className="ts-pay-center-head">
            <h2>Get in touch with our team</h2>
            <p style={{ marginBottom: 0 }}>
              Head Office: {SITE_CONTACT.address} · {SITE_CONTACT.email} · {SITE_CONTACT.phone}
            </p>
          </div>

          <div className="ts-pay-card" style={{ padding: '32px 34px' }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '24px 12px' }}>
                <h3 style={{ fontSize: 22, fontWeight: 600, marginBottom: 10 }}>Message received</h3>
                <p style={{ fontSize: 14.5, color: '#5F574D', maxWidth: 460, margin: '0 auto 20px' }}>
                  Thank you, {form.name}. Our Toronto team will follow up at <strong>{form.email}</strong> shortly. For immediate assistance, message us on WhatsApp.
                </p>
                <a href={SITE_CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="sp-btn-dark">
                  Chat on WhatsApp ↗
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
                  <div className="ts-est-field">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                    />
                  </div>
                  <div className="ts-est-field">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
                  <div className="ts-est-field">
                    <label>Phone / WhatsApp</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+1 (416) 000-0000"
                    />
                  </div>
                  <div className="ts-est-field">
                    <label>I am a…</label>
                    <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                      <option value="Student">Student</option>
                      <option value="Parent">Parent / Guardian</option>
                      <option value="Agency">Educational Agency</option>
                      <option value="School">School / University</option>
                      <option value="Host Family">Host Family</option>
                      <option value="Landlord">Property Landlord</option>
                    </select>
                  </div>
                  <div className="ts-est-field">
                    <label>City</label>
                    <select value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })}>
                      <option value="Toronto">Toronto</option>
                      <option value="Montreal">Montreal</option>
                      <option value="Vancouver">Vancouver</option>
                      <option value="Calgary">Calgary (2027)</option>
                      <option value="Ottawa">Ottawa (2027)</option>
                    </select>
                  </div>
                </div>

                <div className="ts-est-field">
                  <label>How can we help? *</label>
                  <textarea
                    rows={4}
                    required
                    className="ts-textarea"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us your arrival dates, program of interest, or group size…"
                  />
                </div>

                <button type="submit" className="ts-plan-btn is-primary" style={{ alignSelf: 'flex-start', padding: '13px 28px', width: 'auto' }}>
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </ProposalOneShell>
  );
}
