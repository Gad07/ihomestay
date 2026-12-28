'use client';

import Link from 'next/link';
import { useState } from 'react';
import ArchitecturalHero from '@/components/ArchitecturalHero';
import SiteShell, { RollLink } from '@/components/SiteShell';
import { HOMESTAY_DATA } from '@/data/ihomestayData';

const HOMESTAY_IMGS = [
  '/images/ihomestay/real/toronto-6.jpg',
  '/images/ihomestay/real/montreal-4.jpg',
  '/images/ihomestay/real/vancouver-4.jpg',
  '/images/ihomestay/real/toronto-7.jpg',
  '/images/ihomestay/real/montreal-5.jpg',
  '/images/ihomestay/real/vancouver-5.jpg',
];

export default function HomestayPage() {
  const [season, setSeason] = useState('lowSeason');
  const [activeBenefit, setActiveBenefit] = useState(0);
  const activeRates = HOMESTAY_DATA.rates[season];

  return (
    <SiteShell>
      <ArchitecturalHero
        line1="Homestay accommodation"
        line2="that feels like home."
        description={HOMESTAY_DATA.subtitle}
        image={HOMESTAY_DATA.heroImg}
        imageAlt="iHomestay Canada — Student Homestay"
        watermark="HOMESTAY"
        primaryCta={{ label: 'Find Your Perfect Home', href: '/apply?program=homestay' }}
        secondaryCta={{ label: 'View 2026–2027 CAD Rates', href: '#rates' }}
      />

      {/* Interactive Benefits Showcase (Same Editorial Split Pattern as Home) */}
      <section className="ts-section ts-bg-white ts-logi-section">
        <div className="ts-logi-grid">
          <div className="ts-logi-left">
            <h2 className="ts-logi-heading">Discover the benefits</h2>
            <p className="ts-logi-lead">
              Every host home is inspected in person and matched to your academic routine, dietary preferences, and lifestyle.
            </p>

            <div className="ts-logi-tabs" role="tablist" aria-label="Homestay benefits">
              {HOMESTAY_DATA.benefits.map((b, idx) => {
                const isActive = activeBenefit === idx;
                return (
                  <button
                    key={b.title}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`ts-logi-tab ts-logi-tab-compact ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveBenefit(idx)}
                    onClick={() => setActiveBenefit(idx)}
                  >
                    <span className="ts-logi-tab-num tabular">{b.num}</span>
                    <div className="ts-logi-tab-text">
                      <strong>{b.title}</strong>
                    </div>
                    <span className="ts-ed-city-arrow">→</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ts-logi-right">
            <div className="ts-logi-frame">
              {HOMESTAY_IMGS.map((src, idx) => (
                <img
                  key={src}
                  src={src}
                  alt={HOMESTAY_DATA.benefits[idx]?.title}
                  className={activeBenefit === idx ? 'active' : ''}
                  loading="lazy"
                />
              ))}
            </div>
            <div className="ts-logi-caption">
              <p>{HOMESTAY_DATA.benefits[activeBenefit]?.desc}</p>
              <Link href="/apply?program=homestay" className="ts-logi-cta">
                Apply now →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Official 2026–2027 Rate Card (Soft Lavender Band) */}
      <section id="rates" className="ts-dark">
        <div className="ts-dark-stack">
          <div className="ts-rate-head">
            <div>
              <h2>Homestay Prices — Toronto &amp; Montreal</h2>
              <p style={{ marginBottom: 0 }}>{HOMESTAY_DATA.rateCardNote}</p>
            </div>
            <div className="ts-rate-tabs" role="tablist" aria-label="Season">
              <button
                type="button"
                role="tab"
                aria-selected={season === 'lowSeason'}
                className={`ts-rate-tab ${season === 'lowSeason' ? 'is-active' : ''}`}
                onClick={() => setSeason('lowSeason')}
              >
                Low Season · Sep – Apr
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={season === 'highSeason'}
                className={`ts-rate-tab ${season === 'highSeason' ? 'is-active' : ''}`}
                onClick={() => setSeason('highSeason')}
              >
                High Season · May – Aug
              </button>
            </div>
          </div>

          <div className="ts-rate-table-wrap">
            <table className="ts-rate-table">
              <thead>
                <tr>
                  <th>Room Type</th>
                  <th>Meal Plan</th>
                  <th>Weekly</th>
                  <th>4 Weeks</th>
                  <th>Extra Day</th>
                </tr>
              </thead>
              <tbody>
                {activeRates.rows.map((r) => (
                  <tr key={`${r.room}-${r.meals}`}>
                    <td><strong>{r.room}</strong></td>
                    <td>{r.meals}</td>
                    <td className="tabular">{r.weekly} CAD</td>
                    <td className="tabular"><strong>{r.fourWeeks} CAD</strong></td>
                    <td className="tabular">{r.extraDay} CAD</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="ts-rate-foot">
            <span>All rates in Canadian Dollars (CAD). Need a custom group quote?</span>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
              <RollLink label="Apply for Homestay" href="/apply?program=homestay" />
              <Link href="/payment" className="ts-link-light">
                Make a Payment →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Borderless Editorial Photo Columns (Same Pattern as Home Destinations) */}
      <section className="ts-section ts-bg-stone">
        <div className="ts-dest-gallery-head">
          <h2 className="ts-dest-heading">We provide the best experience</h2>
          <RollLink label="Register as a Student" href="/apply?program=homestay" dark />
        </div>

        <div className="ts-ed-cities">
          {HOMESTAY_DATA.gallery.slice(0, 3).map((g, idx) => (
            <Link key={g.src} href="/apply?program=homestay" className="ts-ed-city">
              <div className="ts-ed-city-media">
                <img src={g.src} alt={g.caption} loading="lazy" />
              </div>
              <div className="ts-ed-city-meta">
                <span className="ts-ed-city-num tabular">0{idx + 1}</span>
                <span className="ts-ed-city-transit">Homestay · Canada</span>
              </div>
              <div className="ts-ed-city-row">
                <h3 style={{ fontSize: 19 }}>{g.caption}</h3>
                <span className="ts-ed-city-arrow">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
