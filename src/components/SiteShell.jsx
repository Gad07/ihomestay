'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { SITE_CONTACT } from '@/data/ihomestayData';
import { JOIN_US_NAV, SERVICES_NAV, SOCIAL_LINKS } from '@/data/navigationData';
import { BrandLogo, Icon } from './Icons';
import ConfigurablePopup from './ConfigurablePopup';
import LottieBackground from './LottieBackground';
import { useSiteConfig } from './SiteConfigProvider';
import { buildNavbarSurfaceStyle } from '@/lib/navbarStyle';
import WhatsAppWidget from './WhatsAppWidget';

export function RollLink({ label, href, dark = false, className = '', external = false }) {
  const inner = (
    <>
      <span className="ts-roll-text">
        <span>{label}</span>
        <span>{label}</span>
      </span>
      <span className="ts-roll-arrow">→</span>
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`ts-roll-btn ${dark ? 'ts-roll-btn-dark' : ''} ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={`ts-roll-btn ${dark ? 'ts-roll-btn-dark' : ''} ${className}`}>
      {inner}
    </Link>
  );
}

const LANG_OPTIONS = [
  { code: 'EN', label: 'English' },
  { code: 'ES', label: 'Español' },
  { code: 'FR', label: 'Français' },
  { code: 'PT', label: 'Português' },
];

export default function SiteShell({ children }) {
  const pathname = usePathname();
  const { config } = useSiteConfig();
  const [navScrolled, setNavScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState({ type: null, path: pathname });
  const [loginOpen, setLoginOpen] = useState(false);
  const [lang, setLang] = useState('EN');
  const dropdownRef = useRef(null);
  const becomeDropdownRef = useRef(null);
  const langDropdownRef = useRef(null);
  const closeTimerRef = useRef(null);
  const becomeCloseTimerRef = useRef(null);

  const servicesOpen = openMenu.type === 'services' && openMenu.path === pathname;
  const becomeOpen = openMenu.type === 'join' && openMenu.path === pathname;
  const langOpen = openMenu.type === 'lang' && openMenu.path === pathname;
  const mobileOpen = openMenu.type === 'mobile' && openMenu.path === pathname;

  const setLangOpen = (val) =>
    setOpenMenu((prev) => {
      const next = typeof val === 'function' ? val(prev.type === 'lang' && prev.path === pathname) : val;
      return { type: next ? 'lang' : null, path: pathname };
    });

  const setServicesOpen = (val) =>
    setOpenMenu((prev) => {
      const next = typeof val === 'function' ? val(prev.type === 'services' && prev.path === pathname) : val;
      return { type: next ? 'services' : null, path: pathname };
    });
  const setBecomeOpen = (val) =>
    setOpenMenu((prev) => {
      const next = typeof val === 'function' ? val(prev.type === 'join' && prev.path === pathname) : val;
      return { type: next ? 'join' : null, path: pathname };
    });
  const setMobileOpen = (val) =>
    setOpenMenu((prev) => {
      const next = typeof val === 'function' ? val(prev.type === 'mobile' && prev.path === pathname) : val;
      return { type: next ? 'mobile' : null, path: pathname };
    });

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const onHash = () => {
      if (window.location.hash === '#login-modal') setLoginOpen(true);
    };
    const hashTimer = setTimeout(onHash, 0);
    window.addEventListener('hashchange', onHash);

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setLoginOpen(false);
        setOpenMenu({ type: null, path: '' });
      }
    };
    window.addEventListener('keydown', onKey);

    const onDocClick = (e) => {
      const outsideServices = !dropdownRef.current || !dropdownRef.current.contains(e.target);
      const outsideJoin = !becomeDropdownRef.current || !becomeDropdownRef.current.contains(e.target);
      const outsideLang = !langDropdownRef.current || !langDropdownRef.current.contains(e.target);
      if (outsideServices && outsideJoin && outsideLang) {
        setOpenMenu((prev) =>
          prev.type === 'services' || prev.type === 'join' || prev.type === 'lang'
            ? { type: null, path: '' }
            : prev
        );
      }
    };
    document.addEventListener('mousedown', onDocClick);

    return () => {
      clearTimeout(hashTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onDocClick);
    };
  }, []);

  const openLogin = () => {
    setMobileOpen(false);
    setLoginOpen(true);
    try {
      window.history.replaceState(null, '', '#login-modal');
    } catch (_) {}
  };

  const closeLogin = () => {
    setLoginOpen(false);
    if (window.location.hash === '#login-modal') {
      try {
        window.history.replaceState(null, '', pathname);
      } catch (_) {}
    }
  };

  const isServiceActive = pathname?.startsWith('/services');
  const isJoinActive = pathname?.startsWith('/join-us') || ['/apply', '/become-a-host', '/become-a-school', '/become-an-agency'].includes(pathname);

  const handleServicesEnter = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setBecomeOpen(false);
    setServicesOpen(true);
  };

  const handleServicesLeave = () => {
    closeTimerRef.current = setTimeout(() => setServicesOpen(false), 140);
  };

  const handleBecomeEnter = () => {
    if (becomeCloseTimerRef.current) clearTimeout(becomeCloseTimerRef.current);
    setServicesOpen(false);
    setBecomeOpen(true);
  };

  const handleBecomeLeave = () => {
    becomeCloseTimerRef.current = setTimeout(() => setBecomeOpen(false), 140);
  };

  const navRootCfg = config?.navbar || {};
  const navCfg = navScrolled ? (navRootCfg.scrolled || {}) : navRootCfg;
  const navHasCustomBg = Boolean(navCfg.enabled);
  const navIsLightText = Boolean(navCfg.enabled && navCfg.textTheme === 'light');
  const navStyle = buildNavbarSurfaceStyle(navCfg);

  return (
    <div className="ts-root">
      <a href="#main-content" className="ts-skip-link">
        Skip to main content
      </a>
      <header
        className={`ts-nav ${navScrolled ? 'is-scrolled' : ''} ${mobileOpen ? 'is-menu-open' : ''} ${navHasCustomBg ? 'has-lottie-bg' : ''} ${navIsLightText ? 'is-lottie-light' : ''}`}
        style={navStyle}
      >
        {navCfg.enabled && navCfg.lottieUrl && (
          <LottieBackground
            key={`${navScrolled ? 'scrolled' : 'top'}-${navCfg.lottieUrl}`}
            src={navCfg.lottieUrl}
            opacity={navCfg.opacity}
            speed={navCfg.speed}
            blendMode={navCfg.blendMode}
            className="ts-nav-lottie-bg"
          />
        )}
        <div className="ts-nav-inner">
          <Link href="/" className="ts-nav-brand" aria-label="iHomestay Canada Home">
            <BrandLogo variant={navIsLightText ? 'white' : 'color'} className="ts-nav-logo-img" />
          </Link>

          <nav className="ts-nav-links" aria-label="Main navigation">
            <div
              className={`ts-dropdown ${servicesOpen ? 'is-open' : ''}`}
              ref={dropdownRef}
              onMouseEnter={handleServicesEnter}
              onMouseLeave={handleServicesLeave}
            >
              <button
                type="button"
                className={`ts-nav-trigger ${isServiceActive ? 'is-active' : ''}`}
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                onClick={() => setServicesOpen((v) => !v)}
              >
                <span className="ts-nav-item-ico" aria-hidden="true">
                  <Icon name="home" size={16} />
                </span>
                <span>Services</span>
                <svg
                  className="ts-caret-svg"
                  width="11"
                  height="11"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2.5 4.5L6 8L9.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="square"
                  />
                </svg>
              </button>

              <div className="ts-dropdown-panel ts-dropdown-panel-services" role="menu">
                <div className="ts-dropdown-list ts-dropdown-list-services">
                  {SERVICES_NAV.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={svc.href}
                      className={`ts-dropdown-item ts-join-item ${pathname === svc.href ? 'is-current' : ''}`}
                      role="menuitem"
                    >
                      <span className={`ts-join-ico ${svc.tone}`}>
                        <Icon name={svc.icon} size={20} />
                      </span>
                      <div>
                        <strong>{svc.label}</strong>
                        <span>{svc.desc}</span>
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="ts-dropdown-foot">
                  <span>2026–2027 CAD Rates</span>
                  <Link href="/services/homestay#rates">View Rate Card →</Link>
                </div>
              </div>
            </div>

            <div
              className={`ts-dropdown ${becomeOpen ? 'is-open' : ''}`}
              ref={becomeDropdownRef}
              onMouseEnter={handleBecomeEnter}
              onMouseLeave={handleBecomeLeave}
            >
              <button
                type="button"
                className={`ts-nav-trigger ${isJoinActive ? 'is-active' : ''}`}
                aria-expanded={becomeOpen}
                aria-haspopup="menu"
                onClick={() => setBecomeOpen((v) => !v)}
              >
                <span className="ts-nav-item-ico" aria-hidden="true">
                  <Icon name="users" size={16} />
                </span>
                <span>Join Us</span>
                <svg
                  className="ts-caret-svg"
                  width="11"
                  height="11"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2.5 4.5L6 8L9.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="square"
                  />
                </svg>
              </button>

              <div className="ts-dropdown-panel ts-dropdown-panel-compact" role="menu">
                <div className="ts-dropdown-list ts-dropdown-list-join">
                  {JOIN_US_NAV.map((item) => (
                    <Link
                      key={item.key}
                      href={item.href}
                      className={`ts-dropdown-item ts-join-item ${pathname === item.href ? 'is-current' : ''}`}
                      role="menuitem"
                    >
                      <span className={`ts-join-ico ${item.tone}`}>
                        <Icon name={item.icon} size={20} />
                      </span>
                      <div>
                        <strong>{item.label}</strong>
                        <span>{item.desc}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/experiences"
              className={pathname === '/experiences' ? 'is-active' : ''}
            >
              <span className="ts-nav-item-ico" aria-hidden="true">
                <Icon name="sparkles" size={16} />
              </span>
              <span>Experiences</span>
            </Link>
            <Link
              href="/about"
              className={pathname === '/about' ? 'is-active' : ''}
            >
              <span className="ts-nav-item-ico" aria-hidden="true">
                <Icon name="heart" size={16} />
              </span>
              <span>About</span>
            </Link>
          </nav>

          <div className="ts-nav-right">
            <div className={`ts-lang-wrap ${langOpen ? 'is-open' : ''}`} ref={langDropdownRef}>
              <button
                type="button"
                className="ts-nav-lang-btn"
                aria-label="Select language"
                aria-expanded={langOpen}
                aria-haspopup="menu"
                onClick={() => setLangOpen((v) => !v)}
              >
                <span className="ts-lang-globe" aria-hidden="true">
                  <Icon name="globe" size={15} />
                </span>
                <span className="ts-lang-code">{lang}</span>
                <svg className="ts-lang-caret" width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {langOpen && (
                <div className="ts-lang-menu" role="menu" aria-label="Language options">
                  {LANG_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      role="menuitemradio"
                      aria-checked={lang === opt.code}
                      className={`ts-lang-option ${lang === opt.code ? 'is-selected' : ''}`}
                      onClick={() => {
                        setLang(opt.code);
                        setLangOpen(false);
                      }}
                    >
                      <span className="ts-lang-opt-code">{opt.code}</span>
                      <span className="ts-lang-opt-label">{opt.label}</span>
                      {lang === opt.code && <span className="ts-lang-opt-check" aria-hidden="true">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button type="button" className="ts-nav-login-btn" onClick={openLogin}>
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="8" cy="5.2" r="2.7" stroke="currentColor" strokeWidth="1.4" />
                <path
                  d="M2.8 13.6C3.5 11.1 5.5 9.8 8 9.8C10.5 9.8 12.5 11.1 13.2 13.6"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="square"
                />
              </svg>
              <span>Login</span>
            </button>
            <button
              type="button"
              className={`ts-mobile-toggle ${mobileOpen ? 'is-open' : ''}`}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="ts-mobile-drawer">
          <div className="ts-mobile-group-label">Services</div>
          <Link href="/services/homestay">
            <span className="ts-mobile-num tabular">01</span> Homestay
          </Link>
          <Link href="/services/co-living">
            <span className="ts-mobile-num tabular">02</span> Co-Living
          </Link>
          <Link href="/services/leasing-program">
            <span className="ts-mobile-num tabular">03</span> Leasing Program
          </Link>
          <Link href="/services/residence">
            <span className="ts-mobile-num tabular">04</span> Residence
          </Link>
          <Link href="/services/group-support">
            <span className="ts-mobile-num tabular">05</span> Group Support
          </Link>
          <Link href="/services/camps">
            <span className="ts-mobile-num tabular">06</span> Camps
          </Link>
          <Link href="/services/personalized">
            <span className="ts-mobile-num tabular">07</span> Personalized
          </Link>
          <div className="ts-mobile-divider" />
          <div className="ts-mobile-group-label">Join Us</div>
          <Link href="/join-us/student">
            <span className="ts-mobile-num tabular">01</span> As a Student
          </Link>
          <Link href="/join-us/host">
            <span className="ts-mobile-num tabular">02</span> As a Host
          </Link>
          <Link href="/join-us/agency">
            <span className="ts-mobile-num tabular">03</span> As an Agency
          </Link>
          <Link href="/join-us/school">
            <span className="ts-mobile-num tabular">04</span> As a School
          </Link>
          <div className="ts-mobile-divider" />
          <Link href="/experiences">Experiences</Link>
          <Link href="/about">About</Link>
          <div className="ts-mobile-actions">
            <Link href="/join-us/student" className="ts-roll-btn ts-roll-btn-dark">
              Student Register
            </Link>
            <Link href="/join-us/host" className="ts-mobile-login-btn">
              Join Us Provider
            </Link>
            <button type="button" className="ts-mobile-login-btn" onClick={openLogin}>
              Login to iHomeHub
            </button>
          </div>
          <div className="ts-mobile-foot">
            <div className="ts-mobile-langs" role="group" aria-label="Language">
              {['EN', 'ES', 'FR', 'PT'].map((code) => (
                <button
                  key={code}
                  type="button"
                  className={lang === code ? 'is-active' : ''}
                  onClick={() => setLang(code)}
                >
                  {code}
                </button>
              ))}
            </div>
            <div className="ts-mobile-contact-row">
              <a href={SITE_CONTACT.phoneHref}>{SITE_CONTACT.phone}</a>
              <span>·</span>
              <a href={`mailto:${SITE_CONTACT.email}`}>{SITE_CONTACT.email}</a>
            </div>
          </div>
        </div>
      )}

      <main id="main-content" tabIndex={-1}>{children}</main>

      {/* Creative-Agency Editorial White Footer */}
      <footer className="ts-footer">
        <div className="ts-footer-wrap">
          <div className="ts-footer-editorial-grid">
            <div>
              <Link href="/" className="ts-footer-brand" aria-label="iHomestay Canada Home">
                <BrandLogo className="ts-footer-logo-img" />
              </Link>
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
                <li><Link href="/services/homestay">Homestay</Link></li>
                <li><Link href="/services/co-living">Co-Living</Link></li>
                <li><Link href="/services/leasing-program">Leasing Program</Link></li>
                <li><Link href="/services/residence">Residence</Link></li>
                <li><Link href="/services/group-support">Group Support</Link></li>
                <li><Link href="/services/camps">Camps</Link></li>
                <li><Link href="/services/personalized">Personalized</Link></li>
              </ul>
            </div>

            <div>
              <h5>Company</h5>
              <ul>
                <li><Link href="/about">About</Link></li>
                <li><Link href="/join-us/school">Join as a School</Link></li>
                <li><Link href="/join-us/agency">Join as an Agency</Link></li>
                <li><Link href="/join-us/host">Join as a Host</Link></li>
                <li><Link href="/contact">Contact</Link></li>
                <li><Link href="/legal">Privacy &amp; Legal</Link></li>
                <li>
                  <button type="button" onClick={openLogin} className="ts-footer-link-btn">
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

      {/* Official Security Login Modal (#login-modal) */}
      {loginOpen && (
        <div
          id="login-modal"
          className="ts-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="login-modal-title"
          onClick={(e) => e.target === e.currentTarget && closeLogin()}
        >
          <div className="ts-modal-panel">
            <button
              type="button"
              className="ts-modal-close"
              onClick={closeLogin}
              aria-label="Close login modal"
            >
              ×
            </button>
            <div className="ts-kicker" style={{ marginBottom: 10 }}>
              Official Portal · {SITE_CONTACT.hubLabel}
            </div>
            <h2 id="login-modal-title" className="ts-modal-title">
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
              <RollLink label="Continue to sign in" href={SITE_CONTACT.hubUrl} dark external />
              <Link href="/join-us/student" className="ts-slider-cta" onClick={closeLogin}>
                New student? Apply here →
              </Link>
            </div>
          </div>
        </div>
      )}
      <ConfigurablePopup />
    </div>
  );
}
