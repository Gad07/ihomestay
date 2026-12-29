'use client';

import Link from 'next/link';
import { useState } from 'react';
import { BLOG_POSTS } from '@/data/content';
import {
  ADDITIONAL_SERVICES,
  DESTINATIONS_DATA,
  PARTNER_LOGOS,
  SITE_CONTACT,
} from '@/data/ihomestayData';
import { Icon } from './Icons';
import OrbitalPageHero from './OrbitalPageHero';
import ProposalOneShell from './ProposalOneShell';

const BASE = '/propuesta-1';

const HOME_ORBS = [
  { src: '/images/ihomestay/brand/brand-firepit.jpg', alt: 'Host family and international students in Canada' },
  { src: '/images/ihomestay/real/vancouver-1.jpg', alt: 'Vancouver, British Columbia' },
  { src: '/images/ihomestay/real/montreal-1.jpg', alt: 'Montreal, Quebec' },
  { src: '/images/ihomestay/brand/brand-airport-wave.jpg', alt: 'Airport pickup and arrival reception' },
  { src: '/images/ihomestay/real/toronto-1.jpg', alt: 'Toronto, Ontario' },
  { src: '/images/ihomestay/brand/brand-coliving-students.jpg', alt: 'International student co-living in Canada' },
];

const HOME_SERVICES = [
  {
    title: 'Homestay',
    desc: 'Vetted Canadian host families, private study rooms, home-cooked meal plans, and 24/7 support.',
    href: `${BASE}/services/homestay`,
    img: '/images/ihomestay/brand/brand-host-family.jpg',
  },
  {
    title: 'Co-Living',
    desc: 'Furnished modern residences near transit with all-inclusive utilities, high-speed Wi-Fi & laundry.',
    href: `${BASE}/services/co-living`,
    img: '/images/ihomestay/brand/brand-coliving-students.jpg',
  },
  {
    title: 'Leasing Program',
    desc: 'Hassle-free housing for executives, new residents, international students, and property landlords.',
    href: `${BASE}/services/leasing-program`,
    img: '/images/ihomestay/brand/brand-checkin-door.jpg',
  },
];

const HOME_FAQS = [
  {
    q: 'How are iHomestay Canada host families selected and vetted?',
    a: 'Every host family completes an in-home inspection, personal interview, and background screening before welcoming an international student. We also provide 24/7 support throughout the stay.',
  },
  {
    q: 'What is included in the Homestay weekly CAD rate?',
    a: 'All Homestay plans include a furnished private bedroom with desk and chair, high-speed Wi-Fi, laundry access, utilities, and your selected meal plan (No Meals, Half Board 2 meals/day, or Full Board 3 meals/day).',
  },
  {
    q: 'Which Canadian cities does iHomestay operate in?',
    a: 'We have active host family networks, co-living residences, and airport pickup reception in Toronto, Montreal, and Vancouver — with Calgary and Ottawa expanding for 2027.',
  },
  {
    q: 'Can educational agencies and schools book groups of 10 to 500+ students?',
    a: 'Yes. Through our Strategic Partner Program and iHomeHub portal, agencies, language schools, and summer camps receive net CAD rates, group airport transfers, and curated excursions.',
  },
  {
    q: 'How do I make an online payment in CAD?',
    a: 'Payments are processed securely in Canadian Dollars (CAD) directly through our official online payment portal, with instant confirmation synced to our Toronto team.',
  },
];

export default function ProposalOne() {
  const [season, setSeason] = useState('low');
  const [activeLogi, setActiveLogi] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <ProposalOneShell>
      {/* Orbital 6-Photo Gallery Hero */}
      <OrbitalPageHero
        line1="Your Canadian home"
        line2="away from home."
        description="Safe, welcoming Canadian host families, co-living residences, and leasing across Toronto, Montreal, and Vancouver — backed by 25+ years of experience."
        primaryCta={{ label: 'Apply · Student Register', href: `${BASE}/apply` }}
        secondaryCta={{ label: 'Make a Payment →', href: `${BASE}/payment` }}
        orbs={HOME_ORBS}
      />

      {/* Official Purple Audience Selector Bar */}
      <section className="ts-audience-band" aria-label="Choose your path">
        <div className="ts-audience-grid">
          {[
            { num: '01', role: 'Student', sub: 'Book a vetted Canadian home', href: `${BASE}/apply` },
            { num: '02', role: 'Agency', sub: 'Net CAD rates & iHomeHub', href: `${BASE}/agencies-schools` },
            { num: '03', role: 'School', sub: 'Groups of 10–500+ students', href: `${BASE}/agencies-schools#partner-form` },
            { num: '04', role: 'Host Family', sub: 'Host & earn monthly in CAD', href: `${BASE}/become-a-host` },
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

      {/* Canada Map + 6 Real Circular Photos + +2,700 & 25+ Showcase */}
      <section id="about-intro" className="ts-map-section">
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
              <img src="/images/ihomestay/brand/brand-firepit.jpg" alt="Host family and students around firepit" loading="lazy" />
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
              <Link href={`${BASE}/apply`} className="sp-btn-dark">
                Request Information →
              </Link>
              <Link href={`${BASE}/about`} className="ts-map-secondary">
                Know more about us →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Official Purple Partner Logos Marquee with Crisp White Logos */}
      <section className="ts-partners-band" aria-label="Trusted Partners">
        <div className="ts-partners-inner">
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

      {/* Services: 3 Clean Orbital Photo Cards + 3 Portal Dock Strips */}
      <section id="services" className="ts-section ts-bg-white">
        <div className="ts-head-center">
          <h2 className="ts-dest-heading">Enjoy the ideal accommodation for you</h2>
          <p className="ts-dest-sub-clean">
            Homestay, Co-Living, and Leasing Program — plus dedicated portals for agencies, host families, and online CAD payments.
          </p>
        </div>

        <div className="ts-svc-visual-grid">
          {HOME_SERVICES.map((item) => (
            <Link key={item.title} href={item.href} className="ts-svc-photo-card">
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

        <div className="ts-svc-portals">
          <Link href={`${BASE}/agencies-schools`} className="ts-svc-portal-strip">
            <span className="ts-svc-portal-icon">
              <Icon name="users" size={17} />
            </span>
            <div>
              <strong>Agencies &amp; Schools</strong>
              <span>Groups of 10–500+ &amp; iHomeHub</span>
            </div>
            <span className="ts-svc-portal-arrow">→</span>
          </Link>

          <Link href={`${BASE}/become-a-host`} className="ts-svc-portal-strip">
            <span className="ts-svc-portal-icon ts-svc-portal-icon-pink">
              <Icon name="heart" size={17} />
            </span>
            <div>
              <strong>Become a Host</strong>
              <span>Host international students &amp; earn CAD</span>
            </div>
            <span className="ts-svc-portal-arrow">→</span>
          </Link>

          <Link href={`${BASE}/payment`} className="ts-svc-portal-strip">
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

      {/* Destinations — Toronto, Montreal, Vancouver */}
      <section id="destinations" className="ts-section ts-bg-lilac">
        <div className="ts-head-center">
          <h2 className="ts-dest-heading">Where your Canadian homestay experience begins</h2>
          <p className="ts-dest-sub-clean">
            Active host family networks, verified residences, and airport reception across Canada’s top student cities.
          </p>
        </div>

        <div className="ts-ed-cities">
          {DESTINATIONS_DATA.map((city, idx) => (
            <Link key={city.id} href={`${BASE}/apply?city=${city.id}`} className="ts-ed-city">
              <div className="ts-ed-city-media">
                <img src={city.img} alt={`${city.name}, Canada`} loading="lazy" />
              </div>
              <div className="ts-ed-city-meta">
                <span className="ts-ed-city-num tabular">0{idx + 1}</span>
                <span className="ts-ed-city-transit">{city.transit}</span>
              </div>
              <div className="ts-ed-city-row">
                <h3>{city.name}</h3>
                <span className="ts-ed-city-arrow">→</span>
              </div>
              <p className="ts-ed-city-sub">{city.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Additional Services — Interactive Split Showcase */}
      <section id="additional-services" className="ts-section ts-bg-white ts-logi-section">
        <div className="ts-logi-grid">
          <div className="ts-logi-left">
            <h2 className="ts-logi-heading">End-to-end logistics for individuals &amp; large groups</h2>
            <p className="ts-logi-lead">
              From punctual airport pickups to personalized cultural excursions and group management from 10 to 500 people.
            </p>

            <div className="ts-logi-tabs" role="tablist" aria-label="Additional services">
              {ADDITIONAL_SERVICES.map((svc, idx) => {
                const isActive = activeLogi === idx;
                return (
                  <button
                    key={svc.title}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`ts-logi-tab ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveLogi(idx)}
                    onClick={() => setActiveLogi(idx)}
                  >
                    <span className="ts-logi-tab-num tabular">{svc.num}</span>
                    <div className="ts-logi-tab-text">
                      <strong>{svc.title}</strong>
                      <p>{svc.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <Link href={`${BASE}/agencies-schools`} className="ts-logi-cta">
              Explore Strategic Partner Program →
            </Link>
          </div>

          <div className="ts-logi-right">
            <div className="ts-logi-frame">
              {ADDITIONAL_SERVICES.map((svc, idx) => (
                <img
                  key={svc.title}
                  src={svc.img}
                  alt={svc.title}
                  className={activeLogi === idx ? 'active' : ''}
                  loading="lazy"
                />
              ))}
            </div>
            <div className="ts-logi-caption">
              <p>{ADDITIONAL_SERVICES[activeLogi]?.desc}</p>
              <Link href={`${BASE}/apply`} className="ts-logi-cta">
                Request service →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Official 2026-2027 CAD Homestay Pricing */}
      <section id="pricing" className="ts-dark ts-pricing-band">
        <div className="ts-pricing-wrap">
          <div className="ts-pricing-head-center">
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

          <div className="ts-pricing-grid">
            {[
              {
                id: '0',
                name: 'Room Only',
                sub: 'Private Room · No Meals',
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
              <article key={plan.id} className={`ts-plan-card ${plan.featured ? 'is-featured' : ''}`}>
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
                  href={`${BASE}/apply?program=homestay&meals=${plan.id}`}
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
              <Link href={`${BASE}/payment`}>Make a Payment →</Link>
              <Link href={`${BASE}/services/homestay#rates`}>View full rate card →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="ts-section ts-bg-stone ts-faq-section">
        <div className="ts-faq-grid">
          <div className="ts-faq-left">
            <h2 className="ts-logi-heading">Questions we hear every week.</h2>
            <p className="ts-logi-lead">
              Everything students, parents, agencies, and host families ask before booking with iHomestay Canada.
            </p>
            <Link href={`${BASE}/contact`} className="ts-logi-cta">
              Can’t find yours? Contact us →
            </Link>
          </div>

          <div className="ts-faq-list">
            {HOME_FAQS.map((item, idx) => {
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
                    <span className="ts-faq-plus" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && <p className="ts-faq-a">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Blog */}
      <section id="blog" className="ts-section ts-bg-white">
        <div className="ts-carousel-head" style={{ marginBottom: 24 }}>
          <div>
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

        <div>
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
    </ProposalOneShell>
  );
}
