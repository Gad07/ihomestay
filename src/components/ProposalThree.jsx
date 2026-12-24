'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ACCOMMODATION_PROGRAMS,
  BLOG_POSTS,
  CONTACT,
  DESTINATIONS,
} from '@/data/content';
import { buildHouseScene } from './HouseScene3D';
import { BrandMark } from './Icons';
import { SiteFooter, TrustedPartnersStrip } from './SharedUI';

const ROOM_CARDS = [
  {
    idx: 1,
    kicker: '01 · Cocina & Comedor · Homestay',
    title: 'Inmersión cultural y comidas caseras',
    desc: `Con más de ${CONTACT.studentsServed} estudiantes recibidos en Canadá, nuestras familias anfitrionas ofrecen planes de 2 o 3 comidas diarias adaptadas a tus preferencias alimenticias.`,
    specs: 'Homestay verificado · Comidas caseras · Práctica diaria del idioma',
    cta: 'Apply for Homestay',
    flow: 'student',
  },
  {
    idx: 2,
    kicker: '02 · Sala Familiar · Beyond Accommodation',
    title: 'Una experiencia que transforma tu estancia',
    desc: 'Diseñado para agencias educativas, escuelas de idiomas y estudiantes 18+ que buscan hogares canadienses seguros, cómodos y cerca del transporte.',
    specs: `${CONTACT.studentsServed} Students Served · Soporte 24/7 · EN / ES / FR / PT`,
    cta: 'Know more about us',
    flow: 'contact',
  },
  {
    idx: 3,
    kicker: '03 · Tu Habitación · 3 Modalidades',
    title: 'Homestay, Co-Living o Leasing Program',
    desc: 'Elige la opción ideal según tu etapa en Canadá: habitación amoblada en familia anfitriona, residencia estudiantil Co-Living o nuestro Leasing Program.',
    specs: 'Homestay · Co-Living · Leasing Program · Wi-Fi y escritorio',
    cta: 'Apply · Student Register',
    flow: 'student',
  },
  {
    idx: 4,
    kicker: '04 · Servicios & Anfitriones · Host Families',
    title: 'Todo listo desde el día uno',
    desc: 'Servicios completos en casa y acompañamiento continuo. ¿Tienes una habitación disponible en Canadá? Únete a nuestra red de familias anfitrionas.',
    specs: 'Servicios incluidos · Inspección residencial · Ingreso en CAD',
    cta: 'Become a Host',
    flow: 'host',
  },
  {
    idx: 5,
    kicker: '05 · Destinos & Transport Service',
    title: 'Toronto, Montréal y Vancouver',
    desc: 'Presencia activa en las 3 capitales estudiantiles de Canadá (+ Calgary y Ottawa en 2027) y Transport Service puntual desde el aeropuerto para individuos y grupos.',
    specs: 'Toronto · Montréal · Vancouver · Airport & Group Transfers',
    cta: 'Book Accommodation & Transfer',
    flow: 'student',
  },
  {
    idx: 6,
    kicker: '06 · Estudio iHomeHub · Partners & Payments',
    title: 'Agencias, escuelas y pagos en línea (CAD)',
    desc: `Portal Strategic Partner conectado a ${CONTACT.hubUrl}, pagos en línea en CAD y atención directa desde ${CONTACT.address}.`,
    specs: `${CONTACT.phone} · ${CONTACT.email}`,
    cta: 'Apply Now',
    flow: 'student',
    secondary: [
      { label: 'Make a Payment', flow: 'payment' },
      { label: 'Agencies & Schools', flow: 'partner' },
    ],
  },
];

const CHAPTERS = [
  { label: 'Entrada', p: 0, idx: 0 },
  { label: 'Homestay', p: 0.22, idx: 1 },
  { label: 'Comunidad', p: 0.38, idx: 2 },
  { label: 'Programas', p: 0.54, idx: 3 },
  { label: 'Hosts', p: 0.70, idx: 4 },
  { label: 'Destinos', p: 0.84, idx: 5 },
  { label: 'iHomeHub', p: 0.98, idx: 6 },
];

export default function ProposalThree({ lang, onLangChange, onOpenFlow }) {
  const trackRef = useRef(null);
  const canvasRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [entryHudOpacity, setEntryHudOpacity] = useState(1);
  const [pastTour, setPastTour] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const engine = buildHouseScene(canvas);
    let targetP = 0;
    let currentP = 0;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let raf = null;
    let wasPast = false;
    const t0 = performance.now();

    const readScroll = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      targetP = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;

      const isPast = rect.bottom <= window.innerHeight + 60;
      if (isPast !== wasPast) {
        wasPast = isPast;
        setPastTour(isPast);
      }
    };

    const onMove = (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = -(e.clientY / window.innerHeight - 0.5) * 1.4;
    };

    const onResize = () => {
      engine.onResize();
      readScroll();
    };

    let lastIdx = -1;
    let lastHud = 1;

    const tick = (now) => {
      currentP += (targetP - currentP) * 0.075;
      curX += (targetX - curX) * 0.06;
      curY += (targetY - curY) * 0.06;

      engine.renderAt(currentP, curX, curY, (now - t0) * 0.001);

      const hudOp = Math.max(0, 1 - currentP * 11);
      if (Math.abs(hudOp - lastHud) > 0.01) {
        lastHud = hudOp;
        setEntryHudOpacity(hudOp);
      }

      let idx = 0;
      if (currentP >= 0.14 && currentP < 0.30) idx = 1;
      else if (currentP >= 0.30 && currentP < 0.46) idx = 2;
      else if (currentP >= 0.46 && currentP < 0.62) idx = 3;
      else if (currentP >= 0.62 && currentP < 0.77) idx = 4;
      else if (currentP >= 0.77 && currentP < 0.91) idx = 5;
      else if (currentP >= 0.91) idx = 6;

      if (idx !== lastIdx) {
        lastIdx = idx;
        setActiveIdx(idx);
      }

      raf = requestAnimationFrame(tick);
    };

    readScroll();
    raf = requestAnimationFrame(tick);
    window.addEventListener('scroll', readScroll, { passive: true });
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', readScroll);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
      engine.dispose();
    };
  }, []);

  const jumpTo = (p) => {
    const el = trackRef.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.offsetTop + total * p, behavior: 'smooth' });
  };

  return (
    <div className="wgl-root">
      {/* Grounded Floating Header */}
      <header className="dr-nav">
        <div className="dr-nav-left">
          <span className="dr-brand">iHomestay</span>
          <a href="#c3-services">Services</a>
          <a href="#" onClick={(e) => { e.preventDefault(); jumpTo(0.84); }}>Destinations</a>
          <a href="#" onClick={(e) => { e.preventDefault(); onOpenFlow('partner'); }}>Agencies &amp; Schools</a>
          <a href="#" onClick={(e) => { e.preventDefault(); onOpenFlow('host'); }}>Become a Host</a>
          <a href="#" onClick={(e) => { e.preventDefault(); onOpenFlow('payment'); }}>Make a Payment</a>
          <a href="#blog">Blog</a>
        </div>
        <div className="dr-nav-emblem">
          <BrandMark />
        </div>
        <div className="dr-nav-right">
          <select
            className="dr-nav-lang"
            aria-label="Idioma"
            value={lang}
            onChange={(e) => onLangChange(e.target.value)}
          >
            <option value="es">ES</option>
            <option value="en">EN</option>
            <option value="fr">FR</option>
            <option value="pt">PT</option>
          </select>
          <button className="dr-nav-btn" onClick={() => onOpenFlow('partner')}>Login</button>
          <button
            className="dr-nav-btn"
            style={{
              background: '#ED2193',
              padding: '7px 14px',
              borderRadius: 4,
            }}
            onClick={() => onOpenFlow('student')}
          >
            Apply
          </button>
        </div>
      </header>

      {/* Real-Time Three.js WebGL PBR 3D House Walkthrough */}
      <div className="wgl-track" ref={trackRef}>
        <div className="wgl-sticky">
          <canvas ref={canvasRef} className="wgl-canvas" />

          {/* Exterior Sky Entry HUD */}
          <div
            className="d3-entry-hud"
            style={{
              opacity: entryHudOpacity,
              visibility: entryHudOpacity < 0.01 ? 'hidden' : 'visible',
            }}
          >
            <h1 className="dr-entry-title">
              Abre la puerta<br />
              a tu hogar<br />
              en Canadá
            </h1>
            <div className="dr-entry-left">
              <p>
                {CONTACT.studentsServed} estudiantes ubicados en Homestay, Co-Living y Leasing. Haz scroll para abrir la puerta en 3D y recorrer cada espacio.
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button className="dr-btn-white" onClick={() => jumpTo(0.22)}>
                  Entrar a la casa
                </button>
                <button className="dr-btn-ghost-w" onClick={() => onOpenFlow('student')}>
                  Apply Now
                </button>
              </div>
            </div>
            <div className="dr-mini-card" onClick={() => jumpTo(0.84)}>
              <img src="/images/toronto-city.jpg" alt="Destinos en Canadá" />
              <div className="dr-mini-body">
                <strong>Toronto · Montréal · Vancouver</strong>
                <span>3 destinos activos + recorrido 3D →</span>
              </div>
            </div>
            <div className="dr-scroll-cue">
              <span>Scroll</span>
              <span className="dr-cue-line" />
            </div>
          </div>

          {/* Synchronized Glass Architectural Room Info Cards */}
          {ROOM_CARDS.map((card) => (
            <div
              key={card.idx}
              className={`wgl-room-card ${activeIdx === card.idx ? 'active' : ''}`}
            >
              <div className="wgl-kicker">{card.kicker}</div>
              <h2>{card.title}</h2>
              <p>{card.desc}</p>
              <div className="wgl-specs">{card.specs}</div>
              <div className="wgl-actions">
                <button className="dr-btn-white" onClick={() => onOpenFlow(card.flow)}>
                  {card.cta}
                </button>
                {card.secondary?.map((sec) => (
                  <button
                    key={sec.label}
                    className="dr-btn-ghost-w"
                    onClick={() => onOpenFlow(sec.flow)}
                  >
                    {sec.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live 2x3 Mini Architectural Floor-Plan Radar (fades cleanly when scrolling into footer sections) */}
      <div
        className="d3-minimap"
        aria-label="Plano en vivo de la casa"
        style={{
          opacity: pastTour ? 0 : 1,
          pointerEvents: pastTour ? 'none' : 'auto',
          transition: 'opacity 0.3s ease',
        }}
      >
        <div className="d3-minimap-title">
          <span>Plano 3D</span>
          <span>{activeIdx === 0 ? 'Exterior' : `0${activeIdx}/06`}</span>
        </div>
        <div className="d3-map-grid">
          <button className={`d3-map-room ${activeIdx === 5 ? 'active' : ''}`} onClick={() => jumpTo(0.84)}>
            Destinos
          </button>
          <button className={`d3-map-room ${activeIdx === 6 ? 'active' : ''}`} onClick={() => jumpTo(0.98)}>
            iHomeHub
          </button>
          <button className={`d3-map-room ${activeIdx === 3 ? 'active' : ''}`} onClick={() => jumpTo(0.54)}>
            Programas
          </button>
          <button className={`d3-map-room ${activeIdx === 4 ? 'active' : ''}`} onClick={() => jumpTo(0.70)}>
            Hosts
          </button>
          <button className={`d3-map-room ${activeIdx === 1 ? 'active' : ''}`} onClick={() => jumpTo(0.22)}>
            Homestay
          </button>
          <button className={`d3-map-room ${activeIdx === 2 ? 'active' : ''}`} onClick={() => jumpTo(0.38)}>
            Sala
          </button>
        </div>
        <button className={`d3-map-entry ${activeIdx === 0 ? 'active' : ''}`} onClick={() => jumpTo(0)}>
          Puerta Principal
        </button>
      </div>

      {/* Right-Edge Quiet Architectural Chapter Index */}
      <div
        className="dr-chapters"
        role="navigation"
        aria-label="Recorrido 3D"
        style={{
          opacity: pastTour ? 0 : 1,
          pointerEvents: pastTour ? 'none' : 'auto',
          transition: 'opacity 0.3s ease',
        }}
      >
        {CHAPTERS.map((ch) => (
          <button
            key={ch.label}
            className={`dr-chap-btn ${activeIdx === ch.idx ? 'active' : ''}`}
            onClick={() => jumpTo(ch.p)}
          >
            <span>{ch.label}</span>
            <span className="dr-chap-line" />
          </button>
        ))}
      </div>

      {/* Grounded Warm Cappuccino Commercial Overview Below the 3D House */}
      <div className="c3-after">
        <TrustedPartnersStrip dark />

        {/* Programs & Active Destinations Summary */}
        <section id="c3-services" className="c3-after-sec">
          <div className="container">
            <div className="c3-after-head">
              <div>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#C8A27A',
                    marginBottom: 8,
                  }}
                >
                  iHomestay Canada · {CONTACT.studentsServed} Students Served
                </div>
                <h2>Programas de alojamiento y servicios adicionales</h2>
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <button className="dr-btn-white" onClick={() => onOpenFlow('student')}>
                  Apply · Student Register
                </button>
                <button className="dr-btn-ghost-w" onClick={() => onOpenFlow('payment')}>
                  Make a Payment (CAD)
                </button>
              </div>
            </div>

            <div className="c3-prog-grid">
              {ACCOMMODATION_PROGRAMS.map((prog) => (
                <div key={prog.id} className="c3-prog-box">
                  <div>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: '#C8A27A',
                      }}
                    >
                      {prog.num} · {prog.tag}
                    </span>
                    <h3>{prog.title}</h3>
                    <p>{prog.desc}</p>
                  </div>
                  <button
                    className="dr-btn-ghost-w"
                    style={{ alignSelf: 'flex-start', padding: '9px 16px', fontSize: 12 }}
                    onClick={() => onOpenFlow(prog.flow)}
                  >
                    {prog.cta} →
                  </button>
                </div>
              ))}
            </div>

            {/* Active Destinations Strip */}
            <div
              id="destinations"
              style={{
                marginTop: 28,
                padding: '22px 24px',
                borderRadius: 10,
                background: '#2A211B',
                border: '1px solid rgba(216, 200, 180, 0.14)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 18,
              }}
            >
              <div>
                <strong style={{ color: '#FAF5EE', fontSize: 15 }}>
                  Destinos activos en Canadá:
                </strong>{' '}
                <span style={{ color: '#C7B9A8', fontSize: 14 }}>
                  {DESTINATIONS.filter((d) => d.active)
                    .map((d) => `${d.name} (${d.tagline})`)
                    .join(' · ')}{' '}
                  · Expansión 2027: Calgary &amp; Ottawa
                </span>
              </div>
              <button
                className="footer-inline-cta"
                style={{ color: '#F5EFE6', borderColor: '#C8A27A' }}
                onClick={() => onOpenFlow('contact')}
              >
                Request Information →
              </button>
            </div>
          </div>
        </section>

        {/* Our Blog — Connect, learn and live */}
        <section id="blog" className="c3-after-sec">
          <div className="container">
            <div className="c3-after-head">
              <div>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#C8A27A',
                    marginBottom: 8,
                  }}
                >
                  Our Blog
                </div>
                <h2>Connect, learn and live</h2>
              </div>
              <a
                href="https://ihomestay.ca/blog"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: 13, fontWeight: 600, color: '#C8A27A' }}
              >
                Ver todos los artículos en ihomestay.ca →
              </a>
            </div>

            <div className="c3-blog-grid">
              {BLOG_POSTS.map((post) => (
                <a
                  key={post.href}
                  href={post.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="c3-blog-card"
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: 11,
                        color: '#B5A492',
                        marginBottom: 10,
                      }}
                    >
                      <span>{post.category}</span>
                      <span className="tabular">{post.date}</span>
                    </div>
                    <h4
                      style={{
                        fontFamily: 'var(--f-sans)',
                        fontSize: 16.5,
                        fontWeight: 600,
                        lineHeight: 1.35,
                        color: '#FAF5EE',
                        marginBottom: 16,
                      }}
                    >
                      {post.title}
                    </h4>
                  </div>
                  <span style={{ fontSize: 12.5, fontWeight: 600, color: '#C8A27A' }}>
                    Read article →
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <SiteFooter onOpenFlow={onOpenFlow} dark />
      </div>
    </div>
  );
}
