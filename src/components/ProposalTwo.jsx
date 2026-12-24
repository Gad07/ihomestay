'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BLOG_POSTS,
  CONTACT,
  DESTINATIONS,
  SOCIAL_LINKS,
} from '@/data/content';
import { BrandMark } from './Icons';
import { TrustedPartnersStrip } from './SharedUI';

const RATES = { toronto: 320, montreal: 295, vancouver: 335, calgary: 285, ottawa: 290 };

const CAROUSEL_ITEMS = [
  {
    num: '01',
    group: 'cities',
    status: 'Activa',
    title: 'Toronto',
    tagline: 'A cosmopolitan city',
    meta: 'TTC Subway & GO Transit',
    img: '/images/toronto-city.jpg',
    flow: 'student',
  },
  {
    num: '02',
    group: 'cities',
    status: 'Activa',
    title: 'Montréal',
    tagline: 'Vibrant & cultural',
    meta: 'Metro STM · EN / FR',
    img: '/images/montreal-city.jpg',
    flow: 'student',
  },
  {
    num: '03',
    group: 'cities',
    status: 'Activa',
    title: 'Vancouver',
    tagline: 'Nature meets the city',
    meta: 'SkyTrain & TransLink',
    img: '/images/vancouver-city.jpg',
    flow: 'student',
  },
  {
    num: '04',
    group: 'programs',
    status: 'Programa',
    title: 'Homestay',
    tagline: 'Cultural immersion',
    meta: 'Familias verificadas · 2–3 comidas',
    img: '/images/dinner-table.jpg',
    flow: 'student',
  },
  {
    num: '05',
    group: 'programs',
    status: 'Programa',
    title: 'Co-Living & Rooms',
    tagline: 'Independence & community',
    meta: 'Residencias modernas amobladas',
    img: '/images/student-bedroom.jpg',
    flow: 'student',
  },
  {
    num: '06',
    group: 'programs',
    status: 'Servicio',
    title: 'Transport Service',
    tagline: 'Door-to-door arrival',
    meta: 'YYZ · YUL · YVR & grupos',
    img: '/images/airport-pickup.jpg',
    flow: 'student',
  },
];

const SERVICES = [
  {
    name: 'Homestay',
    sub: 'Familias anfitrionas verificadas e inmersión cultural',
    img: '/images/dinner-table.jpg',
    flow: 'student',
  },
  {
    name: 'Co-Living',
    sub: 'Espacios compartidos modernos cerca del transporte',
    img: '/images/student-bedroom.jpg',
    flow: 'student',
  },
  {
    name: 'Leasing Program',
    sub: 'Contratos de mediano y largo plazo sin fricción',
    img: '/images/toronto-city.jpg',
    flow: 'student',
  },
  {
    name: 'Transport Service',
    sub: 'Recepción en aeropuerto y traslados individuales o grupales',
    img: '/images/airport-pickup.jpg',
    flow: 'student',
  },
  {
    name: 'Agencies & Schools',
    sub: 'Agencias educativas, escuelas de idiomas y gestión en iHomeHub',
    img: '/images/montreal-city.jpg',
    flow: 'partner',
  },
  {
    name: 'Become a Host',
    sub: 'Recibe estudiantes internacionales en casa',
    img: '/images/vancouver-city.jpg',
    flow: 'host',
  },
];

const TESTIMONIALS = [
  {
    quote: '“Desde el traslado en el aeropuerto hasta las cenas en familia en Toronto, todo se sintió cálido, puntual y bien organizado.”',
    cite: 'Camila Mendoza · Estudiante internacional · Homestay Toronto',
    img: '/images/dinner-table.jpg',
  },
  {
    quote: '“Como agencia educativa coordinamos Homestay, Co-Living y traslados de grupo en Toronto, Montréal y Vancouver desde un solo equipo.”',
    cite: 'Lucas Ferreira · Strategic Partner Agency · iHomeHub',
    img: '/images/student-bedroom.jpg',
  },
  {
    quote: '“Recibir estudiantes internacionales enriqueció nuestra vida familiar; el equipo de iHomestay nos acompaña en cada llegada.”',
    cite: 'Familia Tremblay · Host Family · Montréal',
    img: '/images/toronto-city.jpg',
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

function RollButton({ label, dark = false, onClick }) {
  return (
    <button className={`ts-roll-btn ${dark ? 'ts-roll-btn-dark' : ''}`} onClick={onClick}>
      <span className="ts-roll-text">
        <span>{label}</span>
        <span>{label}</span>
      </span>
      <span className="ts-roll-arrow">→</span>
    </button>
  );
}

export default function ProposalTwo({ lang, onLangChange, onOpenFlow }) {
  const [heroIn, setHeroIn] = useState(false);
  const [photoIn, setPhotoIn] = useState(false);
  const [activeSvc, setActiveSvc] = useState(0);
  const [activeCityIdx, setActiveCityIdx] = useState(0);
  const [activeTesti, setActiveTesti] = useState(0);
  const [cursorView, setCursorView] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [slideProgress, setSlideProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [destFilter, setDestFilter] = useState('all');
  const [city, setCity] = useState('toronto');

  const visibleItems = useMemo(
    () => (destFilter === 'all' ? CAROUSEL_ITEMS : CAROUSEL_ITEMS.filter((i) => i.group === destFilter)),
    [destFilter]
  );
  const [program, setProgram] = useState('homestay');
  const [meals, setMeals] = useState('2');
  const [weeks, setWeeks] = useState(4);

  const rootRef = useRef(null);
  const bgRef = useRef(null);
  const cursorRef = useRef(null);
  const trackRef = useRef(null);

  const total = useMemo(() => {
    const progDelta = program === 'leasing' ? 65 : program === 'coliving' ? -25 : 0;
    const mealDelta = program !== 'homestay' ? -45 : meals === '3' ? 35 : meals === '2' ? 0 : -55;
    const safeWeeks = Math.max(1, Math.min(52, Number(weeks) || 1));
    return ((RATES[city] || 320) + progDelta + mealDelta) * safeWeeks;
  }, [city, program, meals, weeks]);

  useEffect(() => {
    const t1 = setTimeout(() => setHeroIn(true), 80);
    const t2 = setTimeout(() => setPhotoIn(true), 820);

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
      { threshold: 0.14 }
    );
    root?.querySelectorAll('.ts-reveal').forEach((el) => io.observe(el));

    const onScroll = () => {
      const y = window.scrollY;
      setNavScrolled(y > 28);
      if (bgRef.current && y < 900) {
        bgRef.current.style.transform = `translate3d(0, ${y * 0.2}px, 0)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    let cx = -100, cy = -100, tx = -100, ty = -100, raf;
    const onMove = (e) => { tx = e.clientX; ty = e.clientY; };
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

  const syncSliderState = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 0;
    setSlideProgress(ratio);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < maxScroll - 4);
  };

  const selectDestFilter = (key) => {
    setDestFilter(key);
    requestAnimationFrame(() => {
      const el = trackRef.current;
      if (el) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
        const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
        setSlideProgress(0);
        setCanPrev(false);
        setCanNext(maxScroll > 4);
      }
    });
  };

  const scrollSlider = (dir) => {
    trackRef.current?.scrollBy({ left: dir * 420, behavior: 'smooth' });
  };

  return (
    <div className="ts-root" ref={rootRef}>
      {/* Custom TileSuite-style "Ver →" Cursor */}
      <div ref={cursorRef} className={`ts-cursor ${cursorView ? 'active' : ''}`} aria-hidden="true">
        <span className="ts-cursor-pill">Ver →</span>
      </div>

      {/* Architectural 3-Column Single-Level Navbar (TileSuite precision, zero wrap) */}
      <header className={`ts-nav ${navScrolled ? 'is-scrolled' : ''}`}>
        <a href="#" className="ts-nav-brand">
          <BrandMark />
          <span>iHomestay</span>
        </a>
        <nav className="ts-nav-links" aria-label="Principal">
          <a href="#destinations">Destinations</a>
          <a href="#ts-servicios">Services</a>
          <a
            href="#partners"
            onClick={(e) => {
              e.preventDefault();
              onOpenFlow('partner');
            }}
          >
            Agencies
          </a>
          <a
            href="#host"
            onClick={(e) => {
              e.preventDefault();
              onOpenFlow('host');
            }}
          >
            Become a Host
          </a>
          <a href="#blog">Blog</a>
        </nav>
        <div className="ts-nav-right">
          <button className="ts-nav-quiet" onClick={() => onOpenFlow('payment')}>
            Payment
          </button>
          <span className="ts-nav-sep" aria-hidden="true" />
          <select
            className="ts-lang"
            aria-label="Idioma"
            value={lang}
            onChange={(e) => onLangChange(e.target.value)}
          >
            <option value="es">ES</option>
            <option value="en">EN</option>
            <option value="fr">FR</option>
            <option value="pt">PT</option>
          </select>
          <button className="ts-nav-login" onClick={() => onOpenFlow('partner')}>
            Login
          </button>
          <RollButton label="Apply" dark onClick={() => onOpenFlow('student')} />
        </div>
      </header>

      {/* Full-bleed Hero — 2-beat Intro: Light ground + word reveal, then image unfolds from bottom-right corner */}
      <section className={`ts-hero ${photoIn ? 'photo-revealed' : ''}`}>
        <img
          ref={bgRef}
          className="ts-hero-bg"
          src="/images/student-bedroom.jpg"
          alt="Alojamiento estudiantil iHomestay en Canadá"
        />
        <div className="ts-hero-scrim" />
        <div className="ts-watermark" aria-hidden="true">iHOMESTAY</div>
        <div className="ts-hero-inner" style={{ zIndex: 4 }}>
          <h1>
            <WordReveal text="Experiencias auténticas" inView={heroIn} />
            <br />
            <WordReveal text="más allá del alojamiento." inView={heroIn} />
          </h1>
          <div className="ts-hero-meta">
            <p>
              {CONTACT.studentsServed} colocaciones para agencias educativas, escuelas de idiomas y estudiantes 18+ en Toronto, Montréal y Vancouver.
            </p>
            <div className="ts-hero-actions">
              <RollButton label="Apply Now" onClick={() => onOpenFlow('student')} />
              <button className="ts-link-light" onClick={() => onOpenFlow('contact')}>
                Request information →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Partners Strip */}
      <TrustedPartnersStrip />

      {/* Architectural Intro — Sculptural +2,700 proof + direct B2B/18+ positioning */}
      <section id="about" className="ts-statement ts-reveal">
        <div className="ts-stat-col">
          <div className="ts-kicker">iHomestay Canada</div>
          <div className="ts-stat-figure tabular">{CONTACT.studentsServed}</div>
          <div className="ts-stat-caption">Colocaciones realizadas en Canadá</div>
          <div className="ts-stat-meta">
            <div>
              <span>Cobertura activa</span>
              <strong>Toronto · Montréal · Vancouver</strong>
            </div>
            <div>
              <span>Público principal</span>
              <strong>Agencias · Escuelas · 18+</strong>
            </div>
          </div>
        </div>

        <div className="ts-stat-copy">
          <p>
            Respaldamos a agencias educativas, escuelas de idiomas y estudiantes de 18+ con alojamiento verificado en Canadá: Homestay, Co-Living y Leasing Program con operación centralizada en Toronto.
          </p>
          <div className="ts-stat-actions">
            <RollButton label="Know more about us" dark onClick={() => onOpenFlow('contact')} />
            <button
              className="ts-slider-cta"
              onClick={() => onOpenFlow('partner')}
            >
              Agencies &amp; Schools Portal →
            </button>
          </div>
        </div>
      </section>

      {/* Architectural Destinations — Monumental Interactive City Index (Zero Card Grid) */}
      <section id="destinations" className="ts-section ts-dest-section">
        <div className="ts-city-index-head ts-reveal">
          <div>
            <div className="ts-kicker" style={{ marginBottom: 10 }}>
              Destinations · Canada
            </div>
            <h2 className="ts-dest-heading">
              Donde comienza tu experiencia canadiense
            </h2>
          </div>
          <p className="ts-dest-sub-clean">
            Selecciona una ciudad para explorar cobertura de transporte, disponibilidad para grupos y registro de estudiantes 18+.
          </p>
        </div>

        <div className="ts-city-index-grid ts-reveal ts-d1">
          {/* Left: Giant Typographic City List with 1px Hairlines */}
          <div className="ts-city-list" role="tablist" aria-label="Ciudades en Canadá">
            {DESTINATIONS.map((d, idx) => {
              const isActive = activeCityIdx === idx;
              return (
                <button
                  key={d.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`ts-city-row ${isActive ? 'active' : ''}`}
                  onMouseEnter={() => setActiveCityIdx(idx)}
                  onFocus={() => setActiveCityIdx(idx)}
                  onClick={() => onOpenFlow(d.active ? 'student' : 'partner')}
                >
                  <div className="ts-city-row-main">
                    <span className="ts-city-num tabular">0{idx + 1}</span>
                    <span className="ts-city-name">{d.name}</span>
                    <span className={`ts-city-status ${d.active ? 'is-live' : ''}`}>
                      {d.active ? 'Activa' : '2027'}
                    </span>
                  </div>
                  <div className="ts-city-row-detail">
                    <span>{d.taglineEs} · {d.transit}</span>
                    <span className="ts-city-action">
                      {d.active ? 'Apply →' : 'Grupos →'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Large Architectural Photo Crossfade (No floating overlays) */}
          <div className="ts-city-stage">
            <div
              className="ts-city-frame"
              onMouseEnter={() => setCursorView(true)}
              onMouseLeave={() => setCursorView(false)}
              onClick={() => onOpenFlow(DESTINATIONS[activeCityIdx]?.active ? 'student' : 'partner')}
            >
              {DESTINATIONS.map((d, idx) => (
                <img
                  key={d.id}
                  src={d.img}
                  alt={`${d.name} — ${d.tagline}`}
                  className={activeCityIdx === idx ? 'active' : ''}
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>
            <div className="ts-city-caption">
              <div>
                <strong>{DESTINATIONS[activeCityIdx]?.name}</strong>
                <span>{DESTINATIONS[activeCityIdx]?.tagline} · {DESTINATIONS[activeCityIdx]?.transit}</span>
              </div>
              <button
                className="ts-slider-cta"
                onClick={() => onOpenFlow(DESTINATIONS[activeCityIdx]?.active ? 'student' : 'partner')}
              >
                {DESTINATIONS[activeCityIdx]?.active ? 'Solicitar plaza →' : 'Consultar 2027 →'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Services & Programs Ledger — Sharp 3x2 Hairline Grid */}
      <section
        id="ts-servicios"
        className="ts-section ts-svc-section"
      >
        <div className="ts-svc-head ts-reveal">
          <div>
            <div className="ts-kicker" style={{ marginBottom: 10 }}>
              Services &amp; Programs
            </div>
            <h2 className="ts-dest-heading">
              Soluciones residenciales para cada estancia
            </h2>
          </div>
          <p className="ts-dest-sub-clean">
            Desde inmersión familiar hasta Co-Living, Leasing y traslados desde el aeropuerto para agencias educativas, escuelas de idiomas y estudiantes 18+.
          </p>
        </div>

        <div className="ts-svc-ledger ts-reveal ts-d1">
          {SERVICES.map((s, idx) => (
            <button
              key={s.name}
              type="button"
              className="ts-svc-cell"
              onClick={() => onOpenFlow(s.flow)}
            >
              <div className="ts-svc-cell-top">
                <span className="ts-svc-num tabular">0{idx + 1}</span>
                <span className="ts-svc-arrow">→</span>
              </div>
              <div className="ts-svc-cell-body">
                <h3>{s.name}</h3>
                <p>{s.sub}</p>
              </div>
              <span className="ts-svc-cell-link">
                {s.flow === 'partner'
                  ? 'Partner Login'
                  : s.flow === 'host'
                    ? 'Become a Host'
                    : 'Solicitar información'}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Interactive Crossfading Testimonials */}
      <section
        id="ts-testimonios"
        className="ts-section"
        style={{ borderTop: '1px solid rgba(26,25,23,0.12)' }}
      >
        <div className="ts-testi-grid">
          <div className="ts-testi-left ts-reveal">
            <div className="ts-kicker" style={{ marginBottom: 24 }}>
              Authentic Homestay Experience
            </div>
            <div>
              <div className="ts-testi-quote">{TESTIMONIALS[activeTesti].quote}</div>
              <div className="ts-testi-cite">{TESTIMONIALS[activeTesti].cite}</div>
              <div className="ts-testi-dots">
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.cite}
                    className={`ts-testi-dot ${activeTesti === idx ? 'active' : ''}`}
                    aria-label={`Testimonio ${idx + 1}`}
                    onClick={() => setActiveTesti(idx)}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="ts-testi-pic ts-reveal ts-d1">
            {TESTIMONIALS.map((t, idx) => (
              <img
                key={t.cite}
                src={t.img}
                alt={t.cite}
                className={activeTesti === idx ? 'active' : ''}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Charcoal CAD Estimator & Online Payment Band */}
      <section id="ts-estimador" className="ts-dark">
        <div className="ts-dark-inner">
          <div className="ts-reveal">
            <h2>{CONTACT.studentsServed} ubicaciones con respaldo operativo</h2>
            <p>
              Registros estudiantiles, Transport Service, agencias socias y pagos en CAD conectados con {CONTACT.hubUrl}.
            </p>
            <div className="ts-list" style={{ marginBottom: 26 }}>
              <div className="ts-list-row">
                <span>Students served across Canada</span>
                <span>{CONTACT.studentsServed}</span>
              </div>
              <div className="ts-list-row">
                <span>Destinos activos</span>
                <span>Toronto · Montréal · Vancouver</span>
              </div>
              <div className="ts-list-row">
                <span>Programas</span>
                <span>Homestay · Co-Living · Leasing</span>
              </div>
              <div className="ts-list-row">
                <span>Make a Payment (CAD)</span>
                <span>Card · Interac · Wire · Agency</span>
              </div>
            </div>
            <RollButton label="Make a Payment" onClick={() => onOpenFlow('payment')} />
          </div>

          <div className="ts-est ts-reveal ts-d2">
            <div className="ts-est-head">
              <span>Estimador referencial</span>
              <span>CAD · iHomestay</span>
            </div>
            <div className="ts-est-grid">
              <div className="ts-est-field">
                <label htmlFor="tsCity">Destino</label>
                <select id="tsCity" value={city} onChange={(e) => setCity(e.target.value)}>
                  <option value="toronto">Toronto (Activa)</option>
                  <option value="montreal">Montréal (Activa)</option>
                  <option value="vancouver">Vancouver (Activa)</option>
                  <option value="calgary">Calgary (2027)</option>
                  <option value="ottawa">Ottawa (2027)</option>
                </select>
              </div>
              <div className="ts-est-field">
                <label htmlFor="tsProg">Programa</label>
                <select id="tsProg" value={program} onChange={(e) => setProgram(e.target.value)}>
                  <option value="homestay">Homestay</option>
                  <option value="coliving">Co-Living</option>
                  <option value="leasing">Leasing Program</option>
                </select>
              </div>
              <div className="ts-est-field">
                <label htmlFor="tsMeals">Plan de comidas</label>
                <select
                  id="tsMeals"
                  value={meals}
                  disabled={program !== 'homestay'}
                  onChange={(e) => setMeals(e.target.value)}
                >
                  <option value="2">2 comidas / día</option>
                  <option value="3">3 comidas / día</option>
                  <option value="0">Sin comidas</option>
                </select>
              </div>
              <div className="ts-est-field">
                <label htmlFor="tsWeeks">Semanas</label>
                <input
                  id="tsWeeks"
                  type="number"
                  min={1}
                  max={52}
                  value={weeks}
                  onChange={(e) => setWeeks(e.target.value)}
                  className="tabular"
                />
              </div>
            </div>
            <div className="ts-est-total">
              <span style={{ fontSize: 12.5, color: '#9A9287' }}>Total estimado (CAD)</span>
              <strong>${total.toLocaleString('en-CA')} CAD</strong>
            </div>
            <RollButton label="Apply · Student Register" onClick={() => onOpenFlow('student')} />
          </div>
        </div>
      </section>

      {/* Our Blog — "Connect, learn and live" */}
      <section id="blog" className="ts-section">
        <div
          className="ts-carousel-head ts-reveal"
          style={{ marginBottom: 24 }}
        >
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
            href="https://ihomestay.ca/blog"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: 13, fontWeight: 600, borderBottom: '1px solid #1A1917', paddingBottom: 2 }}
          >
            Ver blog completo →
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

      {/* Grounded Architectural Footer */}
      <footer className="ts-footer">
        <div className="ts-footer-inner">
          <div>
            <h5>iHomestay Canada</h5>
            <p style={{ maxWidth: 290, margin: '0 0 16px', lineHeight: 1.6 }}>
              Habiendo ubicado a más de 2,700+ personas en Canadá, somos tu aliado en Homestay, Co-Living, Leasing y Transport Service.
            </p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-chip"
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
              <li><a href="#ts-servicios" onClick={(e) => { e.preventDefault(); onOpenFlow('student'); }}>Homestay</a></li>
              <li><a href="#ts-servicios" onClick={(e) => { e.preventDefault(); onOpenFlow('student'); }}>Co-Living</a></li>
              <li><a href="#ts-servicios" onClick={(e) => { e.preventDefault(); onOpenFlow('student'); }}>Leasing Program</a></li>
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
              <li><a href="https://ihomestay.ca/privacy" target="_blank" rel="noopener noreferrer">Privacy</a></li>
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
        <div className="ts-footer-bot">
          <span>© 2027 iHomestay Inc. · ihomestay.ca</span>
          <span>Toronto · Montréal · Vancouver · PIPEDA</span>
        </div>
      </footer>
    </div>
  );
}
