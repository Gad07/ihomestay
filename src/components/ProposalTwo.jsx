'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BLOG_POSTS } from '@/data/content';
import {
  ADDITIONAL_SERVICES,
  DESTINATIONS_DATA,
  PARTNER_LOGOS,
  SITE_CONTACT,
} from '@/data/ihomestayData';
import { Icon } from './Icons';
import SiteShell, { RollLink } from './SiteShell';

const REAL_WEEKLY_RATES = {
  low: {
    private: { '0': 315, '2': 360, '3': 380 },
    shared: { '0': 295, '2': 320, '3': 345 },
  },
  high: {
    private: { '0': 345, '2': 390, '3': 410 },
    shared: { '0': 325, '2': 350, '3': 375 },
  },
};

const CORE_SERVICES = [
  {
    name: 'Homestay',
    sub: 'Welcoming, vetted Canadian host families with private study rooms, meal plans, and 24/7 support.',
    href: '/services/homestay',
    cta: 'Explore Homestay',
  },
  {
    name: 'Co-Living',
    sub: 'Furnished & comfortable shared residences in prime locations with all-inclusive utilities and laundry.',
    href: '/services/co-living',
    cta: 'Explore Co-Living',
  },
  {
    name: 'Leasing Program',
    sub: 'High-quality housing for executives, new residents, and students with transparent contracts.',
    href: '/services/leasing-program',
    cta: 'Explore Leasing',
  },
  {
    name: 'Agencies & Schools',
    sub: 'Strategic partnerships for educational agencies, language schools, and groups of 10 to 500+ students.',
    href: '/agencies-schools',
    cta: 'Strategic Partner',
  },
  {
    name: 'Become a Host',
    sub: 'Open your home to an international student — earn monthly CAD income and share Canadian culture.',
    href: '/become-a-host',
    cta: 'Register as a Host',
  },
  {
    name: 'Make a Payment',
    sub: 'Secure online accommodation fee settlement in CAD synced with our Toronto operations team.',
    href: '/payment',
    cta: 'Go to Payment',
  },
];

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
  const [activeCityIdx, setActiveCityIdx] = useState(0);
  const [activeTesti, setActiveTesti] = useState(0);
  const [activeLogi, setActiveLogi] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [cursorView, setCursorView] = useState(false);

  // Real 2026-2027 CAD estimator state
  const [season, setSeason] = useState('low');
  const [roomType, setRoomType] = useState('private');
  const [meals, setMeals] = useState('2');
  const [weeks, setWeeks] = useState(4);

  const rootRef = useRef(null);
  const bgRef = useRef(null);
  const cursorRef = useRef(null);

  const weeklyRate = REAL_WEEKLY_RATES[season]?.[roomType]?.[meals] || 360;
  const total = useMemo(() => {
    const safeWeeks = Math.max(1, Math.min(52, Number(weeks) || 1));
    return weeklyRate * safeWeeks;
  }, [weeklyRate, weeks]);

  useEffect(() => {
    const t1 = setTimeout(() => setHeroIn(true), 80);
    const t2 = setTimeout(() => setPhotoIn(true), 760);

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

    const onScroll = () => {
      const y = window.scrollY;
      if (bgRef.current && y < 900) {
        bgRef.current.style.transform = `translate3d(0, ${y * 0.18}px, 0)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    let cx = -100;
    let cy = -100;
    let tx = -100;
    let ty = -100;
    let raf;
    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const tick = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <SiteShell>
      <div ref={rootRef}>
        {/* Full-bleed Architectural Hero — 2-beat reveal */}
        <section className={`ts-hero ${photoIn ? 'photo-revealed' : ''}`}>
          <img
            ref={bgRef}
            className="ts-hero-bg"
            src="/images/ihomestay/hero-home.webp"
            alt="iHomestay Canada — Authentic Homestay Experience"
          />
          <div className="ts-hero-scrim" />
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
                <RollLink label="Register as a Student" href="/apply" />
                <Link href="/agencies-schools" className="ts-link-light">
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
              { num: '01', role: 'Student', sub: 'Book a vetted Canadian home', href: '/apply' },
              { num: '02', role: 'Agency', sub: 'Net CAD rates & iHomeHub', href: '/agencies-schools' },
              { num: '03', role: 'School', sub: 'Groups of 10–500+ students', href: '/agencies-schools#partner-form' },
              { num: '04', role: 'Host Family', sub: 'Host & earn monthly in CAD', href: '/become-a-host' },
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

        {/* Iconic Dotted Canada Map + 6 Circular Student Photos + +2,700 Showcase */}
        <section id="about-intro" className="ts-map-section ts-reveal">
          <div className="ts-map-inner">
            <div className="ts-map-visual">
              <img
                src="/images/ihomestay/map/canada-dots.png"
                alt=""
                aria-hidden="true"
                className="ts-map-dots"
              />
              <span className="ts-map-dot ts-map-dot-blue-l" aria-hidden="true" />
              <span className="ts-map-dot ts-map-dot-purple" aria-hidden="true" />
              <span className="ts-map-dot ts-map-dot-blue-r" aria-hidden="true" />
              <span className="ts-map-orb-white ts-map-orb-white-1" aria-hidden="true" />
              <span className="ts-map-orb-white ts-map-orb-white-2" aria-hidden="true" />

              <div className="ts-map-circle ts-mc-1">
                <img src="/images/ihomestay/brand/brand-firepit.jpg" alt="Host family and students around a Canadian firepit" loading="lazy" />
              </div>
              <div className="ts-map-circle ts-mc-2">
                <img src="/images/ihomestay/brand/brand-porch-family.jpg" alt="Host mom welcoming international students" loading="lazy" />
              </div>
              <div className="ts-map-circle ts-mc-3">
                <img src="/images/ihomestay/brand/brand-toronto-sign.jpg" alt="iHomestay students at the Toronto sign" loading="lazy" />
              </div>
              <div className="ts-map-circle ts-mc-4">
                <img src="/images/ihomestay/brand/brand-welcome-group.jpg" alt="International students holding iHomestay welcome sign" loading="lazy" />
              </div>
              <div className="ts-map-circle ts-mc-5">
                <img src="/images/ihomestay/brand/brand-living-room.jpg" alt="Warm Canadian host family living room" loading="lazy" />
              </div>
              <div className="ts-map-circle ts-mc-6">
                <img src="/images/ihomestay/brand/brand-niagara-wheel.jpg" alt="International students exploring Canada" loading="lazy" />
              </div>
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
                <RollLink label="Request Information" href="/apply" dark />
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

        {/* Flagship Visual Services Showcase + 3 Quick Portal Strips */}
        <section id="services" className="ts-section ts-svc-section ts-bg-white">
          <div className="ts-head-center ts-reveal">
            <h2 className="ts-dest-heading">
              Enjoy the ideal accommodation for you
            </h2>
            <p className="ts-dest-sub-clean">
              Homestay, Co-Living, and Leasing Program — plus dedicated portals for agencies, host families, and online CAD payments.
            </p>
          </div>

          {/* Top Row: 3 Clean Full-Bleed Photo Cards (Zero Floating Pills) */}
          <div className="ts-svc-visual-grid ts-reveal ts-d1">
            {[
              {
                title: 'Homestay',
                desc: 'Vetted Canadian host families, private study rooms & home-cooked meal plans.',
                href: '/services/homestay',
                img: '/images/ihomestay/brand/brand-host-family.jpg',
              },
              {
                title: 'Co-Living',
                desc: 'Furnished modern residences near transit with high-speed Wi-Fi & laundry.',
                href: '/services/co-living',
                img: '/images/ihomestay/brand/brand-coliving-students.jpg',
              },
              {
                title: 'Leasing Program',
                desc: 'Hassle-free housing for executives, new residents, students & landlords.',
                href: '/services/leasing-program',
                img: '/images/ihomestay/brand/brand-checkin-door.jpg',
              },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="ts-svc-photo-card"
              >
                <img src={item.img} alt={item.title} loading="lazy" />
                <div className="ts-svc-photo-scrim" aria-hidden="true" />
                <div className="ts-svc-photo-body">
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                  <span className="ts-svc-photo-arrow" aria-hidden="true">→</span>
                </div>
              </Link>
            ))}
          </div>

          {/* Bottom Row: 3 Refined Portal Dock Tiles */}
          <div className="ts-svc-portals ts-reveal ts-d2">
            <Link href="/agencies-schools" className="ts-svc-portal-strip">
              <span className="ts-svc-portal-icon">
                <Icon name="users" size={17} />
              </span>
              <div>
                <strong>Agencies &amp; Schools</strong>
                <span>Groups of 10–500+ &amp; iHomeHub</span>
              </div>
              <span className="ts-svc-portal-arrow">→</span>
            </Link>

            <Link href="/become-a-host" className="ts-svc-portal-strip">
              <span className="ts-svc-portal-icon ts-svc-portal-icon-pink">
                <Icon name="heart" size={17} />
              </span>
              <div>
                <strong>Become a Host</strong>
                <span>Host international students &amp; earn CAD</span>
              </div>
              <span className="ts-svc-portal-arrow">→</span>
            </Link>

            <Link href="/payment" className="ts-svc-portal-strip">
              <span className="ts-svc-portal-icon">
                <Icon name="shield" size={17} />
              </span>
              <div>
                <strong>Make a Payment</strong>
                <span>Secure online CAD settlement</span>
              </div>
              <span className="ts-svc-portal-arrow">→</span>
            </Link>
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
                href={`/apply?city=${d.id}`}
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

        {/* Additional Services — Interactive Asymmetric Logistics Showcase */}
        <section className="ts-section ts-bg-white ts-logi-section">
          <div className="ts-logi-grid ts-reveal">
            <div className="ts-logi-left">
              <h2 className="ts-logi-heading">
                End-to-end logistics for individuals &amp; large groups
              </h2>
              <p className="ts-logi-lead">
                From punctual airport pickups to curated cultural excursions and full group coordination from 10 to 500 people.
              </p>

              <div className="ts-logi-tabs" role="tablist" aria-label="Additional services">
                {[
                  {
                    ...ADDITIONAL_SERVICES[0],
                    icon: 'plane',
                    img: ADDITIONAL_SERVICES[0].img,
                    meta: 'YYZ · YUL · YVR · Door-to-door',
                  },
                  {
                    ...ADDITIONAL_SERVICES[1],
                    icon: 'globe',
                    img: ADDITIONAL_SERVICES[1].img,
                    meta: 'Guided tours & cultural immersions',
                  },
                  {
                    ...ADDITIONAL_SERVICES[2],
                    icon: 'users',
                    img: ADDITIONAL_SERVICES[2].img,
                    meta: 'Groups from 10 to 500 people',
                  },
                ].map((item, idx) => {
                  const isActive = activeLogi === idx;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`ts-logi-tab ${isActive ? 'is-active' : ''}`}
                      onMouseEnter={() => setActiveLogi(idx)}
                      onClick={() => setActiveLogi(idx)}
                    >
                      <span className="ts-logi-tab-icon">
                        <Icon name={item.icon} size={17} />
                      </span>
                      <div className="ts-logi-tab-text">
                        <strong>{item.title}</strong>
                        <span>{item.meta}</span>
                      </div>
                      <span className="ts-logi-tab-num tabular">{item.num}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="ts-logi-right">
              <div className="ts-logi-frame">
                {[
                  ADDITIONAL_SERVICES[0].img,
                  ADDITIONAL_SERVICES[1].img,
                  ADDITIONAL_SERVICES[2].img,
                ].map((src, idx) => (
                  <img
                    key={src}
                    src={src}
                    alt={ADDITIONAL_SERVICES[idx]?.title}
                    className={activeLogi === idx ? 'active' : ''}
                    loading="lazy"
                  />
                ))}
              </div>
              <div className="ts-logi-caption">
                <p>{ADDITIONAL_SERVICES[activeLogi]?.desc}</p>
                <Link href="/apply" className="ts-logi-cta">
                  Request service →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Editorial Testimonials Showcase — Flipped: Visual Diptych Left, Quote Right */}
        <section
          id="testimonials"
          className="ts-section ts-testi-section ts-bg-stone"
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

        {/* Our Blog — "Connect, learn and live" */}
        <section id="blog" className="ts-section ts-bg-white">
          <div className="ts-carousel-head ts-reveal" style={{ marginBottom: 24 }}>
            <div>
              <div className="ts-kicker" style={{ marginBottom: 8 }}>Our Blog</div>
              <h2
                style={{
                  fontFamily: 'var(--f-sans)',
                  fontSize: 'clamp(1.85rem, 2.8vw, 2.5rem)',
                  fontWeight: 500,
                  letterSpacing: '-0.03em',
                }}
              >
                Connect, learn and live
              </h2>
            </div>
            <a
              href="https://ihomestay.ca/blog/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: 13, fontWeight: 600, borderBottom: '1px solid #1A1917', paddingBottom: 2 }}
            >
              View all articles →
            </a>
          </div>

          <div className="ts-reveal ts-d1">
            {BLOG_POSTS.map((post) => (
              <a
                key={post.href}
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="ts-blog-row"
              >
                <span className="tabular" style={{ fontSize: 12.5, color: '#7C7469' }}>
                  {post.date}
                </span>
                <span
                  className="ts-blog-cat"
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#7C7469',
                  }}
                >
                  {post.category}
                </span>
                <strong style={{ fontSize: 16.5, fontWeight: 500 }}>{post.title}</strong>
                <span style={{ fontSize: 13, fontWeight: 600 }}>Read →</span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
