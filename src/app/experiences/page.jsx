'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { WordReveal } from '@/components/ArchitecturalHero';
import DestinationsGrid from '@/components/DestinationsGrid';
import { Icon } from '@/components/Icons';
import SiteShell, { RollLink } from '@/components/SiteShell';

const EXPERIENCE_HEX_PHOTOS = [
  { src: '/images/ihomestay/banco/ihomestay-airport-sign.jpg', alt: 'International students arriving in Canada with iHomestay sign' },
  { src: '/images/ihomestay/banco/students-canada-pennant.jpg', alt: 'Happy international students celebrating arrival in Canada' },
  { src: '/images/ihomestay/banco/host-family-living.jpg', alt: 'Welcoming Canadian host family with international student' },
  { src: '/images/ihomestay/banco/group-cohort-arrival.jpg', alt: 'Student groups and school cohorts arriving in Canada' },
  { src: '/images/ihomestay/banco/host-couple-porch.jpg', alt: 'Canadian host family welcoming student on the front porch' },
  { src: '/images/ihomestay/banco/residence-arrival-transfer.jpg', alt: 'Students arriving at their Canadian residence' },
  { src: '/images/ihomestay/banco/students-airport-smiles.jpg', alt: 'International students smiling at airport arrival' },
  { src: '/images/ihomestay/banco/homestay-door-checkin.jpg', alt: 'Warm front-door check-in at a Canadian homestay' },
  { src: '/images/ihomestay/banco/modern-home-student.jpg', alt: 'International student settling into a modern Canadian home' },
  { src: '/images/ihomestay/banco/airport-curbside-welcome.jpg', alt: 'Warm airport welcome in Canada' },
  { src: '/images/ihomestay/banco/host-family-frontyard.jpg', alt: 'Canadian host family outside their home with student' },
  { src: '/images/ihomestay/banco/cohort-airport-welcome.jpg', alt: 'International student cohort arriving with luggage' },
  { src: '/images/ihomestay/banco/suburban-home-arrival.jpg', alt: 'Student arriving at a peaceful Canadian neighborhood home' },
  { src: '/images/ihomestay/banco/airport-suv-pickup.jpg', alt: 'Door-to-door airport transfer for international students' },
  { src: '/images/ihomestay/banco/student-arrival-square.jpg', alt: 'Smiling student welcoming their Canadian journey' },
  { src: '/images/ihomestay/banco/students-residence-friends.jpg', alt: 'International students making friends at residence' },
  { src: '/images/ihomestay/banco/host-family-driveway.jpg', alt: 'Host family and students outside a verified Canadian home' },
  { src: '/images/ihomestay/banco/students-townhouse-group.jpg', alt: 'Students outside their Canadian townhouse residence' },
  { src: '/images/ihomestay/banco/airport-reception-team.jpg', alt: 'iHomestay arrival reception team at Canadian airport' },
  { src: '/images/ihomestay/banco/driveway-luggage-arrival.jpg', alt: 'Student arriving with luggage at Canadian homestay' },
  { src: '/images/ihomestay/banco/student-airport-jacket.jpg', alt: 'International student smiling with Canada pennant at airport' },
  { src: '/images/ihomestay/banco/student-canada-smile.jpg', alt: 'Student celebrating arrival in Canada' },
  { src: '/images/ihomestay/banco/students-pair-pennant.jpg', alt: 'Two international students arriving together in Canada' },
  { src: '/images/ihomestay/banco/student-canada-flag.jpg', alt: 'Joyful student holding the Canadian flag upon arrival' },
  { src: '/images/ihomestay/banco/students-duo-airport.jpg', alt: 'Friends arriving at Canadian airport with iHomestay' },
  { src: '/images/ihomestay/banco/host-family-indoor-hug.jpg', alt: 'Warm Canadian host family welcoming their student indoors' },
  { src: '/images/ihomestay/banco/student-terminal-welcome.jpg', alt: 'Student greeted inside the airport arrivals terminal' },
  { src: '/images/ihomestay/banco/student-flag-arrival.jpg', alt: 'International student celebrating arrival with Canadian flag' },
  { src: '/images/ihomestay/banco/students-curbside-duo.jpg', alt: 'Students welcomed at airport pickup lane in Canada' },
  { src: '/images/ihomestay/banco/student-evening-home.jpg', alt: 'Student welcomed at Canadian homestay in the evening' },
  { src: '/images/ihomestay/banco/student-pickup-portrait.jpg', alt: 'Smiling student during airport pickup transfer' },
  { src: '/images/ihomestay/banco/student-denim-welcome.jpg', alt: 'International student arriving in Canada' },
  { src: '/images/ihomestay/banco/student-home-flag.jpg', alt: 'Student holding Canadian flag outside host family home' },
  { src: '/images/ihomestay/banco/students-stone-home.jpg', alt: 'Happy students outside their Canadian host home' },
  { src: '/images/ihomestay/banco/student-porch-arrival.jpg', alt: 'Student arriving on the front porch of their Canadian home' },
];

const EXPERIENCE_HEX_ROWS = Array.from({ length: 5 }, (_, rowIdx) =>
  Array.from({ length: 7 }, (_, colIdx) => ({
    key: `exp-tile-${rowIdx}-${colIdx}`,
    photo: EXPERIENCE_HEX_PHOTOS[(rowIdx * 7 + colIdx) % EXPERIENCE_HEX_PHOTOS.length],
    delay: Number(((4 - rowIdx) * 1.05 + (6 - colIdx) * 0.55).toFixed(2)),
    eager: true,
  }))
);

const EXPERIENCE_STORIES = [
  {
    category: 'International Student · Toronto',
    quote:
      'My host family welcomed me at the door like one of their own. Practicing English at dinner every night and exploring Niagara Falls on the weekend made Canada feel like home from week one.',
    author: 'Camila R.',
    role: 'Language & University Pathway · 6-Month Homestay',
    imgs: [
      '/images/ihomestay/banco/student-outdoor-pennant.jpg',
      '/images/ihomestay/banco/student-sunny-pennant.jpg',
    ],
  },
  {
    category: 'Canadian Host Family · Montreal',
    quote:
      'Hosting international students has brought the world into our living room. Every season we learn new recipes, share Canadian holidays, and build friendships that last long after graduation.',
    author: 'The Martin Family',
    role: 'Verified Host Family · 5+ Years Hosting',
    imgs: [
      '/images/ihomestay/banco/students-house-front.jpg',
      '/images/ihomestay/banco/student-driveway-luggage.jpg',
    ],
  },
  {
    category: 'School Cohort & Summer Camp · Vancouver',
    quote:
      'Coordinating 120 high school students across airport arrivals, homestay placements, and weekend cultural excursions was effortless thanks to iHomestay’s local coordinators.',
    author: 'Academic Group Director',
    role: 'Partner High School · 120-Student Summer Cohort',
    imgs: [
      '/images/ihomestay/banco/student-airport-hall.jpg',
      '/images/ihomestay/banco/student-airport-curb.jpg',
    ],
  },
  {
    category: 'Co-Living & Arrival Experience · Toronto',
    quote:
      'From my airport pickup at Pearson to moving into my furnished room near the subway, everything was ready on day one so I could focus completely on my classes and new friends.',
    author: 'Mateo L.',
    role: 'College Student · Co-Living Residence',
    imgs: [
      '/images/ihomestay/banco/student-residence-entry.jpg',
      '/images/ihomestay/banco/student-mirror-flag.jpg',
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
    src: '/images/ihomestay/banco/student-arrival-square.jpg',
    caption: 'Warm welcome on arrival in Canada',
    tag: 'Arrivals',
    group: 'arrivals',
    span: 'ts-exp-span-hero',
  },
  {
    src: '/images/ihomestay/banco/airport-suv-pickup.jpg',
    caption: 'Airport arrival reception & door-to-door transfers',
    tag: 'Arrivals',
    group: 'arrivals',
    span: 'ts-exp-span-wide',
  },
  {
    src: '/images/ihomestay/banco/toronto-nathan-phillips-group.jpg',
    caption: 'Downtown Toronto city tour at Nathan Phillips Square',
    tag: 'Toronto, ON',
    group: 'excursions',
    span: 'ts-exp-span-sq',
  },
  {
    src: '/images/ihomestay/banco/student-pennant-portrait.jpg',
    caption: 'Celebrating new beginnings in Canada',
    tag: 'Excursions',
    group: 'excursions',
    span: 'ts-exp-span-sq',
  },
  {
    src: '/images/ihomestay/banco/homestay-dining-students.jpg',
    caption: 'Warm moments at home with Canadian host families',
    tag: 'Homestay',
    group: 'host',
    span: 'ts-exp-span-five',
  },
  {
    src: '/images/ihomestay/banco/residence-arrival-transfer.jpg',
    caption: 'International student arrivals at residence',
    tag: 'Excursions',
    group: 'excursions',
    span: 'ts-exp-span-seven',
  },
  {
    src: '/images/ihomestay/banco/homestay-door-checkin.jpg',
    caption: 'Warm front-door check-in with host families',
    tag: 'Host Life',
    group: 'host',
    span: 'ts-exp-span-five',
  },
  {
    src: '/images/ihomestay/banco/students-airport-smiles.jpg',
    caption: 'Unforgettable arrivals & new friendships in Canada',
    tag: 'Arrivals',
    group: 'arrivals',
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
  const [heroIn, setHeroIn] = useState(false);
  const [photoIn, setPhotoIn] = useState(false);
  const [activeStory, setActiveStory] = useState(0);
  const [momentFilter, setMomentFilter] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [exitingCard, setExitingCard] = useState(null);
  const [slideDir, setSlideDir] = useState('next');
  const exitTimerRef = useRef(null);
  const current = EXPERIENCE_STORIES[activeStory];

  useEffect(() => {
    const t1 = setTimeout(() => setHeroIn(true), 80);
    const t2 = setTimeout(() => setPhotoIn(true), 380);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);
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
      {/* 1. Full-Bleed Multi-Shape Geometric Tapestry Hero — Exclusive to Experiences */}
      <section className={`ts-hero ts-hero-hex ${photoIn ? 'photo-revealed' : ''}`}>
        <div className="ts-hex-bg-stage" aria-hidden="true">
          <div className="ts-hex-carpet">
            {EXPERIENCE_HEX_ROWS.map((row, rowIdx) => (
              <div
                key={`exp-tile-row-${rowIdx}`}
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
        <div className="ts-watermark" aria-hidden="true">EXPERIENCE</div>

        <div className="ts-hero-inner" style={{ zIndex: 4 }}>
          <h1>
            <WordReveal text="Real Canadian stories" inView={heroIn} />
            <br />
            <WordReveal text="& cultural immersion." inView={heroIn} />
          </h1>
          <div className="ts-hero-meta">
            <p>
              Beyond accommodation — discover everyday life with Canadian host families, weekend excursions, campus friendships, and unforgettable arrivals across Canada.
            </p>
            <div className="ts-hero-actions">
              <RollLink label="Start Your Journey" href="/join-us/student" />
              <a href="#stories" className="ts-link-light">
                Explore Stories →
              </a>
            </div>
          </div>
        </div>
      </section>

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

        <DestinationsGrid altSuffix="student experience" />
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
