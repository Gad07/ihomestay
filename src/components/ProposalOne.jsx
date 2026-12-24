'use client';

import { useState } from 'react';
import {
  ACCOMMODATION_PROGRAMS,
  BLOG_POSTS,
  CONTACT,
  DESTINATIONS,
  FAQ_ITEMS,
} from '@/data/content';
import { BrandMark } from './Icons';
import { SiteFooter, TrustedPartnersStrip } from './SharedUI';

const AUDIENCES = {
  student: {
    label: 'Students 18+',
    title: 'Homestay, Co-Living y Leasing en Toronto, Montréal y Vancouver',
    desc: 'Con más de +2,700 estudiantes ubicados en Canadá, conectamos a estudiantes internacionales de 18+ con familias anfitrionas acogedoras, residencias Co-Living y traslado desde el aeropuerto.',
    points: [
      'Tres programas reales: Homestay familiar, Co-Living moderno y Leasing Program',
      'Transport Service puntual desde el aeropuerto para llegadas individuales y grupos',
      'Atención cercana en español, inglés, francés y portugués',
    ],
    cta: 'Apply · Student Register',
    flow: 'student',
    img: '/images/student-bedroom.jpg',
  },
  partner: {
    label: 'Agencies & Schools',
    title: 'Strategic Partner Program para agencias educativas y escuelas de idiomas',
    desc: 'Gestiona estudiantes de 18+ y grupos completos con tarifas netas en CAD, seguimiento en tiempo real y atención prioritaria para agencias y escuelas de idiomas.',
    points: [
      'Portal dedicado en app.ihomehub.ca con estatus de ubicación y facturas PDF',
      'Coordinación de Transport Service grupal y colocaciones rápidas cerca del campus',
      'Operación activa en Toronto, Montréal y Vancouver (+ Calgary y Ottawa 2027)',
    ],
    cta: 'Strategic Partner Login',
    flow: 'partner',
    img: '/images/toronto-city.jpg',
  },
  host: {
    label: 'Become a Host',
    title: 'Comparte la cultura canadiense y recibe ingresos en CAD',
    desc: 'Únete a nuestra comunidad de familias anfitrionas verificadas. Te acompañamos antes y durante cada estancia con soporte local 24/7.',
    points: [
      'Tú defines disponibilidad, preferencias y número de habitaciones',
      'Orientación presencial de nuestro equipo y pagos puntuales en CAD',
      'Intercambio cultural auténtico con estudiantes internacionales',
    ],
    cta: 'Become a Host',
    flow: 'host',
    img: '/images/dinner-table.jpg',
  },
  payment: {
    label: 'Make a Payment',
    title: 'Pagos transparentes en dólares canadienses (CAD)',
    desc: 'Liquida tu aplicación, estancia de Homestay, Co-Living o traslado de aeropuerto en línea con confirmación vinculada a tu expediente.',
    points: [
      'Tarjeta de crédito o débito internacional vía Stripe / Moneris',
      'Interac e-Transfer directo desde cuentas bancarias en Canadá',
      'Transferencia internacional con factura PDF o pago vía agencia socia',
    ],
    cta: 'Make a Payment',
    flow: 'payment',
    img: '/images/toronto-city.jpg',
  },
};

export default function ProposalOne({ lang, onLangChange, onOpenFlow }) {
  const [audKey, setAudKey] = useState('student');
  const [openFaq, setOpenFaq] = useState(0);
  const aud = AUDIENCES[audKey];

  return (
    <div className="sp-root">
      {/* Grounded Single-Level Minimal Header */}
      <header className="sp-nav">
        <a href="#" className="sp-nav-brand">
          <BrandMark />
          <span>iHomestay</span>
        </a>
        <div className="sp-nav-right">
          <nav className="sp-nav-links" aria-label="Principal">
            <a href="#sp-programs">Services</a>
            <a
              href="#sp-perfiles"
              onClick={() => setAudKey('partner')}
            >
              Agencies &amp; Schools
            </a>
            <a
              href="#sp-perfiles"
              onClick={() => setAudKey('host')}
            >
              Become a Host
            </a>
            <a
              href="#payment"
              onClick={(e) => {
                e.preventDefault();
                onOpenFlow('payment');
              }}
            >
              Make a Payment
            </a>
            <a href="#about">About</a>
          </nav>
          <select
            className="sp-nav-lang"
            aria-label="Idioma"
            value={lang}
            onChange={(e) => onLangChange(e.target.value)}
          >
            <option value="es">ES</option>
            <option value="en">EN</option>
            <option value="fr">FR</option>
            <option value="pt">PT</option>
          </select>
          <button className="sp-nav-login" onClick={() => onOpenFlow('partner')}>
            Login
          </button>
          <button className="sp-nav-cta" onClick={() => onOpenFlow('student')}>
            Apply
          </button>
        </div>
      </header>

      {/* Orbital Gallery Hero — Clean 6-Photo Balanced Frame (pure photographs, no labels) */}
      <section className="sp-stage">
        <div className="sp-orb sp-o1" onClick={() => onOpenFlow('student')} title="Homestay · Family Dinner">
          <div className="sp-orb-media">
            <img src="/images/hero/orb-dinner.webp" width="224" height="150" decoding="async" alt="Homestay en familia anfitriona" />
          </div>
        </div>

        <div className="sp-orb sp-o2" onClick={() => onOpenFlow('student')} title="Vancouver · BC">
          <div className="sp-orb-media">
            <img src="/images/hero/orb-vancouver.webp" width="204" height="118" decoding="async" alt="Vancouver, British Columbia" />
          </div>
        </div>

        <div className="sp-orb sp-o3" onClick={() => onOpenFlow('student')} title="Montréal · QC">
          <div className="sp-orb-media">
            <img src="/images/hero/orb-montreal.webp" width="224" height="150" decoding="async" alt="Calle residencial en Montréal" />
          </div>
        </div>

        <div className="sp-orb sp-o4" onClick={() => onOpenFlow('student')} title="Airport Pickup">
          <div className="sp-orb-media">
            <img src="/images/hero/orb-airport.webp" width="196" height="152" decoding="async" alt="Recepción en aeropuerto" />
          </div>
        </div>

        <div className="sp-orb sp-o5" onClick={() => onOpenFlow('student')} title="Toronto · ON">
          <div className="sp-orb-media">
            <img src="/images/hero/orb-toronto.webp" width="188" height="114" decoding="async" alt="Barrio residencial en Toronto" />
          </div>
        </div>

        <div className="sp-orb sp-o6" onClick={() => onOpenFlow('student')} title="Co-Living & Rooms">
          <div className="sp-orb-media">
            <img src="/images/hero/orb-bedroom.webp" width="196" height="152" decoding="async" alt="Habitación privada y Co-Living" />
          </div>
        </div>

        <div className="sp-center reveal">
          <h1>
            Experiencias reales<br />
            en un hogar<br />
            en Canadá
          </h1>
          <p>
            Alojamiento verificado para agencias educativas, escuelas de idiomas y estudiantes 18+ en Toronto, Montréal y Vancouver.
          </p>
          <div className="sp-center-actions">
            <button className="sp-btn-dark" onClick={() => onOpenFlow('student')}>
              Apply · Student Register
            </button>
            <button className="sp-link-quiet" onClick={() => onOpenFlow('contact')}>
              Request information
            </button>
          </div>
        </div>
      </section>

      {/* Trusted Partners Strip */}
      <TrustedPartnersStrip />

      {/* Services: Homestay, Co-Living, Leasing Program & Transport Service */}
      <section id="sp-programs" className="sp-section">
        <div className="container">
          <div
            className="sp-section-head"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 16,
              maxWidth: 'none',
            }}
          >
            <div>
              <h2>Disfruta el alojamiento ideal para ti</h2>
              <p>
                Nuestros tres programas residenciales en Canadá más servicio de transporte puerta a puerta.
              </p>
            </div>
            <button className="sp-link-quiet" onClick={() => onOpenFlow('contact')}>
              Request information →
            </button>
          </div>

          <div className="sp-programs-grid">
            {ACCOMMODATION_PROGRAMS.map((prog) => (
              <div
                key={prog.id}
                id={prog.id}
                className="sp-prog-card"
                onClick={() => onOpenFlow(prog.flow)}
              >
                <div>
                  <div className="sp-prog-pic">
                    <img src={prog.img} alt={prog.title} />
                  </div>
                  <div className="sp-prog-tag">{prog.tag}</div>
                  <h3>{prog.title}</h3>
                  <p>{prog.desc}</p>
                </div>
                <span
                  style={{
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: '#111111',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  {prog.cta} →
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About & Ecosystem Selector — "A life changing experience beyond accommodation" */}
      <section id="about" className="sp-section">
        <div id="sp-perfiles" className="container">
          <div className="sp-section-head" style={{ margin: '0 auto 28px', textAlign: 'center' }}>
            <h2>Una experiencia de vida más allá del alojamiento</h2>
            <p>
              Conectamos estudiantes internacionales, familias anfitrionas, agencias y escuelas en un solo ecosistema.
            </p>
          </div>

          <div className="sp-tabs-wrap">
            <div className="sp-tabs" role="tablist">
              {Object.entries(AUDIENCES).map(([key, item]) => (
                <button
                  key={key}
                  role="tab"
                  aria-selected={audKey === key}
                  className={`sp-tab ${audKey === key ? 'active' : ''}`}
                  onClick={() => setAudKey(key)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="sp-aud-stage">
            <div className="sp-aud-media">
              <img src={aud.img} alt={aud.label} />
            </div>
            <div className="sp-aud-copy">
              <h3>{aud.title}</h3>
              <p>{aud.desc}</p>
              <ul className="sp-aud-list">
                {aud.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
                <button className="sp-btn-dark" onClick={() => onOpenFlow(aud.flow)}>
                  {aud.cta}
                </button>
                <button className="sp-link-quiet" onClick={() => onOpenFlow('contact')}>
                  Know more about us
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Graphite iHomeHub & Online Payment Band */}
      <section id="sp-ihomehub" className="sp-dark-band">
        <div className="container sp-dark-grid">
          <div>
            <h2>{CONTACT.studentsServed} estudiantes respaldados por iHomeHub</h2>
            <p>
              Solicitudes de Homestay, Co-Living y Leasing, portales para agencias socias y pagos en línea en CAD conectados directamente con {CONTACT.hubUrl}.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <button className="btn btn-primary" onClick={() => onOpenFlow('payment')}>
                Make a Payment (CAD)
              </button>
              <button className="btn btn-outline-light" onClick={() => onOpenFlow('partner')}>
                Agencies &amp; Schools Login
              </button>
            </div>
            <div className="sp-pay-rail">
              <span>Stripe / Moneris</span>
              <span>Interac e-Transfer</span>
              <span>International Wire PDF</span>
              <span>Agency Consolidated Billing</span>
            </div>
          </div>

          <div className="sp-dark-console">
            <div className="sp-dark-console-top">
              <span><span className="p2-status-dot" />{CONTACT.hubUrl}</span>
              <span>Live Operations</span>
            </div>
            <div className="sp-dark-row">
              <span className="tabular">Toronto · Homestay + Airport Pickup</span>
              <span className="sp-dark-tag">Confirmado · CAD</span>
            </div>
            <div className="sp-dark-row">
              <span className="tabular">Montréal · Bilingual Host Family</span>
              <span className="sp-dark-tag">Match activo</span>
            </div>
            <div className="sp-dark-row">
              <span className="tabular">Vancouver · Co-Living Residence</span>
              <span className="sp-dark-tag">Disponible</span>
            </div>
            <div className="sp-dark-row">
              <span className="tabular">Group Transfer · Strategic Partner</span>
              <span className="sp-dark-tag sp-dark-tag-muted">Coordinado</span>
            </div>
          </div>
        </div>
      </section>

      {/* Destinations — Toronto, Montréal, Vancouver + 2027 Expansion */}
      <section id="destinations" className="sp-section">
        <div className="container">
          <div className="sp-section-head">
            <h2>Destinos donde comienza tu experiencia</h2>
            <p>
              Operación activa en Toronto, Montréal y Vancouver, con apertura programada 2027 en Calgary y Ottawa.
            </p>
          </div>
          <div className="sp-cities-grid">
            {DESTINATIONS.map((city) => (
              <div
                key={city.id}
                className="sp-city-card"
                onClick={() => onOpenFlow(city.active ? 'student' : 'contact')}
              >
                <div className="sp-city-pic">
                  <img src={city.img} alt={city.name} />
                </div>
                <strong>
                  {city.name}{' '}
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: city.active ? '#ED2193' : '#71717A',
                      marginLeft: 4,
                    }}
                  >
                    · {city.status}
                  </span>
                </strong>
                <span>{city.taglineEs} · {city.transit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Blog — "Connect, learn and live" */}
      <section id="blog" className="sp-section">
        <div className="container">
          <div
            className="sp-section-head"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 16,
              maxWidth: 'none',
            }}
          >
            <div>
              <h2>Our Blog · Connect, learn and live</h2>
              <p>Guías reales para estudiantes internacionales y familias anfitrionas en Canadá.</p>
            </div>
            <a
              href="https://ihomestay.ca/blog"
              target="_blank"
              rel="noopener noreferrer"
              className="sp-link-quiet"
            >
              Ver todos los artículos →
            </a>
          </div>

          <div className="sp-blog-grid">
            {BLOG_POSTS.map((post) => (
              <a
                key={post.href}
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="sp-blog-card"
              >
                <div>
                  <div className="sp-blog-meta">
                    <span>{post.category}</span>
                    <span className="tabular">{post.date}</span>
                  </div>
                  <h4>{post.title}</h4>
                </div>
                <span style={{ fontSize: 12.5, fontWeight: 600, color: '#ED2193' }}>
                  Read article →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Minimal FAQ */}
      <section id="sp-faq" className="sp-section">
        <div className="container sp-faq-layout">
          <div>
            <h2
              style={{
                fontFamily: 'var(--f-sans)',
                fontSize: 28,
                fontWeight: 500,
                letterSpacing: '-0.03em',
                marginBottom: 10,
              }}
            >
              Preguntas frecuentes
            </h2>
            <p style={{ fontSize: 14.5, color: '#5C5C5C' }}>
              Todo sobre nuestros programas de Homestay, Co-Living, Leasing, destinos activos y pagos en CAD.
            </p>
          </div>
          <div>
            {FAQ_ITEMS.map((item, idx) => (
              <div key={item.q} className="sp-faq-item">
                <button
                  className="sp-faq-q"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                >
                  {item.q}
                  <span style={{ fontSize: 18, color: '#6B7280' }}>
                    {openFaq === idx ? '−' : '+'}
                  </span>
                </button>
                {openFaq === idx && <div className="sp-faq-a">{item.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Centered CTA — Grounded in ihomestay.ca closing banner */}
      <section className="sp-final-cta">
        <div className="container">
          <h2>Encuentra tu homestay ideal en Canadá</h2>
          <p>
            Respaldados por más de 2,700+ ubicaciones exitosas y un equipo en Toronto listo para acompañarte.
          </p>
          <div className="sp-center-actions">
            <button className="btn btn-primary btn-lg" onClick={() => onOpenFlow('student')}>
              Apply · Student Register
            </button>
            <button className="sp-btn-dark" onClick={() => onOpenFlow('contact')}>
              Contact Us Now
            </button>
          </div>
        </div>
      </section>

      <SiteFooter onOpenFlow={onOpenFlow} />
    </div>
  );
}
