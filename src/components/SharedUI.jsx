'use client';

import { CONTACT, SOCIAL_LINKS, TRUSTED_PARTNERS } from '@/data/content';
import { BrandMark } from './Icons';

export function TrustedPartnersStrip({ dark = false }) {
  return (
    <div className={` grounded-partners ${dark ? 'grounded-partners-dark' : ''}`}>
      <div className="container grounded-partners-inner">
        <span className="grounded-partners-lbl">Trusted Partners &amp; Institutions</span>
        <div className="grounded-partners-list">
          {TRUSTED_PARTNERS.map((p) => (
            <span key={p}>{p}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SiteFooter({ onOpenFlow, dark = false }) {
  return (
    <footer className={`footer ${dark ? 'footer-cappuccino-dark' : ''}`}>
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <BrandMark />
              <span style={{ fontFamily: 'var(--f-sans)', fontWeight: 700, fontSize: 15 }}>
                iHomestay Canada
              </span>
            </div>
            <p style={{ maxWidth: 285, opacity: 0.78, fontSize: 13.5, lineHeight: 1.6, marginBottom: 16 }}>
              Habiendo ubicado a más de <strong>2,700+ estudiantes</strong> y respaldados por un equipo que entiende tus necesidades en Toronto, Montréal y Vancouver.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-chip"
                  aria-label={s.label}
                >
                  {s.short}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h5>Company</h5>
            <ul>
              <li><a href="#about" onClick={(e) => { e.preventDefault(); onOpenFlow('contact'); }}>About</a></li>
              <li><a href="#homestay" onClick={(e) => { e.preventDefault(); onOpenFlow('student'); }}>Homestay</a></li>
              <li><a href="#coliving" onClick={(e) => { e.preventDefault(); onOpenFlow('student'); }}>Co-Living</a></li>
              <li><a href="#leasing" onClick={(e) => { e.preventDefault(); onOpenFlow('student'); }}>Leasing Program</a></li>
              <li><a href="#payment" onClick={(e) => { e.preventDefault(); onOpenFlow('payment'); }}>Make a Payment</a></li>
            </ul>
          </div>

          <div>
            <h5>Useful Links</h5>
            <ul>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onOpenFlow('partner'); }}>Agencies &amp; Schools</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onOpenFlow('host'); }}>Become a Host</a></li>
              <li><a href="#destinations">Destinations</a></li>
              <li><a href="https://ihomestay.ca/privacy" target="_blank" rel="noopener noreferrer">Privacy (PIPEDA)</a></li>
            </ul>
          </div>

          <div>
            <h5>Destinations</h5>
            <ul>
              <li><a href="#destinations">Toronto</a></li>
              <li><a href="#destinations">Montréal</a></li>
              <li><a href="#destinations">Vancouver</a></li>
              <li><span style={{ opacity: 0.6 }}>Calgary · 2027</span></li>
              <li><span style={{ opacity: 0.6 }}>Ottawa · 2027</span></li>
            </ul>
          </div>

          <div>
            <h5>Contact</h5>
            <ul>
              <li>{CONTACT.address}</li>
              <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li className="tabular"><a href={CONTACT.phoneHref}>{CONTACT.phone}</a></li>
              <li style={{ paddingTop: 6 }}>
                <button
                  className="footer-inline-cta"
                  onClick={() => onOpenFlow('contact')}
                >
                  Contact Us Now →
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2027 iHomestay Inc. · ihomestay.ca</span>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            <a href="https://ihomestay.ca/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onOpenFlow('payment'); }}>Payment &amp; Refunds</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onOpenFlow('partner'); }}>Strategic Partners ({CONTACT.hubUrl})</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
