'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { SOCIAL_LINKS } from '@/data/content';
import { SITE_CONTACT } from '@/data/ihomestayData';
import { BrandMark } from './Icons';
import WhatsAppWidget from './WhatsAppWidget';

function SocialIcon({ label }) {
  const props = { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true };
  if (label === 'Instagram') {
    return (
      <svg {...props} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  if (label === 'Facebook') {
    return (
      <svg {...props}>
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    );
  }
  if (label === 'TikTok') {
    return (
      <svg {...props}>
        <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
    </svg>
  );
}

const SERVICES_MENU = [
  {
    num: '01',
    title: 'Homestay',
    desc: 'Vetted Canadian host families, private study rooms & meal plans.',
    href: '/propuesta-1/services/homestay',
  },
  {
    num: '02',
    title: 'Co-Living',
    desc: 'Furnished residences near transit with all-inclusive utilities.',
    href: '/propuesta-1/services/co-living',
  },
  {
    num: '03',
    title: 'Leasing Program',
    desc: 'Flexible housing for executives, new residents, and students.',
    href: '/propuesta-1/services/leasing-program',
  },
];

const BASE = '/propuesta-1';

export default function ProposalOneShell({ children }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [lang, setLang] = useState('EN');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginNotice, setLoginNotice] = useState(false);

  const isServicesActive = pathname?.startsWith(`${BASE}/services`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setLoginOpen(false);
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginNotice(true);
  };

  return (
    <div className="sp-root">
      {/* Orbital Minimalist Translucent Navbar */}
      <header className={`sp-nav ${scrolled ? 'is-scrolled' : ''}`}>
        <Link href={BASE} className="sp-nav-brand">
          <BrandMark />
          <span className="sp-nav-wordmark">
            <strong>iHOMESTAY</strong>
            <span>CANADA</span>
          </span>
        </Link>

        <nav className="sp-nav-links" aria-label="Main navigation">
          <div
            className="sp-nav-drop-wrap"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className={`sp-nav-link sp-nav-drop-trigger ${isServicesActive ? 'is-active' : ''}`}
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((v) => !v)}
            >
              <span>Services</span>
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M2.5 4.5L6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div className={`sp-nav-drop ${servicesOpen ? 'is-open' : ''}`} role="menu">
              {SERVICES_MENU.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  role="menuitem"
                  className={`sp-nav-drop-item ${pathname === item.href ? 'is-active' : ''}`}
                >
                  <span className="sp-nav-drop-num tabular">{item.num}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.desc}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <Link href={`${BASE}/agencies-schools`} className={`sp-nav-link ${pathname === `${BASE}/agencies-schools` ? 'is-active' : ''}`}>
            Agencies &amp; Schools
          </Link>
          <Link href={`${BASE}/become-a-host`} className={`sp-nav-link ${pathname === `${BASE}/become-a-host` ? 'is-active' : ''}`}>
            Become a Host
          </Link>
          <Link href={`${BASE}/payment`} className={`sp-nav-link ${pathname === `${BASE}/payment` ? 'is-active' : ''}`}>
            Make a Payment
          </Link>
          <Link href={`${BASE}/about`} className={`sp-nav-link ${pathname === `${BASE}/about` ? 'is-active' : ''}`}>
            About
          </Link>
        </nav>

        <div className="sp-nav-right">
          <div className="sp-nav-socials" aria-label="Social Media">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="sp-nav-social"
                aria-label={s.label}
                title={s.label}
              >
                <SocialIcon label={s.label} />
              </a>
            ))}
          </div>

          <select
            className="sp-nav-lang"
            aria-label="Language"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
          >
            <option value="EN">EN</option>
            <option value="ES">ES</option>
            <option value="FR">FR</option>
            <option value="PT">PT</option>
          </select>

          <button type="button" className="sp-nav-login" onClick={() => setLoginOpen(true)}>
            Login
          </button>

          <Link href={`${BASE}/apply`} className="sp-nav-cta">
            Apply
          </Link>

          <button
            type="button"
            className="sp-nav-burger"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="sp-mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <div className="sp-mobile-links">
            <span className="sp-mobile-group">Services</span>
            {SERVICES_MENU.map((item) => (
              <Link key={item.href} href={item.href} className="sp-mobile-sublink">
                {item.num} · {item.title}
              </Link>
            ))}
            <Link href={`${BASE}/agencies-schools`} className="sp-mobile-link">Agencies &amp; Schools</Link>
            <Link href={`${BASE}/become-a-host`} className="sp-mobile-link">Become a Host</Link>
            <Link href={`${BASE}/payment`} className="sp-mobile-link">Make a Payment</Link>
            <Link href={`${BASE}/about`} className="sp-mobile-link">About</Link>
            <Link href={`${BASE}/contact`} className="sp-mobile-link">Contact</Link>
          </div>
          <div className="sp-mobile-actions">
            <button type="button" className="sp-nav-login" onClick={() => { setMobileOpen(false); setLoginOpen(true); }}>
              Login · iHomeHub
            </button>
            <Link href={`${BASE}/apply`} className="sp-nav-cta">
              Apply Now
            </Link>
          </div>
        </div>
      )}

      <main>{children}</main>

      {/* Proposal Switcher Floating Pill (Jump between Proposal 1 & Proposal 2) */}
      <div className="sp-proposal-switch" role="navigation" aria-label="Switch proposal">
        <span className="is-current">1 · Orbital</span>
        <Link href="/">2 · Arquitectónica</Link>
      </div>

      {/* Editorial Black Footer with White-Fade iHOMESTAY Wordmark */}
      <footer className="ts-footer">
        <div className="ts-footer-wrap">
          <div className="ts-footer-editorial-grid">
            <div>
              <h5>iHomestay Canada</h5>
              <p className="ts-footer-lead">
                Authentic homestay, co-living &amp; leasing experiences across Canada.
              </p>
              <ul className="ts-footer-direct">
                <li>
                  <a href={`mailto:${SITE_CONTACT.email}`}>{SITE_CONTACT.email}</a>
                </li>
                <li className="tabular">
                  <a href={SITE_CONTACT.phoneHref}>{SITE_CONTACT.phone}</a>
                </li>
              </ul>
            </div>

            <div>
              <h5>Services</h5>
              <ul>
                <li><Link href={`${BASE}/services/homestay`}>Homestay</Link></li>
                <li><Link href={`${BASE}/services/co-living`}>Co-Living</Link></li>
                <li><Link href={`${BASE}/services/leasing-program`}>Leasing Program</Link></li>
                <li><Link href={`${BASE}/payment`}>Make a Payment</Link></li>
              </ul>
            </div>

            <div>
              <h5>Company</h5>
              <ul>
                <li><Link href={`${BASE}/about`}>About</Link></li>
                <li><Link href={`${BASE}/agencies-schools`}>Agencies &amp; Schools</Link></li>
                <li><Link href={`${BASE}/become-a-host`}>Become a Host</Link></li>
                <li><Link href={`${BASE}/contact`}>Contact</Link></li>
                <li><Link href={`${BASE}/legal`}>Privacy &amp; Legal</Link></li>
                <li>
                  <button type="button" onClick={() => setLoginOpen(true)} className="ts-footer-link-btn">
                    Login
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h5>Connect</h5>
              <ul>
                {SOCIAL_LINKS.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer">
                      {s.label} ↗
                    </a>
                  </li>
                ))}
                <li className="ts-footer-address">{SITE_CONTACT.address}</li>
              </ul>
            </div>
          </div>

          <div className="ts-footer-meta">
            <span>© 2026 iHomestay Canada</span>
            <span>Toronto · Montreal · Vancouver</span>
            <button
              type="button"
              className="ts-footer-top-link"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Back to top ↑
            </button>
          </div>
        </div>

        <div className="ts-footer-giant" aria-hidden="true">
          iHOMESTAY
        </div>
      </footer>

      {/* Interactive Floating WhatsApp Concierge Widget */}
      <WhatsAppWidget />

      {/* Official Security Login Modal */}
      {loginOpen && (
        <div
          id="login-modal"
          className="ts-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sp-login-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLoginOpen(false);
          }}
        >
          <div className="ts-modal-panel">
            <button
              type="button"
              className="ts-modal-close"
              aria-label="Close login modal"
              onClick={() => setLoginOpen(false)}
            >
              ×
            </button>
            <div className="ts-kicker" style={{ marginBottom: 10 }}>
              Official Portal · {SITE_CONTACT.hubLabel}
            </div>
            <h2 id="sp-login-title" className="ts-modal-title">
              Log in
            </h2>
            <p className="ts-modal-copy">
              For your security, you sign in on our official platform (<strong>{SITE_CONTACT.hubLabel}</strong>) to access student placements, host family profiles, and strategic partner dashboards.
            </p>

            <div className="ts-modal-roles">
              <div>
                <span>Students</span>
                <strong>Placements, host details &amp; arrival info</strong>
              </div>
              <div>
                <span>Host Families</span>
                <strong>Calendar, guest profiles &amp; payouts</strong>
              </div>
              <div>
                <span>Agencies &amp; Schools</span>
                <strong>Group bookings, CAD rates &amp; invoices</strong>
              </div>
            </div>

            <div className="ts-modal-actions">
              <a
                href={SITE_CONTACT.hubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sp-btn-dark"
              >
                Continue to sign in →
              </a>
              <Link href={`${BASE}/apply`} className="ts-slider-cta" onClick={() => setLoginOpen(false)}>
                New student? Apply here →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
