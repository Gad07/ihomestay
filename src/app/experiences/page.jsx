'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import ArchitecturalHero from '@/components/ArchitecturalHero';
import { Icon } from '@/components/Icons';
import SiteShell, { RollLink } from '@/components/SiteShell';
import { DESTINATIONS_DATA } from '@/data/ihomestayData';

const EXPERIENCE_STORIES = [
  {
    category: 'International Student · Toronto',
    quote:
      'My host family welcomed me at the door like one of their own. Practicing English at dinner every night and exploring Niagara Falls on the weekend made Canada feel like home from week one.',
    author: 'Camila R.',
    role: 'Language & University Pathway · 6-Month Homestay',
    imgs: [
      '/images/ihomestay/brand/brand-student-hoodie.jpg',
      '/images/ihomestay/brand/brand-toronto-sign.jpg',
    ],
  },
  {
    category: 'Canadian Host Family · Montreal',
    quote:
      'Hosting international students has brought the world into our living room. Every season we learn new recipes, share Canadian holidays, and build friendships that last long after graduation.',
    author: 'The Martin Family',
    role: 'Verified Host Family · 5+ Years Hosting',
    imgs: [
      '/images/ihomestay/brand/brand-firepit.jpg',
      '/images/ihomestay/brand/brand-porch-family.jpg',
    ],
  },
  {
    category: 'School Cohort & Summer Camp · Vancouver',
    quote:
      'Coordinating 120 high school students across airport arrivals, homestay placements, and weekend cultural excursions was effortless thanks to iHomestay’s local coordinators.',
    author: 'Academic Group Director',
    role: 'Partner High School · 120-Student Summer Cohort',
    imgs: [
      '/images/ihomestay/brand/brand-campus-group.jpg',
      '/images/ihomestay/brand/brand-welcome-group.jpg',
    ],
  },
  {
    category: 'Co-Living & Arrival Experience · Toronto',
    quote:
      'From my airport pickup at Pearson to moving into my furnished room near the subway, everything was ready on day one so I could focus completely on my classes and new friends.',
    author: 'Mateo L.',
    role: 'College Student · Co-Living Residence',
    imgs: [
      '/images/ihomestay/brand/brand-coliving-students.jpg',
      '/images/ihomestay/brand/brand-airport-wave.jpg',
    ],
  },
];

const CULTURAL_PILLARS = [
  {
    num: '01',
    icon: 'globe',
    title: 'Niagara Falls & Day Trips',
    desc: 'Guided weekend excursions to iconic Canadian destinations, scenic lookouts, and seasonal festivals with fellow international students.',
  },
  {
    num: '02',
    icon: 'host-home',
    title: 'Everyday Family Culture',
    desc: 'Shared home-cooked dinners, Canadian holiday traditions, and authentic daily English or French conversation around the table.',
  },
  {
    num: '03',
    icon: 'plane',
    title: 'Warm Airport Welcome',
    desc: 'Punctual meet-and-greet transfers at YYZ, YUL, and YVR so every student feels safe and supported from the moment they land.',
  },
  {
    num: '04',
    icon: 'camp',
    title: 'Campus & Camp Adventures',
    desc: 'Outdoor sports, museum visits, city orientation walks, and supervised youth camp schedules curated for groups of 10 to 500+.',
  },
];

const REAL_MOMENTS = [
  {
    src: '/images/ihomestay/brand/brand-toronto-sign.jpg',
    caption: 'Downtown Toronto city tour',
    tag: 'Toronto, ON',
    group: 'excursions',
    span: 'ts-exp-span-hero',
  },
  {
    src: '/images/ihomestay/brand/brand-firepit.jpg',
    caption: 'Evening gathering with host family',
    tag: 'Host Life',
    group: 'host',
    span: 'ts-exp-span-wide',
  },
  {
    src: '/images/ihomestay/brand/brand-campus-group.jpg',
    caption: 'International student cohort on campus',
    tag: 'School Groups',
    group: 'arrivals',
    span: 'ts-exp-span-sq',
  },
  {
    src: '/images/ihomestay/brand/brand-niagara-wheel.jpg',
    caption: 'Weekend excursion to Niagara',
    tag: 'Excursions',
    group: 'excursions',
    span: 'ts-exp-span-sq',
  },
  {
    src: '/images/ihomestay/brand/brand-airport-wave.jpg',
    caption: 'Arrival reception & door-to-door transfer',
    tag: 'Arrivals',
    group: 'arrivals',
    span: 'ts-exp-span-five',
  },
  {
    src: '/images/ihomestay/brand/brand-host-family.jpg',
    caption: 'Welcoming Canadian homes & shared meals',
    tag: 'Homestay',
    group: 'host',
    span: 'ts-exp-span-seven',
  },
];

const MOMENT_FILTERS = [
  { key: 'all', label: 'All Moments' },
  { key: 'host', label: 'Host Life' },
  { key: 'excursions', label: 'Excursions' },
  { key: 'arrivals', label: 'Arrivals & Groups' },
];

export default function ExperiencesPage() {
  const [activeStory, setActiveStory] = useState(0);
  const [momentFilter, setMomentFilter] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [exitingCard, setExitingCard] = useState(null);
  const [slideDir, setSlideDir] = useState('next');
  const exitTimerRef = useRef(null);
  const current = EXPERIENCE_STORIES[activeStory];
  const visibleMoments =
    momentFilter === 'all'
      ? REAL_MOMENTS
      : REAL_MOMENTS.filter((m) => m.group === momentFilter);

  const navigatePolaroid = useCallback(
    (step) => {
      if (lightboxIdx === null || visibleMoments.length < 2) return;
      const dir = step > 0 ? 'next' : 'prev';
      const leaving = visibleMoments[lightboxIdx];
      const nextIdx = (lightboxIdx + step + visibleMoments.length) % visibleMoments.length;
      setSlideDir(dir);
      setExitingCard({ item: leaving, dir, key: `${leaving.src}-${Date.now()}` });
      setLightboxIdx(nextIdx);
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
      exitTimerRef.current = setTimeout(() => setExitingCard(null), 420);
    },
    [lightboxIdx, visibleMoments]
  );

  useEffect(() => {
    return () => {
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setExitingCard(null);
        setLightboxIdx(null);
      }
      if (e.key === 'ArrowRight') navigatePolaroid(1);
      if (e.key === 'ArrowLeft') navigatePolaroid(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, navigatePolaroid]);

  return (
    <SiteShell>
      {/* 1. Full-Bleed Architectural Hero */}
      <ArchitecturalHero
        line1="Real Canadian stories"
        line2="& cultural immersion."
        description="Beyond accommodation — discover everyday life with Canadian host families, weekend excursions, campus friendships, and unforgettable arrivals across Canada."
        image="/images/ihomestay/brand/brand-niagara-wheel.jpg"
        imageAlt="iHomestay Canada — Student Experiences & Cultural Immersion"
        watermark="EXPERIENCE"
        primaryCta={{ label: 'Start Your Journey', href: '/join-us/student' }}
        secondaryCta={{ label: 'Explore Stories', href: '#stories' }}
      />

      {/* 2. Experience Highlights Strip */}
      <section className="ts-join-role-bar" aria-label="Experience highlights">
        <div className="ts-join-role-grid">
          <div className="ts-join-role-pill is-current" style={{ cursor: 'default' }}>
            <span className="ts-join-ico ts-ico-purple">
              <Icon name="graduation" size={18} />
            </span>
            <div>
              <strong>+2,700 Students</strong>
              <span>Hosted across Canada</span>
            </div>
          </div>
          <div className="ts-join-role-pill" style={{ cursor: 'default' }}>
            <span className="ts-join-ico ts-ico-pink">
              <Icon name="host-home" size={18} />
            </span>
            <div>
              <strong>25+ Years</strong>
              <span>Vetted Canadian families</span>
            </div>
          </div>
          <div className="ts-join-role-pill" style={{ cursor: 'default' }}>
            <span className="ts-join-ico ts-ico-navy">
              <Icon name="globe" size={18} />
            </span>
            <div>
              <strong>3 Flagship Cities</strong>
              <span>Toronto · Montreal · Vancouver</span>
            </div>
          </div>
          <div className="ts-join-role-pill" style={{ cursor: 'default' }}>
            <span className="ts-join-ico ts-ico-sky">
              <Icon name="shield" size={18} />
            </span>
            <div>
              <strong>24/7 Support</strong>
              <span>Bilingual local team</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Real Stories Showcase */}
      <section id="stories" className="ts-section ts-bg-white ts-testi-section">
        <div className="ts-testi-grid ts-testi-grid-flipped">
          <div className="ts-testi-diptych">
            <div className="ts-testi-frame ts-testi-frame-main">
              {EXPERIENCE_STORIES.map((s, idx) => (
                <img
                  key={`${s.author}-1`}
                  src={s.imgs[0]}
                  alt={`${s.author} — photo 1`}
                  className={activeStory === idx ? 'active' : ''}
                  loading="lazy"
                />
              ))}
            </div>
            <div className="ts-testi-frame ts-testi-frame-sub">
              {EXPERIENCE_STORIES.map((s, idx) => (
                <img
                  key={`${s.author}-2`}
                  src={s.imgs[1]}
                  alt={`${s.author} — photo 2`}
                  className={activeStory === idx ? 'active' : ''}
                  loading="lazy"
                />
              ))}
            </div>
          </div>

          <div className="ts-testi-left">
            <div className="ts-testi-top">
              <span className="ts-testi-count tabular">
                0{activeStory + 1} / 0{EXPERIENCE_STORIES.length} · {current.category}
              </span>
            </div>

            <div className="ts-testi-body">
              <span className="ts-testi-mark" aria-hidden="true">“</span>
              <blockquote className="ts-testi-quote">{current.quote}</blockquote>
              <div className="ts-testi-author">
                <strong>{current.author}</strong>
                <span>{current.role}</span>
              </div>
            </div>

            <div className="ts-testi-controls">
              <div className="ts-testi-dots">
                {EXPERIENCE_STORIES.map((s, idx) => (
                  <button
                    key={s.author}
                    type="button"
                    className={`ts-testi-dot ${activeStory === idx ? 'active' : ''}`}
                    aria-label={`Story ${idx + 1}: ${s.author}`}
                    onClick={() => setActiveStory(idx)}
                  />
                ))}
              </div>
              <div className="ts-testi-arrows">
                <button
                  type="button"
                  aria-label="Previous story"
                  onClick={() =>
                    setActiveStory((i) => (i - 1 + EXPERIENCE_STORIES.length) % EXPERIENCE_STORIES.length)
                  }
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next story"
                  onClick={() => setActiveStory((i) => (i + 1) % EXPERIENCE_STORIES.length)}
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Cultural Immersion & Excursions — Solid Light Purple + Watermark Icon Cards */}
      <section id="activities" className="ts-section ts-process-lilac">
        <div className="ts-vet-wrap">
          <div className="ts-vet-head">
            <div>
              <h2 className="ts-logi-heading">What makes the iHomestay experience unforgettable</h2>
              <p className="ts-logi-lead" style={{ marginBottom: 0 }}>
                Every stay combines a safe Canadian home with cultural discovery, language practice, and curated activities.
              </p>
            </div>
            <Link href="/join-us/student" className="ts-process-head-cta">
              Plan Your Experience →
            </Link>
          </div>

          <div className="ts-step-cards-grid">
            {CULTURAL_PILLARS.map((item) => (
              <article key={item.num} className="ts-step-card">
                <div className="ts-step-card-bg-ico" aria-hidden="true">
                  <Icon name={item.icon} size={108} />
                </div>
                <div className="ts-step-card-top">
                  <span className="ts-step-card-num tabular">{item.num}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>

          <div className="ts-cad-callout">
            <div className="ts-cad-bg-ico" aria-hidden="true">
              <Icon name="users" size={120} />
            </div>
            <div className="ts-cad-copy">
              <strong>Planning a school group or summer camp experience?</strong>
              <p>
                We design custom cultural itineraries, airport transfers, and campus-proximate homestays for cohorts of 10 to 500+ students.
              </p>
            </div>
            <Link href="/services/group-support" className="ts-cad-cta">
              Explore Group Support →
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Real Moments — Asymmetric Editorial Bento Gallery + Filter & Lightbox */}
      <section className="ts-section ts-bg-white-blur">
        <div className="ts-exp-head">
          <div>
            <h2 className="ts-dest-heading">Real arrivals, real families, real Canada</h2>
            <p className="ts-logi-lead" style={{ marginBottom: 0, marginTop: 8 }}>
              Authentic moments shared by international students and host families across our Canadian community.
            </p>
          </div>
          <div className="ts-exp-filters" role="tablist" aria-label="Filter gallery moments">
            {MOMENT_FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={momentFilter === f.key}
                className={`ts-exp-filter-pill ${momentFilter === f.key ? 'is-active' : ''}`}
                onClick={() => setMomentFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className={`ts-exp-bento ${momentFilter !== 'all' ? 'is-filtered' : ''}`}>
          {visibleMoments.map((item, idx) => (
            <figure
              key={item.src}
              className={`ts-exp-photo ${momentFilter === 'all' ? item.span : ''}`}
            >
              <button
                type="button"
                className="ts-exp-photo-btn"
                aria-label={`View photo: ${item.caption}`}
                onClick={() => setLightboxIdx(idx)}
              >
                <img src={item.src} alt={item.caption} loading="lazy" />
                <figcaption>
                  <strong>{item.caption}</strong>
                  <span className="ts-exp-zoom" aria-hidden="true">↗</span>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </section>

      {/* 6. Explore Experience by Canadian City */}
      <section className="ts-section ts-bg-stone">
        <div className="ts-dest-gallery-head">
          <h2 className="ts-dest-heading">Live the experience in Canada’s top cities</h2>
          <Link href="/join-us/host" className="ts-logi-cta">
            Become a Host Family →
          </Link>
        </div>

        <div className="ts-ed-cities">
          {DESTINATIONS_DATA.map((d, idx) => (
            <Link key={d.id} href={`/destinations/${d.id}`} className="ts-ed-city">
              <div className="ts-ed-city-media">
                <img src={d.img} alt={`${d.name} student experience`} loading="lazy" />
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

      {lightboxIdx !== null && visibleMoments[lightboxIdx] && (
        <dialog
          open
          className="ts-exp-lightbox"
          aria-modal="true"
          aria-label={visibleMoments[lightboxIdx].caption}
        >
          <button
            type="button"
            className="ts-exp-lb-backdrop"
            aria-label="Close photo stack"
            onClick={() => setLightboxIdx(null)}
          />
          <button
            type="button"
            className="ts-exp-lb-close"
            aria-label="Close photo stack"
            onClick={() => setLightboxIdx(null)}
          >
            ✕
          </button>

          <div className="ts-polaroid-stack">
            {/* Back Polaroid 2 */}
            {visibleMoments.length > 2 && (
              <button
                type="button"
                className="ts-polaroid-card is-back-2"
                aria-label="Skip two photos ahead"
                onClick={() => navigatePolaroid(2)}
              >
                <span className="ts-polaroid-img-wrap">
                  <img
                    src={visibleMoments[(lightboxIdx + 2) % visibleMoments.length].src}
                    alt=""
                  />
                </span>
              </button>
            )}

            {/* Back Polaroid 1 */}
            {visibleMoments.length > 1 && (
              <button
                type="button"
                className="ts-polaroid-card is-back-1"
                aria-label="Next photo in stack"
                onClick={() => navigatePolaroid(1)}
              >
                <span className="ts-polaroid-img-wrap">
                  <img
                    src={visibleMoments[(lightboxIdx + 1) % visibleMoments.length].src}
                    alt=""
                  />
                </span>
              </button>
            )}

            {/* Front Active Polaroid */}
            <div
              key={`${visibleMoments[lightboxIdx].src}-${lightboxIdx}`}
              className={`ts-polaroid-card is-front ${slideDir === 'prev' ? 'is-enter-prev' : 'is-enter-next'}`}
            >
              <div className="ts-polaroid-img-wrap">
                <img
                  src={visibleMoments[lightboxIdx].src}
                  alt={visibleMoments[lightboxIdx].caption}
                />
              </div>
              <div className="ts-polaroid-chin">
                <div>
                  <span className="ts-polaroid-meta tabular">
                    0{lightboxIdx + 1} / 0{visibleMoments.length} · {visibleMoments[lightboxIdx].tag}
                  </span>
                  <strong>{visibleMoments[lightboxIdx].caption}</strong>
                </div>
                <div className="ts-exp-lb-nav">
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() => navigatePolaroid(-1)}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => navigatePolaroid(1)}
                  >
                    →
                  </button>
                </div>
              </div>
            </div>

            {/* Exiting Polaroid (Peels off or tucks back smoothly) */}
            {exitingCard && (
              <div
                key={exitingCard.key}
                className={`ts-polaroid-card is-exiting ${exitingCard.dir === 'next' ? 'is-exit-next' : 'is-exit-prev'}`}
                aria-hidden="true"
              >
                <div className="ts-polaroid-img-wrap">
                  <img src={exitingCard.item.src} alt="" />
                </div>
                <div className="ts-polaroid-chin">
                  <div>
                    <span className="ts-polaroid-meta tabular">{exitingCard.item.tag}</span>
                    <strong>{exitingCard.item.caption}</strong>
                  </div>
                </div>
              </div>
            )}
          </div>
        </dialog>
      )}
    </SiteShell>
  );
}
