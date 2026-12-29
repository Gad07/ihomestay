'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import {
  DESTINATIONS_DATA,
  PARTNER_LOGOS,
  SITE_CONTACT,
} from '@/data/ihomestayData';
import { JOIN_US_NAV, SERVICES_NAV } from '@/data/navigationData';
import { Icon } from './Icons';
import SiteShell, { RollLink } from './SiteShell';

const HERO_HEX_PHOTOS = [
  { src: '/images/ihomestay/brand/brand-host-family.jpg', alt: 'Canadian host family welcoming an international student' },
  { src: '/images/ihomestay/brand/brand-toronto-sign.jpg', alt: 'International students exploring Toronto' },
  { src: '/images/ihomestay/brand/brand-coliving-students.jpg', alt: 'Students sharing modern co-living accommodation' },
  { src: '/images/ihomestay/brand/brand-campus-group.jpg', alt: 'Student groups and school cohorts across Canada' },
  { src: '/images/ihomestay/brand/brand-airport-wave.jpg', alt: 'Warm arrival pickup in Canada' },
  { src: '/images/ihomestay/brand/brand-firepit.jpg', alt: 'Evening gathering with Canadian host family' },
  { src: '/images/ihomestay/brand/brand-niagara-wheel.jpg', alt: 'Cultural excursions and weekend trips in Canada' },
  { src: '/images/ihomestay/brand/brand-porch-family.jpg', alt: 'Canadian host family welcoming students on the porch' },
  { src: '/images/ihomestay/brand/brand-arrival-living.jpg', alt: 'Students settling into their Canadian homestay living room' },
  { src: '/images/ihomestay/brand/brand-welcome-group.jpg', alt: 'International student welcome group in Canada' },
  { src: '/images/ihomestay/brand/brand-student-hoodie.jpg', alt: 'International student enjoying life in Canada' },
  { src: '/images/ihomestay/brand/brand-brick-home.jpg', alt: 'Verified Canadian homestay residence' },
  { src: '/images/ihomestay/brand/brand-checkin-door.jpg', alt: 'Student arriving at their Canadian home' },
  { src: '/images/ihomestay/brand/brand-living-room.jpg', alt: 'Comfortable family living space in Canada' },
];

const HERO_HEX_ROWS = Array.from({ length: 5 }, (_, rowIdx) =>
  Array.from({ length: 7 }, (_, colIdx) => ({
    key: `hex-${rowIdx}-${colIdx}`,
    photo: HERO_HEX_PHOTOS[(rowIdx * 5 + colIdx) % HERO_HEX_PHOTOS.length],
    delay: Number(((4 - rowIdx) * 1.15 + (6 - colIdx) * 0.65).toFixed(2)),
    eager: true,
  }))
);

const TESTIMONIALS = [
  {
    quote:
      '“At iHomestay Canada, we bridge the gap between students and welcoming host families, providing safe, affordable, and culturally enriching accommodations that feel like home.”',
    author: 'International Student Experience',
    role: 'Homestay · Toronto, ON',
    imgs: ['/images/ihomestay/brand/brand-student-hoodie.jpg', '/images/ihomestay/brand/brand-toronto-sign.jpg'],
  },
  {
    quote:
      '“From carefully selecting host families to managing logistics for groups of 10 to 500+ students, iHomestay delivers a seamless experience for schools and agencies.”',
    author: 'Strategic Partner Program',
    role: 'Agencies & Schools · iHomeHub',
    imgs: ['/images/ihomestay/brand/brand-campus-group.jpg', '/images/ihomestay/brand/brand-welcome-group.jpg'],
  },
  {
    quote:
      '“Hosting an international student is deeply rewarding — you help someone adjust to a new culture while building lifelong friendships right at home.”',
    author: 'Canadian Host Families',
    role: 'Toronto · Montreal · Vancouver',
    imgs: ['/images/ihomestay/brand/brand-firepit.jpg', '/images/ihomestay/brand/brand-porch-family.jpg'],
  },
];

function WordReveal({ text, inView }) {
  const words = text.split(' ');
  return (
    <span className={inView ? 'ts-inview' : ''}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="ts-word-mask">
          <span className="ts-word-inner" style={{ '--wi': i }}>
            {w}
          </span>
        </span>
      ))}
    </span>
  );
}

export default function ProposalTwo() {
  const [heroIn, setHeroIn] = useState(false);
  const [photoIn, setPhotoIn] = useState(false);
  const [activeHub, setActiveHub] = useState(null);
  const [activeTesti, setActiveTesti] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [season, setSeason] = useState('low');

  const rootRef = useRef(null);

  useEffect(() => {
    const t1 = setTimeout(() => setHeroIn(true), 80);
    const t2 = setTimeout(() => setPhotoIn(true), 380);

    const root = rootRef.current;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    root?.querySelectorAll('.ts-reveal').forEach((el) => io.observe(el));

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      io.disconnect();
    };
  }, []);

  return (
    <SiteShell>
      <div ref={rootRef}>
        {/* Full-bleed Interlocking Hexagonal Carpet Hero — Progressive Fill Reveal */}
        <section className={`ts-hero ts-hero-hex ${photoIn ? 'photo-revealed' : ''}`}>
          <div className="ts-hex-bg-stage" aria-hidden="true">
            <div className="ts-hex-carpet">
              {HERO_HEX_ROWS.map((row, rowIdx) => (
                <div
                  key={`hex-row-${rowIdx}`}
                  className={`ts-hex-row ${rowIdx % 2 === 1 ? 'is-offset' : ''}`}
                >
                  {row.map((cell) => (
                    <div
                      key={cell.key}
                      className="ts-hex-cell"
                      style={{ '--hi': cell.delay }}
                    >
                      <div className="ts-hex-frame">
                        <img
                          src={cell.photo.src}
                          alt={cell.photo.alt}
                          className="ts-hex-img"
                          loading={cell.eager ? 'eager' : 'lazy'}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="ts-hero-hex-scrim" aria-hidden="true" />
          <div className="ts-watermark" aria-hidden="true">iHOMESTAY</div>

          <div className="ts-hero-inner" style={{ zIndex: 4 }}>
            <h1>
              <WordReveal text="A life-changing experience" inView={heroIn} />
              <br />
              <WordReveal text="beyond accommodation." inView={heroIn} />
            </h1>
            <div className="ts-hero-meta">
              <p>
                Authentic and cultural experiences for international students. Over{' '}
                <strong>{SITE_CONTACT.studentsServed}</strong> students served across Toronto, Montreal, and Vancouver.
              </p>
              <div className="ts-hero-actions">
                <RollLink label="Register as a Student" href="/join-us/student" />
                <Link href="/join-us/agency" className="ts-link-light">
                  Agencies &amp; Schools →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Brief Audience Selector Bar — Styled in Proposal 2 Hairline Architecture */}
        <section className="ts-audience-band" aria-label="Choose your path">
          <div className="ts-audience-grid">
            {[
              { num: '01', role: 'Student', sub: 'Book a vetted Canadian home', href: '/join-us/student' },
              { num: '02', role: 'Agency', sub: 'Net CAD rates & iHomeHub', href: '/join-us/agency' },
              { num: '03', role: 'School', sub: 'Groups of 10–500+ students', href: '/join-us/school' },
              { num: '04', role: 'Host Family', sub: 'Host & earn monthly in CAD', href: '/join-us/host' },
            ].map((item) => (
              <Link key={item.role} href={item.href} className="ts-audience-cell">
                <span className="ts-audience-num tabular">{item.num}</span>
                <div>
                  <span className="ts-audience-kicker">I’m a…</span>
                  <strong>{item.role}</strong>
                  <small>{item.sub}</small>
                </div>
                <span className="ts-audience-arrow">→</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Solid Editorial Photograph + +2,700 & 25+ Showcase */}
        <section id="about-intro" className="ts-map-section ts-reveal">
          <div className="ts-map-inner">
            <div className="ts-solid-photo-frame">
              <img
                src="/images/ihomestay/brand/brand-firepit.jpg"
                alt="Canadian host family and international students sharing an evening together"
                loading="lazy"
              />
            </div>

            <div className="ts-map-copy">
              <h2>Authentic and cultural experiences for international students</h2>
              <p className="ts-map-lead">
                Your journey starts here. At iHomestay Canada, we bridge the gap between international students and welcoming host families,{' '}
                <span className="ts-map-highlight">providing safe, affordable, and culturally enriching</span>{' '}
                accommodations that feel like home.
              </p>

              <div className="ts-map-stat-bar">
                <div className="ts-map-stat">
                  <strong className="tabular">+2,700</strong>
                  <span>Students served</span>
                </div>
                <div className="ts-map-stat">
                  <strong className="tabular">25+</strong>
                  <span>Years in Canada</span>
                </div>
              </div>

              <div className="ts-map-actions">
                <RollLink label="Request Information" href="/join-us/student" dark />
                <Link href="/about" className="ts-map-secondary">
                  Know more about us →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Real Trusted Partners Infinite Carousel */}
        <section className="ts-partners-band" aria-label="Trusted Partners">
          <div className="ts-partners-inner">
            <span className="ts-kicker">Trusted Partners</span>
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

        {/* Interactive Dual Pillar Cards — Services & Join Us (Image + Text -> Click to Expand List) */}
        <section id="services" className="ts-dual-hub-band" aria-label="Services and Join Us">
          <div className={`ts-dual-hub-wrap ${activeHub ? 'is-expanded' : ''}`}>
            {/* Card 1: Services */}
            {(!activeHub || activeHub === 'services') && (
              <div
                role={activeHub ? undefined : 'button'}
                tabIndex={activeHub ? undefined : 0}
                className={`ts-dual-photo-card ${activeHub === 'services' ? 'is-active' : ''}`}
                onClick={() => !activeHub && setActiveHub('services')}
                onKeyDown={(e) => {
                  if (!activeHub && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    setActiveHub('services');
                  }
                }}
              >
                <img
                  src="/images/ihomestay/brand/brand-host-family.jpg"
                  alt="iHomestay Canada Services"
                  className="ts-dual-photo-bg"
                  loading="lazy"
                />
                <div className="ts-dual-photo-scrim" aria-hidden="true" />
                <div className="ts-dual-photo-content">
                  <div className="ts-dual-photo-top">
                    <span className="ts-join-ico ts-ico-purple">
                      <Icon name="host-home" size={22} />
                    </span>
                    {activeHub === 'services' && (
                      <button
                        type="button"
                        className="ts-dual-back-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveHub(null);
                        }}
                      >
                        ← Back
                      </button>
                    )}
                  </div>
                  <div className="ts-dual-photo-bottom">
                    <h2>Services</h2>
                    <p>
                      Homestay, Co-Living, Leasing, Residences, Group Support, Camps, and Personalized stays across Canada.
                    </p>
                    {!activeHub ? (
                      <span className="ts-dual-photo-cta">
                        View 7 Services <span>→</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        className="ts-dual-switch-btn"
                        onClick={() => setActiveHub('join')}
                      >
                        Switch to Join Us →
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Expanded Services List Panel */}
            {activeHub === 'services' && (
              <div className="ts-dual-list-panel is-from-right" key="panel-services">
                <div className="ts-dual-list-head">
                  <div>
                    <h3>Our 7 Services</h3>
                    <p>Select any program to view inclusions, rates, and payment options.</p>
                  </div>
                  <Link href="/services/homestay#rates" className="ts-dual-rates-link">
                    2026–2027 Rates →
                  </Link>
                </div>
                <div className="ts-dual-list-grid">
                  {SERVICES_NAV.map((item, idx) => (
                    <Link
                      key={item.slug}
                      href={item.href}
                      className="ts-dual-list-item"
                      style={{ '--li': idx }}
                    >
                      <span className={`ts-join-ico ${item.tone}`}>
                        <Icon name={item.icon} size={18} />
                      </span>
                      <div>
                        <strong>{item.label}</strong>
                        <span>{item.desc}</span>
                      </div>
                      <span className="ts-dual-list-arrow">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Expanded Join Us List Panel (replaces left slot so Join Us card stays in place) */}
            {activeHub === 'join' && (
              <div className="ts-dual-list-panel is-from-left" key="panel-join">
                <div className="ts-dual-list-head">
                  <div>
                    <h3>Join iHomestay Canada</h3>
                    <p>Choose your profile to view steps, CAD details, and registration.</p>
                  </div>
                </div>
                <div className="ts-dual-list-grid">
                  {JOIN_US_NAV.map((item, idx) => (
                    <Link
                      key={item.key}
                      href={item.href}
                      className="ts-dual-list-item"
                      style={{ '--li': idx }}
                    >
                      <span className={`ts-join-ico ${item.tone}`}>
                        <Icon name={item.icon} size={18} />
                      </span>
                      <div>
                        <strong>{item.label}</strong>
                        <span>{item.desc}</span>
                      </div>
                      <span className="ts-dual-list-arrow">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Card 2: Join Us */}
            {(!activeHub || activeHub === 'join') && (
              <div
                role={activeHub ? undefined : 'button'}
                tabIndex={activeHub ? undefined : 0}
                className={`ts-dual-photo-card ${activeHub === 'join' ? 'is-active' : ''}`}
                onClick={() => !activeHub && setActiveHub('join')}
                onKeyDown={(e) => {
                  if (!activeHub && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    setActiveHub('join');
                  }
                }}
              >
                <img
                  src="/images/ihomestay/brand/brand-welcome-group.jpg"
                  alt="Join iHomestay Canada"
                  className="ts-dual-photo-bg"
                  loading="lazy"
                />
                <div className="ts-dual-photo-scrim ts-dual-photo-scrim-purple" aria-hidden="true" />
                <div className="ts-dual-photo-content">
                  <div className="ts-dual-photo-top">
                    <span className="ts-join-ico ts-ico-pink">
                      <Icon name="graduation" size={22} />
                    </span>
                    {activeHub === 'join' && (
                      <button
                        type="button"
                        className="ts-dual-back-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveHub(null);
                        }}
                      >
                        ← Back
                      </button>
                    )}
                  </div>
                  <div className="ts-dual-photo-bottom">
                    <h2>Join Us</h2>
                    <p>
                      Register as an international student, Canadian host family, educational agency, or partner school.
                    </p>
                    {!activeHub ? (
                      <span className="ts-dual-photo-cta ts-dual-photo-cta-pink">
                        View 4 Options <span>→</span>
                      </span>
                    ) : (
                      <button
                        type="button"
                        className="ts-dual-switch-btn"
                        onClick={() => setActiveHub('services')}
                      >
                        Switch to Services →
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Destinations — Minimalist Architectural Editorial Grid */}
        <section id="destinations" className="ts-section ts-dest-section ts-bg-lilac">
          <div className="ts-dest-gallery-head ts-reveal">
            <div>
              <div className="ts-kicker" style={{ marginBottom: 8 }}>
                Destinations · Canada
              </div>
              <h2 className="ts-dest-heading">
                Where your Canadian homestay experience begins
              </h2>
            </div>
            <p className="ts-dest-sub-clean">
              Active host family networks, verified residences, and airport reception across Canada’s top student cities.
            </p>
          </div>

          <div className="ts-ed-cities ts-reveal ts-d1">
            {DESTINATIONS_DATA.map((d, idx) => (
              <Link
                key={d.id}
                href={`/destinations/${d.id}`}
                className="ts-ed-city"
                onMouseEnter={() => setCursorView(true)}
                onMouseLeave={() => setCursorView(false)}
              >
                <div className="ts-ed-city-media">
                  <img src={d.img} alt={`${d.name} — ${d.tagline}`} loading="lazy" />
                </div>
                <div className="ts-ed-city-meta">
                  <span className="ts-ed-city-num tabular">0{idx + 1}</span>
                  <span className="ts-ed-city-transit">{d.transit}</span>
                </div>
                <div className="ts-ed-city-row">
                  <h3>{d.name}</h3>
                  <span className="ts-ed-city-arrow">→</span>
                </div>
                <p className="ts-ed-city-sub">{d.tagline}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* How We Choose Host Families + Same-Day Safety-Net Guarantee (Brief 2027) */}
        <section id="safety-net" className="ts-section ts-bg-stone">
          <div className="ts-vet-wrap ts-reveal">
            <div className="ts-vet-head">
              <div>
                <h2 className="ts-logi-heading">How we choose &amp; inspect every host family</h2>
                <p className="ts-logi-lead" style={{ marginBottom: 0 }}>
                  Every home in our Canadian network passes a strict four-stage screening before welcoming a student.
                </p>
              </div>
              <Link href="/join-us/host" className="ts-logi-cta">
                Become a Host Family →
              </Link>
            </div>

            <div className="ts-vet-steps">
              {[
                { num: '01', title: 'In-Person Interview', desc: 'Personal interview with every household member to confirm warmth, communication, and cultural openness.' },
                { num: '02', title: 'Home & Room Inspection', desc: 'On-site visit verifying bedroom desk, natural light, cleanliness, transit time, and photographed standards.' },
                { num: '03', title: 'Police Background Check', desc: 'Mandatory criminal record verification for every adult living in the home prior to approval.' },
                { num: '04', title: 'Ongoing Re-Visits', desc: 'Regular quality check-ins and student feedback reviews throughout the academic year.' },
              ].map((step) => (
                <div key={step.num} className="ts-vet-step">
                  <span className="ts-ed-city-num tabular">{step.num}</span>
                  <strong>{step.title}</strong>
                  <p>{step.desc}</p>
                </div>
              ))}
            </div>

            <div className="ts-safetynet-box">
              <div className="ts-safetynet-icon" aria-hidden="true">
                <Icon name="shield" size={20} />
              </div>
              <div className="ts-safetynet-copy">
                <strong>24/7 Student Safety-Net Guarantee</strong>
                <p>
                  If a homestay placement ever feels uncomfortable or does not match agreed standards, our Toronto support team steps in immediately with priority mediation and same-day relocation to another vetted Canadian host family.
                </p>
              </div>
              <Link href="/contact" className="ts-safetynet-link">
                Speak with Support →
              </Link>
            </div>
          </div>
        </section>

        {/* Editorial Testimonials Showcase — Flipped: Visual Diptych Left, Quote Right */}
        <section
          id="testimonials"
          className="ts-section ts-testi-section ts-bg-white"
        >
          <div className="ts-testi-grid ts-testi-grid-flipped">
            <div className="ts-testi-diptych ts-reveal">
              <div className="ts-testi-frame ts-testi-frame-main">
                {TESTIMONIALS.map((t, idx) => (
                  <img
                    key={`${t.author}-a`}
                    src={t.imgs[0]}
                    alt={`${t.author} — photo 1`}
                    className={activeTesti === idx ? 'active' : ''}
                  />
                ))}
              </div>
              <div className="ts-testi-frame ts-testi-frame-sub">
                {TESTIMONIALS.map((t, idx) => (
                  <img
                    key={`${t.author}-b`}
                    src={t.imgs[1]}
                    alt={`${t.author} — photo 2`}
                    className={activeTesti === idx ? 'active' : ''}
                  />
                ))}
              </div>
            </div>

            <div className="ts-testi-left ts-reveal ts-d1">
              <div className="ts-testi-top">
                <span className="ts-testi-count tabular">
                  0{activeTesti + 1} / 0{TESTIMONIALS.length}
                </span>
              </div>

              <div className="ts-testi-body">
                <span className="ts-testi-mark" aria-hidden="true">“</span>
                <blockquote className="ts-testi-quote">
                  {TESTIMONIALS[activeTesti].quote.replace(/^[“"]|[”"]$/g, '')}
                </blockquote>
                <div className="ts-testi-author">
                  <strong>{TESTIMONIALS[activeTesti].author}</strong>
                  <span>{TESTIMONIALS[activeTesti].role}</span>
                </div>
              </div>

              <div className="ts-testi-controls">
                <div className="ts-testi-dots">
                  {TESTIMONIALS.map((t, idx) => (
                    <button
                      key={t.author}
                      type="button"
                      className={`ts-testi-dot ${activeTesti === idx ? 'active' : ''}`}
                      aria-label={`Story ${idx + 1}`}
                      onClick={() => setActiveTesti(idx)}
                    />
                  ))}
                </div>
                <div className="ts-testi-arrows">
                  <button
                    type="button"
                    aria-label="Previous story"
                    onClick={() =>
                      setActiveTesti((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                    }
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    aria-label="Next story"
                    onClick={() => setActiveTesti((i) => (i + 1) % TESTIMONIALS.length)}
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Clean 3-Card 2026–2027 Homestay Pricing Section — Centered Centerpiece */}
        <section id="estimator" className="ts-dark ts-pricing-band">
          <div className="ts-pricing-wrap">
            <div className="ts-pricing-head-center ts-reveal">
              <h2>Transparent Homestay Pricing</h2>
              <div className="ts-pricing-toggle" role="tablist" aria-label="Season">
                <button
                  type="button"
                  role="tab"
                  aria-selected={season === 'low'}
                  className={season === 'low' ? 'is-active' : ''}
                  onClick={() => setSeason('low')}
                >
                  Low Season · Sep – Apr
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={season === 'high'}
                  className={season === 'high' ? 'is-active' : ''}
                  onClick={() => setSeason('high')}
                >
                  High Season · May – Aug
                </button>
              </div>
            </div>

            <div className="ts-pricing-grid ts-reveal ts-d1">
              {[
                {
                  id: '0',
                  name: 'No Meals',
                  sub: 'Private Room · Room Only',
                  weekly: season === 'low' ? 315 : 345,
                  fourWeeks: season === 'low' ? 1260 : 1380,
                  extra: season === 'low' ? 53 : 58,
                  featured: false,
                  perks: [
                    'Furnished private bedroom with desk',
                    'High-speed Wi-Fi & laundry access',
                    'Verified Canadian host family',
                    '24/7 iHomestay student support',
                  ],
                },
                {
                  id: '2',
                  name: 'Half Board',
                  sub: 'Private Room · 2 Meals / Day',
                  weekly: season === 'low' ? 360 : 390,
                  fourWeeks: season === 'low' ? 1440 : 1560,
                  extra: season === 'low' ? 60 : 65,
                  featured: true,
                  perks: [
                    'Breakfast & home-cooked dinner daily',
                    'Furnished private bedroom with desk',
                    'High-speed Wi-Fi & laundry access',
                    'Verified host family + 24/7 support',
                  ],
                },
                {
                  id: '3',
                  name: 'Full Board',
                  sub: 'Private Room · 3 Meals / Day',
                  weekly: season === 'low' ? 380 : 410,
                  fourWeeks: season === 'low' ? 1520 : 1640,
                  extra: season === 'low' ? 63 : 68,
                  featured: false,
                  perks: [
                    'Breakfast, lunch & dinner every day',
                    'Furnished private bedroom with desk',
                    'High-speed Wi-Fi & laundry access',
                    'Verified host family + 24/7 support',
                  ],
                },
              ].map((plan) => (
                <article
                  key={plan.id}
                  className={`ts-plan-card ${plan.featured ? 'is-featured' : ''}`}
                >
                  <div className="ts-plan-top">
                    <div>
                      <h3>{plan.name}</h3>
                      <span className="ts-plan-sub">{plan.sub}</span>
                    </div>
                    {plan.featured && <span className="ts-plan-badge">Most Popular</span>}
                  </div>

                  <div className="ts-plan-price">
                    <strong className="tabular">${plan.weekly}</strong>
                    <span>CAD / week</span>
                  </div>
                  <div className="ts-plan-meta tabular">
                    <span>4 weeks: <strong>${plan.fourWeeks.toLocaleString('en-CA')} CAD</strong></span>
                    <span>Extra day: ${plan.extra}</span>
                  </div>

                  <ul className="ts-plan-perks">
                    {plan.perks.map((perk) => (
                      <li key={perk}>{perk}</li>
                    ))}
                  </ul>

                  <Link
                    href={`/apply?program=homestay&meals=${plan.id}`}
                    className={`ts-plan-btn ${plan.featured ? 'is-primary' : ''}`}
                  >
                    Apply for {plan.name} →
                  </Link>
                </article>
              ))}
            </div>

            <div className="ts-pricing-foot">
              <span>All rates in CAD · Shared rooms also available from $320/wk.</span>
              <div className="ts-pricing-foot-links">
                <Link href="/payment">Make a Payment →</Link>
                <Link href="/services/homestay#rates">View full rate card →</Link>
              </div>
            </div>
          </div>
        </section>

        {/* Brief FAQ Accordion — Questions we hear every week (Proposal 2 Editorial Style) */}
        <section id="faq" className="ts-section ts-bg-stone ts-faq-section">
          <div className="ts-faq-grid ts-reveal">
            <div className="ts-faq-left">
              <h2 className="ts-logi-heading">Questions we hear every week.</h2>
              <p className="ts-logi-lead">
                Everything students, parents, agencies, and host families ask before booking with iHomestay Canada.
              </p>
              <Link href="/contact" className="ts-logi-cta">
                Can’t find yours? Contact us →
              </Link>
            </div>

            <div className="ts-faq-list">
              {[
                {
                  q: 'What is included in a homestay?',
                  a: 'A furnished private room with a desk, agreed meal plan (2 or 3 home-cooked meals per day, or room only), high-speed Wi-Fi, laundry access, and 24/7 support from our Toronto team.',
                },
                {
                  q: 'How far in advance should I apply?',
                  a: 'We recommend applying at least 4 to 6 weeks before your arrival date so we can carefully match you with a vetted host family close to your school and send your full family profile 2 weeks before you fly.',
                },
                {
                  q: 'How are host families selected and verified?',
                  a: 'Every host family completes an application, in-person home inspection, interview, and background/security checks to guarantee a safe, warm, and welcoming environment.',
                },
                {
                  q: 'Do you work with educational agencies and schools?',
                  a: 'Yes. Through our Strategic Partner program and iHomeHub portal we provide net CAD rates, dedicated coordinators, and group logistics from 10 to 500+ students.',
                },
                {
                  q: 'What if I need support or want to change my family?',
                  a: 'Our bilingual team (EN / ES) is available 24/7 by phone and WhatsApp (+1 416-579-9541) to mediate any issue or arrange a smooth relocation if needed.',
                },
              ].map((item, idx) => {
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
                      <span className="ts-faq-icon" aria-hidden="true">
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

      </div>
    </SiteShell>
  );
}
